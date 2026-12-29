import { api } from '../api.js';
import { AVATARS, escapeHtml, renderAvatar, UI_ICONS } from '../icons.js';

export async function renderChildrenView(container, ctx) {
  const { user, children, activeChild, refreshChildren, selectChild, navigate, showToast, onLogout, query } = ctx;
  let editingChild = null;
  let showForm = query.get('new') === '1' || children.length === 0;

  const render = () => {
    const formTarget = editingChild || { nickname: '', ageGroup: '6-8', birthYear: '', avatar: 'sprout', interests: [], parentNote: '' };

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Hồ sơ gia đình & Quyền riêng tư</h1>
          <p>Tài khoản cha mẹ: <strong>${escapeHtml(user.displayName)}</strong> (${escapeHtml(user.email)})</p>
        </div>
      </div>

      ${
        showForm
          ? `<div class="card">
              <div class="row-between" style="margin-bottom:10px">
                <h2 style="margin:0;font-size:1.08rem">${editingChild ? 'Chỉnh sửa hồ sơ bé' : 'Tạo hồ sơ cho bé'}</h2>
                ${children.length > 0 ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-cancel-form">Đóng</button>` : ''}
              </div>
              <form id="child-form">
                <div class="field">
                  <label for="nickname">Tên gọi ở nhà (không cần họ tên đầy đủ)</label>
                  <input id="nickname" type="text" required maxlength="40" value="${escapeHtml(formTarget.nickname)}" placeholder="Ví dụ: Sóc, Mít, Bo..." />
                </div>
                <div class="grid-2">
                  <div class="field">
                    <label for="ageGroup">Nhóm tuổi</label>
                    <select id="ageGroup">
                      <option value="3-4" ${formTarget.ageGroup === '3-4' ? 'selected' : ''}>3–4 tuổi (mở rộng)</option>
                      <option value="4-5" ${formTarget.ageGroup === '4-5' ? 'selected' : ''}>4–5 tuổi (mở rộng)</option>
                      <option value="6-8" ${formTarget.ageGroup === '6-8' ? 'selected' : ''}>6–8 tuổi (MVP chính)</option>
                      <option value="9-10" ${formTarget.ageGroup === '9-10' ? 'selected' : ''}>9–10 tuổi (mở rộng)</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="birthYear">Năm sinh (không bắt buộc)</label>
                    <input id="birthYear" type="number" min="2015" max="2025" value="${escapeHtml(formTarget.birthYear || '')}" placeholder="Ví dụ: 2019" />
                  </div>
                </div>
                <div class="field">
                  <label>Chọn biểu tượng cho bé</label>
                  <div class="choice-pills" id="avatar-picker">
                    ${Object.entries(AVATARS)
                      .map(
                        ([key, info]) => `
                        <button type="button" class="choice-pill ${formTarget.avatar === key ? 'active' : ''}" data-avatar="${key}">
                          ${info.emoji} ${info.label}
                        </button>`
                      )
                      .join('')}
                  </div>
                  <input type="hidden" id="avatarVal" value="${escapeHtml(formTarget.avatar)}" />
                </div>
                <div class="field">
                  <label for="interests">Sở thích của bé (cách nhau bằng dấu phẩy, không bắt buộc)</label>
                  <input id="interests" type="text" value="${escapeHtml((formTarget.interests || []).join(', '))}" placeholder="Ví dụ: Khủng long, Vẽ tranh, Xếp hình" />
                </div>
                <div class="field">
                  <label for="parentNote">Ghi chú nhỏ để cha mẹ nhớ cách đồng hành</label>
                  <textarea id="parentNote" placeholder="Ví dụ: Con thích trò có đồ vật thật, buổi tối chơi tối đa 15 phút...">${escapeHtml(formTarget.parentNote || '')}</textarea>
                </div>
                <button type="submit" class="btn btn-primary btn-block">${editingChild ? 'Lưu thay đổi' : 'Lưu hồ sơ bé'}</button>
              </form>
            </div>`
          : `<div style="margin-bottom:14px">
              <button class="btn btn-primary" type="button" id="btn-add-child">${UI_ICONS.plus} Thêm hồ sơ bé khác</button>
             </div>`
      }

      <div class="section-title"><h2>Danh sách hồ sơ (${children.length})</h2></div>
      <div class="stack">
        ${children
          .map(
            (ch) => `
            <div class="card" style="margin-bottom:0;${activeChild && ch.id === activeChild.id ? 'border-color:var(--pattern);border-width:2px' : ''}">
              <div class="row" style="align-items:flex-start">
                ${renderAvatar(ch.avatar, 'avatar-lg')}
                <div style="flex:1;min-width:0">
                  <div class="row-wrap">
                    <strong style="font-size:1.05rem">${escapeHtml(ch.nickname)}</strong>
                    <span class="badge badge-pattern">${escapeHtml(ch.ageGroup)} tuổi</span>
                    ${activeChild && ch.id === activeChild.id ? `<span class="badge badge-ok">Đang chọn</span>` : ''}
                  </div>
                  <p class="tiny muted" style="margin:4px 0">
                    ${ch.sessionCount || 0} buổi chơi • ${ch.uniqueExercisesDone || 0} bài đã hoàn thành
                  </p>
                  ${(ch.interests || []).length ? `<div class="row-wrap" style="margin-top:4px">${ch.interests.map((t) => `<span class="badge">${escapeHtml(t)}</span>`).join('')}</div>` : ''}
                  ${ch.parentNote ? `<p class="small muted" style="margin:6px 0 0">${escapeHtml(ch.parentNote)}</p>` : ''}
                </div>
              </div>
              <div class="row-wrap" style="margin-top:12px">
                ${activeChild && ch.id !== activeChild.id ? `<button class="btn btn-primary btn-sm" type="button" data-use="${escapeHtml(ch.id)}">Chọn đồng hành</button>` : ''}
                <button class="btn btn-secondary btn-sm" type="button" data-edit="${escapeHtml(ch.id)}">Sửa</button>
                <button class="btn btn-secondary btn-sm" type="button" data-export="${escapeHtml(ch.id)}">Xuất dữ liệu JSON</button>
                <button class="btn btn-danger btn-sm" type="button" data-del="${escapeHtml(ch.id)}">Xóa hồ sơ</button>
              </div>
            </div>`
          )
          .join('')}
      </div>

      <div class="card" style="margin-top:18px">
        <h3 style="margin:0 0 6px;font-size:0.98rem">Quyền riêng tư & An toàn dữ liệu</h3>
        <p class="small muted" style="margin:0 0 10px">
          Dữ liệu của mỗi tài khoản cha mẹ được tách biệt hoàn toàn. Cha mẹ có thể tải về bản sao toàn bộ lịch sử hoạt động hoặc xóa hồ sơ bất cứ lúc nào. Ứng dụng không có chat AI tự do với trẻ và không yêu cầu quyền camera, micro hay vị trí.
        </p>
        <div class="row-wrap">
          ${user.role === 'admin' ? `<button class="btn btn-secondary btn-sm" type="button" id="btn-go-admin">Mở Quản trị nội dung</button>` : ''}
          <button class="btn btn-danger btn-sm" type="button" id="btn-logout">Đăng xuất tài khoản</button>
        </div>
      </div>
    `;

    const addBtn = container.querySelector('#btn-add-child');
    if (addBtn) addBtn.addEventListener('click', () => { editingChild = null; showForm = true; render(); });

    const cancelBtn = container.querySelector('#btn-cancel-form');
    if (cancelBtn) cancelBtn.addEventListener('click', () => { editingChild = null; showForm = false; render(); });

    container.querySelectorAll('[data-avatar]').forEach((btn) => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-avatar]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        container.querySelector('#avatarVal').value = btn.dataset.avatar;
      });
    });

    const form = container.querySelector('#child-form');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = {
          nickname: container.querySelector('#nickname').value.trim(),
          ageGroup: container.querySelector('#ageGroup').value,
          birthYear: container.querySelector('#birthYear').value ? Number(container.querySelector('#birthYear').value) : null,
          avatar: container.querySelector('#avatarVal').value,
          interests: container.querySelector('#interests').value.split(',').map((s) => s.trim()).filter(Boolean),
          parentNote: container.querySelector('#parentNote').value.trim(),
        };
        try {
          let saved;
          if (editingChild) {
            const res = await api(`/api/children/${editingChild.id}`, { method: 'PATCH', body: payload });
            saved = res.child;
            showToast(`Đã cập nhật hồ sơ ${saved.nickname}!`, 'ok');
          } else {
            const res = await api('/api/children', { method: 'POST', body: payload });
            saved = res.child;
            showToast(`Đã tạo hồ sơ ${saved.nickname}!`, 'ok');
          }
          await refreshChildren(saved.id);
          editingChild = null;
          showForm = false;
          if (query.get('new') === '1' && children.length === 0) {
            navigate('#/home');
            return;
          }
          render();
        } catch (err) {
          showToast(err.message, 'err');
        }
      });
    }

    container.querySelectorAll('[data-use]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectChild(btn.dataset.use);
        showToast('Đã chuyển hồ sơ đồng hành.', 'ok');
        navigate('#/home');
      });
    });

    container.querySelectorAll('[data-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        editingChild = children.find((c) => c.id === btn.dataset.edit) || null;
        showForm = true;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    container.querySelectorAll('[data-export]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          const data = await api(`/api/children/${btn.dataset.export}/export`);
          const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `mam-tu-duy-${data.child.nickname}.json`;
          a.click();
          URL.revokeObjectURL(url);
          showToast('Đã tải bản sao dữ liệu của bé.', 'ok');
        } catch (err) {
          showToast(err.message, 'err');
        }
      });
    });

    container.querySelectorAll('[data-del]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const ch = children.find((c) => c.id === btn.dataset.del);
        if (!ch) return;
        if (!window.confirm(`Xóa hồ sơ "${ch.nickname}" và toàn bộ lịch sử hoạt động của bé? Thao tác này không thể hoàn tác.`)) return;
        try {
          await api(`/api/children/${ch.id}`, { method: 'DELETE' });
          showToast(`Đã xóa hồ sơ ${ch.nickname}.`, 'ok');
          await refreshChildren();
          render();
        } catch (err) {
          showToast(err.message, 'err');
        }
      });
    });

    const goAdmin = container.querySelector('#btn-go-admin');
    if (goAdmin) goAdmin.addEventListener('click', () => navigate('#/admin'));
    container.querySelector('#btn-logout').addEventListener('click', onLogout);
  };

  render();
}
