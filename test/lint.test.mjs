import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { lint } from '../scripts/lint-prompt.mjs';

const read = (name) => readFileSync(new URL('./fixtures/' + name, import.meta.url), 'utf8');
const ids = (text) => lint(text).map((f) => f.rule);
const run = (args) => spawnSync(process.execPath, ['scripts/lint-prompt.mjs', ...args], { encoding: 'utf8' });

test('a prompt that names the outcome, the check and the target passes clean', () => {
  assert.deepEqual(lint(read('good.md')), []);
});

test('an expert persona opener is an error', () => {
  const found = lint(read('persona.md')).filter((f) => f.rule === 'AP001');
  assert.equal(found.length, 1);
  assert.equal(found[0].level, 'error');
});

test('asking the model to grade itself is an error, and a negated instruction is not', () => {
  assert.ok(ids(read('selfgrade.md')).includes('AP002'));
  assert.ok(!ids(read('selfgrade-negated.md')).includes('AP002'));
});

test('a noun deliverable warns, and the same ask with a purpose does not', () => {
  assert.ok(ids(read('noun.md')).includes('AP003'));
  assert.ok(!ids(read('noun-ok.md')).includes('AP003'));
});

test('a prompt with no definition of done is an error', () => {
  const found = lint(read('no-done.md')).filter((f) => f.rule === 'AP004');
  assert.equal(found.length, 1);
  assert.equal(found[0].level, 'error');
});

test('vague improvement language warns', () => {
  assert.ok(ids(read('vague.md')).includes('AP006'));
});

test('the biggest-gap framing warns', () => {
  assert.ok(ids(read('gap.md')).includes('AP008'));
});

test('the cli exits 1 on an error, 0 on a clean prompt, and --strict fails on warnings', () => {
  assert.equal(run(['test/fixtures/selfgrade.md']).status, 1);
  assert.equal(run(['test/fixtures/good.md']).status, 0);
  assert.equal(run(['test/fixtures/noun.md']).status, 0);
  assert.equal(run(['test/fixtures/noun.md', '--strict']).status, 1);
});

test('json output carries findings and counts', () => {
  const parsed = JSON.parse(run(['test/fixtures/persona.md', '--json']).stdout);
  assert.equal(parsed.errors, 1);
  assert.equal(parsed.files[0].findings[0].rule, 'AP001');
});

test('every prompt in this repo passes with no errors', () => {
  const dir = new URL('../prompts/', import.meta.url);
  for (const name of readdirSync(dir).filter((n) => n.endsWith('.md')).sort()) {
    const errors = lint(readFileSync(new URL(name, dir), 'utf8')).filter((f) => f.level === 'error');
    assert.deepEqual(errors, [], name + ' has errors');
  }
});
