import { GUIDES } from '../guides-data.js';
import { escapeHtml as e } from '../icons.js';
import { celebrate } from '../celebrate.js';
import { renderPractice } from './practice.js';

const STEPS = ['Kể chuyện', 'Hỏi gợi mở', 'Thử thách ngược', 'Con sáng tạo'];
const MARKS = { solo: 'Con tự làm được', help: 'Đang học, mai giúp tiếp' };

export function renderGuideView(el, ctx) {
  const key = `mtd_guide_${ctx.activeChild?.id || 'chung'}`;
  let marks = {};
  try { marks = JSON.parse(localStorage.getItem(key)) || {}; } catch { /* bỏ qua */ }
  const on = (sel, fn) => el.querySelectorAll(sel).forEach((b) => b.addEventListener('click', () => fn(b)));

  const locked = (id) => !ctx.user.premium && id > 5;

  const list = () => {
    let level = '';
    el.innerHTML = `<h2>Ba mẹ dẫn dắt, con khám phá</h2>
      <p class="small muted">Chọn một bài. Không cần làm hết trong một lần.</p>
      <button type="button" class="btn btn-primary btn-block" id="practice">Đề mới: Tìm quy luật</button>
      <div class="stack">${GUIDES.map((g) => {
        const head = g.level !== level ? `<div class="section-title"><h2>${e((level = g.level))}</h2></div>` : '';
        return `${head}<button type="button" class="card" data-id="${g.id}" style="text-align:left">
          <strong>${locked(g.id) ? '🔒 ' : ''}${g.id}. ${e(g.title)}</strong>
          ${marks[g.id] ? `<div class="tiny muted">${MARKS[marks[g.id]]}</div>` : ''}</button>`;
      }).join('')}</div>`;
    on('#practice', () => renderPractice(el, ctx, list));
    on('[data-id]', (b) => {
      const id = Number(b.dataset.id);
      if (locked(id)) return ctx.showToast('Bài này thuộc Gói gia đình.', 'warn');
      lesson(GUIDES.find((g) => g.id === id), 0, 0);
    });
  };

  const lesson = (g, step, q) => {
    const cur = g.questions[q];
    const body = [
      `<p class="small muted"><strong>Chuẩn bị:</strong> ${e(g.prep)}</p><p>${e(g.story)}</p>`,
      `<p class="tiny muted">Câu ${q + 1}/${g.questions.length}. Hỏi xong, chờ con nghĩ.</p><p>${e(cur.ask)}</p>
       ${cur.kid ? `<details><summary>Con có thể trả lời</summary><p>${e(cur.kid)}</p></details>` : ''}`,
      `<p>${e(g.twist)}</p>`,
      `<p>${e(g.create)}</p>`,
    ][step];
    const last = step === STEPS.length - 1;
    el.innerHTML = `<div class="card">
        <div class="tiny muted">${e(g.title)} · Bước ${step + 1}/4</div>
        <h2>${STEPS[step]}</h2>
        <div style="font-size:1.1rem;line-height:1.6">${body}</div>
        ${last
          ? `<div class="stack">${Object.entries(MARKS).map(([k, v]) => `<button type="button" class="btn btn-secondary btn-block" data-mark="${k}">${v}</button>`).join('')}</div>`
          : '<button type="button" class="btn btn-primary btn-block" id="next">Tiếp →</button>'}
        <button type="button" class="btn btn-ghost btn-block" id="stop">Dừng ở đây</button>
      </div>`;
    window.scrollTo({ top: 0 });
    on('#next', () => (step === 1 && q < g.questions.length - 1 ? lesson(g, 1, q + 1) : lesson(g, step + 1, 0)));
    on('#stop', list);
    on('[data-mark]', (b) => {
      marks[g.id] = b.dataset.mark;
      try { localStorage.setItem(key, JSON.stringify(marks)); } catch { /* bỏ qua */ }
      celebrate('Xong một bài rồi!');
      list();
    });
  };

  list();
}
