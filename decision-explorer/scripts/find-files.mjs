import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const API_URL = "https://generativelanguage.googleapis.com/v1beta/decisions";
const MODEL = "gemini-decision-2";
const MAX_QUESTIONS = 950;

const IGNORED_DIRS = new Set([
  ".git",
  "node_modules",
  "dist",
  "build",
  ".next",
  ".nuxt",
  ".output",
  "coverage",
  ".venv",
  "venv",
  "__pycache__",
]);

const IGNORED_EXTS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".webp",
  ".svg",
  ".ico",
  ".woff",
  ".woff2",
  ".ttf",
  ".eot",
  ".mp4",
  ".mp3",
  ".wav",
  ".pdf",
  ".zip",
  ".tar",
  ".gz",
  ".lock",
  ".map",
]);

function getRepoFiles() {
  try {
    const out = execSync("git ls-files", {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    const gitFiles = out
      .split(/\r?\n/)
      .map((f) => f.trim())
      .filter(Boolean);
    if (gitFiles.length > 0) {
      return filterUsefulFiles(gitFiles);
    }
  } catch {
    // Not a git repo or git unavailable; fall back to filesystem walk
  }

  const results = [];
  walkDir(process.cwd(), process.cwd(), results);
  return filterUsefulFiles(results);
}

function walkDir(root, current, results) {
  const entries = fs.readdirSync(current, { withFileTypes: true });
  for (const entry of entries) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const fullPath = path.join(current, entry.name);
    if (entry.isDirectory()) {
      walkDir(root, fullPath, results);
    } else if (entry.isFile()) {
      const rel = path.relative(root, fullPath).replace(/\\/g, "/");
      results.push(rel);
    }
  }
}

function filterUsefulFiles(files) {
  return files.filter((file) => {
    const base = path.basename(file);
    if (base === "package-lock.json" || base === "yarn.lock" || base === "pnpm-lock.yaml") {
      return false;
    }
    const ext = path.extname(file).toLowerCase();
    return !IGNORED_EXTS.has(ext);
  });
}

async function askDecision(apiKey, inputText, questions) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "x-goog-api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      input: inputText,
      questions,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Decision API error (${res.status}): ${errText}`);
  }

  const data = await res.json();
  return data.answers || {};
}

function buildQuestions(items, kind, task) {
  const questions = {};
  for (let i = 0; i < items.length; i++) {
    const key = `item_${i}`;
    questions[key] = {
      type: "score",
      instructions: `Rate how likely this ${kind} ("${items[i]}") is relevant to the task: "${task}".`,
      criteria: [
        "Unrelated",
        "Low chance / indirect",
        "Possibly related",
        "Directly relevant, likely needs inspection or edit",
      ],
    };
  }
  return questions;
}

function rankAnswers(items, answers) {
  const ranked = [];
  for (let i = 0; i < items.length; i++) {
    const ans = answers[`item_${i}`];
    if (!ans) continue;
    ranked.push({
      item: items[i],
      score: ans.score,
      confidence: ans.confidence,
    });
  }
  ranked.sort((a, b) => b.score - a.score || b.confidence - a.confidence);
  return ranked;
}

async function main() {
  const task = process.argv.slice(2).join(" ").trim();
  if (!task) {
    console.error('Usage: node find-files.mjs "<task description>"');
    process.exit(1);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("Error: GEMINI_API_KEY environment variable is not set.");
    process.exit(1);
  }

  let candidateFiles = getRepoFiles();
  if (candidateFiles.length === 0) {
    console.log("No matching source files found in current directory.");
    return;
  }

  // If repo has more than MAX_QUESTIONS files, narrow down by folder first.
  if (candidateFiles.length > MAX_QUESTIONS) {
    const dirs = Array.from(
      new Set(candidateFiles.map((f) => path.posix.dirname(f)))
    ).slice(0, MAX_QUESTIONS);

    const dirInput = `Task: ${task}\n\nRepository folders:\n${dirs.join("\n")}`;
    const dirQuestions = buildQuestions(dirs, "folder", task);
    const dirAnswers = await askDecision(apiKey, dirInput, dirQuestions);
    const topDirs = new Set(
      rankAnswers(dirs, dirAnswers)
        .slice(0, 6)
        .map((r) => r.item)
    );

    const narrowed = candidateFiles.filter((f) => topDirs.has(path.posix.dirname(f)));
    if (narrowed.length > 0) {
      candidateFiles = narrowed.slice(0, MAX_QUESTIONS);
    } else {
      candidateFiles = candidateFiles.slice(0, MAX_QUESTIONS);
    }
  }

  const fileInput = `Task: ${task}\n\nRepository files:\n${candidateFiles.join("\n")}`;
  const fileQuestions = buildQuestions(candidateFiles, "file path", task);
  const fileAnswers = await askDecision(apiKey, fileInput, fileQuestions);
  const ranked = rankAnswers(candidateFiles, fileAnswers);

  const topMatches = ranked.filter((r) => r.score >= 1.2).slice(0, 12);
  const finalResults = topMatches.length > 0 ? topMatches : ranked.slice(0, 8);

  console.log(`Top candidate files for: "${task}"\n`);
  for (const r of finalResults) {
    const pct = (r.confidence * 100).toFixed(0);
    console.log(`[score ${r.score.toFixed(2)} | ${pct}%] ${r.item}`);
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
