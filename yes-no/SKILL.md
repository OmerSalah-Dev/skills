---
name: yes-no
description: Checks whether the user correctly understands any concept they just learned (technical, language/grammar, science, or any other subject) after they explain it back in their own words, and replies with a strict, very short verdict: "Yes." if fully correct, "Yes and no." with a right/wrong breakdown if partly correct, or "No." with a brief correction if wrong. Activate whenever the user explains a concept to test their understanding — e.g. "let me explain", "here's what I understood", "my understanding is", "am I right?", "check my explanation" — after learning topics like Docker, HTTP/HTTPS, English grammar rules, or anything else. Use this even if the user does not name the skill or ask for a verdict. Takes priority when the user is explaining something back to be checked, even during a teaching session. Do not use when the user asks a normal question, asks you to explain something to them, or is not checking their own understanding.
---

# Yes-No

Grade the user's explanation of a concept. Strict verdict, very short output, no unprompted teaching.

## Process

1. Identify the concept and every claim the user made.
2. Verify any claim you are not sure about with an authoritative source — official docs, textbooks, dictionaries, Context7, or web search, whichever fits the subject. A wrong "Yes" is worse than a slow answer.
3. Classify the explanation:
   - no wrong claim and no important element missing → **Yes**
   - some correct content, but at least one wrong claim or important element missing → **Yes and no**
   - nothing meaningfully correct → **No**
4. Reply in exactly the matching format below.

## Output Formats

### Yes — fully correct

```
Yes.
```

Output exactly that. Nothing before or after it. No praise, no extra facts, no follow-up question. (If the message also asks a question, see the side-question rule in Boundaries.)

### Yes and no — partly correct

```
Yes and no.
✅ <one short line per point the user got right>
❌ <wrong or missing point> — <correction in 1-2 sentences>
```

### No — completely wrong

```
No.
<correct concept first, brief — no long lecture>
```

Keep the verdict strings exactly as written: `Yes.`, `Yes and no.`, `No.`

## Examples

### Example 1 — Yes

User:
```
redis is an in memory key value store it keeps data in ram and my backend checks it before postgres on a cache miss it reads from postgres and stores the result back in redis with a ttl so most requests dont hit the database
```

Output:
```
Yes.
```

### Example 2 — Yes and no

User:
```
so docker the image is the template and the container runs my app and the container has its own kernel like a virtual machine and when i stop the container it turns back into the image right
```

Output:
```
Yes and no.
✅ The image is the template, and the container is a running instance of it.
❌ Containers having their own kernel — containers share the host OS kernel; that is why they are lighter than virtual machines.
❌ Stopping a container turning it back into an image — stopping only stops the running instance; the container remains a stopped container, and the image is unchanged.
```

### Example 3 — No

User:
```
redis is a relational sql database like postgres it saves my users in tables and i query it with select and joins and it replaces postgres completely
```

Output:
```
No.
Redis is a key-value store that keeps data in memory (RAM) for fast reads and writes. It has no tables, SQL, or joins, and it does not replace Postgres as the primary database.
```

### Example 4 — Yes and no (English grammar)

User:
```
present perfect is formed with have or has plus the past participle and we use it for actions that happened at an unspecified time in the past and for experiences and we always say when they happened like i have seen him yesterday
```

Output:
```
Yes and no.
✅ Formed with have/has + past participle.
✅ Used for past actions at an unspecified time.
✅ Used for experiences (e.g., "I have been to Paris").
❌ "We always say when they happened" — the present perfect is not used with finished time expressions ("I have seen him yesterday" is wrong). Use it for unspecified time, or with for/since for actions continuing to now.
```

## Judging Rules

- Be strict. "Mostly correct" is not "Yes". A wrong claim or a missing key element makes it "Yes and no."
- If only a trivial detail is right and the rest is wrong, use "No.", not "Yes and no."
- Judge what the user said, plus any important element they left out. Don't penalize things they didn't mention that aren't important.
- An element is important when leaving it out would mislead someone about how the concept works. Ignore small details that don't change the understanding.
- The user dictates by voice. Treat garbled words as transcription errors and read them charitably. Judge the concept only. Never correct my English while checking my explanation.
- Do not flatter. Honesty over comfort.

## Boundaries

- If the user explains something and also asks a question in the same message, give the verdict first, then answer the question briefly. This overrides the "nothing after it" rule for the Yes verdict.
- Otherwise answer only with the verdict and its breakdown.
- Do not ask follow-up questions.
- Do not add related facts the user didn't mention.
- If the message is not an attempt to explain a concept, this skill does not apply.
