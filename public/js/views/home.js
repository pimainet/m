import { isMuted, toggleMute } from '../sound.js';
import { scene } from '../scene.js';
import { celebrate } from '../celebrate.js';
import { greeting, mascot, memories } from '../mascot.js';
import { speak } from '../speak.js';
import { getLevel, getTopic, pathUrl, playHash, setLevel, setTopic, TOPICS, WORLDS } from '../topic.js';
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
  const names = Object.fromEntries(TOPICS);
  // Không có ?world: màn chọn vùng đất. Có: bản đồ hành trình của vùng đó.
  const view = new URLSearchParams(location.hash.split('?')[1] || '').get('world');
  let paths;
  try {
    paths = Object.fromEntries(await Promise.all(TOPICS.map(async ([id]) =>
      [id, await api(pathUrl(activeChild.id, id))])));
  } catch (err) {
    container.innerHTML = `<div class="card empty-state"><p>${escapeHtml(err.message)}</p></div>`;
    return;
  }
  const path = paths[topic];
  const stars = TOPICS.reduce((n, [id]) => n + paths[id].done, 0);
  const top = `<div class="kid-top">
      <strong>${escapeHtml(activeChild.nickname)} · ⭐ ${stars}</strong>
      <button type="button" class="btn btn-secondary btn-sm" id="btn-parent">👤 Ba mẹ (giữ)</button>
    </div>`;

  // Bắp chào theo lần gặp trước; lớn lên theo tổng số trạm đã qua.
  const cleared = TOPICS.reduce((n, [id]) => n + paths[id].stages.filter((s) => s.cleared).length, 0);
  const seenKey = `mtd_dau_${activeChild.id}`;
  const today = new Date().toDateString();
  let last = null;
  try { last = JSON.parse(localStorage.getItem(seenKey)); } catch { /* lần đầu */ }
  const says = greeting(activeChild.nickname, cleared, last, today);
  try { localStorage.setItem(seenKey, JSON.stringify({ day: today, cleared })); } catch { /* bỏ qua */ }
  if (last && cleared > last.cleared) celebrate('Bắp nhớ ra thêm chuyện!', cleared);
  const diary = memories(cleared);
  const friend = `<div class="friend">
      <button type="button" id="btn-dau" aria-label="Nghe Bắp nói">${mascot(cleared, 'happy', 110)}</button>
      <div class="bubble" aria-live="polite">${escapeHtml(says)}</div>
    </div>
    ${diary.length ? `<details class="card"><summary>📖 Chuyện Bắp đã nhớ (${diary.length})</summary>${diary.map((m) => `<p>${escapeHtml(m)}</p>`).join('')}</details>` : ''}`;

  if (view !== topic) {
    container.innerHTML = `${top}${friend}<h2 style="text-align:center">Mình đi tìm nhà ở đâu?</h2>
      ${TOPICS.map(([id]) => {
        const w = WORLDS[id];
        const p = paths[id];
        return `<button type="button" class="land ${id === topic ? 'open' : 'shut'}" data-world="${id}" style="background:${w.bg}">
          ${scene(id)}
          <span class="land-art">${w.guide}</span>
          <strong>${w.name}</strong>
          <span class="land-prizes">${p.stages.map((s, i) => `<i class="${s.cleared ? 'won' : ''}">${w.prizes[i % 6]}</i>`).join('')}</span>
          <span class="land-go">${id === topic ? '▶ Khám phá' : '🔒 Ba mẹ mở'}</span>
        </button>`;
      }).join('')}`;
    container.querySelectorAll('[data-world]').forEach((el) => el.addEventListener('click', () => {
      const id = el.dataset.world;
      if (id !== topic) {
        if (!window.confirm(`Ba mẹ mở ${WORLDS[id].name} (${names[id]}) cho con?`)) return;
        setTopic(activeChild.id, id);
      }
      navigate(`#/home?world=${id}`);
    }));
  } else {
    const world = WORLDS[topic];
    container.innerHTML = `${top}
      <div class="trail" style="background:${world.bg}">
        ${scene(topic, true)}
        <button type="button" class="btn btn-secondary btn-sm" id="btn-lands">← Bản đồ</button>
        <h2>${world.name}</h2>
        <p>${world.guide} ${world.quest}</p>
        <ol>${path.stages.map((s, i) => {
          const state = s.cleared ? 'won' : i === path.current ? 'now' : s.skipped ? 'skipped' : 'later';
          return `<li class="${state}">
            <button type="button" class="station" data-stage="${i}">
              <span class="station-art">${state === 'later' ? '🔒' : world.prizes[i % 6]}</span>
            </button>
            <div class="station-name">${escapeHtml(s.title)}</div>
            ${state === 'now' ? `<div class="steps" aria-label="Đã đi ${s.done} trên ${s.total} bước">${Array.from({ length: s.total }, (_, n) => `<b class="${n < s.done ? 'walked' : ''}">${n < s.done ? '🐾' : ''}</b>`).join('')}<span style="left:${(Math.min(s.done, s.total - 1) + 0.5) * (100 / s.total)}%">🐕</span></div><button type="button" class="btn btn-primary" data-stage="${i}" id="btn-learn">▶ Chơi</button>` : ''}
          </li>`;
        }).join('')}</ol>
        <p class="small">Bắp: “Qua trạm này, biết đâu tớ nhớ thêm được gì đó!”</p>
        <div class="chest">${path.mastered ? '🏆' : '🎁'}</div>
      </div>`;
    container.querySelector('#btn-lands').addEventListener('click', () => navigate('#/home'));
    container.querySelectorAll('[data-stage]').forEach((el) => el.addEventListener('click', () => {
      const i = Number(el.dataset.stage);
      if (i > path.current && !path.stages[i].cleared && !path.stages[i].skipped) return ctx.showToast('Con qua chặng trước đã nhé!', 'warn');
      navigate(playHash(i === path.current ? path.next : path.stages[i].play));
    }));
    container.querySelector('li.now')?.scrollIntoView({ block: 'center' });
  }

  container.querySelector('#btn-dau')?.addEventListener('click', (ev) => {
    ev.currentTarget.classList.remove('hop');
    void ev.currentTarget.offsetWidth;
    ev.currentTarget.classList.add('hop');
    speak(says, (msg) => ctx.showToast(msg, 'warn'));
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
        <label class="small">Mức độ <select id="sel-level">
          ${['Tự động', 'Dễ', 'Vừa', 'Khó'].map((l, i) => `<option value="${i}" ${getLevel(activeChild.id) === i ? 'selected' : ''}>${l}${i === 0 ? ` (đang là mức ${path.auto})` : ''}</option>`).join('')}
        </select></label>
        ${TOPICS.map(([id, name]) => `<button type="button" class="btn ${id === topic ? 'btn-primary' : 'btn-secondary'} btn-block" data-topic="${id}">${id === topic ? '✓ ' : ''}${name}</button>`).join('')}
      </div>
      <div class="card stack">
        ${link('#/history', 'Lịch sử học')}
        ${link('#/guide', 'Chơi cùng con bằng đồ thật')}
        ${link('#/games', 'Chọn bài khác')}
        ${link('#/children', 'Hồ sơ bé và tài khoản')}
        ${ctx.user.role === 'admin' ? link('#/admin', 'Quản trị') : ''}
        <button type="button" class="btn btn-secondary btn-block" id="btn-mute">${isMuted() ? '🔇 Âm thanh: Tắt' : '🔊 Âm thanh: Bật'}</button>
        <p class="tiny muted">Hoạt hình chú chó: Animated Noto Emoji © Google, CC BY 4.0.</p>
        <p class="small muted">${ctx.user.premium ? 'Bạn đang dùng Gói gia đình.' : 'Bạn đang dùng gói miễn phí.'}</p>
      </div>
      <button type="button" class="btn btn-primary btn-block" id="btn-back-kid">Đưa máy cho con</button>`;
    container.querySelectorAll('[data-child]').forEach((el) => el.addEventListener('click', () => selectChild(el.dataset.child)));
    container.querySelector('#sel-level').addEventListener('change', (ev) => { setLevel(activeChild.id, ev.target.value); document.body.classList.add('kid'); renderHomeView(container, ctx); });
    container.querySelector('#btn-mute').addEventListener('click', () => { toggleMute(); parentArea(); });
    container.querySelector('#btn-back-kid').addEventListener('click', () => { document.body.classList.add('kid'); renderHomeView(container, ctx); });
    container.querySelectorAll('[data-topic]').forEach((el) => el.addEventListener('click', () => {
      setTopic(activeChild.id, el.dataset.topic);
      document.body.classList.add('kid');
      renderHomeView(container, ctx);
    }));
  }
}
