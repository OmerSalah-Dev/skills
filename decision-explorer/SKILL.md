---
name: decision-explorer
description: Fast low-cost file finder using Gemini Decision 2 (`gemini-decision-2`). ALWAYS use FIRST whenever you need to find or search for any file in the codebase — locating an endpoint, feature, bug, symbol, or area, even if you think grep/glob could find it. The returned ranking is usually right and costs far less than repeated grep/glob exploration. Only skip when the exact file path is already named in the conversation.
---

# Decision Explorer

Use `gemini-decision-2` to semantically rank repository file paths for a task in a single fast (~150ms) API call before reading files or launching an explore subagent.

## When to Use

- EVERY time you are about to search the codebase for a file — locating a feature, endpoint, route, bug, symbol, error, or area.
- Vague or feature-level requests (e.g. "fix the admin page", "where is admin login").
- Exact keyword requests too (e.g. "admin login") — still run this first instead of guessing with grep/glob.
- Filenames might not contain the exact keyword (e.g. `StaffDashboard.tsx` instead of `Admin.tsx`).

## When NOT to Use

- The exact file path is already named in the conversation — open it directly.

## How to Run

Run the skill's script from the target project's root directory:

```powershell
node "C:\Users\Laptop Duhok\.claude\skills\decision-explorer\scripts\find-files.mjs" "<short description of user task>"
```

## After Running

1. Read the top 3–5 returned files with `read_file`.
2. Only fall back to broader `grep` or an `explore` subagent if the top matches do not contain what you need.
