import { escapeHtml, renderTokenVisual } from '../icons.js';
import { letter, stableShuffle } from './shuffle.js';

export function renderClassificationEngine(engine, data, state, { onStateChange }) {
  if (engine === 'group_sort') return renderGroupSort(data, state, onStateChange);
  if (engine === 'odd_one_out') return renderOddOneOut(data, state, onStateChange);
  if (engine === 'free_group') return renderFreeGroup(data, state, onStateChange);
  if (engine === 'rule_switch') return renderRuleSwitch(data, state, onStateChange);
  if (engine === 'secret_common') return renderSecretCommon(data, state, onStateChange);
  if (engine === 'multi_classify') return renderMultiClassify(data, state, onStateChange);
  return `<div class="empty-state">Chưa hỗ trợ dạng trò chơi: ${escapeHtml(engine)}</div>`;
}

function renderGroupSort(data, state, onStateChange) {
  const baskets = data.baskets || [];
  const items = data.items || [];
  const mapping = state.mapping || {};
  const activeItemId = state.activeItemId || items.find((i) => !mapping[i.id])?.id || null;
  const unplaced = items.filter((i) => !mapping[i.id]);

  const html = `
    <p class="small muted" style="text-align:center;margin:0 0 10px">1. Chạm chọn 1 món đồ → 2. Chạm chiếc giỏ phù hợp:</p>
    <div class="palette-bar" style="min-height:76px">
      ${unplaced.length === 0 ? `<span class="small" style="color:var(--ok);font-weight:700">✓ Con đã xếp hết đồ vào giỏ rồi!</span>` : ''}
      ${unplaced
        .map(
          (it) => `
          <button type="button" class="token-tile interactive ${activeItemId === it.id ? 'selected' : ''}" data-item="${escapeHtml(it.id)}">
            ${renderTokenVisual(it)}
            <span>${escapeHtml(it.label)}</span>
          </button>`
        )
        .join('')}
    </div>
    <div class="baskets-grid">
      ${baskets
        .map((b) => {
          const inBasket = items.filter((i) => mapping[i.id] === b.id);
          return `
            <div class="basket-zone ${activeItemId ? 'target-ready' : ''}" style="border-color:${b.color};background:${b.color}0D" data-basket="${escapeHtml(b.id)}" role="button" tabindex="0">
              <div class="basket-head" style="color:${b.color}">${escapeHtml(b.label)} (${inBasket.length})</div>
              <div class="basket-items">
                ${inBasket
                  .map(
                    (it) => `
                    <button type="button" class="token-tile interactive" style="min-width:60px;padding:5px" data-return="${escapeHtml(it.id)}" title="Chạm để đưa ra lại">
                      ${renderTokenVisual(it)}
                      <span>${escapeHtml(it.label)}</span>
                    </button>`
                  )
                  .join('')}
              </div>
            </div>`;
        })
        .join('')}
    </div>
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-item]').forEach((btn) => {
        btn.addEventListener('click', () => onStateChange({ ...state, activeItemId: btn.dataset.item }));
      });
      root.querySelectorAll('[data-return]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const next = { ...mapping };
          delete next[btn.dataset.return];
          onStateChange({ ...state, mapping: next, activeItemId: btn.dataset.return });
        });
      });
      root.querySelectorAll('[data-basket]').forEach((zone) => {
        zone.addEventListener('click', () => {
          if (!activeItemId) return;
          const next = { ...mapping, [activeItemId]: zone.dataset.basket };
          const nextActive = items.find((i) => !next[i.id])?.id || null;
          onStateChange({ ...state, mapping: next, activeItemId: nextActive });
        });
      });
    },
    evaluate(answer) {
      if (Object.keys(mapping).length < items.length) {
        return { ready: false, message: 'Con xếp hết các món vào giỏ trước nhé!' };
      }
      const expected = answer.mapping || {};
      const wrong = items.filter((it) => mapping[it.id] !== expected[it.id]);
      if (wrong.length === 0) {
        return { ready: true, match: 'primary', title: 'Xếp rất gọn và đúng nhóm rồi!', detail: 'Giờ con nói thử vì sao mỗi chiếc giỏ lại hợp với các món đó nhé!' };
      }
      return {
        ready: true,
        match: 'needs_support',
        title: `Có ${wrong.length} món cần xem lại giỏ!`,
        detail: `Con thử kiểm tra lại món: ${wrong.map((w) => w.label).join(', ')}. Chạm vào món đó trong giỏ để xếp lại nhé!`,
      };
    },
    getResponse() {
      return { mapping };
    },
  };
}

function renderOddOneOut(data, state, onStateChange) {
  const opts = stableShuffle(data.options || []);
  const selected = state.selectedOptionId || null;

  const html = `
    <p class="small muted" style="text-align:center;margin:0 0 12px">Chạm vào 1 món con thấy KHÁC với các món còn lại:</p>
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
        btn.addEventListener('click', () => onStateChange({ ...state, selectedOptionId: btn.dataset.opt }));
      });
    },
    evaluate(answer, alternatives = []) {
      if (!state.selectedOptionId) return { ready: false, message: 'Con chọn 1 món khác nhóm trước nhé!' };
      if (state.selectedOptionId === answer.optionId) {
        const extra = alternatives.length > 0 ? ` (Mách nhỏ: bài này còn có góc nhìn khác nữa đấy! Con thử đoán xem?)` : '';
        return { ready: true, match: 'primary', title: 'Phát hiện rất tinh mắt!', detail: `Con kể rõ vì sao 3 món còn lại cùng nhóm nhé.${extra}` };
      }
      const alt = alternatives.find((a) => String(a.answer).includes(`optionId:${state.selectedOptionId}`));
      if (alt) {
        return { ready: true, match: 'alternative', title: 'Một góc nhìn khác rất hay và hợp lý!', detail: alt.reason };
      }
      return { ready: true, match: 'needs_support', title: 'Thử nhìn theo một cách khác xem nào!', detail: 'Món nào đứng lẻ ra nhất? Mở gợi ý nhẹ hoặc nói lý do của con cho ba mẹ nghe nhé!' };
    },
    getResponse() {
      return { selectedOptionId: state.selectedOptionId || null };
    },
  };
}

