# Fresh review brief

Give the reviewer this, and nothing else. No chat history, no explanation of what you were trying to do.

```markdown
You are reviewing a change you did not write.

## What you have
- The diff.
- The definition of done (below).
- Permission to run: <exact commands>

## Definition of done
<paste it>

## Your job
1. Restate the definition of done in your own words.
2. For each item: pass, fail, or cannot tell, with the line that decides it.
3. Name anything the diff does that the definition does not ask for.
4. Verdict: ship, fix, or cannot tell.

Do not speculate about intent. If the diff cannot answer a question, answer cannot tell.
```

## Rules

- If the reviewer asks the author what they meant, the review is no longer independent. Answer only by pointing at the diff or the definition.
- A review with no "cannot tell" in it is usually a review that did not look.
- Keep the reviewer's output. It is the evidence that the check happened.
