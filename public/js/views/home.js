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
  const suggestion = TOPICS[(TOPICS.findIndex(([id]) => id === topic) + 1) % TOPICS.length];

  container.innerHTML = `
    <div class="child-switcher">
      ${children.map((ch) => `<button type="button" class="child-pill ${ch.id === activeChild.id ? 'active' : ''}" data-child="${escapeHtml(ch.id)}">${escapeHtml(ch.nickname)}</button>`).join('')}
    </div>
    <div class="card" style="text-align:center">
      <div class="tiny muted">${escapeHtml(activeChild.nickname)} đang học</div>
      <h2 style="font-size:1.6rem">${names[topic]}</h2>
      <progress value="${path.done}" max="${path.total || 1}" style="width:100%;height:14px"></progress>
      <p class="small">Đã tự làm ${path.done}/${path.total} bài</p>
      ${path.next ? '<button type="button" class="btn btn-primary btn-block" id="btn-learn" style="font-size:1.25rem">Học tiếp ▶</button>' : '<p>Chưa có bài.</p>'}
    </div>
    ${path.mastered ? `<div class="card" style="text-align:center">
      <p>🏆 <strong>${escapeHtml(activeChild.nickname)} rất giỏi chuyên đề này!</strong></p>
      <button type="button" class="btn btn-secondary btn-block" data-topic="${suggestion[0]}">Chuyển sang ${suggestion[1]}</button>
    </div>` : ''}
    <details class="card">
      <summary>Ba mẹ đổi chuyên đề</summary>
      <div class="stack">${TOPICS.map(([id, name]) => `<button type="button" class="btn btn-secondary btn-block" data-topic="${id}" ${id === topic ? 'disabled' : ''}>${name}</button>`).join('')}</div>
    </details>`;

  container.querySelector('#btn-learn')?.addEventListener('click', () => navigate(playHash(path.next)));
  container.querySelectorAll('[data-child]').forEach((el) => el.addEventListener('click', () => selectChild(el.dataset.child)));
  container.querySelectorAll('[data-topic]').forEach((el) => el.addEventListener('click', () => {
    setTopic(activeChild.id, el.dataset.topic);
    renderHomeView(container, ctx);
  }));
}
