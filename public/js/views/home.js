import { celebrate } from '../celebrate.js';
import { getTopic, playHash, setTopic, TOPICS, WORLDS } from '../topic.js';
import { api } from '../api.js';
import { difficultyLabel, escapeHtml, renderAvatar, UI_ICONS } from '../icons.js';

export async function renderHomeView(container, ctx) {
  const { user, children, activeChild, selectChild, navigate, showToast } = ctx;

  if (children.length === 0) {
    container.innerHTML = `
      <div class="top-bar">
        <button class="brand" type="button" data-nav="#/home">
          ${UI_ICONS.logo}
          <span>Mầm Tư Duy<span class="brand-sub">Xin chào ${escapeHtml(user.displayName)}</span></span>
        </button>
      </div>
      <div class="card empty-state">
        <div style="font-size:2.6rem">🌱</div>
        <h3>Tạo hồ sơ đầu tiên cho bé nhé!</h3>
        <p class="small">Chỉ cần tên gọi ở nhà và nhóm tuổi — không yêu cầu tên thật, trường học hay ảnh của trẻ.</p>
        <button class="btn btn-primary" type="button" id="btn-first-child" style="margin-top:8px">
          ${UI_ICONS.plus} Tạo hồ sơ cho bé
        </button>
      </div>
    `;
    container.querySelector('#btn-first-child').addEventListener('click', () => navigate('#/children?new=1'));
    return;
  }

  const topic = getTopic(activeChild.id);
  let path;
  try {
    path = await api(`/api/path?childId=${encodeURIComponent(activeChild.id)}&topic=${topic}`);
  } catch (err) {
    container.innerHTML = `<div class="card empty-state"><p>${escapeHtml(err.message)}</p></div>`;
    return;
  }
  const names = Object.fromEntries(TOPICS);
  const world = WORLDS[topic];
  const stage = path.stages[path.current] || { title: '', done: 0, total: 0 };
  const shift = [0, 45, 65, 45, 0, -45, -65, -45];
  const nodes = Array.from({ length: stage.total }, (_, i) => {
    const x = `style="transform:translateX(${shift[i % 8]}px)"`;
    if (i === stage.done && path.next) return `<button type="button" class="node now" id="btn-learn" ${x} aria-label="Chơi bài tiếp theo">${world.guide}</button>`;
    return `<span class="node ${i < stage.done ? 'done' : ''}" ${x}>${i < stage.done ? '⭐' : ''}</span>`;
  }).join('');
  const prizes = path.stages.map((s, i) => `<span class="prize ${s.cleared ? 'won' : ''}" title="${escapeHtml(s.title)}">${world.prizes[i % 6]}</span>`).join('');

  container.innerHTML = `
    <div class="kid-top">
      <strong>${escapeHtml(activeChild.nickname)} · ⭐ ${path.done}</strong>
      <button type="button" class="btn btn-secondary btn-sm" id="btn-parent">👤 Ba mẹ (giữ)</button>
    </div>
    <div class="world" style="background:${world.bg}">
      <h2>${world.name}</h2>
      <p>${world.guide} ${world.quest}</p>
      <div class="prizes">${prizes}</div>
      <button type="button" class="btn btn-secondary btn-block" id="btn-map">🗺️ Ba mẹ chọn hành trình</button>
    </div>
    <h3 style="text-align:center">Chặng ${path.current + 1}/${path.stages.length}: ${escapeHtml(stage.title)}</h3>
    <p class="small" style="text-align:center">Qua chặng để nhận ${world.prizes[path.current % 6]}</p>
    <div class="kid-path">${nodes}<span class="node" style="font-size:2.4rem">${world.prizes[path.current % 6]}</span></div>
    ${path.mastered ? '<p style="text-align:center">🏆 Con đã khám phá hết vùng đất này! Ba mẹ chọn hành trình mới nhé.</p>' : ''}`;

  container.querySelector('#btn-learn')?.addEventListener('click', () => navigate(playHash(path.next)));

  // Ăn mừng khi vừa có thêm báu vật.
  const wonKey = `mtd_won_${activeChild.id}_${topic}`;
  const won = path.stages.filter((s) => s.cleared).length;
  try {
    const before = localStorage.getItem(wonKey);
    if (before !== null && won > Number(before)) celebrate('Con nhận được báu vật mới!');
    localStorage.setItem(wonKey, won);
  } catch { /* bỏ qua */ }

  container.querySelector('#btn-map').addEventListener('click', () => {
    container.innerHTML = `
      <h2 style="text-align:center">Bản đồ khám phá</h2>
      <p class="small" style="text-align:center">Ba mẹ chọn vùng đất cho ${escapeHtml(activeChild.nickname)}</p>
      ${TOPICS.map(([id, label]) => `<button type="button" class="world" data-topic="${id}" style="background:${WORLDS[id].bg}">
        <span style="font-size:3rem">${WORLDS[id].guide}</span>
        <strong>${WORLDS[id].name}</strong>
        <span class="small">${label}${id === topic ? ' · đang đi' : ''}</span>
      </button>`).join('')}
      <button type="button" class="btn btn-ghost btn-block" id="btn-close">← Quay lại</button>`;
    container.querySelector('#btn-close').addEventListener('click', () => renderHomeView(container, ctx));
    container.querySelectorAll('[data-topic]').forEach((el) => el.addEventListener('click', () => {
      setTopic(activeChild.id, el.dataset.topic);
      renderHomeView(container, ctx);
    }));
  });

  // Giữ nút để vào khu ba mẹ, tránh bé bấm nhầm.
  const gate = container.querySelector('#btn-parent');
  let timer;
  const open = () => parentArea();
  gate.addEventListener('pointerdown', () => { timer = setTimeout(open, 1200); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => gate.addEventListener(ev, () => clearTimeout(timer)));
  gate.addEventListener('contextmenu', (ev) => ev.preventDefault());
  gate.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') open(); });

  function parentArea() {
    document.body.classList.remove('kid');
    const link = (hash, label) => `<a class="btn btn-secondary btn-block" href="${hash}">${label}</a>`;
    container.innerHTML = `
      <h2>Khu vực ba mẹ</h2>
      <div class="child-switcher">${children.map((ch) => `<button type="button" class="child-pill ${ch.id === activeChild.id ? 'active' : ''}" data-child="${escapeHtml(ch.id)}">${escapeHtml(ch.nickname)}</button>`).join('')}</div>
      <div class="card stack">
        <p>${escapeHtml(activeChild.nickname)} đã tự làm ${path.done}/${path.total} bài ${names[topic]}.</p>
        ${TOPICS.map(([id, name]) => `<button type="button" class="btn ${id === topic ? 'btn-primary' : 'btn-secondary'} btn-block" data-topic="${id}">${id === topic ? '✓ ' : ''}${name}</button>`).join('')}
      </div>
      <div class="card stack">
        ${link('#/history', 'Lịch sử học')}
        ${link('#/guide', 'Chơi cùng con bằng đồ thật')}
        ${link('#/games', 'Chọn bài khác')}
        ${link('#/children', 'Hồ sơ bé và tài khoản')}
        ${ctx.user.role === 'admin' ? link('#/admin', 'Quản trị') : ''}
        <p class="small muted">${ctx.user.premium ? 'Bạn đang dùng Gói gia đình.' : 'Bạn đang dùng gói miễn phí.'}</p>
      </div>
      <button type="button" class="btn btn-primary btn-block" id="btn-back-kid">Đưa máy cho con</button>`;
    container.querySelectorAll('[data-child]').forEach((el) => el.addEventListener('click', () => selectChild(el.dataset.child)));
    container.querySelector('#btn-back-kid').addEventListener('click', () => { document.body.classList.add('kid'); renderHomeView(container, ctx); });
    container.querySelectorAll('[data-topic]').forEach((el) => el.addEventListener('click', () => {
      setTopic(activeChild.id, el.dataset.topic);
      document.body.classList.add('kid');
      renderHomeView(container, ctx);
    }));
  }
}
