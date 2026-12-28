# Context pack

Two habits from the short credited in `FRAMEWORK.md`: talk to the model with the full context instead of perfecting a prompt, and stop re-explaining your project in every new chat.

## 1. The durable file

Write this once, point the model at it at the start of every session, and update it when something surprises you.

```markdown
# <project name>

## What this is
<two sentences. What it does and who it is for.>

## How to run it
<the exact commands. Not a description of the commands.>

## Where things live
<paths that matter: entry point, tests, config, data.>

## Rules that are not obvious
<the things you would tell a new collaborator in week one.>

## Tried and failed
<what was already attempted, and what it did. This is the section that saves the most time.>

## How I judge work here
<the definition of done, or a pointer to checklists/definition-of-done.md>
```

## 2. The conversation habit

- Paste the raw material: the log, the file, the error, the data. Not a description of them.
- Say what you already tried and what it did, in one line each.
- When the answer is wrong, quote the line that is wrong and correct that. Do not restart with a rewritten prompt.
- Keep the session going for related work. A fresh session for every question is how you end up re-explaining the project.

## Rules

- The durable file is the memory. If the model gets the same thing wrong twice, the fix goes in the file, not in the next prompt.
- Keep it under a page. A file nobody reads is not memory.
- Date the claims that go stale. A context file that says "tests pass" and was last true in March is worse than no file.

## Where this does not replace the prompts

A context pack tells the model where it is. It does not tell it what counts as done, or who decides. Those stay in `prompts/00-objective.md` and the outside judge.
