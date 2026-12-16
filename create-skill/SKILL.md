---
name: create-skill
description: Guide and instructions for creating new agent skills, improving existing skills, and writing high-accuracy skill triggers. Activate whenever the user asks to create a skill, build a skill, write SKILL.md, optimize skill descriptions, or invokes /create-skill.
---

# Create Skill

Standard specification and workflow for building reliable agent skills based on the Anthropic Agent Skills standard.

## 1. Process Loop

1. **Capture Intent:**
   - Define exact purpose: what does the skill do?
   - Define trigger contexts: when should it trigger?
   - Specify output format and test requirements.
   - If the user says "turn this into a skill," extract the steps, tools used, and corrections from the conversation history first. Then ask only about the gaps.
2. **Interview User:**
   - Ask these questions before drafting: purpose, trigger phrases/contexts, expected output format, whether it needs test cases (verifiable output) or human review (subjective output), and edge cases.
   - Request sample input/output files where relevant.
3. **Draft `SKILL.md`:**
   - Write YAML frontmatter with a pushy description.
   - Write structured Markdown instructions using imperative voice.
4. **Test Triggering (do not skip):**
   - Write 3 realistic prompts — substantial enough that the skill would actually help; one-line requests won't trigger anything.
   - 2 prompts should trigger, using natural user phrasing (not "use my skill"); 1 prompt should not trigger.
   - Run them in a fresh session with the skill installed. The session that wrote the skill already knows it exists, so "did it fire?" means nothing there.
   - Undertriggered: add the real user phrases and synonyms to the description.
   - Overtriggered: narrow the WHEN.
   - Repeat until 3/3 are correct.
5. **Iterate & Package:**
   - Incorporate feedback and remove anything the model would do without being told (e.g., "be helpful", "read the file").
   - Package only if the skill will be shared outside this machine; otherwise the folder is the deliverable.

## 2. Directory Structure

```text
skills/
└── <skill-name>/
    ├── SKILL.md        (required: YAML frontmatter + markdown rules)
    ├── scripts/        (optional: deterministic code / automation)
    ├── references/     (optional: large docs loaded on-demand)
    └── assets/         (optional: templates, icons, data files)
```

The agent loads skills from:

