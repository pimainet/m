import { celebrate } from '../celebrate.js';
import { LEVELS, makeProblem, nextState } from '../generator.js';
import { escapeHtml as e } from '../icons.js';

// Con càng vướng nhiều lần thì ba mẹ giúp càng sát.
const HELP = ['', 'Lần này dùng đồ thật và đọc to cùng con.', 'Lần này ba mẹ làm mẫu một đề, vừa làm vừa nói cách nghĩ.', 'Lần này ba mẹ xếp sẵn gần hết, con đặt món cuối.'];

export function renderPractice(el, ctx, back) {
  const key = `mtd_gen_${ctx.activeChild?.id || 'chung'}`;
  let state = { level: 0, history: [], helps: 0 };
  try { state = { ...state, ...JSON.parse(localStorage.getItem(key)) }; } catch { /* mới bắt đầu */ }
  if (!ctx.user.premium) state.level = 0;
  const save = () => { try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* bỏ qua */ } };
  let last = '';

  const show = (note = '') => {
    let p = makeProblem(state.level);
    for (let i = 0; i < 5 && p.seq.join() === last; i++) p = makeProblem(state.level);
    last = p.seq.join();
    const tip = HELP[Math.min(state.helps, 3)];
    el.innerHTML = `<div class="card" style="line-height:1.6">
      ${note ? `<p><strong>${e(note)}</strong></p>` : ''}
      <label class="small">Mức <select id="level">${LEVELS.map((l, i) => `<option value="${i}" ${i === state.level ? 'selected' : ''} ${i && !ctx.user.premium ? 'disabled' : ''}>${i && !ctx.user.premium ? '🔒 ' : ''}${i + 1}. ${l}</option>`).join('')}</select></label>
      ${tip ? `<p class="hint-box">${tip}</p>` : ''}
      <p>${e(p.story)}</p>
      <p style="font-size:min(2rem, ${p.level === 3 ? 6 : (56 / (p.seq.length + 1)).toFixed(1)}vw);white-space:nowrap;text-align:center">${p.seq.map(e).join(p.level === 3 ? ' → ' : ' ')} <strong>${p.level === 3 ? '→ ' : ''}?</strong></p>
      <p><strong>Hỏi con:</strong> ${e(p.questions[2])}</p>
      <details><summary>Con bí?</summary><p>${e(p.questions[0])}</p><p>${e(p.questions[1])}</p></details>
      <details><summary>Đáp án cho ba mẹ</summary><p>${e(p.answer)}</p></details>
      <div class="stack">
        <button type="button" class="btn btn-primary btn-block" data-solo="1">💪 Con tự làm</button>
        <button type="button" class="btn btn-secondary btn-block" data-solo="0">🤝 Ba mẹ có giúp</button>
        <button type="button" class="btn btn-ghost btn-block" id="back">Nghỉ thôi</button>
      </div></div>`;
    window.scrollTo({ top: 0 });
    el.querySelector('#back').addEventListener('click', back);
    el.querySelector('#level').addEventListener('change', (ev) => {
      state = { level: Number(ev.target.value), history: [], helps: 0 };
      save();
      show();
    });
    el.querySelectorAll('[data-solo]').forEach((b) => b.addEventListener('click', () => {
      const before = state.level;
      state = nextState(state, b.dataset.solo === '1', new Date().toDateString());
      const lockedUp = !ctx.user.premium && state.level > 0;
      if (lockedUp) state.level = 0;
      save();
      celebrate(state.level > before ? 'Lên mức mới!' : 'Cố gắng tốt lắm!');
      show(lockedUp ? 'Con đã vững mức 1. Các mức sau thuộc Gói gia đình.' : state.level > before ? 'Con đã vững. Mở mức mới!' : 'Đã ghi nhận. Đây là đề tiếp theo, dừng lúc nào cũng được.');
    }));
  };
  show();
}
