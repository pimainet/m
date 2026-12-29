import { escapeHtml, renderTokenVisual } from '../icons.js';
import { stableShuffle } from './shuffle.js';

export function renderPatternEngine(engine, data, state, { onStateChange }) {
  if (engine === 'sequence_next' || engine === 'sequence_change') {
    return renderSequenceChoice(data, state, onStateChange);
  }
  if (engine === 'sequence_breaker') {
    return renderSequenceBreaker(data, state, onStateChange);
  }
  if (engine === 'secret_rule') {
    return renderSecretRule(data, state, onStateChange);
  }
  if (engine === 'sequence_arrange') {
    return renderSequenceArrange(data, state, onStateChange);
  }
  if (engine === 'sequence_create') {
    return renderSequenceCreate(data, state, onStateChange);
  }
  return `<div class="empty-state">Chưa hỗ trợ dạng trò chơi: ${escapeHtml(engine)}</div>`;
}

function renderSequenceChoice(data, state, onStateChange) {
  const seq = data.sequence || [];
  const opts = stableShuffle(data.options || []);
  const selected = state.selectedOptionId || null;

  const html = `
    <div class="seq-strip" role="list" aria-label="Dãy hình theo quy luật">
      ${seq
        .map(
          (tok, i) => `
          <div class="token-tile" role="listitem">
            ${renderTokenVisual(tok)}
            <span>${escapeHtml(tok.label || '')}</span>
            <span class="token-idx">#${i + 1}</span>
          </div>`
        )
        .join('')}
      <div class="token-tile mystery" aria-label="Ô cần tìm">?</div>
    </div>
    ${data.ruleHintLabel ? `<p class="tiny muted" style="text-align:center;margin:-6px 0 12px">${escapeHtml(data.ruleHintLabel)}</p>` : ''}
    <p class="small" style="text-align:center;font-weight:700;margin:0 0 10px">Con chọn hình nào cho ô dấu ? nhé:</p>
    <div class="options-grid">
      ${opts
        .map(
          (o) => `
          <button type="button" class="option-card ${selected === o.id ? 'selected' : ''}" data-opt="${escapeHtml(o.id)}">
            ${renderTokenVisual(o.item)}
            <span>${escapeHtml(o.item?.label || o.id)}</span>
          </button>`
        )
        .join('')}
    </div>
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onStateChange({ ...state, selectedOptionId: btn.dataset.opt });
        });
      });
    },
    evaluate(answer, alternatives = []) {
      if (!state.selectedOptionId) return { ready: false, message: 'Con chạm chọn 1 hình trước nhé!' };
      if (state.selectedOptionId === answer.optionId) {
        return { ready: true, match: 'primary', title: 'Tuyệt vời! Con đã tìm ra quy luật.', detail: 'Bây giờ thử kể cho ba mẹ nghe vì sao con chọn hình này nhé!' };
      }
      const alt = alternatives.find((a) => String(a.answer).includes(`optionId:${state.selectedOptionId}`));
      if (alt) {
        return { ready: true, match: 'alternative', title: 'Cách nhìn này cũng rất có lý!', detail: alt.reason };
      }
      return {
        ready: true,
        match: 'needs_support',
        title: 'Mình kiểm tra lại nhịp lặp một chút nhé!',
        detail: 'Chưa khớp quy luật lắm. Con có thể bấm "Gợi ý" hoặc "Diễn đạt lại" rồi thử lại!',
      };
    },
    getResponse() {
      return { selectedOptionId: state.selectedOptionId || null };
    },
  };
}

function renderSequenceBreaker(data, state, onStateChange) {
  const seq = data.sequence || [];
  const selected = Number.isInteger(state.selectedIndex) ? state.selectedIndex : null;

  const html = `
    <p class="small muted" style="text-align:center;margin:0 0 10px">Chạm vào 1 ô đang bị đặt lạc nhịp:</p>
    <div class="seq-strip">
      ${seq
        .map(
          (tok, i) => `
          <button type="button" class="token-tile interactive ${selected === i ? 'selected' : ''}" data-idx="${i}">
            ${renderTokenVisual(tok)}
            <span>${escapeHtml(tok.label || '')}</span>
            <span class="token-idx">Ô ${i + 1}</span>
          </button>`
        )
        .join('')}
    </div>
    ${selected !== null ? `<p class="small" style="text-align:center;font-weight:700;color:var(--pattern)">Con đang chọn: Ô ${selected + 1} (${escapeHtml(seq[selected]?.label || '')})</p>` : ''}
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onStateChange({ ...state, selectedIndex: Number(btn.dataset.idx) });
        });
      });
    },
    evaluate(answer, alternatives = []) {
      if (!Number.isInteger(state.selectedIndex)) {
        return { ready: false, message: 'Con chạm vào ô bị sai trước nhé!' };
      }
      if (state.selectedIndex === answer.index) {
        return {
          ready: true,
          match: 'primary',
          title: `Chuẩn luôn! Ô ${answer.index + 1} bị đặt nhầm nhịp.`,
          detail: 'Đố con biết: phải đổi ô đó thành gì thì cả dãy đẹp lại ngay?',
        };
      }
      const alt = alternatives.find((a) => String(a.answer) === `index:${state.selectedIndex}`);
      if (alt) {
        return {
          ready: true,
          match: 'alternative',
          title: 'Một cách phát hiện rất hợp lý!',
          detail: alt.reason,
        };
      }
      return {
        ready: true,
        match: 'needs_support',
        title: `Ô ${state.selectedIndex + 1} có vẻ vẫn ổn đó con!`,
        detail: 'Thử đọc to từ trái sang phải từng nhóm nhỏ, hoặc mở thêm gợi ý nhé.',
      };
    },
    getResponse() {
      return { selectedIndex: state.selectedIndex ?? null };
    },
  };
}

