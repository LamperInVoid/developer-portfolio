import test from 'node:test';
import assert from 'node:assert/strict';
import { activityGrid, fraction, manualProvider, milestoneProgress, usernameOf } from '../../src/lib/leetcode.ts';

test('manual provider validates identity, dates and aggregate counts', () => {
  const data = { username: 'fixture-user', capturedOn: '2026-01-09', solved: 5,
    difficulty: { easy: { solved: 3, available: 10 }, hard: { solved: 2, available: 1 } },
    activity: { '2026-01-08': 0, '2026-01-09': 4, '2026-02-30': 9 } };
  const provider = manualProvider(JSON.stringify(data));
  const result = provider.read('Fixture-User');
  assert.equal(result?.solved, 5);
  assert.equal(result?.breakdown[1].available, undefined);
  assert.deepEqual(result?.activity.map(row => row.total), [0, 4]);
  assert.equal(provider.read('another-user'), undefined);
  assert.equal(manualProvider('{invalid').read('fixture-user'), undefined);
  assert.equal(manualProvider('{}').read('fixture-user'), undefined);
  assert.equal(usernameOf('bad/url'), undefined);
  assert.equal(activityGrid(result!.activity, '2026-01-09').at(-1)?.total, 4);
  assert.equal(activityGrid(result!.activity, '2026-01-09').at(-3)?.total, undefined);
});

test('progress omits unknown denominators and uses genuine milestones', () => {
  assert.equal(fraction(5), undefined);
  assert.equal(fraction(5, 4), undefined);
  assert.equal(fraction(5, 10), 0.5);
  assert.deepEqual(milestoneProgress(50), { completed: [25, 50], next: 100 });
});