# 01 · Altitude: ask for the outcome

**Use when:** you are about to hand over a task whose real purpose you have not written down.

**Failure mode when skipped:** a faster version of the wrong artifact.

```
Before you start, do not answer yet.
1. State the outcome you think I actually want, in one sentence, as a verb.
2. Name what changes if that is the goal instead of the task I gave you.
3. Name the abilities you would need to reach it that you do not have right now.
Then ask me to confirm or correct, and wait.
```

**The ladder.** Applied to a quarterly review, from the essay:

| Rung | Ask |
| --- | --- |
| Task | Fill in this deck template. |
| Question | Tell me what changed this quarter, why, and what we should do about it. |
| Decision | Work out the three most urgent decisions, with for and against for each. |
| Outcome | The review exists so leadership catches problems early and moves money and people. Design a better way to do that than a quarterly deck, show from our own history it would have caught things sooner, and run it beside the current one for a quarter. |

**The tell:** if you are about to have a meeting about the thing, the model can probably work one level above it.

**The cost:** the higher ask needs abilities the model does not have yet. In the crash-free example that meant crash reports, a version-to-commit map, and machines to reproduce on. Budget for that work or the higher ask fails for a boring reason.

**Do not** take this rung for creative work you want to keep tight. Altitude pays where there is a measurable outcome behind the task.

## Assembled with 00

```
Objective: Keep the local endpoint's cold start under 1s without me touching it, so that a first reply always lands while the user is still typing.
Done when: ten consecutive cold starts after an idle hour are under 1s, measured from the endpoint's own log.
Check: node bench.mjs --cold --runs 10, read p50 and p95.
Target: 1s p50, baseline 4.2s.
```
