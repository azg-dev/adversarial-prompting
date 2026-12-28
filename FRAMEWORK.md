# The method, in full

Five moves. The first four are the essay's, turned into instructions. The fifth and the loop are mine.

## 1. Altitude: ask for the outcome

A task is your best guess at how to get what you want. Give the model the outcome instead and let it pick the steps.

The ladder from the essay, applied to a quarterly review:

| Rung | Ask | What changes |
| --- | --- | --- |
| Task | "Fill in this deck template." | The model updates numbers and stops. |
| Question | "Tell me what changed this quarter, why, and what we should do about it." | The model reads the data before it writes. |
| Decision | "Work out the three most urgent decisions in the face of everything you have learned, and draft for/against for each." | The output is something a person acts on. |
| Outcome | "The review exists so leadership catches problems early and moves money and people. Design a better way to do that than a quarterly deck, show from our own history it would have caught things sooner, and run it beside the current one for a quarter." | The deliverable can change shape entirely. |

The tell that altitude is available: you are about to have a meeting about the thing. If a meeting will discuss it, the model can probably work one level above it.

The cost is real. Moving up means the model needs abilities it did not have: in the essay's crash-free example, crash reports, a version-to-commit map, and machines to reproduce on. Budget for that work, or the higher ask fails for a boring reason.

**Failure mode when skipped:** you get a faster version of the wrong artifact.

## 2. Depth: use the real methods, and set an unreasonable target

Acting like a professional mostly changes vocabulary. "When prompted to act like a professional, models often switch vocabulary without actually switching methods." So name the method, not the title: a database and a statistical model, not a markdown table; a fixed script and recorded numbers, not a vibe.

Four instructions that do the work:

- **Unreasonable target, stated as reasonable.** Want 5s to become 1s? Ask for 200ms. When the model says it is impossible, say it is solvable and to keep going. The target is a forcing function, not a promise: if it lands at 900ms you still got more than asking for 1s.
- **Challenge what you know.** "We believe churn is an onboarding problem. Try to reproduce that from the raw data." Give it the raw material, not the digested summary.
- **Produce new knowledge.** "Build a simulation that reproduces last year from our logs, then find the earliest signal of churn we do not know about, and show it predicts on data it has not seen."
- **Outside judge.** See move 4. This is the one the rest depends on.

**Failure mode when skipped:** impressive-looking output that no expert would accept, with no way to tell.

## 3. Range: verbs, not nouns, and a crew that does not role-play

"A quarterly review isn't a deck. It's getting busy people to believe a story about cause and effect, and to decide under uncertainty, in 30 minutes."

Replacing the noun with a verb does two things: it tells the model what the thing is for, and it exposes which other fields could help. A deck needs a designer. Getting busy people to decide under uncertainty needs an analyst, a journalist, an editor, and, if you want it to survive contact with a board, a short seller.

The trap: role-play. "It is easy to accidentally engage in role play, which will make your transcript weirder without improving the actual outcome." The fix is one sentence: do not ask the model to write like a short seller, ask it to do what a short seller does to research a position. Name the behaviour, not the person.

**Failure mode when skipped:** a long transcript of experts agreeing with each other.

## 4. Outside judge: something other than the model decides

"Do not ask the model to judge itself. Insist on outside validation. Ideally that's a tool the model can run to get feedback immediately."

Three tiers, in order of preference:

1. **A program.** A test, a linter, a script, a measurement. Immediate, repeatable, and it does not flatter. This repo ships one (`scripts/lint-prompt.mjs`) because a prompt about verification should be verifiable.
2. **A fresh session.** New context, no memory of the build, given only the diff and the definition of done. It is weaker than a program and much better than nothing.
3. **A rubric written in advance.** Last resort, and only if you wrote what "good" means before you saw the output. A rubric invented after the fact is a justification, not a check.

**Failure mode when skipped:** the model tells you it is done, in a confident voice, and you believe it.

## 5. Taste calibration (mine, from the talk)

For work a program cannot check, you calibrate instead of trusting:

1. Grade the output yourself, in writing, before reading any model assessment.
2. Ask the model to grade the same output against the same rubric, separately.
3. Diff the two grades and ask, specifically, where it was wrong and why.
4. Feed it several of your real gradings. Showing how you grade helps less than showing what you graded.

Two rounds of this usually fixes the disagreement. If it does not, the rubric is the problem, not the model.

**Failure mode when skipped:** the model's taste drifts toward its own defaults and you cannot say why the output feels off.

## The loop, in order

1. Write the outcome and the definition of done. Nothing else yet.
2. Ask for the work with the objective block. Include the target and the check.
3. Run the adversary pass on the result: weakest claims, the failure that would embarrass it, the check that would have caught it.
4. Fix what the adversary found, or narrow the claim.
5. Send the diff to a fresh session with the definition of done.
6. Grade. Feed the grade back. Repeat once.

## Anti-patterns

| Pattern | Why it fails | Do instead |
| --- | --- | --- |
| "You are an expert X" | At best no gain, possibly worse; it changes vocabulary, not method. | Name the method and the check. |
| "Make it better" | No dimension named, so the model picks the easiest one. | Name the six things, or ask which three matter most and why. |
| Model grades itself | It is the author. | Program, fresh session, or rubric written first. |
| Noun deliverables | Hides what the thing is for. | Verb outcome. |
| "Where is the biggest gap?" | You get the biggest gap in the market, not where you add the most. | "Where do I add the most, given what I can actually do?" |
| Persona-only prompts | Role-play decorates the transcript. | Behaviour: what would this person do first. |
| Rubric after the fact | Justification dressed as a check. | Definition of done before the ask. |

## When to skip all of this

Small, cheap, reversible work: a rename, a summary, a one-line fix. The loop costs a few minutes and one extra session. Spend it where being wrong is expensive.

## Five habits from a 20-second short

Source: Hugo Sequier (@aic_hugo), "AI habits we're leaving in 2026", 20 seconds, published 2026-12-26, https://youtube.com/shorts/wy1_uYKznYo. The five points are listed in the video description and shown on screen; the video has no captions. No evidence is offered for any of them, and none is implied here. I treat the list as five habits worth placing, not as findings.

| The short says | Where this repo lands | What changed |
| --- | --- | --- |
| Stop writing the perfect prompt; talk to it and give it the full context. | Half true, and worth hearing. The blocks in `prompts/` are structure for the ask, not a substitute for the material. Structure without context produces a well-shaped answer to the wrong question. | `checklists/context-pack.md` |
| Stop explaining your project in every new chat; give it a memory. | Nothing in the repo covered this. A durable project file is the cheapest memory available without a memory system. | `checklists/context-pack.md` |
| Stop reading every line of code; let tests and a second AI check it. | Agreed on the check, not on "stop reading". Read what a check cannot judge: the design, the security boundary, anything that deletes or sends, and the parts with no test. Let the check cover the rest. | Nothing new; the qualification is here |
| Stop believing "done"; ask for the proof. | The objective block had a `Check:` line but never asked for the evidence. That is a real gap: a check the model runs is only useful if it shows you the run. | `prompts/09-proof.md` |
| Stop using the biggest model for everything; a small job needs a small model. | Nothing in the repo covered model choice. The check is what makes the choice measurable, which is why this rule only works once the check exists. | `prompts/10-right-size.md` |

The one I would push back on hardest is the third. A test suite plus a fresh reviewer covers a lot, and it is not a licence to stop reading code that touches money, credentials, user data or deletion. The short is 20 seconds long; it can afford the slogan. A working method cannot.
