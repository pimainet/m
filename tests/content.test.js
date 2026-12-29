import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ALL_EXERCISES } from '../server/seed/index.js';
import { COMPETENCIES, GAME_TYPES, TEMPLATES } from '../server/seed/taxonomy.js';
import { validateExercise } from '../server/validator.js';

describe('Ngân hàng bài tập MVP', () => {
  const gtMap = new Map(GAME_TYPES.map((g) => [g.id, g]));
  const tplMap = new Map(TEMPLATES.map((t) => [t.id, t]));

  it('có đủ 3 nhóm năng lực, 18 dạng trò chơi và tối thiểu 36 mẫu gốc', () => {
    assert.equal(COMPETENCIES.length, 3);
    assert.equal(GAME_TYPES.length, 18);
    assert.ok(TEMPLATES.length >= 36);

    for (const comp of COMPETENCIES) {
      const count = GAME_TYPES.filter((g) => g.competencyId === comp.id).length;
      assert.equal(count, 6, `Nhóm ${comp.id} phải có đúng 6 dạng trò chơi`);
    }
    for (const gt of GAME_TYPES) {
      const tplCount = TEMPLATES.filter((t) => t.gameTypeId === gt.id).length;
      assert.ok(tplCount >= 2, `Dạng ${gt.id} phải có ít nhất 2 mẫu gốc`);
    }
  });

  it('có tối thiểu 90 bài tập đã kiểm duyệt và mỗi dạng có ít nhất 5 bài', () => {
    assert.ok(ALL_EXERCISES.length >= 90, `Tổng bài phải >= 90, thực tế ${ALL_EXERCISES.length}`);
    for (const gt of GAME_TYPES) {
      const list = ALL_EXERCISES.filter((e) => e.gameTypeId === gt.id);
      assert.ok(list.length >= 5, `Dạng ${gt.id} có ${list.length}/5 bài`);
    }
  });

  it('mọi bài tập đều hợp lệ cả 15 trường bắt buộc, không trùng mã và đúng logic đáp án', () => {
    const seen = new Set();
    for (const ex of ALL_EXERCISES) {
      assert.ok(!seen.has(ex.id), `Trùng mã định danh: ${ex.id}`);
      seen.add(ex.id);
      const errors = validateExercise(ex, { gameTypesById: gtMap, templatesById: tplMap });
      assert.deepEqual(errors, [], `Bài ${ex.id} còn lỗi: ${errors.join('; ')}`);
      assert.equal(ex.reviewStatus, 'approved');
      assert.ok(Array.isArray(ex.variants) && ex.variants.length >= 2, `Bài ${ex.id} cần ít nhất 2 biến thể`);
    }
  });

  it('mọi biến thể có displayData & answer đều nhất quán logic (lưới đường đi, optionId, giỏ)', () => {
    for (const ex of ALL_EXERCISES) {
      for (const v of ex.variants || []) {
        const merged = {
          ...ex,
          id: v.id,
          question: v.question || ex.question,
          displayData: v.displayData || ex.displayData,
          answer: v.answer || ex.answer,
          hints: v.hints || ex.hints,
          explanation: v.explanation || ex.explanation,
        };
        const errors = validateExercise(merged, { gameTypesById: gtMap, templatesById: tplMap });
        assert.deepEqual(errors, [], `Biến thể ${v.id} lỗi: ${errors.join('; ')}`);
      }
    }
  });
});
