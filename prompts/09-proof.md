# 09 · Ask for the proof, not the claim

**Use when:** the model reports that something is done, works, passes, or is fixed.

**Failure mode when skipped:** "done" is a sentence, not a state, and you find out in a demo.

```
Do not tell me it is done. Show the proof, in this order:
1. The command you ran, copied exactly as you ran it.
2. Its output, copied exactly, including the lines that failed.
3. The number or state that changed, before and after.
4. What you did not test, and why.
If you did not run it, say so in the first line and stop.
```

**Why it works.** A claim costs one sentence. A proof costs a command and its output, and it is the difference between "I fixed it" and "here is the run". Point 4 is the one people skip, and it is the one that tells you whether to trust the other three: an honest list of what was not tested is worth more than a confident summary of what was.

**The load-bearing line:** "if you did not run it, say so in the first line". Without it, a model will describe what running it would have looked like, in the same voice it uses for what it did.

**Keep the proof.** It goes into the review brief (`checklists/fresh-review-brief.md`) so the reviewer sees the evidence you saw, not a summary of it.

## Assembled with 00

```
Objective: Ship the cold-start patch with evidence I can re-run, so that nobody has to trust a claim.
Done when: the exact command and its output are in the note, with p50 stated before and after.
Check: node bench.mjs --runs 5, output pasted into the note.
Target: p50 under 800ms, baseline 4200ms.
```
