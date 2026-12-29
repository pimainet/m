import assert from 'node:assert/strict';
import { it } from 'node:test';
import { makeProblem, nextState } from '../public/js/generator.js';

it('đáp án khớp quy luật trên nhiều đề', () => {
  for (let n = 0; n < 4000; n++) {
    const p = makeProblem(n % 4);
    const answer = p.answer.split(' ')[0];
    if (p.level === 3) {
      const all = [...p.seq, answer].map(Number);
      const steps = all.slice(1).map((v, i) => v - all[i]);
      assert.ok(steps.every((s, i) => i === 0 || s === steps[i - 1] + 1), p.seq.join());
    } else {
      const size = [2, 3, 3][p.level];
      [...p.seq, answer].forEach((x, i, all) => i >= size && assert.equal(x, all[i - size]));
      assert.equal(new Set(p.seq).size, p.level === 2 ? 3 : 2);
    }
    assert.ok(!p.twist.includes(`${p.answer} vào`), p.twist);
  }
});

it('chỉ lên mức khi vững qua nhiều ngày', () => {
  let s = { level: 0, history: [], helps: 0 };
  for (let i = 0; i < 3; i++) s = nextState(s, true, 'T2');
  assert.equal(s.level, 0);
  assert.equal(nextState(s, true, 'T3').level, 1);
});
