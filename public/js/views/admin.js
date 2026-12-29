import { api } from '../api.js';
import { escapeHtml, formatDateTimeVi, statusLabel } from '../icons.js';

export async function renderAdminView(container, ctx) {
  const { user, navigate, showToast } = ctx;

  if (!user || user.role !== 'admin') {
    container.innerHTML = `
      <div class="card empty-state">
        <div style="font-size:2.4rem">🔒</div>
        <h3>Khu vực dành cho người kiểm duyệt nội dung</h3>
        <p class="small">Tài khoản phụ huynh (${escapeHtml(user?.email || '')}) chỉ xem các bài tập đã được kiểm duyệt. Để quản trị ngân hàng bài tập, hãy dùng tài khoản có quyền <code>admin</code>.</p>
        <p class="tiny muted">Gợi ý kỹ thuật cho chủ dự án: chạy <code>npm run make-admin -- ${escapeHtml(user?.email || 'email')}</code> hoặc <code>npm run seed:demo</code>.</p>
        <button class="btn btn-primary" type="button" id="back-home" style="margin-top:8px">Quay về Trang chủ</button>
      </div>
    `;
    container.querySelector('#back-home').addEventListener('click', () => navigate('#/home'));
    return;
  }

  let tab = 'overview'; // overview | exercises | templates | import
  let filterStatus = '';
  let filterGt = '';
  let searchQ = '';
  let overview = null;
  let exercises = [];
  let templates = [];

  const loadData = async () => {
    const [ov, tRes] = await Promise.all([
      api('/api/admin/overview'),
      api('/api/admin/templates'),
    ]);
    overview = ov;
    templates = tRes.templates || [];
    const qs = new URLSearchParams();
    if (filterStatus) qs.set('status', filterStatus);
    if (filterGt) qs.set('gameTypeId', filterGt);
    if (searchQ) qs.set('q', searchQ);
    const eRes = await api(`/api/admin/exercises?${qs.toString()}`);
    exercises = eRes.exercises || [];
  };

  try {
    await loadData();
  } catch (err) {
    showToast(err.message, 'err');
    return;
  }

  const render = () => {
    const statusBadge = (s) => {
      if (s === 'approved') return `<span class="badge badge-ok">${statusLabel(s)}</span>`;
      if (s === 'pending_review') return `<span class="badge badge-warn">${statusLabel(s)}</span>`;
      if (s === 'deprecated') return `<span class="badge badge-danger">${statusLabel(s)}</span>`;
      return `<span class="badge">${statusLabel(s)}</span>`;
    };

    container.innerHTML = `
      <div class="page-head">
        <div style="flex:1">
          <h1>Quản trị ngân hàng nội dung</h1>
          <p>Kiểm duyệt thủ công, quản lý mẫu gốc, biến thể và lịch sử phiên bản. Không tự động xuất bản nội dung chưa duyệt.</p>
        </div>
        <button class="btn btn-secondary btn-sm" type="button" id="btn-export-bank">Xuất JSON</button>
      </div>

      <div class="row-wrap" style="margin-bottom:14px">
        <button type="button" class="btn-chip ${tab === 'overview' ? 'active' : ''}" data-tab="overview">Tổng quan</button>
        <button type="button" class="btn-chip ${tab === 'exercises' ? 'active' : ''}" data-tab="exercises">Bài tập (${overview.totalExercises})</button>
        <button type="button" class="btn-chip ${tab === 'templates' ? 'active' : ''}" data-tab="templates">Mẫu gốc (${overview.totalTemplates})</button>
        <button type="button" class="btn-chip ${tab === 'import' ? 'active' : ''}" data-tab="import">Nhập JSON / Tạo bài</button>
      </div>

      <div id="admin-body"></div>
    `;

    const body = container.querySelector('#admin-body');

    if (tab === 'overview') {
      body.innerHTML = `
        <div class="grid-3" style="margin-bottom:14px">
          <div class="stat-card"><div class="stat-num" style="color:var(--pattern)">${overview.totalGameTypes}</div><div class="stat-label">Dạng trò chơi</div></div>
          <div class="stat-card"><div class="stat-num" style="color:var(--reason)">${overview.totalTemplates}</div><div class="stat-label">Mẫu gốc</div></div>
          <div class="stat-card"><div class="stat-num" style="color:var(--classify)">${overview.totalExercises}</div><div class="stat-label">Bài tập (${overview.totalVariants} biến thể)</div></div>
        </div>
        <div class="card">
          <h2 style="margin:0 0 10px;font-size:1rem">Tiến độ theo từng dạng trò chơi (mục tiêu dài hạn 100 bài/dạng)</h2>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Mã</th><th>Dạng trò chơi</th><th>Mẫu gốc</th><th>Đã duyệt / Tổng</th><th>Lộ trình 100 bài</th></tr></thead>
              <tbody>
                ${overview.perGameType
                  .map((g) => {
                    const pct = Math.min(100, Math.round((g.approvedCount / g.targetBankSize) * 100));
                    return `<tr>
                      <td><code>${escapeHtml(g.id)}</code></td>
                      <td><strong>${escapeHtml(g.title)}</strong></td>
                      <td>${g.templateCount}</td>
                      <td>${g.approvedCount} / ${g.totalCount}</td>
                      <td style="min-width:120px">
                        <div class="progress-bar"><div class="progress-fill" style="width:${Math.max(4, pct)}%;background:var(--pattern)"></div></div>
                        <span class="tiny muted">${pct}% (${g.approvedCount}/${g.targetBankSize})</span>
                      </td>
                    </tr>`;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (tab === 'exercises') {
      body.innerHTML = `
        <div class="card">
          <div class="grid-3" style="margin-bottom:10px">
            <input id="adm-q" type="text" placeholder="Tìm mã hoặc tiêu đề..." value="${escapeHtml(searchQ)}" style="padding:8px 10px;border:1px solid var(--line);border-radius:10px" />
            <select id="adm-gt" style="padding:8px 10px;border:1px solid var(--line);border-radius:10px">
              <option value="">Tất cả dạng trò chơi</option>
              ${overview.perGameType.map((g) => `<option value="${escapeHtml(g.id)}" ${filterGt === g.id ? 'selected' : ''}>${escapeHtml(g.title)}</option>`).join('')}
            </select>
            <select id="adm-st" style="padding:8px 10px;border:1px solid var(--line);border-radius:10px">
              <option value="">Tất cả trạng thái</option>
              <option value="approved" ${filterStatus === 'approved' ? 'selected' : ''}>Đã xuất bản</option>
              <option value="pending_review" ${filterStatus === 'pending_review' ? 'selected' : ''}>Chờ duyệt</option>
              <option value="draft" ${filterStatus === 'draft' ? 'selected' : ''}>Bản nháp</option>
              <option value="deprecated" ${filterStatus === 'deprecated' ? 'selected' : ''}>Ngừng dùng</option>
            </select>
          </div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Mã / Phiên bản</th><th>Tiêu đề & Dạng</th><th>Tuổi / Mức</th><th>Trạng thái</th><th>Hành động</th></tr></thead>
              <tbody>
                ${exercises
                  .map(
                    (ex) => `<tr>
                      <td><code>${escapeHtml(ex.id)}</code><div class="tiny muted">v${escapeHtml(ex.contentVersion)} • ${ex.variants.length} BT</div></td>
                      <td><strong>${escapeHtml(ex.title)}</strong><div class="tiny muted">${escapeHtml(ex.gameTypeId)} • ${escapeHtml(ex.templateId)}</div></td>
                      <td>${escapeHtml(ex.ageGroup)} / Mức ${ex.difficulty}</td>
                      <td>${statusBadge(ex.reviewStatus)}</td>
                      <td>
                        <div class="row-wrap" style="gap:4px">
                          ${ex.reviewStatus !== 'approved' ? `<button class="btn btn-primary btn-sm" type="button" data-review-act="approve" data-id="${escapeHtml(ex.id)}">Duyệt</button>` : ''}
                          ${ex.reviewStatus === 'approved' ? `<button class="btn btn-danger btn-sm" type="button" data-review-act="deprecate" data-id="${escapeHtml(ex.id)}">Ngừng</button>` : ''}
                          <button class="btn btn-secondary btn-sm" type="button" data-edit-ex="${escapeHtml(ex.id)}">Sửa</button>
                          <button class="btn btn-secondary btn-sm" type="button" data-ver="${escapeHtml(ex.id)}">Lịch sử</button>
                        </div>
                      </td>
                    </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;

      const applyFilter = async () => {
        searchQ = body.querySelector('#adm-q').value.trim();
        filterGt = body.querySelector('#adm-gt').value;
        filterStatus = body.querySelector('#adm-st').value;
        await loadData();
        render();
      };
      body.querySelector('#adm-gt').addEventListener('change', applyFilter);
      body.querySelector('#adm-st').addEventListener('change', applyFilter);
      body.querySelector('#adm-q').addEventListener('change', applyFilter);

      body.querySelectorAll('[data-review-act]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          try {
            await api(`/api/admin/exercises/${btn.dataset.id}/review`, {
              method: 'POST',
              body: { action: btn.dataset.reviewAct },
            });
            showToast('Đã cập nhật trạng thái kiểm duyệt.', 'ok');
            await loadData();
            render();
          } catch (err) {
            showToast(err.message, 'err');
          }
        });
      });

      body.querySelectorAll('[data-ver]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const data = await api(`/api/admin/exercises/${btn.dataset.ver}/versions`);
          const modalRoot = document.getElementById('modal-root');
          modalRoot.innerHTML = `
            <div class="modal-backdrop">
              <div class="modal-panel">
                <div class="row-between" style="margin-bottom:10px">
                  <h3 style="margin:0">Lịch sử phiên bản: ${escapeHtml(btn.dataset.ver)}</h3>
                  <button class="btn btn-secondary btn-sm" type="button" id="close-modal">Đóng</button>
                </div>
                <div class="stack">
                  ${(data.versions || [])
                    .map(
                      (v) => `<div class="card-soft"><strong>v${escapeHtml(v.version)}</strong> — ${escapeHtml(v.change_note)}<div class="tiny muted">${escapeHtml(v.changed_by || '')} • ${formatDateTimeVi(v.created_at)}</div></div>`
                    )
                    .join('')}
                </div>
              </div>
            </div>
          `;
          modalRoot.querySelector('#close-modal').addEventListener('click', () => { modalRoot.innerHTML = ''; });
        });
      });

      body.querySelectorAll('[data-edit-ex]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ex = exercises.find((x) => x.id === btn.dataset.editEx);
          if (!ex) return;
          const modalRoot = document.getElementById('modal-root');
          modalRoot.innerHTML = `
            <div class="modal-backdrop">
              <div class="modal-panel">
                <div class="row-between" style="margin-bottom:10px">
                  <h3 style="margin:0">Sửa nhanh: ${escapeHtml(ex.id)}</h3>
                  <button class="btn btn-secondary btn-sm" type="button" id="close-modal">Đóng</button>
                </div>
                <form id="edit-ex-form">
                  <div class="field"><label>Tiêu đề</label><input id="ed-title" value="${escapeHtml(ex.title)}" required /></div>
                  <div class="grid-2">
                    <div class="field"><label>Nhóm tuổi</label>
                      <select id="ed-age">
                        ${['3-4', '4-5', '6-8', '9-10'].map((a) => `<option value="${a}" ${ex.ageGroup === a ? 'selected' : ''}>${a}</option>`).join('')}
                      </select>
                    </div>
                    <div class="field"><label>Độ khó</label>
                      <select id="ed-diff">
                        ${[1, 2, 3].map((d) => `<option value="${d}" ${ex.difficulty === d ? 'selected' : ''}>Mức ${d}</option>`).join('')}
                      </select>
                    </div>
                  </div>
                  <div class="field"><label>Câu hỏi</label><textarea id="ed-q" required>${escapeHtml(ex.question)}</textarea></div>
                  <div class="field"><label>Giải thích</label><textarea id="ed-exp" required>${escapeHtml(ex.explanation)}</textarea></div>
                  <div class="field"><label>Ghi chú thay đổi phiên bản</label><input id="ed-note" placeholder="Ví dụ: Làm rõ wording cho trẻ dễ hiểu hơn" /></div>
                  <button class="btn btn-primary btn-block" type="submit">Lưu phiên bản mới</button>
                </form>
              </div>
            </div>
          `;
          modalRoot.querySelector('#close-modal').addEventListener('click', () => { modalRoot.innerHTML = ''; });
          modalRoot.querySelector('#edit-ex-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            try {
              await api(`/api/admin/exercises/${ex.id}`, {
                method: 'PATCH',
                body: {
                  title: modalRoot.querySelector('#ed-title').value.trim(),
                  ageGroup: modalRoot.querySelector('#ed-age').value,
                  difficulty: Number(modalRoot.querySelector('#ed-diff').value),
                  question: modalRoot.querySelector('#ed-q').value.trim(),
                  explanation: modalRoot.querySelector('#ed-exp').value.trim(),
                  changeNote: modalRoot.querySelector('#ed-note').value.trim() || 'Cập nhật nội dung',
                },
              });
              modalRoot.innerHTML = '';
              showToast('Đã lưu phiên bản mới!', 'ok');
              await loadData();
              render();
            } catch (err) {
              showToast(err.message, 'err');
            }
          });
        });
      });
    } else if (tab === 'templates') {
      body.innerHTML = `
        <div class="card">
          <h2 style="margin:0 0 10px;font-size:1rem">Thêm mẫu gốc mới</h2>
          <form id="tpl-form" class="grid-2">
            <div class="field"><label>Mã mẫu gốc</label><input id="tpl-id" placeholder="TPL-PAT-NEXT-3" required /></div>
            <div class="field"><label>Dạng trò chơi</label>
              <select id="tpl-gt">
                ${overview.perGameType.map((g) => `<option value="${escapeHtml(g.id)}">${escapeHtml(g.title)}</option>`).join('')}
              </select>
            </div>
            <div class="field"><label>Tên mẫu gốc</label><input id="tpl-title" placeholder="Ví dụ: Lặp chu kỳ 4 phần tử ABCD" required /></div>
            <div class="field"><label>Cấu trúc tư duy</label><input id="tpl-str" placeholder="Mô tả cấu trúc tư duy cần luyện" required /></div>
            <div style="grid-column:1 / -1"><button class="btn btn-primary btn-sm" type="submit">Thêm mẫu gốc</button></div>
          </form>
        </div>
        <div class="card">
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Mã</th><th>Dạng</th><th>Mẫu gốc</th><th>Số bài</th></tr></thead>
              <tbody>
                ${templates
                  .map(
                    (t) => `<tr>
                      <td><code>${escapeHtml(t.id)}</code></td>
                      <td><code>${escapeHtml(t.gameTypeId)}</code></td>
                      <td><strong>${escapeHtml(t.title)}</strong><div class="tiny muted">${escapeHtml(t.thinkingStructure)}</div></td>
                      <td>${t.exerciseCount}</td>
                    </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      body.querySelector('#tpl-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          await api('/api/admin/templates', {
            method: 'POST',
            body: {
              id: body.querySelector('#tpl-id').value.trim(),
              gameTypeId: body.querySelector('#tpl-gt').value,
              title: body.querySelector('#tpl-title').value.trim(),
              thinkingStructure: body.querySelector('#tpl-str').value.trim(),
            },
          });
          showToast('Đã thêm mẫu gốc mới!', 'ok');
          await loadData();
          render();
        } catch (err) {
          showToast(err.message, 'err');
        }
      });
    } else if (tab === 'import') {
      body.innerHTML = `
        <div class="card">
          <h2 style="margin:0 0 6px;font-size:1rem">Nhập bài tập hàng loạt từ JSON (an toàn)</h2>
          <p class="small muted" style="margin:0 0 10px">Mọi bài nhập qua công cụ này sẽ tự động ở trạng thái <strong>Chờ duyệt (pending_review)</strong> và qua kiểm tra đầy đủ 15 trường bắt buộc — không bao giờ tự động xuất bản thẳng cho trẻ.</p>
          <textarea id="import-json" style="width:100%;min-height:200px;font-family:monospace;font-size:0.82rem;padding:10px;border:1px solid var(--line);border-radius:12px" placeholder='{"exercises": [ ... ]}'></textarea>
          <button class="btn btn-primary" type="button" id="btn-run-import" style="margin-top:10px">Kiểm tra & Nhập ở trạng thái Chờ duyệt</button>
          <div id="import-report" style="margin-top:12px"></div>
        </div>
      `;
      body.querySelector('#btn-run-import').addEventListener('click', async () => {
        const out = body.querySelector('#import-report');
        try {
          const parsed = JSON.parse(body.querySelector('#import-json').value);
          const arr = Array.isArray(parsed) ? parsed : parsed.exercises;
          const res = await api('/api/admin/import', { method: 'POST', body: { exercises: arr } });
          out.innerHTML = `
            <div class="card-soft">
              <div><strong>Đã nhập (chờ duyệt):</strong> ${res.imported.length} bài</div>
              <div><strong>Từ chối do lỗi/trùng:</strong> ${res.rejected.length} bài</div>
              ${res.rejected.length ? `<ul class="tiny" style="color:var(--danger)">${res.rejected.map((r) => `<li><code>${escapeHtml(r.id)}</code>: ${escapeHtml(r.errors.join('; '))}</li>`).join('')}</ul>` : ''}
            </div>
          `;
          await loadData();
        } catch (err) {
          out.innerHTML = `<div class="error-box">${escapeHtml(err.message)}</div>`;
        }
      });
    }

    container.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => { tab = btn.dataset.tab; render(); });
    });
    container.querySelector('#btn-export-bank').addEventListener('click', async () => {
      try {
        const data = await api('/api/admin/export');
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `mam-tu-duy-ngan-hang-${data.count}-bai.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast(`Đã xuất ${data.count} bài tập.`, 'ok');
      } catch (err) {
        showToast(err.message, 'err');
      }
    });
  };

  render();
}
