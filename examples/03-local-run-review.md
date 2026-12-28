# Example: grading local model runs

The case this repo was built for: three local models, the same tasks, and nobody to ask which one is actually better.

## The weak version

```
I ran qwen4, glimmer and nano on the same 18 cases. Which one is best?
```

What you get: a summary of the scores you already had, plus a confident recommendation that weighs whatever the model finds interesting.

## The version with an outside judge

```
Objective: Decide which of three local runs to keep as the default, so that the choice survives a re-run by someone else.
Done when: each model has a score per case, computed by the scoring script, and the winner is the one the script picks.
Check: node score.mjs runs/<model>.jsonl, which writes scorecard.json. A fresh session reads scorecard.json and the case list, not the transcripts.
Target: 18 cases, 3 models, one pass each.
Not this: a prose comparison that averages the scores differently from the script.
```

## What this fixes

- The scoring script decides, not the model. It is the same code for all three runs, so the comparison is apples to apples.
- The fresh session sees the scorecard and the case list, not the chat. It cannot be persuaded by a good-sounding transcript.
- "One pass each" is in the prompt because a second pass changes the numbers and makes the comparison meaningless unless every model gets one.
- The loser is recorded with its score, so the decision can be revisited when a pack changes.

## Where taste still enters

Which cases belong in the 18, and what counts as a pass on each. Write those down before the runs, or the case set quietly becomes the one your favourite model does well on.

For that part, use `checklists/grader-rubric.md` and the calibration loop in `prompts/07-taste-calibration.md`. The script decides the arithmetic; you decide the cases; the model decides neither.
