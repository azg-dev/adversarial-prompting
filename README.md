# Adversarial prompting

A prompting method for one failure: the model is both the worker and the judge. It grades its own homework, the grade is generous, and the work ships.

This repo turns a set of practitioner rules into something you can run: four moves, one loop, copy-ready prompt blocks, and a linter that checks your prompt for the mistakes the loop exists to prevent.

## The loop

```
outcome  ->  build  ->  attack  ->  fresh review  ->  grade  ->  feed the grades back
(altitude)              (adversary)   (new context)     (rubric)     (taste calibration)
```

The rule underneath it: the thing that decides whether the work is good must not be the thing that did the work. Best case that is a program. Next best is a session that never saw the build. Last resort is a rubric you wrote down before you looked at the output.

## Four moves

| Move | What it changes | Prompt block |
| --- | --- | --- |
| Altitude | Ask for the outcome, not the task. "Keep the app crash-free" beats "fix this crash". | `prompts/01-altitude.md` |
| Depth | Use the methods a field leader would use, set an unreasonable target, and make the model check your assumptions against raw data. | `prompts/02-depth.md` |
| Range | Replace nouns with verbs and borrow other fields, without turning the prompt into role-play. | `prompts/03-range.md` |
| Outside judge | A program, a fresh session, or a rubric written in advance. Never the model grading itself. | `prompts/04-outside-judge.md` |

## Quickstart

1. Write the outcome as a verb, and write down what "done" means before you ask for anything (`checklists/definition-of-done.md`).
2. Paste the objective block from `prompts/00-objective.md` at the top of your prompt.
3. When the work comes back, run the adversary pass (`prompts/05-adversary.md`) before you read it as finished.
4. Send it to a fresh session with only the diff and the definition of done (`prompts/06-fresh-review.md`).
5. Lint the prompt before you send it:

```sh
node scripts/lint-prompt.mjs prompts/*.md
```

## What's in here

```
prompts/      eleven copy-ready blocks, each with a when-to-use and a failure mode
checklists/   definition of done, fresh review brief, grading rubric
examples/     before and after, including one review of local model runs
scripts/      lint-prompt.mjs, the program that checks your prompt
test/         offline tests, including a lint of every prompt in this repo
FRAMEWORK.md  the method in full: the five moves, failure modes, anti-patterns
```

## What this is not

- Not a benchmark. Nothing here is measured. The rules are practitioner experience, mostly someone else's.
- Not a prompt library for a specific model. The blocks are model-agnostic and short enough for a small local model.
- Not a claim that any of this makes a weak model strong. It makes a strong-enough model's output checkable, which is a different and smaller claim.

## Provenance

The ideas are Felix Rieseberg's essay "How to be more ambitious: A tutorial for humans with models" (published 13 October 2026, https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/), plus the same material as a talk (https://youtu.be/WAgDpy3XecM) which adds the self-grading and taste-calibration framing.

A second, much smaller source: Hugo Sequier's 20-second short "AI habits we're leaving in 2026" (published 2026-12-26, https://youtube.com/shorts/wy1_uYKznYo), which contributed the proof request, the right-sized model rule and the context pack. It offers no evidence for its five habits, and `FRAMEWORK.md` says where this repo disagrees with one of them.

This repo is an operationalization, not a copy: the prompt blocks, the checklists, the loop order, the linter and its rules are mine. Where I add something a source does not say, it is marked as mine in the text. Attribution is not an endorsement by either author.

## License

MIT. See `LICENSE`.
