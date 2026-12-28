# 06 · Fresh review

**Use when:** a second opinion is needed and no program can give one.

**Failure mode when skipped:** the reviewer is the author with a new hat, and it agrees with itself.

```
You are reviewing a change you did not write. You have the diff and the definition of done. Nothing else.
1. Restate the definition of done in your own words.
2. For each item: pass, fail, or cannot tell, with the line that decides it.
3. Name anything the diff does that the definition does not ask for.
4. Verdict: ship, fix, or cannot tell.
Do not speculate about intent. If the diff cannot answer a question, say cannot tell.
```

**Why it works.** A session that watched the build inherits its assumptions, including the wrong ones. Fresh context is the cheapest isolation you have without a sandbox.

**Keep it isolated.** Give it the diff, the definition of done, and the commands it may run. If it has to ask the author what they meant, the isolation is gone and you are back to self-review.

**Cannot tell is a real answer.** A reviewer that never says it is guessing.

## Assembled with 00

```
Objective: Get an independent verdict on the cold-start patch so that shipping it does not rest on my reading of the diff.
Done when: the reviewer returns pass, fail or cannot tell for every item in the definition of done.
Check: a fresh session, given only the diff, the checklist and bench.mjs.
Target: one review, under 15 minutes.
```
