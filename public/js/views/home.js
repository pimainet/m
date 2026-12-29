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

  container.innerHTML = `<div class="card empty-state"><p>Đang chuẩn bị gợi ý cho ${escapeHtml(activeChild.nickname)}...</p></div>`;

  let compsData = { competencies: [] };
  let recs = { todayPlan: [], reviewSuggestions: [], transferSuggestions: [] };
  let activeSessions = [];
  try {
    const [c, r, a] = await Promise.all([
      api(`/api/competencies?childId=${encodeURIComponent(activeChild.id)}`),
      api(`/api/recommendations?childId=${encodeURIComponent(activeChild.id)}`),
      api(`/api/sessions/active?childId=${encodeURIComponent(activeChild.id)}`),
    ]);
    compsData = c;
    recs = r;
    activeSessions = a.sessions || [];
  } catch (err) {
    showToast(err.message, 'warn');
  }

  const kindBadge = (kind) => {
    if (kind === 'transfer') return `<span class="badge badge-reason">Vận dụng bài mới</span>`;
    if (kind === 'review') return `<span class="badge badge-warn">Ôn nhẹ lại</span>`;
    return `<span class="badge badge-ok">Khám phá mới</span>`;
  };

  container.innerHTML = `
    <div class="top-bar">
      <button class="brand" type="button" data-nav="#/home">
        ${UI_ICONS.logo}
        <span>Mầm Tư Duy<span class="brand-sub">${escapeHtml(user.displayName)}</span></span>
      </button>
      ${user.role === 'admin' ? `<button class="btn btn-secondary btn-sm" type="button" data-nav="#/admin">Quản trị kho bài</button>` : ''}
    </div>

    <div class="child-switcher" role="tablist" aria-label="Chọn hồ sơ bé">
      ${children
        .map(
          (ch) => `
          <button type="button" class="child-pill ${ch.id === activeChild.id ? 'active' : ''}" data-child="${escapeHtml(ch.id)}">
            ${renderAvatar(ch.avatar)}
            <span>${escapeHtml(ch.nickname)} <span class="tiny muted" style="font-weight:500">(${escapeHtml(ch.ageGroup)})</span></span>
          </button>`
        )
        .join('')}
      <button type="button" class="child-pill" data-nav="#/children?new=1" style="padding:7px 14px">
        ${UI_ICONS.plus} Thêm bé
      </button>
    </div>

    ${
      recs.ageGroupNotice
        ? `<div class="card-soft small" style="margin-bottom:12px;background:var(--warn-soft);border-color:#F3D19C;color:#7C440D">
            ${escapeHtml(recs.ageGroupNotice)}
           </div>`
        : ''
    }

    ${
      activeSessions.length > 0
        ? `<div class="card" style="border-left:5px solid var(--classify);background:#FFFBF4">
            <div class="row-between">
              <div>
                <span class="badge badge-classify">Buổi chơi đang dở</span>
                <h3 style="margin:6px 0 2px;font-size:1rem">${escapeHtml(activeSessions[0].exerciseTitle)}</h3>
                <p class="tiny muted" style="margin:0">${escapeHtml(activeSessions[0].gameTypeTitle)}</p>
              </div>
              <button class="btn btn-amber btn-sm" type="button" data-resume="${escapeHtml(activeSessions[0].id)}" data-ex="${escapeHtml(activeSessions[0].exerciseId)}">
                Chơi tiếp
              </button>
            </div>
          </div>`
        : ''
    }

    <div class="card" style="background:linear-gradient(135deg,#EBF7F2 0%,#FFF8EC 100%);border-color:#D7E8DF">
      <div class="row-between" style="align-items:flex-start">
        <div>
          <span class="tiny" style="font-weight:800;color:var(--pattern);text-transform:uppercase">Đồng hành nhẹ nhàng hôm nay</span>
          <h2 style="margin:4px 0 4px;font-size:1.18rem">10–15 phút vui cùng ${escapeHtml(activeChild.nickname)}</h2>
          <p class="small muted" style="margin:0">
            Đã hoàn thành <strong>${recs.uniqueExercisesDone || 0}</strong> / ${recs.totalApprovedExercises || 0} bài kiểm duyệt • Không cần làm vội, nghỉ khi bé mệt.
          </p>
        </div>
      </div>
    </div>

    <div class="section-title">
      <h2>Gợi ý cho buổi này</h2>
      <span class="muted">Ưu tiên cân bằng 3 nhóm</span>
    </div>

    <div class="stack">
      ${(recs.todayPlan || []).length === 0 ? `<div class="card empty-state"><p>Chưa có gợi ý mới. Ba mẹ có thể chọn trò chơi trực tiếp bên dưới.</p></div>` : ''}
      ${(recs.todayPlan || [])
        .map(
          (item) => `
          <div class="card card-clickable suggest-card" style="margin-bottom:0;border-left:4px solid ${item.competencyColor}" data-play="${escapeHtml(item.exerciseId)}" ${item.suggestedVariant ? `data-variant="${escapeHtml(item.suggestedVariant.id)}"` : ''} ${item.kind === 'review' ? 'data-review="1"' : ''}>
            <div class="suggest-body">
              <div class="row-wrap" style="margin-bottom:4px">
                ${kindBadge(item.kind)}
                <span class="badge">${escapeHtml(item.competencyTitle)}</span>
                <span class="badge">${difficultyLabel(item.difficulty)}</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.reason)}</p>
            </div>
            <button class="btn btn-primary btn-sm" type="button" style="flex-shrink:0">
              ${UI_ICONS.play} Bắt đầu
            </button>
          </div>`
        )
        .join('')}
    </div>

    <div class="section-title">
      <h2>3 nhóm năng lực tư duy</h2>
      <button class="btn-ghost tiny" type="button" data-nav="#/games" style="font-weight:700;cursor:pointer;border:none">Xem tất cả 18 dạng →</button>
    </div>

    <div class="stack">
      ${(compsData.competencies || [])
        .map((c) => {
          const pct = c.totalExercises ? Math.round((c.completedExercises / c.totalExercises) * 100) : 0;
          const iconSvg = UI_ICONS[c.icon] || UI_ICONS.pattern;
          return `
            <div class="card card-clickable comp-card" style="margin-bottom:0;border-left-color:${c.color}" data-comp="${escapeHtml(c.id)}">
              <div class="comp-icon" style="background:${c.color}18;color:${c.color}">${iconSvg}</div>
              <div class="comp-body">
                <div class="row-between">
                  <h3>${escapeHtml(c.code)}. ${escapeHtml(c.title)}</h3>
                </div>
                <p>${escapeHtml(c.description)}</p>
                <div class="row-between tiny muted" style="margin-bottom:5px">
                  <span>${c.gameTypes.length} dạng trò chơi • ${c.totalExercises} bài đã duyệt</span>
                  <strong>${c.completedExercises}/${c.totalExercises} bài</strong>
                </div>
                <div class="progress-bar">
                  <div class="progress-fill" style="width:${pct}%;background:${c.color}"></div>
                </div>
              </div>
            </div>`;
        })
        .join('')}
    </div>
  `;

  container.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => navigate(el.dataset.nav));
  });
  container.querySelectorAll('[data-child]').forEach((el) => {
    el.addEventListener('click', () => selectChild(el.dataset.child));
  });
  container.querySelectorAll('[data-comp]').forEach((el) => {
    el.addEventListener('click', () => navigate(`#/games?comp=${encodeURIComponent(el.dataset.comp)}`));
  });
  container.querySelectorAll('[data-play]').forEach((el) => {
    el.addEventListener('click', () => {
      const qs = new URLSearchParams({ ex: el.dataset.play });
      if (el.dataset.variant) qs.set('variant', el.dataset.variant);
      if (el.dataset.review) qs.set('review', '1');
      navigate(`#/play?${qs.toString()}`);
    });
  });
  container.querySelectorAll('[data-resume]').forEach((el) => {
    el.addEventListener('click', () => {
      navigate(`#/play?ex=${encodeURIComponent(el.dataset.ex)}&session=${encodeURIComponent(el.dataset.resume)}`);
    });
  });
}
