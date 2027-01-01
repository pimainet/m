import { getTopic, playHash, setTopic, TOPICS } from '../topic.js';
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
  // Mỗi chặng 10 bài: đã làm là sao, bài hiện tại là nút chơi, cuối chặng là quà.
  const inStage = path.done % 10;
  const stage = Math.floor(path.done / 10) + 1;
  const shift = [0, 45, 65, 45, 0, -45, -65, -45];
  const nodes = Array.from({ length: 10 }, (_, i) => {
    const x = `style="transform:translateX(${shift[i % 8]}px)"`;
    if (i === inStage && path.next) return `<button type="button" class="node now" id="btn-learn" ${x} aria-label="Chơi bài tiếp theo">▶</button>`;
    return `<span class="node ${i < inStage ? 'done' : ''}" ${x}>${i < inStage ? '⭐' : i === 9 ? '🎁' : ''}</span>`;
  }).join('');

  container.innerHTML = `
    <div class="kid-top">
      <strong>${escapeHtml(activeChild.nickname)} · ⭐ ${path.done}</strong>
      <button type="button" class="btn btn-secondary btn-sm" id="btn-parent">👤 Ba mẹ (giữ)</button>
    </div>
    <h2 style="text-align:center">${names[topic]} · Chặng ${stage}</h2>
    <div class="kid-path">${nodes}</div>
    ${path.mastered ? `<p style="text-align:center">🏆 ${escapeHtml(activeChild.nickname)} giỏi lắm! Ba mẹ vào mục Ba mẹ để mở chuyên đề mới.</p>` : ''}`;

  container.querySelector('#btn-learn')?.addEventListener('click', () => navigate(playHash(path.next)));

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
