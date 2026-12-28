# 04 · Outside judge

**Use when:** always, and especially when the model says it is done.

**Failure mode when skipped:** the model grades its own homework, the grade is generous, and the work ships.

```
Decide how this work will be judged before you start.
1. If a program can decide it, name the program and the exact output that counts as a pass. Write it before the work if it does not exist.
2. If no program can decide it, say so, and name what a fresh session would need to see: the diff, the definition of done, and nothing else.
3. Do not assess your own output as the final word. You may flag what you think is weak; something else decides.
```

**Three tiers, in order:**

1. **A program.** A test, a linter, a script, a measurement. Immediate, repeatable, does not flatter. `scripts/lint-prompt.mjs` in this repo exists for exactly this reason.
2. **A fresh session.** New context, no memory of the build, given only the diff and the definition of done.
3. **A rubric written in advance.** Last resort. A rubric invented after the output exists is a justification, not a check.

**If you cannot name any of the three,** the honest move is to shrink the claim: say what you can check and describe the rest as unverified. That is a better deliverable than a confident one nobody can test.

## Assembled with 00

```
Objective: Ship the cold-start fix with evidence someone else can re-run, so that nobody has to trust my word for it.
Done when: a fresh session re-runs the bench and reads p50 under 800ms without asking me anything.
Check: fresh session, given the diff and bench.mjs only.
Target: one re-run, under 10 minutes.
```
