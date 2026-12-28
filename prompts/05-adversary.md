# 05 · The adversary pass

**Use when:** before you read the output as finished. One message, every time.

**Failure mode when skipped:** the first reading is the author's own summary, and the weakest claim gets through.

```
You are the adversary on this change, not its author. Do not fix anything yet.
Produce, in this order:
1. The three weakest claims, each with the sentence that carries it.
2. The failure that would embarrass this in front of the person it is for.
3. The check that would have caught that failure, and whether it exists.
4. What you would delete to make the rest stronger.
Then stop. I decide what to fix.
```

**Why it works.** "Do not fix anything yet" is the load-bearing line. A model that fixes while it attacks hides the problem inside a silent edit. The output shape matters too: claims, failure, check, deletion. It is a job, not a costume.

**What to do with the result.** Fix, or narrow the claim. "Narrow the claim" is often the better move: it costs one sentence and removes the part nobody can check.

## Assembled with 00

```
Objective: Cut cold start to 800ms so that the first reply lands while the user types.
Done when: p50 under 800ms over 5 runs, re-read by a fresh session.
Check: node bench.mjs --runs 5.
Target: 800ms, baseline 4200ms.
After the work: run the adversary pass above before reporting.
```
