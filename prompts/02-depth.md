# 02 · Depth: real methods, hard targets, raw data

**Use when:** you want one thing done at the level a specialist would do it.

**Failure mode when skipped:** output that switches vocabulary without switching method. Markdown tables where a database belongs.

```
Do this at the level a specialist would, not the level that looks impressive.
1. Name the tools and methods a leading practitioner in this field would actually use here, and use them instead of the convenient ones.
2. Name what you would need to see to believe the result is right, other than my opinion or yours.
Then do the work, and show the raw output of the methods you used, not a summary of them.
```

**Unreasonable target.** Want 5s to become 1s? Ask for 200ms, and when the model says it cannot, tell it the target is solvable and to keep going. The target is a forcing function, not a promise: landing at 900ms still beats asking for 1s.

**Challenge what you know.**

```
We believe <the assumption>. Try to reproduce it from the raw data, and tell me if it holds, partly holds, or fails. Quote the rows.
```

**Produce new knowledge.** Once the model is inside the data, ask it for the thing you do not know yet:

```
Build a simulation that reproduces the last year from these logs, so that we can see what the model would have needed to know.
Then find the earliest signal of <the outcome> that we do not already know about.
Show that it predicts on data you have not seen.
```

**Depth is expensive.** One session per claim. Use it where a wrong answer costs more than the session.

## Assembled with 00

```
Objective: Cut cold start from 4.2s to 800ms using a measurement a systems engineer would accept, so that the number survives someone else re-running it.
Done when: p50 under 800ms over 5 runs, with the profile attached.
Check: node bench.mjs --runs 5, plus the profile file, both read by a fresh session.
Target: 800ms, baseline 4200ms.
```