function renderSecretRule(data, state, onStateChange) {
  const mode = data.mode || 'pass_fail';
  const opts = stableShuffle(data.options || []);
  const selected = state.selectedOptionId || null;

  let board = '';
  if (mode === 'pass_fail') {
    board = `
      <div class="rule-split">
        <div class="rule-box pass">
          <div class="rule-box-title" style="color:#1E6B53">✓ ĐƯỢC QUA</div>
          <div class="basket-items">
            ${(data.passed || [])
              .map((tok) => `<div class="token-tile" style="min-width:64px">${renderTokenVisual(tok)}<span>${escapeHtml(tok.label)}</span></div>`)
              .join('')}
          </div>
        </div>
        <div class="rule-box block">
          <div class="rule-box-title" style="color:#B42318">✕ CHƯA QUA ĐƯỢC</div>
          <div class="basket-items">
            ${(data.blocked || [])
              .map((tok) => `<div class="token-tile" style="min-width:64px">${renderTokenVisual(tok)}<span>${escapeHtml(tok.label)}</span></div>`)
              .join('')}
          </div>
        </div>
      </div>
    `;
  } else {
    board = `
      <div class="io-table">
        ${(data.pairs || [])
          .map(
            (p) => `
            <div class="io-row">
              <span class="io-pill">${escapeHtml(p.input)}</span>
              <span class="io-machine">→ Hộp bí mật →</span>
              <span class="io-pill" style="color:var(--pattern);border-color:#9FD5C2">${escapeHtml(p.output)}</span>
            </div>`
          )
          .join('')}
        <div class="io-row" style="background:#FFF4DC">
          <span class="io-pill">${escapeHtml(data.queryInput || '?')}</span>
          <span class="io-machine">→ Hộp bí mật →</span>
          <span class="io-pill" style="border-style:dashed;color:#9A640A">?</span>
        </div>
      </div>
    `;
  }

  const html = `
    ${board}
    <p class="small" style="text-align:center;font-weight:700;margin:0 0 10px">${mode === 'pass_fail' ? 'Món nào dưới đây cũng qua được?' : 'Kết quả đi ra là số mấy?'}</p>
    <div class="options-grid">
      ${opts
        .map(
          (o) => `
          <button type="button" class="option-card ${selected === o.id ? 'selected' : ''}" data-opt="${escapeHtml(o.id)}">
            ${renderTokenVisual(o.item)}
            <span>${escapeHtml(o.item?.label || o.id)}</span>
          </button>`
        )
        .join('')}
    </div>
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onStateChange({ ...state, selectedOptionId: btn.dataset.opt });
        });
      });
    },
    evaluate(answer) {
      if (!state.selectedOptionId) return { ready: false, message: 'Con chọn 1 phương án để thử kiểm chứng nhé!' };
      if (state.selectedOptionId === answer.optionId) {
        return { ready: true, match: 'primary', title: 'Đoán trúng mật khẩu bí mật rồi!', detail: 'Con nói lại xem luật bí mật ở đây là gì nhé!' };
      }
      return { ready: true, match: 'needs_support', title: 'Thử kiểm tra lại giả thuyết nhé!', detail: 'Đối chiếu thêm với các ví dụ ở trên hoặc xem gợi ý nhẹ nha.' };
    },
    getResponse() {
      return { selectedOptionId: state.selectedOptionId || null };
    },
  };
}

function renderSequenceArrange(data, state, onStateChange) {
  const baseSlots = data.slots || [];
  const palette = data.palette || [];
  const fills = state.fills || {};
  const firstEmpty = baseSlots.findIndex((s, i) => s === null && !fills[i]);
  const activeSlot = state.activeSlot !== undefined ? state.activeSlot : firstEmpty;

  const html = `
    ${data.constraintRule ? `<div class="card-soft small" style="text-align:center;margin-bottom:12px"><strong>Luật xếp:</strong> ${escapeHtml(data.constraintRule)}</div>` : ''}
    <p class="small muted" style="text-align:center;margin:0 0 8px">Chạm ô trống có viền nét đứt, rồi chọn hình ở khay bên dưới:</p>
    <div class="seq-strip">
      ${baseSlots
        .map((fixed, i) => {
          if (fixed) {
            return `<div class="token-tile">${renderTokenVisual(fixed)}<span>${escapeHtml(fixed.label)}</span><span class="token-idx">Cố định</span></div>`;
          }
          const chosen = fills[i];
          return `<button type="button" class="token-tile interactive ${chosen ? '' : 'slot-empty'} ${activeSlot === i ? 'slot-active' : ''}" data-slot="${i}">
            ${chosen ? `${renderTokenVisual(chosen)}<span>${escapeHtml(chosen.label)}</span>` : '+'}
            <span class="token-idx">Ô ${i + 1}</span>
          </button>`;
        })
        .join('')}
    </div>
    <p class="tiny muted" style="text-align:center;margin:0 0 6px">Khay đồ vật:</p>
    <div class="palette-bar">
      ${palette
        .map(
          (tok, idx) => `
          <button type="button" class="token-tile interactive" data-pick="${idx}">
            ${renderTokenVisual(tok)}
            <span>${escapeHtml(tok.label)}</span>
          </button>`
        )
        .join('')}
      <button type="button" class="btn btn-secondary btn-sm" data-clear="1">Xóa ô đang chọn</button>
    </div>
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          onStateChange({ ...state, activeSlot: Number(btn.dataset.slot) });
        });
      });
      root.querySelectorAll('[data-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetSlot = baseSlots[activeSlot] === null ? activeSlot : baseSlots.findIndex((s) => s === null);
          if (targetSlot < 0) return;
          const nextFills = { ...fills, [targetSlot]: palette[Number(btn.dataset.pick)] };
          const nextEmpty = baseSlots.findIndex((s, i) => s === null && !nextFills[i]);
          onStateChange({ ...state, fills: nextFills, activeSlot: nextEmpty >= 0 ? nextEmpty : targetSlot });
        });
      });
      const clearBtn = root.querySelector('[data-clear]');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          const nextFills = { ...fills };
          delete nextFills[activeSlot];
          onStateChange({ ...state, fills: nextFills });
        });
      }
    },
    evaluate(answer) {
      const filledLabels = baseSlots.map((fixed, i) => (fixed ? fixed.label : fills[i]?.label || null));
      if (filledLabels.some((x) => !x)) {
        return { ready: false, message: 'Con điền đủ các ô trống rồi kiểm tra nhé!' };
      }
      const expected = answer.slotLabels || [];
      const exact = expected.length === filledLabels.length && expected.every((lbl, i) => lbl === filledLabels[i]);
      if (exact) {
        return { ready: true, match: 'primary', title: 'Xếp đẹp và chuẩn xác rồi!', detail: 'Con đọc to lại cả hàng một lượt nghe xem nhịp có êm tai không!' };
      }
      return { ready: true, match: 'needs_support', title: 'Cả hàng sắp đúng rồi!', detail: 'Có ít nhất 1 ô chưa khớp quy luật. Thử đọc to cả hàng để nghe ra chỗ lệch nhé!' };
    },
    getResponse() {
      return { fills: baseSlots.map((fixed, i) => (fixed ? fixed.label : fills[i]?.label || null)) };
    },
  };
}

