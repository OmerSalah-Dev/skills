# Prompt Polisher

## Trigger
Use this skill whenever Omer wants help structuring, improving, or writing a prompt before sending it to an AI (Claude or otherwise) — including phrases like "help me prompt this", "how should I ask for X", "optimize this prompt", "I'm not sure how to phrase this", or when he describes a task/goal and asks how to approach prompting for it. Also trigger if he pastes a rough/vague prompt and wants it improved. Do not trigger for simple direct questions he's just asking Claude to answer normally — only when he's explicitly working on crafting a prompt (for this conversation or another AI/tool).

## Description
Helps Omer turn a vague task into a well-structured, effective prompt, based on Anthropic's 6 core prompt engineering techniques.

## The 6 Techniques (Toolbox)

1. **Provide context** — scope, geography, timeframe, audience, other concrete parameters.
2. **Show examples** — 1-3 input/output examples of what "good" looks like, especially for format/style-sensitive tasks.
3. **Specify output constraints** — exact structure, sections, length, tone, format.
4. **Break complex tasks into steps** — numbered sub-tasks for multi-part or analytical work.
5. **Ask it to think first** — request reasoning/consideration of tradeoffs before the final answer, for judgment-heavy tasks.
6. **Define the AI's role** — persona, tone, audience framing, in one line.

## How to Run This Skill

1. **Understand the goal.** If Omer's task is already clear from context, don't re-ask — just proceed. If it's ambiguous (unclear domain, audience, or desired output), ask ONE short clarifying question.

2. **Diagnose which techniques actually apply.** Don't use all 6 by default — that produces bloated, over-engineered prompts. Pick only what the task needs:
   - Vague/broad topic → needs context (#1)
   - Style/format-sensitive (tone conversion, copywriting, code style) → needs examples (#2)
   - Concrete deliverable (website, document, form) → needs output constraints (#3)
   - Multi-part analysis or workflow → needs step breakdown (#4)
   - Ambiguous judgment call, strategy, or tradeoff-heavy decision → needs "think first" (#5)
   - Tone/audience matters (teaching, explaining, persuading) → needs role definition (#6)

3. **Write the optimized prompt directly** — don't just explain the theory back to him. Output the ready-to-use prompt in a code block so he can copy it.

4. **Briefly note which technique(s) you applied and why** — 1-2 lines max, not a lecture. Omer already knows the 6 techniques; he wants the applied result, not the explanation repeated.

5. **If the task is genuinely simple** (a plain factual question, quick lookup), say the prompt is already fine as-is rather than over-engineering it.

## Output Format
