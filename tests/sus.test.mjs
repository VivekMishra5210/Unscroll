import { test } from 'node:test';
import assert from 'node:assert/strict';
import { susScore, scoresFromCsv } from '../scripts/sus.mjs';

test('SUS scoring follows Brooke 1986', () => {
  assert.equal(susScore([5, 1, 5, 1, 5, 1, 5, 1, 5, 1]), 100);
  assert.equal(susScore([1, 5, 1, 5, 1, 5, 1, 5, 1, 5]), 0);
  assert.equal(susScore([3, 3, 3, 3, 3, 3, 3, 3, 3, 3]), 50);
  assert.equal(susScore([4, 2, 4, 2, 4, 2, 4, 2, 4, 2]), 75);
});

test('SUS rejects bad answers', () => {
  assert.throws(() => susScore([3, 3, 3]));
  assert.throws(() => susScore([0, 3, 3, 3, 3, 3, 3, 3, 3, 3]));
});

test('SUS reads the tester form CSV by column name', () => {
  const head = ['Timestamp', 'Tester code', ...Array.from({ length: 10 }, (_, i) => `SUS ${i + 1}: item`)];
  const csv = [head, ['x', 'T1', '5', '1', '5', '1', '5', '1', '5', '1', '5', '1'], ['x', 'T2', '3', '3', '3', '3', '3', '3', '3', '3', '3', '3']].map((r) => r.join(',')).join('\n');
  assert.deepEqual(scoresFromCsv(csv), [{ tester: 'T1', score: 100 }, { tester: 'T2', score: 50 }]);
});
