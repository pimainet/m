import { escapeHtml, renderTokenVisual } from '../icons.js';
import { letter, stableShuffle } from './shuffle.js';

export function renderReasoningEngine(engine, data, state, { onStateChange }) {
  if (engine === 'clue_deduce') return renderClueDeduce(data, state, onStateChange);
  if (engine === 'path_plan') return renderPathPlan(data, state, onStateChange);
  if (engine === 'scenario_choice') return renderScenarioChoice(data, state, onStateChange);
  if (engine === 'predict_event') return renderPredictEvent(data, state, onStateChange);
  if (engine === 'constraint_solve') return renderConstraintSolve(data, state, onStateChange);
  if (engine === 'multi_solution') return renderMultiSolution(data, state, onStateChange);
  return `<div class="empty-state">Chưa hỗ trợ dạng trò chơi: ${escapeHtml(engine)}</div>`;
}

function renderClueDeduce(data, state, onStateChange) {
  const clues = data.clues || [];
  const opts = stableShuffle(data.options || []);
  const selected = state.selectedOptionId || null;
  const eliminated = new Set(state.eliminated || []);

  const html = `
    <div class="clue-list">
      ${clues
        .map(
          (c, i) => `
          <div class="clue-item">
            <span class="clue-num">${i + 1}</span>
            <span>${escapeHtml(c)}</span>
          </div>`
        )
        .join('')}
    </div>
    <p class="tiny muted" style="text-align:center;margin:0 0 8px">Mẹo: chạm "Gạch bỏ" nếu con chắc chắn món đó sai, rồi chạm chọn đáp án đúng!</p>
    <div class="options-grid">
      ${opts
        .map((o, i) => {
          const isElim = eliminated.has(o.id);
          return `
            <div style="display:flex;flex-direction:column;gap:4px">
              <button type="button" class="option-card ${selected === o.id ? 'selected' : ''} ${isElim ? 'eliminated' : ''}" data-opt="${escapeHtml(o.id)}" style="flex:1">
                ${o.shape ? renderTokenVisual({ shape: o.shape, color: o.color, label: o.label }) : `<span class="option-key">${letter(i)}</span>`}
                <span>${escapeHtml(o.label)}</span>
                ${o.detail ? `<span class="tiny muted">${escapeHtml(o.detail)}</span>` : ''}
              </button>
              <button type="button" class="btn-chip" data-elim="${escapeHtml(o.id)}" style="font-size:0.72rem;padding:3px 8px">
                ${isElim ? 'Khôi phục' : 'Gạch bỏ'}
              </button>
            </div>`;
        })
        .join('')}
    </div>
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.opt;
          const nextElim = new Set(eliminated);
          nextElim.delete(id);
          onStateChange({ ...state, selectedOptionId: id, eliminated: [...nextElim] });
        });
      });
      root.querySelectorAll('[data-elim]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.elim;
          const nextElim = new Set(eliminated);
          let nextSel = selected;
          if (nextElim.has(id)) nextElim.delete(id);
          else {
            nextElim.add(id);
            if (nextSel === id) nextSel = null;
          }
          onStateChange({ ...state, selectedOptionId: nextSel, eliminated: [...nextElim] });
        });
      });
    },
    evaluate(answer) {
      if (!state.selectedOptionId) return { ready: false, message: 'Con chọn 1 đáp án sau khi đọc manh mối nhé!' };
      if (state.selectedOptionId === answer.optionId) {
        return { ready: true, match: 'primary', title: 'Suy luận chuẩn xác như thám tử nhí!', detail: 'Con nói lại xem manh mối nào giúp con tìm ra đáp án nhé!' };
      }
      return { ready: true, match: 'needs_support', title: 'Kiểm tra lại từng manh mối nhé!', detail: 'Thử đọc manh mối 1 → 2 → 3 rồi gạch bỏ những đáp án không khớp nha.' };
    },
    getResponse() {
      return { selectedOptionId: state.selectedOptionId || null, eliminated: [...eliminated] };
    },
  };
}

function renderPathPlan(data, state, onStateChange) {
  const g = data.grid || { rows: 4, cols: 4, start: [0, 0], goal: [3, 3], walls: [] };
  const wallSet = new Set((g.walls || []).map(([r, c]) => `${r},${c}`));
  const path = Array.isArray(state.path) && state.path.length > 0 ? state.path : [g.start];
  const pathSet = new Set(path.map(([r, c]) => `${r},${c}`));
  const [curR, curC] = path[path.length - 1];
  const hasWaypoint = Array.isArray(g.waypoint);
  const visitedWaypoint = !hasWaypoint || pathSet.has(`${g.waypoint[0]},${g.waypoint[1]}`);
  const reachedGoal = curR === g.goal[0] && curC === g.goal[1];
  const steps = path.length - 1;

  const cells = [];
  for (let r = 0; r < g.rows; r++) {
    for (let c = 0; c < g.cols; c++) {
      const key = `${r},${c}`;
      const isStart = r === g.start[0] && c === g.start[1];
      const isGoal = r === g.goal[0] && c === g.goal[1];
      const isWp = hasWaypoint && r === g.waypoint[0] && c === g.waypoint[1];
      const isWall = wallSet.has(key);
      const isPath = pathSet.has(key);
      const isCur = r === curR && c === curC;

      let cls = 'maze-cell';
      if (isWall) cls += ' wall';
      else if (isStart) cls += ' start';
      else if (isGoal) cls += ' goal';
      else if (isWp) cls += ' waypoint';
      else if (isPath) cls += ' path';
      if (isCur) cls += ' current';

      let label = '';
      if (isWall) label = '🚧';
      else if (isStart) label = `🚩<br>${escapeHtml(g.startLabel || 'Bắt đầu')}`;
      else if (isGoal) label = `⭐<br>${escapeHtml(g.goalLabel || 'Đích')}`;
      else if (isWp) label = `${visitedWaypoint ? '✅' : '🔑'}<br>${escapeHtml(g.waypointLabel || 'Trạm')}`;
      else if (isPath) {
        const idx = path.findIndex(([pr, pc]) => pr === r && pc === c);
        label = `${idx}`;
      }

      cells.push(`<button type="button" class="${cls}" data-cell="${r},${c}" ${isWall ? 'disabled' : ''}>${label}</button>`);
    }
  }

  const html = `
    <div class="row-between small" style="margin-bottom:10px">
      <span>Số bước: <strong>${steps}</strong>${g.maxSteps ? ` / tối đa ${g.maxSteps}` : ''}</span>
      ${hasWaypoint ? `<span class="badge ${visitedWaypoint ? 'badge-ok' : 'badge-warn'}">${visitedWaypoint ? '✓ Đã ghé ' + escapeHtml(g.waypointLabel || 'trạm') : 'Cần ghé ' + escapeHtml(g.waypointLabel || 'trạm')}</span>` : ''}
    </div>
    <div class="maze-grid" style="grid-template-columns:repeat(${g.cols}, 1fr)">
      ${cells.join('')}
    </div>
    <div class="row" style="justify-content:center;gap:8px">
      <button type="button" class="btn btn-secondary btn-sm" data-undo="1" ${path.length <= 1 ? 'disabled' : ''}>Lùi 1 bước</button>
      <button type="button" class="btn btn-secondary btn-sm" data-reset="1" ${path.length <= 1 ? 'disabled' : ''}>Đi lại từ đầu</button>
    </div>
    ${reachedGoal && visitedWaypoint ? `<p class="small" style="text-align:center;color:var(--ok);font-weight:700;margin-top:8px">Đã chạm tới đích! Bấm "Kiểm tra" bên dưới nhé!</p>` : ''}
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-cell]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [r, c] = btn.dataset.cell.split(',').map(Number);
          if (wallSet.has(`${r},${c}`)) return;
          // If user clicks previous cell, undo cleanly
          if (path.length >= 2) {
            const [pr, pc] = path[path.length - 2];
            if (pr === r && pc === c) {
              onStateChange({ ...state, path: path.slice(0, -1) });
              return;
            }
          }
          const dist = Math.abs(r - curR) + Math.abs(c - curC);
          if (dist !== 1) return; // must move orthogonally 1 step
          if (g.maxSteps && steps >= g.maxSteps) return;
          onStateChange({ ...state, path: [...path, [r, c]] });
        });
      });
      const undo = root.querySelector('[data-undo]');
      if (undo) undo.addEventListener('click', () => onStateChange({ ...state, path: path.slice(0, -1) }));
      const reset = root.querySelector('[data-reset]');
      if (reset) reset.addEventListener('click', () => onStateChange({ ...state, path: [g.start] }));
    },
    evaluate(answer) {
      if (!reachedGoal) {
        return { ready: false, message: 'Con dẫn nhân vật tới đúng ô Đích (ngôi sao) trước nhé!' };
      }
      if (!visitedWaypoint) {
        return {
          ready: true,
          match: 'needs_support',
          title: `Quên ghé qua ô ${g.waypointLabel || 'trạm giữa'} rồi!`,
          detail: 'Con lùi lại hoặc đi lại để ghé qua ô đó trước khi tới đích nhé.',
        };
      }
      const shortest = answer.shortestSteps || steps;
      if (steps <= shortest) {
        return { ready: true, match: 'primary', title: `Tuyệt vời! Con tới đích chỉ trong ${steps} bước!`, detail: 'Đây là đường đi gọn nhất luôn đấy!' };
      }
      return { ready: true, match: 'alternative', title: `Con đã tới đích thành công (${steps} bước)!`, detail: `Vẫn đúng luật rồi! Nếu muốn thử thách thêm, đố con tìm đường chỉ mất ${shortest} bước nhé!` };
    },
    getResponse() {
      return { path, steps };
    },
  };
}

