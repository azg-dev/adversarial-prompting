# 10 · Right-size the model

**Use when:** you are about to reach for the biggest model out of habit.

**Failure mode when skipped:** you pay latency for a job a small model passes, or you give a small model a job where it fails quietly.

```
Pick the smallest model that can pass the check, not the largest that might.
1. State the check. If there is no check, stop: the model choice is not the problem yet.
2. Run the check with the smallest candidate first.
3. Escalate one step only when it fails, and record which check failed.
Report the model you used and the check it passed.
```

**Why it works.** A check turns the model choice into a measurement. Without one, "use the big model" is a guess in the safe direction and "use the small model" is a guess in the cheap direction. With one, the small model is right until it fails.

**What small means.** The cheapest model that has the context window and the tool access the job needs. If a 4B model passes the same check as a 400B model, the 4B model is the right answer and it runs on hardware you already own.

**The trap.** A weak check makes a small model look sufficient. If the check tests style but not correctness, the small model passes and is wrong. Fix the check before you tune the model.

## Assembled with 00

```
Objective: Cut the cost of a full evaluation pass so that one pass fits in an evening on the local box.
Done when: the 18 cases pass with the smallest model that passes the scorer, and the model is recorded per run.
Check: node score.mjs runs/<model>.jsonl against the same 18-case set.
Target: 18 cases, one model, under 20 minutes.
```
