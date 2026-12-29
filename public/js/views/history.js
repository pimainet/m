import { api } from '../api.js';
import {
  engagementLabel,
  escapeHtml,
  explanationLabel,
  formatDateTimeVi,
  supportLabel,
  transferLabel,
} from '../icons.js';

export async function renderHistoryView(container, ctx) {
  const { activeChild, navigate, showToast } = ctx;
  if (!activeChild) {
    navigate('#/children?new=1');
    return;
  }

  container.innerHTML = `<div class="card empty-state"><p>Đang tải hành trình của ${escapeHtml(activeChild.nickname)}...</p></div>`;

  let summary, historyRes, recs;
  try {
    [summary, historyRes, recs] = await Promise.all([
      api(`/api/children/${encodeURIComponent(activeChild.id)}/summary`),
      api(`/api/children/${encodeURIComponent(activeChild.id)}/history?limit=40`),
      api(`/api/recommendations?childId=${encodeURIComponent(activeChild.id)}`),
    ]);
  } catch (err) {
    showToast(err.message, 'warn');
    container.innerHTML = `<div class="card empty-state"><h3>Chưa tải được lịch sử</h3><p>${escapeHtml(err.message)}</p></div>`;
    return;
  }

  const t = summary.totals;
  const history = historyRes.history || [];

  container.innerHTML = `
    <div class="page-head">
      <div>
        <h1>Hành trình của ${escapeHtml(activeChild.nickname)}</h1>
        <p>Theo dõi mức hỗ trợ, cách giải thích và hoạt động nên ôn — không gắn nhãn hay so sánh trẻ.</p>
      </div>
    </div>

    <div class="grid-3" style="margin-bottom:14px">
      <div class="stat-card">
        <div class="stat-num" style="color:var(--pattern)">${t.completedSessions}</div>
        <div class="stat-label">Buổi hoàn thành</div>
      </div>
      <div class="stat-card">
        <div class="stat-num" style="color:var(--reason)">${t.uniqueExercisesDone}</div>
        <div class="stat-label">Bài khác nhau</div>
      </div>
      <div class="stat-card">
        <div class="stat-num" style="color:var(--classify)">${t.totalMinutes}p</div>
        <div class="stat-label">Thời gian đồng hành</div>
      </div>
    </div>

    ${
      (recs.transferSuggestions || []).length > 0 || (recs.reviewSuggestions || []).length > 0
        ? `<div class="card">
            <h2 style="margin:0 0 10px;font-size:1rem">Đề xuất vận dụng & ôn tập</h2>
            <div class="stack" style="gap:8px">
              ${(recs.transferSuggestions || [])
                .slice(0, 2)
                .map(
                  (r) => `
                  <div class="card-soft row-between" style="background:#EEF4FD;border-color:#C8DBF6">
                    <div style="flex:1;min-width:0">
                      <span class="badge badge-reason">Kiểm tra vận dụng</span>
                      <div style="font-weight:700;margin-top:3px">${escapeHtml(r.title)}</div>
                      <div class="tiny muted">${escapeHtml(r.reason)}</div>
                    </div>
                    <button class="btn btn-blue btn-sm" type="button" data-play="${escapeHtml(r.exerciseId)}">Thử bài mới</button>
                  </div>`
                )
                .join('')}
              ${(recs.reviewSuggestions || [])
                .slice(0, 2)
                .map(
                  (r) => `
                  <div class="card-soft row-between" style="background:var(--warn-soft);border-color:#F3D19C">
                    <div style="flex:1;min-width:0">
                      <span class="badge badge-warn">Nên ôn nhẹ lại</span>
                      <div style="font-weight:700;margin-top:3px">${escapeHtml(r.title)}</div>
                      <div class="tiny muted">${escapeHtml(r.reason)}</div>
                    </div>
                    <button class="btn btn-amber btn-sm" type="button" data-play="${escapeHtml(r.exerciseId)}" data-review="1">Ôn lại</button>
                  </div>`
                )
                .join('')}
            </div>
          </div>`
        : ''
    }

    <div class="section-title"><h2>Biểu hiện theo từng nhóm kỹ năng</h2></div>
    ${(summary.byCompetency || [])
      .map(
        (c) => `
        <div class="card" style="border-left:4px solid ${c.color}">
          <div class="row-between" style="margin-bottom:8px">
            <h3 style="margin:0;color:${c.color};font-size:1rem">${escapeHtml(c.code)}. ${escapeHtml(c.title)}</h3>
            <span class="badge">${c.practicedGameTypes}/${c.totalGameTypes} dạng đã thử</span>
          </div>
          ${c.gameTypes
            .map((gt) => {
              const badge =
                gt.sessionCount === 0
                  ? `<span class="badge">Chưa thử</span>`
                  : `<span class="badge badge-ok">${supportLabel(gt.latestSupportLevel)}</span>`;
              return `
                <div class="matrix-row">
                  <div style="flex:1;min-width:0">
                    <div style="font-weight:700;font-size:0.9rem">${escapeHtml(gt.title)}</div>
                    <div class="tiny muted">
                      ${gt.uniqueExercisesDone}/${gt.totalExercises} bài
                      ${gt.latestExplanationQuality ? ` • ${escapeHtml(explanationLabel(gt.latestExplanationQuality))}` : ''}
                    </div>
                  </div>
                  <div class="row" style="gap:6px">
                    ${badge}
                    <button class="btn btn-secondary btn-sm" type="button" data-gt="${escapeHtml(gt.gameTypeId)}">Chọn bài</button>
                  </div>
                </div>`;
            })
            .join('')}
        </div>`
      )
      .join('')}

    <div class="section-title"><h2>Nhật ký các buổi gần đây (${history.length})</h2></div>
    ${
      history.length === 0
        ? `<div class="card empty-state"><p>Chưa có buổi chơi nào được lưu. Bắt đầu một hoạt động ngắn từ Trang chủ nhé!</p></div>`
        : `<div class="stack">
            ${history
              .map(
                (h) => `
                <div class="card" style="margin-bottom:0">
                  <div class="row-between" style="align-items:flex-start">
                    <div>
                      <div class="row-wrap" style="margin-bottom:4px">
                        <span class="badge" style="background:${h.competencyColor}18;color:${h.competencyColor}">${escapeHtml(h.competencyTitle)}</span>
                        <span class="badge ${h.status === 'ended_early' ? 'badge-warn' : 'badge-ok'}">${h.status === 'ended_early' ? 'Dừng sớm' : 'Hoàn thành'}</span>
                        <span class="tiny muted">${formatDateTimeVi(h.completedAt || h.startedAt)}</span>
                      </div>
                      <div style="font-weight:800">${escapeHtml(h.exerciseTitle)}</div>
                      <div class="tiny muted" style="margin-top:2px">
                        Hỗ trợ: <strong>${escapeHtml(supportLabel(h.supportLevel))}</strong> •
                        Giải thích: <strong>${escapeHtml(explanationLabel(h.explanationQuality))}</strong> •
                        Cảm xúc: <strong>${escapeHtml(engagementLabel(h.engagement))}</strong>
                      </div>
                      <div class="tiny muted">Đánh giá bước tiếp: ${escapeHtml(transferLabel(h.transferReadiness))}</div>
                      ${h.childExplanation ? `<div class="small" style="margin-top:6px;background:var(--surface-soft);padding:6px 10px;border-radius:10px"><strong>Con giải thích:</strong> “${escapeHtml(h.childExplanation)}”</div>` : ''}
                      ${h.parentObservation ? `<div class="small muted" style="margin-top:4px"><strong>Ghi chú cha mẹ:</strong> ${escapeHtml(h.parentObservation)}</div>` : ''}
                    </div>
                    <button class="btn btn-ghost btn-sm" type="button" data-del-ses="${escapeHtml(h.id)}" title="Xóa ghi nhận này" style="color:var(--danger)">Xóa</button>
                  </div>
                </div>`
              )
              .join('')}
           </div>`
    }
  `;

  container.querySelectorAll('[data-play]').forEach((el) => {
    el.addEventListener('click', () => {
      const qs = new URLSearchParams({ ex: el.dataset.play });
      if (el.dataset.review) qs.set('review', '1');
      navigate(`#/play?${qs.toString()}`);
    });
  });
  container.querySelectorAll('[data-gt]').forEach((el) => {
    el.addEventListener('click', () => navigate(`#/games?gt=${encodeURIComponent(el.dataset.gt)}`));
  });
  container.querySelectorAll('[data-del-ses]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!window.confirm('Xóa ghi nhận buổi chơi này?')) return;
      try {
        await api(`/api/sessions/${btn.dataset.delSes}`, { method: 'DELETE' });
        showToast('Đã xóa ghi nhận.', 'ok');
        renderHistoryView(container, ctx);
      } catch (err) {
        showToast(err.message, 'err');
      }
    });
  });
}
