#!/usr/bin/env node
// A program that checks your prompt. That is the point of the repo: something
// other than the model decides whether the work is acceptable.
//
//   node scripts/lint-prompt.mjs                  lints prompts/*.md
//   node scripts/lint-prompt.mjs path [path...]   files or directories
//   node scripts/lint-prompt.mjs --json           machine output
//   node scripts/lint-prompt.mjs --strict         warnings fail too
//
// Exit codes: 0 clean, 1 errors (or warnings with --strict), 2 usage error.

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const NEGATION = /\b(do not|don't|dont|never|avoid|without)\b/i;

function negated(line, index) {
  return NEGATION.test(line.slice(0, index));
}

const RULES = [
  {
    id: 'AP001', level: 'error', title: 'expert persona opener',
    hint: 'Name the method and the check instead. "You are an expert X" changes vocabulary, not method.',
    check(lines) {
      const out = [];
      lines.forEach((line, i) => {
        const m = /^(?:you are|you're|act as)\b.*\b(expert|senior|world[- ]class|genius|professional|veteran|guru)\b/i.exec(line);
        if (m && !negated(line, m.index)) out.push({ line: i + 1, message: 'opens with an expert persona' });
      });
      return out;
    },
  },
  {
    id: 'AP002', level: 'error', title: 'self-grading',
    hint: 'Use a program, a fresh session, or a rubric written before the ask. The author cannot be the judge.',
    check(lines) {
      const out = [];
      lines.forEach((line, i) => {
        const m = /\b(grade|rate|score|judge|evaluate|assess|review)\b[^.\n]{0,30}\b(your own|yourself|its own|itself)\b/i.exec(line);
        if (m && !negated(line, m.index)) out.push({ line: i + 1, message: 'asks the model to judge its own work' });
      });
      return out;
    },
  },
  {
    id: 'AP003', level: 'warn', title: 'noun deliverable',
    hint: 'Say what the thing is for: "so that ...". A noun hides the outcome and the fields that could help.',
    check(lines) {
      const out = [];
      lines.forEach((line, i) => {
        const m = /^(?:objective:\s*)?(?:write|create|make|draft|build|produce)\b[^.\n]{0,40}\b(?:a|an)\s+\w+/i.exec(line);
        if (m && !/\b(so that|that helps|which helps|in order to)\b/i.test(line) && !negated(line, m.index)) {
          out.push({ line: i + 1, message: 'asks for a noun with no stated purpose' });
        }
      });
      return out;
    },
  },
  {
    id: 'AP004', level: 'error', title: 'no definition of done',
    hint: 'Add "Done when:" with a condition a check can see, before you ask for the work.',
    doc(doc) {
      return /(done when|definition of done|passes when|pass when|acceptance criteria)/i.test(doc)
        ? [] : [{ line: 0, message: 'no definition of done anywhere in the prompt' }];
    },
  },
  {
    id: 'AP005', level: 'error', title: 'no external check',
    hint: 'Name the test, script, measurement, fresh reviewer or rubric that will decide. If you cannot name one, shrink the claim.',
    doc(doc) {
      return /(test|check|lint|script|grader|rubric|reviewer|command|measure|diff|verify)/i.test(doc)
        ? [] : [{ line: 0, message: 'no external check named' }];
    },
  },
  {
    id: 'AP006', level: 'warn', title: 'vague improvement',
    hint: 'Name the dimensions that matter, or ask which three matter most and why.',
    check(lines) {
      const out = [];
      lines.forEach((line, i) => {
        const m = /\bmake (?:it|this|them)\b[^.\n]{0,20}\b(?:better|nicer|prettier|cleaner|amazing|pop|great)\b/i.exec(line);
        if (m && !negated(line, m.index)) out.push({ line: i + 1, message: 'asks for an unspecified improvement' });
      });
      return out;
    },
  },
  {
    id: 'AP007', level: 'warn', title: 'no target or budget',
    hint: 'Give a number: a target, a baseline, a ceiling or a time budget. An unreasonable target is a forcing function.',
    doc(doc) {
      return /(\d+\s*(ms|s|sec|secs|seconds|min|mins|minutes|%|x|k|tokens|words|lines|files|runs|days)|\btarget\b|\bbudget\b|\bceiling\b|\bbaseline\b)/i.test(doc)
        ? [] : [{ line: 0, message: 'no target, baseline or budget' }];
    },
  },
  {
    id: 'AP008', level: 'warn', title: 'biggest gap framing',
    hint: 'Ask where you add the most, given what you can actually do, instead of where the biggest gap is.',
    check(lines) {
      const out = [];
      lines.forEach((line, i) => {
        const m = /\b(?:biggest|largest)\s+(?:gap|opportunity)\b/i.exec(line);
        if (m && !negated(line, m.index)) out.push({ line: i + 1, message: 'asks for the biggest gap' });
      });
      return out;
    },
  },
];

export function lint(text) {
  const lines = String(text).split(/\r?\n/);
  const findings = [];
  for (const rule of RULES) {
    const hits = rule.doc ? rule.doc(text) : rule.check(lines, text);
    for (const hit of hits) {
      findings.push({ rule: rule.id, level: rule.level, line: hit.line, message: hit.message, hint: rule.hint });
    }
  }
  return findings;
}

function expand(paths) {
  const files = [];
  for (const path of paths) {
    if (statSync(path).isDirectory()) {
      for (const name of readdirSync(path).sort()) if (name.endsWith('.md')) files.push(join(path, name));
    } else files.push(path);
  }
  return files;
}

function main(argv) {
  const json = argv.includes('--json');
  const strict = argv.includes('--strict');
  const paths = argv.filter((a) => !a.startsWith('--'));
  let files;
  try {
    files = expand(paths.length > 0 ? paths : ['prompts']);
  } catch (err) {
    process.stderr.write('cannot read ' + (paths.join(' ') || 'prompts') + ': ' + err.message + '\n');
    return 2;
  }
  const report = [];
  let errors = 0;
  let warnings = 0;
  for (const file of files) {
    const findings = lint(readFileSync(file, 'utf8'));
    errors += findings.filter((f) => f.level === 'error').length;
    warnings += findings.filter((f) => f.level === 'warn').length;
    report.push({ path: file, findings });
  }
  if (json) {
    process.stdout.write(JSON.stringify({ files: report, errors, warnings }, null, 2) + '\n');
  } else {
    for (const { path, findings } of report) {
      if (findings.length === 0) { process.stdout.write(path + '  ok\n'); continue; }
      process.stdout.write(path + '\n');
      for (const f of findings) {
        process.stdout.write('  ' + f.rule + ' ' + f.level + (f.line > 0 ? ':' + f.line : '') + '  ' + f.message + '\n      ' + f.hint + '\n');
      }
    }
    process.stdout.write('\n' + files.length + ' files, ' + errors + ' errors, ' + warnings + ' warnings\n');
  }
  if (errors > 0) return 1;
  if (strict && warnings > 0) return 1;
  return 0;
}

if (import.meta.url === 'file://' + process.argv[1]) {
  process.exit(main(process.argv.slice(2)));
}