function renderScenarioChoice(data, state, onStateChange) {
  const opts = stableShuffle(data.options || []);
  const selected = state.selectedOptionId || null;

  const html = `
    ${data.scenario ? `<div class="card-soft" style="margin-bottom:14px;background:#EEF4FD;border-color:#C8DBF6;font-weight:600">${escapeHtml(data.scenario)}</div>` : ''}
    <div class="option-list">
      ${opts
        .map(
          (o, i) => `
          <button type="button" class="option-card option-row ${selected === o.id ? 'selected' : ''}" data-opt="${escapeHtml(o.id)}">
            <span class="option-key">${letter(i)}</span>
            <span style="font-weight:700">${escapeHtml(o.label)}</span>
          </button>`
        )
        .join('')}
    </div>
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => onStateChange({ ...state, selectedOptionId: btn.dataset.opt }));
      });
    },
    evaluate(answer) {
      if (!state.selectedOptionId) return { ready: false, message: 'Con chọn 1 phương án con thấy hợp lý nhé!' };
      if (state.selectedOptionId === answer.optionId) {
        return { ready: true, match: 'primary', title: 'Cách xử lý rất hợp lý!', detail: 'Con nói thêm xem vì sao con không chọn hai cách còn lại nhé?' };
      }
      return { ready: true, match: 'needs_support', title: 'Thử nghĩ xem chuyện gì xảy ra nếu làm theo cách này?', detail: 'Cùng ba mẹ cân nhắc lợi ích và an toàn của từng phương án nhé.' };
    },
    getResponse() {
      return { selectedOptionId: state.selectedOptionId || null };
    },
  };
}

function renderPredictEvent(data, state, onStateChange) {
  const opts = stableShuffle(data.options || []);
  const selected = state.selectedOptionId || null;

  const html = `
    <div class="card-soft" style="margin-bottom:14px;background:#FFF7EB;border-color:#F2D5A5">
      <span class="tiny" style="font-weight:800;color:#9A5B06;text-transform:uppercase">Chuyện đang xảy ra</span>
      <div style="font-weight:700;margin-top:4px">${escapeHtml(data.cause || '')}</div>
    </div>
    <p class="small muted" style="text-align:center;margin:0 0 10px">Con đoán điều gì sẽ xảy ra tiếp theo?</p>
    <div class="option-list">
      ${opts
        .map(
          (o, i) => `
          <button type="button" class="option-card option-row ${selected === o.id ? 'selected' : ''}" data-opt="${escapeHtml(o.id)}">
            <span class="option-key">${letter(i)}</span>
            <span>${escapeHtml(o.label)}</span>
          </button>`
        )
        .join('')}
    </div>
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => onStateChange({ ...state, selectedOptionId: btn.dataset.opt }));
      });
    },
    evaluate(answer) {
      if (!state.selectedOptionId) return { ready: false, message: 'Con chọn 1 dự đoán trước nhé!' };
      if (state.selectedOptionId === answer.optionId) {
        return { ready: true, match: 'primary', title: 'Dự đoán chuẩn xác!', detail: 'Nếu có thời gian, con thử làm thí nghiệm mini cùng ba mẹ để tận mắt xem nhé!' };
      }
      return { ready: true, match: 'needs_support', title: 'Chưa chắc đâu con — mình thử đoán lại nhé!', detail: 'Liên hệ chuyện tương tự con từng thấy ở nhà xem sao.' };
    },
    getResponse() {
      return { selectedOptionId: state.selectedOptionId || null };
    },
  };
}

