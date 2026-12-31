import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { makeRewards, exampleRules } from './rewards.mjs';

const DAY = 86_400_000;
function setup() {
  let t = Date.parse('2026-01-01T06:00:00Z');
  const r = makeRewards(new DatabaseSync(':memory:'), exampleRules, () => t);
  const play = (user, score = 200, ms = 30_000) => { const run = r.startRun(user, 'beans'); t += ms; return [r.finishRun(user, run.id, score), run]; };
  return { r, play, skip: (ms) => { t += ms; } };
}

test('a fair run earns one stamp, and only one a day', () => {
  const { play, skip } = setup();
  assert.deepEqual(play('a')[0], { ok: true, stamped: true, stamps: 1, won: [] });
  assert.equal(play('a')[0].stamped, false);
  skip(DAY); assert.equal(play('a')[0].stamps, 2);
});
test('the day changes at local midnight, not UTC', () => {
  const { play, skip } = setup();            // 11:30 in India
  play('a'); skip(12.6 * 3_600_000);         // past 00:00 in India, still the same UTC day
  assert.equal(play('a')[0].stamped, true);
});
test('a run cannot be reused, borrowed or invented', () => {
  const { r, play } = setup();
  const [, run] = play('a');
  assert.equal(r.finishRun('a', run.id, 200).why, 'already used');
  const other = r.startRun('a', 'beans');
  assert.equal(r.finishRun('b', other.id, 200).why, 'unknown run');
  assert.equal(r.finishRun('a', 'made-up', 200).why, 'unknown run');
  assert.equal(r.startRun('a', 'constructor').why, 'unknown game');
});
test('impossible results are rejected', () => {
  const { play } = setup();
  assert.equal(play('a', 200, 1_000)[0].why, 'not possible');
  assert.equal(play('a', 999_999)[0].why, 'not possible');
  assert.equal(play('a', 200, DAY)[0].why, 'not possible');
  for (const bad of [NaN, -1, 1.5, '200', null, Infinity]) assert.equal(play('a', bad)[0].why, 'bad result');
  assert.equal(play('a', 5)[0].stamped, false);
});
test('a milestone pays once and its code works once, for its owner', () => {
  const { r, play, skip } = setup(); const won = [];
  for (let i = 0; i < 8; i++) { won.push(...play('a')[0].won); skip(DAY); }
  assert.equal(won.length, 1);
  assert.equal(r.redeem('b', won[0].code, 'o1').ok, false);
  assert.equal(r.redeem('a', won[0].code, 'o1').ok, true);
  assert.equal(r.redeem('a', won[0].code, 'o1').ok, true);
  assert.equal(r.redeem('a', won[0].code, 'o2').ok, false);
});