function renderFreeGroup(data, state, onStateChange) {
  const items = data.items || [];
  const mapping = state.mapping || {};
  const g1 = state.group1Name || '';
  const g2 = state.group2Name || '';
  const activeItemId = state.activeItemId || items.find((i) => !mapping[i.id])?.id || null;
  const unplaced = items.filter((i) => !mapping[i.id]);

  const html = `
    <p class="small muted" style="text-align:center;margin:0 0 8px">Tự chia thành 2 nhóm theo cách của con, rồi đặt tên cho mỗi nhóm:</p>
    <div class="palette-bar" style="min-height:70px">
      ${unplaced.length === 0 ? `<span class="small" style="color:var(--ok);font-weight:700">✓ Đã xếp đủ ${items.length} món!</span>` : ''}
      ${unplaced
        .map(
          (it) => `
          <button type="button" class="token-tile interactive ${activeItemId === it.id ? 'selected' : ''}" data-item="${escapeHtml(it.id)}">
            ${renderTokenVisual(it)}
            <span>${escapeHtml(it.label)}</span>
          </button>`
        )
        .join('')}
    </div>
    <div class="baskets-grid">
      ${[1, 2]
        .map((num) => {
          const id = `g${num}`;
          const color = num === 1 ? '#2B8A6E' : '#D97724';
          const inB = items.filter((i) => mapping[i.id] === id);
          return `
            <div class="basket-zone ${activeItemId ? 'target-ready' : ''}" style="border-color:${color};background:${color}0D" data-basket="${id}">
              <input type="text" id="free-name-${num}" value="${escapeHtml(num === 1 ? g1 : g2)}" placeholder="Đặt tên Nhóm ${num}..." style="width:100%;padding:6px 9px;border:1px solid ${color};border-radius:10px;margin-bottom:8px;font-weight:700;font-size:0.84rem;background:#fff" />
              <div class="basket-items">
                ${inB
                  .map(
                    (it) => `
                    <button type="button" class="token-tile interactive" style="min-width:58px;padding:5px" data-return="${escapeHtml(it.id)}">
                      ${renderTokenVisual(it)}
                      <span>${escapeHtml(it.label)}</span>
                    </button>`
                  )
                  .join('')}
                ${inB.length === 0 ? `<span class="tiny muted">Chạm vào đây để xếp vào Nhóm ${num}</span>` : ''}
              </div>
            </div>`;
        })
        .join('')}
    </div>
    <div class="card-soft tiny muted">
      Gợi ý cho cha mẹ (mở nếu con bí): ${(data.suggestedCriteria || []).map(escapeHtml).join(' • ')}
    </div>
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-item]').forEach((btn) => {
        btn.addEventListener('click', () => onStateChange({ ...state, activeItemId: btn.dataset.item }));
      });
      root.querySelectorAll('[data-return]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const next = { ...mapping };
          delete next[btn.dataset.return];
          onStateChange({ ...state, mapping: next, activeItemId: btn.dataset.return });
        });
      });
      root.querySelectorAll('[data-basket]').forEach((zone) => {
        zone.addEventListener('click', (e) => {
          if (e.target.tagName === 'INPUT') return;
          if (!activeItemId) return;
          const next = { ...mapping, [activeItemId]: zone.dataset.basket };
          const nextActive = items.find((i) => !next[i.id])?.id || null;
          onStateChange({ ...state, mapping: next, activeItemId: nextActive });
        });
      });
      const n1 = root.querySelector('#free-name-1');
      if (n1) n1.addEventListener('input', () => { state.group1Name = n1.value; });
      const n2 = root.querySelector('#free-name-2');
      if (n2) n2.addEventListener('input', () => { state.group2Name = n2.value; });
    },
    evaluate() {
      if (Object.keys(mapping).length < items.length) {
        return { ready: false, message: 'Con xếp hết các món vào 2 nhóm trước nhé!' };
      }
      const c1 = Object.values(mapping).filter((v) => v === 'g1').length;
      const c2 = Object.values(mapping).filter((v) => v === 'g2').length;
      if (c1 === 0 || c2 === 0) {
        return { ready: true, match: 'needs_support', title: 'Tất cả đang dồn về 1 nhóm!', detail: 'Con thử tách thành 2 nhóm để so sánh xem nhé.' };
      }
      return {
        ready: true,
        match: 'exploratory',
        title: 'Cách chia của con rất rõ ràng!',
        detail: 'Ba mẹ hãy hỏi con vì sao xếp như vậy và thử thách con tìm thêm 1 cách chia khác nhé!',
      };
    },
    getResponse() {
      return { mapping, group1Name: state.group1Name || '', group2Name: state.group2Name || '' };
    },
  };
}

function renderRuleSwitch(data, state, onStateChange) {
  const rules = data.switchRules || [];
  const items = data.items || [];
  const round = state.round || 1;
  const currentRule = rules[round - 1] || rules[0];
  const mapKey = round === 1 ? 'round1' : 'round2';
  const mapping = state[mapKey] || {};
  const activeItemId = state.activeItemId || items.find((i) => !mapping[i.id])?.id || null;
  const unplaced = items.filter((i) => !mapping[i.id]);

  const html = `
    <div class="row-between" style="margin-bottom:10px">
      <span class="badge ${round === 1 ? 'badge-classify' : 'badge-reason'}">${escapeHtml(currentRule.label)}</span>
      <span class="tiny muted">Vòng ${round}/2</span>
    </div>
    ${round === 2 ? `<div class="feedback-box ok" style="margin:0 0 12px;padding:8px 12px;font-size:0.86rem">✨ <strong>Đổi luật rồi!</strong> Quên cách chia vòng 1 đi — giờ chia lại theo luật mới nhé!</div>` : ''}
    <div class="palette-bar" style="min-height:72px">
      ${unplaced.length === 0 ? `<span class="small" style="color:var(--ok);font-weight:700">✓ Đã xếp xong vòng ${round}!</span>` : ''}
      ${unplaced
        .map(
          (it) => `
          <button type="button" class="token-tile interactive ${activeItemId === it.id ? 'selected' : ''}" data-item="${escapeHtml(it.id)}">
            ${renderTokenVisual(it)}
            <span>${escapeHtml(it.label)}</span>
          </button>`
        )
        .join('')}
    </div>
    <div class="baskets-grid">
      ${(currentRule.baskets || [])
        .map((b) => {
          const inB = items.filter((i) => mapping[i.id] === b.id);
          return `
            <div class="basket-zone ${activeItemId ? 'target-ready' : ''}" style="border-color:${b.color};background:${b.color}0D" data-basket="${escapeHtml(b.id)}">
              <div class="basket-head" style="color:${b.color}">${escapeHtml(b.label)} (${inB.length})</div>
              <div class="basket-items">
                ${inB
                  .map(
                    (it) => `
                    <button type="button" class="token-tile interactive" style="min-width:58px;padding:5px" data-return="${escapeHtml(it.id)}">
                      ${renderTokenVisual(it)}
                      <span>${escapeHtml(it.label)}</span>
                    </button>`
                  )
                  .join('')}
              </div>
            </div>`;
        })
        .join('')}
    </div>
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-item]').forEach((btn) => {
        btn.addEventListener('click', () => onStateChange({ ...state, activeItemId: btn.dataset.item }));
      });
      root.querySelectorAll('[data-return]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const next = { ...mapping };
          delete next[btn.dataset.return];
          onStateChange({ ...state, [mapKey]: next, activeItemId: btn.dataset.return });
        });
      });
      root.querySelectorAll('[data-basket]').forEach((zone) => {
        zone.addEventListener('click', () => {
          if (!activeItemId) return;
          const next = { ...mapping, [activeItemId]: zone.dataset.basket };
          const nextActive = items.find((i) => !next[i.id])?.id || null;
          onStateChange({ ...state, [mapKey]: next, activeItemId: nextActive });
        });
      });
    },
    evaluate(answer) {
      if (Object.keys(mapping).length < items.length) {
        return { ready: false, message: `Con xếp hết ${items.length} món ở vòng ${round} trước nhé!` };
      }
      const expected = answer[mapKey] || {};
      const wrong = items.filter((it) => mapping[it.id] !== expected[it.id]);
      if (wrong.length > 0) {
        return {
          ready: true,
          match: 'needs_support',
          title: `Ở vòng ${round} có ${wrong.length} món chưa đúng luật mới!`,
          detail: `Kiểm tra lại: ${wrong.map((w) => w.label).join(', ')}.`,
        };
      }
      if (round === 1) {
        onStateChange({ ...state, round: 2, activeItemId: items[0]?.id || null });
        return {
          ready: true,
          match: 'pending',
          stayOnPlay: true,
          title: 'Xong vòng 1 chuẩn rồi! Bây giờ ĐỔI LUẬT sang vòng 2!',
          detail: `Luật mới: ${rules[1]?.label || ''}`,
        };
      }
      return {
        ready: true,
        match: 'primary',
        title: 'Con đổi luật cực kỳ linh hoạt!',
        detail: 'Hoàn thành xuất sắc cả 2 vòng với 2 tiêu chí khác nhau!',
      };
    },
    getResponse() {
      return { round1: state.round1 || {}, round2: state.round2 || {} };
    },
  };
}