function renderConstraintSolve(data, state, onStateChange) {
  const items = data.items || [];
  const limit = Number(data.limit || 10);
  const minTotal = Number(data.minTotal || 0);
  const unit = data.unit || '';
  const minSelect = Number(data.minSelect || 1);
  const maxSelect = Number(data.maxSelect || 3);
  const pickedIds = new Set(state.pickedIds || []);
  const pickedItems = items.filter((i) => pickedIds.has(i.id));
  const total = pickedItems.reduce((acc, i) => acc + Number(i.cost || 0), 0);
  const pct = Math.min(100, Math.round((total / Math.max(1, limit)) * 100));
  const over = total > limit;

  const html = `
    <div class="budget-bar">
      <div class="row-between small">
        <span><strong>${escapeHtml(data.budgetLabel || 'Giới hạn')}:</strong> ${limit} ${escapeHtml(unit)}</span>
        <span style="font-weight:800;color:${over ? 'var(--danger)' : 'var(--pattern)'}">Đã chọn: ${total} ${escapeHtml(unit)} (${pickedIds.size}/${maxSelect} món)</span>
      </div>
      <div class="progress-bar" style="margin-top:8px">
        <div class="progress-fill" style="width:${pct}%;background:${over ? 'var(--danger)' : 'var(--pattern)'}"></div>
      </div>
      ${data.extraRule ? `<div class="tiny" style="margin-top:6px;font-weight:700;color:var(--reason)">Lưu ý: ${escapeHtml(data.extraRule)}</div>` : ''}
    </div>
    <div class="options-grid">
      ${items
        .map(
          (it) => `
          <button type="button" class="option-card ${pickedIds.has(it.id) ? 'selected' : ''}" data-item="${escapeHtml(it.id)}">
            ${renderTokenVisual({ shape: it.shape || 'box', color: it.color || '#3B66B0', label: it.label })}
            <span style="font-size:0.86rem">${escapeHtml(it.label)}</span>
            <span class="badge ${pickedIds.has(it.id) ? 'badge-ok' : ''}">${it.cost} ${escapeHtml(unit)}</span>
          </button>`
        )
        .join('')}
    </div>
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-item]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = new Set(pickedIds);
          const id = btn.dataset.item;
          if (next.has(id)) next.delete(id);
          else if (next.size < maxSelect) next.add(id);
          onStateChange({ ...state, pickedIds: [...next] });
        });
      });
    },
    evaluate(answer) {
      if (pickedIds.size < minSelect) {
        return { ready: false, message: `Con chọn đủ ${minSelect} món trước nhé!` };
      }
      if (over) {
        return { ready: true, match: 'needs_support', title: `Tổng đang là ${total} ${unit}, vượt mức ${limit} ${unit} rồi!`, detail: 'Con bỏ ra 1 món nặng/đắt hơn rồi thay bằng món khác nhé.' };
      }
      if (minTotal > 0 && total < minTotal) {
        return { ready: true, match: 'needs_support', title: `Tổng mới có ${total} ${unit}, chưa đủ ${minTotal} ${unit}!`, detail: 'Con đổi sang món lớn hơn để đủ chỗ/yêu cầu nhé.' };
      }
      if (answer.requireDistinctCategories) {
        const cats = new Set(pickedItems.map((i) => i.category).filter(Boolean));
        if (cats.size < pickedItems.length) {
          return { ready: true, match: 'needs_support', title: 'Tổng tiền hợp lệ nhưng bị trùng loại rồi!', detail: 'Đọc lại lưu ý: cần chọn mỗi loại đúng 1 món nhé!' };
        }
      }
      return {
        ready: true,
        match: 'primary',
        title: `Tổ hợp hợp lệ! Tổng là ${total} ${unit}.`,
        detail: 'Đố con biết: còn cách chọn cặp món nào khác cũng đúng luật nữa không?',
      };
    },
    getResponse() {
      return { pickedIds: [...pickedIds], total };
    },
  };
}

function renderMultiSolution(data, state, onStateChange) {
  const opts = stableShuffle(data.options || []);
  const minChoices = data.minChoices || 2;
  const picked = new Set(state.pickedOptionIds || []);

  const html = `
    ${data.scenario ? `<div class="card-soft" style="margin-bottom:12px;background:#EEF4FD;border-color:#C8DBF6;font-weight:600">${escapeHtml(data.scenario)}</div>` : ''}
    <p class="small muted" style="text-align:center;margin:0 0 10px">Chọn <strong>ít nhất ${minChoices} cách</strong> hợp lý và an toàn:</p>
    <div class="option-list">
      ${opts
        .map(
          (o, i) => `
          <button type="button" class="option-card option-row ${picked.has(o.id) ? 'selected' : ''}" data-opt="${escapeHtml(o.id)}">
            <span class="option-key" style="${picked.has(o.id) ? 'background:var(--pattern);color:#fff' : ''}">${picked.has(o.id) ? '✓' : letter(i)}</span>
            <span>${escapeHtml(o.label)}</span>
          </button>`
        )
        .join('')}
    </div>
    <div class="field" style="margin-top:12px">
      <label for="custom-idea-input">Hoặc cách sáng tạo riêng của con (không bắt buộc):</label>
      <input id="custom-idea-input" type="text" placeholder="Ví dụ: Con sẽ..." value="${escapeHtml(state.customIdea || '')}" />
    </div>
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = new Set(picked);
          const id = btn.dataset.opt;
          if (next.has(id)) next.delete(id);
          else next.add(id);
          onStateChange({ ...state, pickedOptionIds: [...next] });
        });
      });
      const inp = root.querySelector('#custom-idea-input');
      if (inp) inp.addEventListener('input', () => { state.customIdea = inp.value; });
    },
    evaluate(answer) {
      const valid = new Set(answer.validOptionIds || []);
      const hasCustom = Boolean(state.customIdea && state.customIdea.trim().length > 3);
      if (picked.size === 0 && !hasCustom) {
        return { ready: false, message: `Con chọn ít nhất ${minChoices} cách trước nhé!` };
      }
      const bad = [...picked].filter((id) => !valid.has(id));
      if (bad.length > 0) {
        return {
          ready: true,
          match: 'needs_support',
          title: 'Có 1 cách chưa được an toàn hoặc hiệu quả lắm!',
          detail: 'Con thử xem lại các cách vừa chọn: cách nào có thể gây nguy hiểm hoặc làm hỏng đồ?',
        };
      }
      if (picked.size + (hasCustom ? 1 : 0) < minChoices) {
        return {
          ready: true,
          match: 'needs_support',
          title: 'Cách đầu rất tốt! Con nghĩ thêm ít nhất 1 cách nữa nhé!',
          detail: 'Thử xem còn ai giúp được hoặc còn đồ vật nào dùng thay thế được không?',
        };
      }
      return {
        ready: true,
        match: hasCustom ? 'alternative' : 'primary',
        title: `Hay quá! Con đã tìm được ${picked.size + (hasCustom ? 1 : 0)} cách khả thi!`,
        detail: 'Thử nói cho ba mẹ nghe cách nào con muốn thử đầu tiên và vì sao nhé!',
      };
    },
    getResponse() {
      return { pickedOptionIds: [...picked], customIdea: state.customIdea || '' };
    },
  };
}
