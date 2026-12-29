import { api } from '../api.js';
import { difficultyLabel, escapeHtml, supportLabel, UI_ICONS } from '../icons.js';

export async function renderGamesView(container, ctx) {
  const { activeChild, navigate, showToast, query } = ctx;
  const selectedComp = query.get('comp') || '';
  const selectedGt = query.get('gt') || '';

  if (!activeChild) {
    navigate('#/children?new=1');
    return;
  }

  container.innerHTML = `<div class="card empty-state"><p>Đang tải kho trò chơi...</p></div>`;

  // If a specific game type is selected, show its exercise list
  if (selectedGt) {
    let data;
    try {
      data = await api(`/api/game-types/${encodeURIComponent(selectedGt)}/exercises?childId=${encodeURIComponent(activeChild.id)}`);
    } catch (err) {
      showToast(err.message, 'err');
      navigate('#/games');
      return;
    }

    const { competency, gameType, exercises } = data;
    container.innerHTML = `
      <div class="page-head">
        <button class="btn-icon" type="button" id="btn-back-games" aria-label="Quay lại">${UI_ICONS.back}</button>
        <div>
          <span class="tiny" style="font-weight:800;color:${competency?.color || 'var(--pattern)'}">${escapeHtml(competency?.title || '')}</span>
          <h1>${escapeHtml(gameType.title)}</h1>
          <p>${escapeHtml(gameType.description)}</p>
        </div>
      </div>

      <div class="stack">
        ${exercises
          .map((ex, idx) => {
            const ls = ex.lastSession;
            let statusBadge = `<span class="badge badge-ok">Bài mới</span>`;
            if (ls) {
              if (ls.transferReadiness === 'needs_review' || ls.status === 'ended_early') {
                statusBadge = `<span class="badge badge-warn">Nên thử lại</span>`;
              } else {
                statusBadge = `<span class="badge">${supportLabel(ls.supportLevel)}</span>`;
              }
            }
            return `
              <div class="card card-clickable" style="margin-bottom:0;border-left:4px solid ${competency?.color || 'var(--pattern)'}" data-play="${escapeHtml(ex.id)}">
                <div class="row-between" style="align-items:flex-start">
                  <div style="flex:1;min-width:0">
                    <div class="row-wrap" style="margin-bottom:5px">
                      <span class="tiny muted" style="font-weight:800">${escapeHtml(ex.id)}</span>
                      <span class="badge">${difficultyLabel(ex.difficulty)}</span>
                      ${statusBadge}
                      ${ex.variantCount > 0 ? `<span class="badge badge-reason">+${ex.variantCount} biến thể</span>` : ''}
                    </div>
                    <h3 style="margin:0 0 4px;font-size:1rem">${idx + 1}. ${escapeHtml(ex.title)}</h3>
                    <p class="small muted" style="margin:0">${escapeHtml(ex.thinkingGoal)}</p>
                  </div>
                  <button class="btn btn-primary btn-sm" type="button" style="flex-shrink:0">Chơi</button>
                </div>
              </div>`;
          })
          .join('')}
      </div>
    `;

    container.querySelector('#btn-back-games').addEventListener('click', () => {
      navigate(competency ? `#/games?comp=${encodeURIComponent(competency.id)}` : '#/games');
    });
    container.querySelectorAll('[data-play]').forEach((el) => {
      el.addEventListener('click', () => navigate(`#/play?ex=${encodeURIComponent(el.dataset.play)}`));
    });
    return;
  }

  // Otherwise show competencies + 18 game types
  let res;
  try {
    res = await api(`/api/competencies?childId=${encodeURIComponent(activeChild.id)}`);
  } catch (err) {
    showToast(err.message, 'err');
    return;
  }

  const comps = res.competencies || [];
  const filtered = selectedComp ? comps.filter((c) => c.id === selectedComp) : comps;

  container.innerHTML = `
    <div class="page-head">
      <div>
        <h1>Kho hoạt động tư duy</h1>
        <p>Đang chọn: <strong>${escapeHtml(activeChild.nickname)}</strong> (${escapeHtml(activeChild.ageGroup)} tuổi)</p>
      </div>
    </div>

    <div class="row-wrap" style="margin-bottom:14px">
      <button type="button" class="btn-chip ${!selectedComp ? 'active' : ''}" data-filter="">Tất cả (18 dạng)</button>
      ${comps
        .map(
          (c) => `<button type="button" class="btn-chip ${selectedComp === c.id ? 'active' : ''}" data-filter="${escapeHtml(c.id)}">${escapeHtml(c.code)}. ${escapeHtml(c.shortTitle)}</button>`
        )
        .join('')}
    </div>

    ${filtered
      .map(
        (c) => `
        <div class="section-title">
          <h2 style="color:${c.color}">${escapeHtml(c.code)}. ${escapeHtml(c.title)}</h2>
          <span class="tiny muted">${c.completedExercises}/${c.totalExercises} bài</span>
        </div>
        <div class="grid-2" style="margin-bottom:16px">
          ${c.gameTypes
            .map(
              (gt) => `
              <div class="gt-card" style="border-top:4px solid ${c.color}" data-gt="${escapeHtml(gt.id)}">
                <div class="row-between">
                  <span class="tiny muted" style="font-weight:700">${gt.completedCount}/${gt.exerciseCount} bài</span>
                  <span class="badge" style="background:${c.color}18;color:${c.color}">Mục tiêu ${gt.targetBankSize}</span>
                </div>
                <h3>${escapeHtml(gt.title)}</h3>
                <p>${escapeHtml(gt.description)}</p>
              </div>`
            )
            .join('')}
        </div>`
      )
      .join('')}
  `;

  container.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigate(btn.dataset.filter ? `#/games?comp=${encodeURIComponent(btn.dataset.filter)}` : '#/games');
    });
  });
  container.querySelectorAll('[data-gt]').forEach((card) => {
    card.addEventListener('click', () => navigate(`#/games?gt=${encodeURIComponent(card.dataset.gt)}`));
  });
}
