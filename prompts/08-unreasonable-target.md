# 08 · The unreasonable target

**Use when:** the work is an improvement and the obvious ask is a small one.

**Failure mode when skipped:** you ask for 5% faster and get small tweaks.

```
Target: <number> <unit>, baseline <number> <unit>.
Treat this as a real target, not an aspiration: assume it is achievable and find the way.
If you conclude it is impossible, do not stop. Name the three things that would have to change for it to be possible, then do the first one.
Report the number you reached, not the effort you spent.
```

**Why it works.** A 10s to 200ms ask forces a rethink; a 10s to 9s ask forces a tweak. The three-things clause converts "impossible" into a plan, which is the useful part of a refusal.

**Keep it honest.** Pair the target with a check and a baseline, or it is decoration. Report the number you reached even when it missed: a 900ms result against an 800ms target is a real result, and hiding it is how targets become fiction.

## Assembled with 00

```
Objective: Cut cold start from 4.2s to 800ms so that the first reply lands while the user types.
Done when: p50 under 800ms over 5 runs in bench.json.
Check: node bench.mjs --runs 5.
Target: 800ms, baseline 4200ms.
If you think 800ms is impossible, name the three things that would have to change, then do the first one.
```