function renderSequenceCreate(data, state, onStateChange) {
  const palette = data.palette || [];
  const minLen = data.minLength || 6;
  const maxLen = data.maxLength || 10;
  const built = Array.isArray(state.built) ? state.built : [];

  const html = `
    <div class="card-soft small" style="text-align:center;margin-bottom:12px">
      <strong>Thử thách sáng tạo:</strong> ${escapeHtml(data.goalText || `Ghép ít nhất ${minLen} ô theo quy luật con tự nghĩ.`)}
    </div>
    <div class="seq-strip" style="min-height:92px">
      ${built.length === 0 ? `<span class="muted small">Chạm các hình ở khay bên dưới để bắt đầu ghép dãy của con!</span>` : ''}
      ${built
        .map(
          (tok, i) => `
          <div class="token-tile">
            ${renderTokenVisual(tok)}
            <span>${escapeHtml(tok.label)}</span>
            <span class="token-idx">#${i + 1}</span>
          </div>`
        )
        .join('')}
    </div>
    <div class="row-between tiny muted" style="margin:-8px 4px 10px">
      <span>Đã ghép: <strong>${built.length}/${minLen}</strong> (tối đa ${maxLen})</span>
      <div class="row" style="gap:6px">
        <button type="button" class="btn btn-secondary btn-sm" data-undo="1" ${built.length === 0 ? 'disabled' : ''}>Bỏ ô cuối</button>
        <button type="button" class="btn btn-secondary btn-sm" data-reset="1" ${built.length === 0 ? 'disabled' : ''}>Làm lại</button>
      </div>
    </div>
    <div class="palette-bar">
      ${palette
        .map(
          (tok, idx) => `
          <button type="button" class="token-tile interactive" data-add="${idx}" ${built.length >= maxLen ? 'disabled' : ''}>
            ${renderTokenVisual(tok)}
            <span>${escapeHtml(tok.label)}</span>
          </button>`
        )
        .join('')}
    </div>
    <div class="field" style="margin-top:8px">
      <label for="create-rule-note">Tên hoặc mô tả quy luật của con (cha mẹ có thể gõ hộ):</label>
      <input id="create-rule-note" type="text" placeholder="Ví dụ: Cứ 1 sao lại đến 2 tim..." value="${escapeHtml(state.ruleNote || '')}" />
    </div>
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-add]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (built.length >= maxLen) return;
          const next = [...built, palette[Number(btn.dataset.add)]];
          onStateChange({ ...state, built: next });
        });
      });
      const undo = root.querySelector('[data-undo]');
      if (undo) undo.addEventListener('click', () => onStateChange({ ...state, built: built.slice(0, -1) }));
      const reset = root.querySelector('[data-reset]');
      if (reset) reset.addEventListener('click', () => onStateChange({ ...state, built: [] }));
      const inp = root.querySelector('#create-rule-note');
      if (inp) inp.addEventListener('input', () => { state.ruleNote = inp.value; });
    },
    evaluate() {
      if (built.length < minLen) {
        return { ready: false, message: `Con ghép thêm ${minLen - built.length} ô nữa cho đủ ${minLen} ô nhé!` };
      }
      const labels = built.map((x) => x.label);
      const unique = new Set(labels).size;
      const isSym = labels.every((l, i) => l === labels[labels.length - 1 - i]);
      if (unique < 2) {
        return {
          ready: true,
          match: 'needs_support',
          title: 'Tất cả đang giống hệt nhau!',
          detail: 'Con thử thêm ít nhất 1 loại hình khác để quy luật sinh động hơn nhé!',
        };
      }
      return {
        ready: true,
        match: 'exploratory',
        title: isSym ? 'Ồ! Con tạo được cả dãy soi gương thật đẹp!' : 'Dãy quy luật của con đã sẵn sàng!',
        detail: 'Bây giờ cha mẹ hãy cùng xem và thử đoán quy luật của con nhé! (Bài sáng tạo không chấm điểm cứng.)',
      };
    },
    getResponse() {
      return {
        built: built.map((b) => b.label),
        ruleNote: state.ruleNote || '',
      };
    },
  };
}
