Objective: Reduce cold start on the local endpoint from 4.2s to 800ms so that a first reply lands while the user is still typing.
Done when: five consecutive runs report p50 under 800ms in bench.json.
Check: node bench.mjs --runs 5, read p50 from the output.
Target: 800ms, baseline 4200ms.
