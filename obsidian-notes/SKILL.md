---
name: obsidian-notes
description: Formats and structures notes for Obsidian using callouts, tables, emoji headers, and internal wikilinks. Activate whenever creating, editing, formatting, or reviewing Obsidian notes, markdown knowledge base notes, study notes, or when user asks to format notes following their Obsidian writing style. Use this even if the user doesn't explicitly mention the skill name.
---

# Obsidian Notes Writing Style Guide

Format and structure markdown notes for Obsidian to ensure clean visual hierarchy and consistent note organization.


## 📌 General Rules

- **No H1 heading at the top** — Obsidian already shows the filename as the page title. Starting with a heading creates duplication.
- Always start the note body with a `> [!info] Key Idea` callout that summarizes the topic in 1–2 sentences.
- **In-Page Table of Contents (`## 📑 In This Note`)**: Immediately follow the `Key Idea` callout with a divider and a `## 📑 In This Note` section listing all major headers as internal links (`[[#Header Name|1. Header Name]]`). This ensures readers instantly see what the file contains without scrolling.
- End every note with a tags line in italic: `*#tag1 #tag2 #english*`
- Keep language **clear, direct, and friendly** — like a smart friend explaining something, not a textbook.

---

## 🗂️ Structure Template

```
[> [!info] Key Idea callout]

---

## 📑 In This Note
* [[#Section 1 Anchor|1. Section 1 Title]]
* [[#Section 2 Anchor|2. Section 2 Title]]
  * [[#Subsection Anchor|• Subsection Title]]
* [[#Section 3 Anchor|3. Section 3 Title]]

---

## [Emoji] Section Title

[content — tables, bullet points, code blocks]

---

## [Emoji] Section Title

[content]

---

> [!tip] or > [!warning] callout (where relevant)

---

*#tags*
```

---

## 🎨 Emoji Usage Guide

Use emojis on **section headings only** — not on every line. Pick based on meaning:

| Emoji | Use for |
|-------|---------|
| 📐 | Structure / formula / syntax |
| ⚡ | Quick rule / decision flowchart |
| 🔴 | Warning, errors, "must memorize", important exceptions |
| 🟢 | Easy rule, positive / "yes" case |
| 🔵 | Secondary rule, alternative case |
| 🟡 | Middle ground, advice, "good idea" |
| 🟠 | Caution, partial uncertainty |
| 🟣 | Miscellaneous / extra |
| ⚪ | Neutral / "no article" / absence of something |
| ⚠️ | Common mistakes / watch out |
| 🆚 | Comparisons / side-by-side |
| 📊 | Tables / reference charts |
| 📝 | Notes / reminders |
| 📖 | Definitions / key terms |
| 🔑 | Key concepts / core vocabulary |
| 🌅 | Daily life / routines |
| 💬 | Communication / speech |
| 🤝 | Relationships / people |
| 🚶 | Movement / travel |
| 💼 | Work / professional |
| 1️⃣ 2️⃣ 3️⃣ | Numbered sections (when order matters) |

---

## 📦 Callout Blocks

Use Obsidian-style callouts **sparingly** — only when the content truly deserves emphasis.

```markdown
> [!info] Key Idea        → opening summary of the note
> [!tip] Tip / Practice   → helpful advice, practice suggestions
> [!warning] Warning      → tricky rules, things that feel wrong but aren't
> [!important] Important  → critical rules that must not be missed
> [!note] Note            → extra context, secondary info
> [!caution] Caution      → high-stakes mistakes (rare)
```

> [!warning] Don't stack callouts
> Never place two callouts directly after each other — it looks cluttered. Add content or a `---` divider between them.

---

## 📋 Tables

- Bold the **key term** in the first column
- Italicize *example sentences*
- Keep columns consistent in tone and length
- Use a **Why** column in mistake tables to explain the correction

```markdown
| ❌ Wrong | ✅ Correct | Why |
|----------|------------|-----|
| *She has went.* | *She has gone.* | Use past participle, not simple past |
```

---

## 🔲 Code Blocks — Decision Flowcharts

Use plain code blocks (no language tag) for rules and decision trees. They render in monospace and look clean as quick-reference boxes.

```
Is it specific?
    └── YES → use THE
    └── NO  → use A / AN / nothing
```

---

## 🔗 Navigation Links (for series of notes)

When notes are part of a series, add navigation at the **top** and **bottom**:

```markdown
← [[Previous Note Filename|Previous · ##: Topic Name]]

---

(note content)

---

[[Next Note Filename|Next · ##: Topic Name]] →
```

- Use `←` and `→` arrows for direction clarity
- Use `[[wiki-link|display text]]` format — always Obsidian internal links, never URLs
- **Top** = previous link only | **Bottom** = next link only

---

## 🏷️ Tags

Always close the note with a tags line:

```markdown
*#grammar #topic-name #english*
```

- Use kebab-case for multi-word tags: `#present-perfect`, `#phrasal-verbs`
- Always include the subject tag (`#english`, `#sql`, etc.) as the last tag
- Wrap the whole line in `*italics*`

---

## ✅ Full Example Note

```markdown
← [[Previous Note|Previous · 05: Some Topic]]

---

> [!info] Key Idea
> This is a one or two sentence summary of what this note is about.

---

## 📑 In This Note
* [[#🔑 Key Concept|1. Key Concept]]
* [[#📐 Structure|2. Structure]]
* [[#⚠️ Common Mistakes|3. Common Mistakes]]
* [[#⚡ Quick Decision Rule|4. Quick Decision Rule]]

---

## 🔑 Key Concept

| Term | Meaning | Example |
|------|---------|---------|
| **Word** | What it means | *A sentence using it.* |

---

## 📐 Structure

    Formula + example goes here

---

## ⚠️ Common Mistakes

| ❌ Wrong | ✅ Correct | Why |
|----------|------------|-----|
| *Bad example* | *Good example* | Brief explanation |

---

## ⚡ Quick Decision Rule

    Decision tree or summary rule goes here

---

> [!tip] Practice Tip
> One actionable tip to help remember the concept.

---
*#subject #topic #english*

---
[[Next Note|Next · 07: Next Topic]] →
```
