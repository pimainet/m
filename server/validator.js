const VALID_AGE_GROUPS = new Set(['3-4', '4-5', '6-8', '9-10']);
const VALID_STATUSES = new Set(['draft', 'pending_review', 'approved', 'deprecated']);

export function validateExercise(ex, { gameTypesById, templatesById } = {}) {
  const errors = [];
  const reqStr = (field, label = field) => {
    if (typeof ex[field] !== 'string' || ex[field].trim().length === 0) {
      errors.push(`Thiếu hoặc rỗng trường bắt buộc: ${label}`);
    }
  };

  reqStr('id', 'Mã định danh (id)');
  reqStr('competencyId', 'competencyId');
  reqStr('gameTypeId', 'gameTypeId');
  reqStr('templateId', 'templateId');
  reqStr('title', 'Tiêu đề');
  reqStr('thinkingGoal', 'Mục tiêu tư duy');
  reqStr('question', 'Câu hỏi');
  reqStr('explanation', 'Giải thích');
  reqStr('contentVersion', 'Phiên bản nội dung');

  if (!VALID_AGE_GROUPS.has(ex.ageGroup)) {
    errors.push(`Nhóm tuổi không hợp lệ: ${ex.ageGroup}`);
  }
  if (![1, 2, 3].includes(Number(ex.difficulty))) {
    errors.push(`Độ khó phải là 1, 2 hoặc 3 (nhận: ${ex.difficulty})`);
  }
  if (!VALID_STATUSES.has(ex.reviewStatus || 'draft')) {
    errors.push(`Trạng thái kiểm duyệt không hợp lệ: ${ex.reviewStatus}`);
  }

  if (gameTypesById && !gameTypesById.has(ex.gameTypeId)) {
    errors.push(`gameTypeId không tồn tại: ${ex.gameTypeId}`);
  }
  if (gameTypesById && gameTypesById.has(ex.gameTypeId)) {
    const gt = gameTypesById.get(ex.gameTypeId);
    if (gt.competencyId && gt.competencyId !== ex.competencyId) {
      errors.push(`competencyId (${ex.competencyId}) không khớp với gameTypeId (${ex.gameTypeId})`);
    }
  }
  if (templatesById && !templatesById.has(ex.templateId)) {
    errors.push(`templateId không tồn tại: ${ex.templateId}`);
  }
  if (templatesById && templatesById.has(ex.templateId)) {
    const tpl = templatesById.get(ex.templateId);
    if (tpl.gameTypeId && tpl.gameTypeId !== ex.gameTypeId) {
      errors.push(`templateId (${ex.templateId}) không thuộc gameTypeId (${ex.gameTypeId})`);
    }
  }

  if (!ex.displayData || typeof ex.displayData !== 'object') {
    errors.push('displayData phải là đối tượng JSON hợp lệ');
  }
  if (ex.answer === undefined || ex.answer === null || (typeof ex.answer === 'object' && Object.keys(ex.answer).length === 0)) {
    errors.push('Thiếu đáp án (answer)');
  }

  if (!Array.isArray(ex.acceptableAlternatives)) {
    errors.push('acceptableAlternatives phải là mảng');
  }
  if (!Array.isArray(ex.hints) || ex.hints.length < 3) {
    errors.push('Cần tối thiểu 3 mức gợi ý (hints)');
  } else {
    ex.hints.forEach((h, i) => {
      if (typeof h === 'string') {
        if (!h.trim()) errors.push(`Gợi ý mức ${i + 1} bị rỗng`);
      } else if (!h || typeof h.text !== 'string' || !h.text.trim()) {
        errors.push(`Gợi ý mức ${i + 1} thiếu nội dung text`);
      }
    });
  }

  if (!ex.parentGuide || typeof ex.parentGuide !== 'object') {
    errors.push('parentGuide phải là đối tượng');
  } else {
    if (!ex.parentGuide.setup || !String(ex.parentGuide.setup).trim()) {
      errors.push('parentGuide.setup không được rỗng');
    }
    if (!ex.parentGuide.householdTip || !String(ex.parentGuide.householdTip).trim()) {
      errors.push('parentGuide.householdTip không được rỗng');
    }
  }

  if (!Array.isArray(ex.extensionQuestions) || ex.extensionQuestions.length < 1) {
    errors.push('Cần ít nhất 1 câu hỏi mở rộng (extensionQuestions)');
  }
  if (!Array.isArray(ex.observationCriteria) || ex.observationCriteria.length < 2) {
    errors.push('Cần ít nhất 2 tiêu chí quan sát (observationCriteria)');
  }

  // Engine-specific answer consistency checks
  if (ex.displayData && typeof ex.displayData === 'object' && ex.answer && typeof ex.answer === 'object') {
    const d = ex.displayData;
    const a = ex.answer;
    if (Array.isArray(d.options) && a.optionId !== undefined) {
      const optIds = new Set(d.options.map((o) => o.id));
      if (!optIds.has(a.optionId)) {
        errors.push(`answer.optionId (${a.optionId}) không nằm trong displayData.options`);
      }
    }
    if (Array.isArray(d.sequence) && a.index !== undefined) {
      if (!Number.isInteger(a.index) || a.index < 0 || a.index >= d.sequence.length) {
        errors.push(`answer.index (${a.index}) nằm ngoài phạm vi displayData.sequence (0..${d.sequence.length - 1})`);
      }
    }
    if (Array.isArray(d.items) && Array.isArray(d.baskets) && a.mapping && typeof a.mapping === 'object') {
      const itemIds = new Set(d.items.map((x) => x.id));
      const basketIds = new Set(d.baskets.map((b) => b.id));
      for (const [itemId, basketId] of Object.entries(a.mapping)) {
        if (!itemIds.has(itemId)) errors.push(`answer.mapping chứa itemId lạ: ${itemId}`);
        if (!basketIds.has(basketId)) errors.push(`answer.mapping chứa basketId lạ: ${basketId}`);
      }
      if (Object.keys(a.mapping).length !== d.items.length) {
        errors.push(`answer.mapping thiếu đồ vật (có ${Object.keys(a.mapping).length}/${d.items.length})`);
      }
    }
    if (d.grid && a.path && Array.isArray(a.path)) {
      const { rows, cols, walls = [] } = d.grid;
      const wallSet = new Set(walls.map(([r, c]) => `${r},${c}`));
      if (a.path.length < 2) {
        errors.push('Đường đi mẫu quá ngắn');
      } else {
        for (let i = 0; i < a.path.length; i++) {
          const [r, c] = a.path[i];
          if (r < 0 || r >= rows || c < 0 || c >= cols) {
            errors.push(`Bước đi [${r},${c}] vượt ngoài lưới ${rows}x${cols}`);
          }
          if (wallSet.has(`${r},${c}`)) {
            errors.push(`Đường đi mẫu đi xuyên qua tường tại [${r},${c}]`);
          }
          if (i > 0) {
            const [pr, pc] = a.path[i - 1];
            const dist = Math.abs(r - pr) + Math.abs(c - pc);
            if (dist !== 1) {
              errors.push(`Hai bước liên tiếp [${pr},${pc}] -> [${r},${c}] không kề nhau`);
            }
          }
        }
        const [sr, sc] = a.path[0];
        const [er, ec] = a.path[a.path.length - 1];
        if (d.grid.start && (sr !== d.grid.start[0] || sc !== d.grid.start[1])) {
          errors.push('Đường đi mẫu không bắt đầu từ start');
        }
        if (d.grid.goal && (er !== d.grid.goal[0] || ec !== d.grid.goal[1])) {
          errors.push('Đường đi mẫu không kết thúc tại goal');
        }
      }
    }
    if (d.switchRules && Array.isArray(d.switchRules) && a.round1 && a.round2) {
      const itemIds = new Set((d.items || []).map((x) => x.id));
      for (const itemId of itemIds) {
        if (!a.round1[itemId] || !a.round2[itemId]) {
          errors.push(`Đáp án đổi luật thiếu đồ vật ${itemId}`);
        }
      }
    }
  }

  return errors;
}

export function bumpVersion(currentVersion, level = 'minor') {
  const parts = String(currentVersion || '1.0').split('.').map((n) => parseInt(n, 10) || 0);
  const major = parts[0] || 1;
  const minor = parts[1] || 0;
  if (level === 'major') return `${major + 1}.0`;
  return `${major}.${minor + 1}`;
}
