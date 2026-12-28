# 00 · The objective block

**Use when:** every time. This is the top of any prompt that matters.

**Failure mode when skipped:** the model optimises the artifact instead of the outcome, and you find out after the review.

```
Objective: <verb> <artifact> so that <who> can <decision or action>.
Done when: <a condition a check can see>
Check: <the command, script, measurement or reviewer that decides>
Target: <number + unit>, baseline <number + unit>
Not this: <the shape you do not want>
```

**Why it works.** The "so that" clause is the altitude move: it gives the model the outcome and lets it pick steps. "Done when" and "Check" move the judgement out of the model. "Target" is the forcing function. "Not this" costs one line and prevents the most common wrong shape.

**Fill it honestly.** If you cannot write "Check", the task is not ready: either it is small enough that the check is obvious, or the claim needs shrinking before anyone spends a session on it.

**Worked fill.**

```
Objective: Cut cold start on the local endpoint from 4.2s to 800ms so that a first reply lands while the user is still typing.
Done when: five consecutive runs report p50 under 800ms in bench.json.
Check: node bench.mjs --runs 5, read p50 from the output.
Target: 800ms, baseline 4200ms.
Not this: a rewrite of the server that changes the API.
```
