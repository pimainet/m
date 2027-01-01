import assert from 'node:assert/strict';
import { it } from 'node:test';
import { childLevel } from '../server/level.js';

const runs = (...v) => v.map((support_level) => ({ support_level }));
const solo = 'independent';

it('mỗi bé một mức: theo tuổi, rồi theo cách bé làm', () => {
  assert.equal(childLevel('6-8', []), 1);
  assert.equal(childLevel('9-10', []), 2);
  assert.equal(childLevel('6-8', runs(solo, solo, solo, solo)), 2);
  assert.equal(childLevel('6-8', runs(solo, solo, solo, 'guided', solo)), 1);
  assert.equal(childLevel('9-10', runs('guided', 'guided')), 1);
});