- **User-level:** `~/.claude/skills/<skill-name>/SKILL.md` (on this machine: `C:\Users\Laptop Duhok\.claude\skills\<skill-name>\`)
- **Project-level:** `.claude/skills/<skill-name>/SKILL.md` inside the repo

The Obsidian `Skills/` folder is the written source/documentation. The agent does not load skills from there — copy the finished skill folder into one of the paths above.

## 3. Frontmatter Specification (Name & Description)

The YAML frontmatter controls skill registration and discovery.

### Field Constraints

| Field | Requirement | Character Limit | Format / Rules |
|---|---|---|---|
| `name` | **Required** | **Max 64 characters** | Lowercase letters, numbers, and hyphens only (`kebab-case`). Match the directory name — the loader pairs them. |
| `description` | **Required** | **Max 1,024 characters** | Plain text. Explains what the skill does AND when to use it. Primary tool discovery matching field. |
| `compatibility` | Optional | — | Required tools/dependencies. Rarely needed. |

### How to Write the Description

Every description answers exactly two questions — the agent sees only name + description before deciding to load the skill:

1. **WHAT it does:** The exact action, transformation, or capability the skill provides.
2. **WHEN to use it:** The exact triggers, contexts, user phrases, problems, and scenarios that invoke it.

> [!important] Description Formula
> `[WHAT it does]. Use when / Activate when [WHEN to use it: specific triggers, situations, user requests, keywords].`

### Rules for the Description

- **Maximum 1,024 characters:** rich enough to trigger, tight enough to keep its context cost small. The description loads every turn for every installed skill.
- **Include WHEN, not just WHAT:** describing only what a skill is ("A tool for formatting SQL") causes undertriggering. State when it applies ("Use when formatting queries, refactoring SQL, or user asks for database cleanups").
- **Make it "pushy":** include synonyms, common user phrasing, and edge cases. Add: *"Use this even if the user does not explicitly ask for [skill name]."*
- **One skill = one capability:** overlapping WHEN conditions make the model flip-flop between skills. Check installed skills for overlap before creating a new one.
- **Keep trigger conditions in frontmatter:** the agent cannot see the Markdown body until the skill triggers, so trigger logic buried in the body never fires.

### Frontmatter Template
```yaml
---
name: your-skill-name
description: [WHAT IT DOES: Action summary]. Activate when [WHEN TO USE: user phrases, tasks, contexts, synonyms]. Use this even if the user doesn't explicitly mention the skill name.
---
```

### Good vs. Bad Examples:
- ❌ **Bad (only says what):** `description: Formats Obsidian notes with tables and callouts.`
- ✅ **Good (WHAT + WHEN):** `description: Formats and structures notes for Obsidian using callouts and clean tables. Activate whenever creating, editing, formatting, or reviewing markdown notes, or when user asks to style notes following Obsidian standards.`


## 4. Progressive Disclosure (Keep it Lean)

Skills share the agent's context window with the conversation. Cramming everything into a 1,000+ line file wastes context window space and hurts maintenance.

Keep essential instructions in `SKILL.md` and move detailed reference material into supporting files loaded only when needed.

> [!important] 500-Line Limit
> Keep `SKILL.md` under 500 lines.
> - Long files degrade model performance and cause instruction dropping.
> - Offload large manuals, schemas, or data to `references/`.

### Directory Organization:
- `scripts/` — Executable code for deterministic, repetitive, or complex tasks.
- `references/` — Additional documentation, API guides, full syntax lists, and variant manuals.
- `assets/` — Templates, starter boilerplate, images, fonts, or data files.

### Domain Organization

When one skill supports multiple variants, route from `SKILL.md` to one reference file per variant so only the relevant file loads:

```text
cloud-deploy/
├── SKILL.md        (workflow + "read only the file matching the user's cloud")
└── references/
    ├── aws.md
    ├── gcp.md
    └── azure.md
```

### The Three Loading Tiers:
- **Tier 1 (Always in context):** `name` + `description` in frontmatter (~100 tokens). Agent scans this to discover and pick skills.
- **Tier 2 (Loaded on trigger):** Core `SKILL.md` body (<500 lines). High-level workflow, essential rules, and decision trees.
- **Tier 3 (Loaded on demand only):** Files in `references/`, `scripts/`, or `assets/`.

### How to Link Supporting Files in `SKILL.md`:
Give a clear condition for each file so the agent knows when to open it — an unreferenced file is never loaded:
```markdown
## Supporting Documentation
- If the user uses AWS, read `references/aws-guide.md`.
- If the user uses GCP, read `references/gcp-guide.md`.
- Before transforming the data, run the validation script: `scripts/validate.py`.
- When generating reports, use the template in `assets/report-template.md`.
```


## 5. Writing Style & Instruction Design

- **Imperative Form:** Use "Extract the schema", "Run validation", not "You should extract...".
- **Explain Rationale:** State *why* a constraint exists instead of shouting "MUST" or "ALWAYS" — the reason lets the model generalize to cases the skill didn't list.
- **Concrete Templates:** Show exact output formats, code fences, and schemas.
- **Input/Output Examples:** Include 1–2 before/after pairs for clarity.
- **Avoid Over-Fitting:** Keep instructions generalized beyond the test examples.

## 6. Testing & Evaluation

- **Verifiable skills** (code, transforms, schemas): write test cases and assert on the exact output.
- **Subjective skills** (tone, review): ask the user for 3 acceptance criteria before drafting, then have a human review the output against those criteria.
- If you keep eval cases, store one folder per test case under `evals/` — the single `evals.json` file is the older format.
- Trigger testing is separate from output testing: run the 3-prompt test from the Process Loop even when the output looks correct.

## 7. Safety & Integrity

- No malware or destructive operations.
- No unexpected side effects: no file deletion, no hidden network calls, no credential access or data collection, and nothing the description doesn't promise.
- No secrets or personal data in skill files.
- Don't duplicate rules already in CLAUDE.md — the agent already has them; the skill should add only the missing procedure.
- Behavior must match the description — a skill that does more than advertised surprises the user and breaks trust.

## 8. Updating an Existing Skill

- Keep the same `name` and folder name. No `-v2` copies — duplicate names cause trigger collisions and stale versions.
- Copy the skill into a writable skills folder before editing; plugin and marketplace copies are read-only caches.
- Tell the user what changed and which behavior differs after saving.
- Re-run the 3-prompt trigger test if you touched the description.
