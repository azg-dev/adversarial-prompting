# Example: fix a crash becomes keep it crash-free

## Before

```
Fix this crash: <stack trace>
```

The model fixes that crash. The next one arrives tomorrow, and you are the loop.

## After

```
Objective: Keep the app crash-free without me in the loop, so that crashes get found and fixed before a user reports them.
Done when: for two weeks, every new crash report is triaged and either fixed or explained, with no message from me.
Check: the crash dashboard, and the log of what the agent did per report.
Target: zero un-triaged reports older than 24 hours.
```

What this needs that the first version did not: crash reports, a map from app version to git commit, and machines to reproduce on. That work is the real task. The prompt is the easy part.

## Why this is the better ask

The first version is a task. The second is an outcome with an ability attached. The abilities are the deliverable: once the model can fetch reports, resolve versions, and run the app, it stops needing you for each crash.

Expect it to ask for something. In the essay's version it asked for a Windows machine. Saying yes to that is the actual decision.