function renderSecretCommon(data, state, onStateChange) {
  const examples = data.examples || [];
  const opts = stableShuffle(data.options || []);
  const selected = state.selectedOptionId || null;

  const html = `
    <div class="seq-strip">
      ${examples
        .map(
          (ex) => `
          <div class="token-tile" style="min-width:86px;padding:10px 8px">
            ${renderTokenVisual(ex)}
            <span>${escapeHtml(ex.label)}</span>
          </div>`
        )
        .join('')}
    </div>
    <p class="small" style="text-align:center;font-weight:700;margin:0 0 10px">Điểm chung của cả 3 món này là gì?</p>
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
      if (!state.selectedOptionId) return { ready: false, message: 'Con chọn 1 điểm chung trước nhé!' };
      if (state.selectedOptionId === answer.optionId) {
        return { ready: true, match: 'primary', title: 'Tìm đúng điểm chung bí mật rồi!', detail: 'Đố con kể thêm 1 món đồ khác cũng có điểm chung giống vậy!' };
      }
      return { ready: true, match: 'needs_support', title: 'Kiểm tra lại xem có đúng cho CẢ 3 món không nhé!', detail: 'Nhiều đáp án bẫy chỉ đúng cho 1 hoặc 2 món thôi đấy.' };
    },
    getResponse() {
      return { selectedOptionId: state.selectedOptionId || null };
    },
  };
}

function renderMultiClassify(data, state, onStateChange) {
  const target = data.target;
  const tags = data.tags || [];
  const picked = new Set(state.pickedTags || []);

  const html = `
    ${
      data.overlapMode
        ? `<div class="venn-banner">
            <span class="venn-circle" style="background:var(--pattern-soft);color:var(--pattern)">${escapeHtml(data.ruleA || '')}</span>
            <span style="font-weight:900">+</span>
            <span class="venn-circle" style="background:var(--classify-soft);color:var(--classify)">${escapeHtml(data.ruleB || '')}</span>
           </div>`
        : ''
    }
    <div class="seq-strip" style="background:#FFF4E6">
      <div class="token-tile" style="min-width:110px;padding:12px">
        ${renderTokenVisual(target)}
        <span style="font-size:0.86rem">${escapeHtml(target?.label || '')}</span>
      </div>
    </div>
    <p class="small muted" style="text-align:center;margin:0 0 10px">Có thể chọn <strong>NHIỀU THẺ</strong> cùng lúc! Chạm tất cả các thẻ đúng:</p>
    <div class="option-list">
      ${tags
        .map(
          (t) => `
          <button type="button" class="option-card option-row ${picked.has(t.id) ? 'selected' : ''}" data-tag="${escapeHtml(t.id)}">
            <span class="option-key" style="${picked.has(t.id) ? 'background:var(--pattern);color:#fff' : ''}">${picked.has(t.id) ? '✓' : ''}</span>
            <span>${escapeHtml(t.label)}</span>
          </button>`
        )
        .join('')}
    </div>
  `;

  return {
    html,
    bind(root) {
      root.querySelectorAll('[data-tag]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = new Set(picked);
          const id = btn.dataset.tag;
          if (next.has(id)) next.delete(id);
          else next.add(id);
          onStateChange({ ...state, pickedTags: [...next] });
        });
      });
    },
    evaluate(answer) {
      const expected = new Set(answer.tagIds || []);
      if (picked.size === 0) return { ready: false, message: 'Con chạm chọn ít nhất 1 thẻ nhé!' };
      const allMatch = picked.size === expected.size && [...expected].every((x) => picked.has(x));
      if (allMatch) {
        return { ready: true, match: 'primary', title: 'Đủ và chính xác tất cả các nhóm!', detail: 'Một món đồ có thể đứng ở nhiều nhóm tùy góc nhìn khác nhau đấy!' };
      }
      const hasWrong = [...picked].some((x) => !expected.has(x));
      if (hasWrong) {
        return { ready: true, match: 'needs_support', title: 'Có một thẻ chưa khớp hẳn với đặc điểm!', detail: 'Con kiểm tra lại từng thẻ đã chọn nhé.' };
      }
      return { ready: true, match: 'needs_support', title: 'Đúng hướng rồi nhưng vẫn còn thiếu!', detail: 'Thử rà soát thêm các thẻ chưa chọn xem còn nhóm nào đúng nữa không.' };
    },
    getResponse() {
      return { pickedTags: [...picked] };
    },
  };
}
