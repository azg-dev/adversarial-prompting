# 07 · Taste calibration

**Use when:** the work is judged by taste and no program can decide it.

**Failure mode when skipped:** the model's taste drifts toward its own defaults and you cannot say why the output feels wrong.

**Round one.** Write your own grade first, before reading anything the model says.

**Round two.** Ask for a separate grade against the same rubric:

```
Grade this against the rubric. A number per criterion, one sentence each. Do not revise anything. Then stop.
```

**Round three.** Diff the two grades and ask about the disagreement, not about the output:

```
I graded <criterion> 3 where you said 5. Here is why: <one sentence>.
Do not change the grade yet. Tell me what in the output you were reading that I was not, and what I was reading that you missed.
```

**What converges.** Two rounds usually settles it. If it does not, the rubric is the problem: the criteria are doing work they cannot do, and the fix is a narrower criterion, not a longer argument.

**Feed gradings, not explanations.** Showing the model several of your real gradings works better than explaining how you grade. The essay's line about this is worth keeping: explaining how you grade rarely helps, and feeding many real gradings does.

## Assembled with 00

```
Objective: Get the review note to a standard I would sign, so that it can go out without a second pass from me.
Done when: my grade and the model's grade agree within one point on every criterion.
Check: the grader rubric, scored separately by me and by a fresh session.
Target: two rounds, five criteria.
```
