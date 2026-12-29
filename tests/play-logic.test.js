import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { mountGameEngine } from '../public/js/engines/index.js';
import { stableShuffle } from '../public/js/engines/shuffle.js';
import { resolveContent } from '../public/js/variant.js';
import { ALL_EXERCISES } from '../server/seed/index.js';
import { GAME_TYPES } from '../server/seed/taxonomy.js';

const engineOf = new Map(GAME_TYPES.map((g) => [g.id, g.engine]));
const run = (engine, data, state, answer) =>
  mountGameEngine(engine, data, state, { onStateChange() {} }).evaluate(answer, [{ answer: 'x', reason: 'y' }]);

describe('Logic phía người chơi', () => {
  it('mọi biến thể hiển thị được và không mượn lời giải của bài gốc', () => {
    for (const ex of ALL_EXERCISES) {
      const engine = engineOf.get(ex.gameTypeId);
      for (const v of ex.variants || []) {
        const c = resolveContent(ex, engine, v.id);
        assert.ok(c.question && c.explanation, v.id);
        assert.ok(!c.explanation.includes('undefined'), v.id);
        if (!v.explanation) assert.notEqual(c.explanation, ex.explanation, v.id);
        assert.ok(mountGameEngine(engine, c.displayData, {}, {}).html, v.id);
      }
    }
  });

  it('xếp sai một món không được khen là đúng', () => {
    const data = { items: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }], baskets: [] };
    const r = run('group_sort', data, { mapping: { a: '1', b: '1' } }, { mapping: { a: '1', b: '2' } });
    assert.equal(r.match, 'needs_support');
  });

  it('chọn thiếu thẻ không được tính là đạt', () => {
    const r = run('multi_classify', { tags: [] }, { pickedTags: ['a'] }, { tagIds: ['a', 'b'] });
    assert.equal(r.match, 'needs_support');
  });

  it('xáo đáp án cố định và không làm mất lựa chọn', () => {
    const list = ['A', 'B', 'C', 'D'].map((id) => ({ id }));
    assert.deepEqual(stableShuffle(list), stableShuffle(list));
    assert.deepEqual(stableShuffle(list).map((o) => o.id).sort(), ['A', 'B', 'C', 'D']);
  });
});
