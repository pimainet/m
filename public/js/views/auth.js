import { api } from '../api.js';
import { escapeHtml, UI_ICONS } from '../icons.js';

export function renderAuthView(container, { onAuthSuccess, showToast }) {
  let mode = 'login';
  let errorMsg = '';

  const render = () => {
    container.innerHTML = `
      <div class="auth-wrap">
        <div class="card hero-card">
          <div style="display:flex;justify-content:center">${UI_ICONS.logo}</div>
          <h1>Mầm Tư Duy</h1>
          <p>Giúp cha mẹ dễ dàng tổ chức hoạt động rèn luyện tư duy cho con 3–10 tuổi ngay tại nhà — không cần chuyên môn giáo dục.</p>
          <div class="pill-row">
            <span class="badge badge-pattern">Quan sát & quy luật</span>
            <span class="badge badge-classify">Phân loại linh hoạt</span>
            <span class="badge badge-reason">Suy luận & sáng tạo</span>
          </div>
        </div>

        <div class="card">
          <div class="tab-switch">
            <button type="button" id="tab-login" class="${mode === 'login' ? 'active' : ''}">Đăng nhập</button>
            <button type="button" id="tab-register" class="${mode === 'register' ? 'active' : ''}">Tạo tài khoản</button>
          </div>

          ${errorMsg ? `<div class="error-box" role="alert">${escapeHtml(errorMsg)}</div>` : ''}

          <form id="auth-form" autocomplete="on">
            ${
              mode === 'register'
                ? `<div class="field">
                    <label for="displayName">Tên gọi của cha / mẹ</label>
                    <input id="displayName" name="displayName" type="text" required minlength="2" placeholder="Ví dụ: Mẹ Lan, Ba Minh" />
                   </div>`
                : ''
            }
            <div class="field">
              <label for="email">Email của cha / mẹ</label>
              <input id="email" name="email" type="email" required placeholder="ban@email.com" autocomplete="email" />
            </div>
            <div class="field">
              <label for="password">Mật khẩu</label>
              <input id="password" name="password" type="password" required minlength="6" placeholder="Ít nhất 6 ký tự" autocomplete="${mode === 'login' ? 'current-password' : 'new-password'}" />
            </div>
            <button type="submit" class="btn btn-primary btn-block" id="auth-submit">
              ${mode === 'login' ? 'Đăng nhập để đồng hành' : 'Tạo tài khoản cha mẹ'}
            </button>
          </form>
        </div>

        <div class="card-soft tiny muted" style="text-align:center">
          <strong>An toàn & riêng tư cho trẻ:</strong> Chỉ cha mẹ mới có tài khoản. Ứng dụng không có chatbot AI trò chuyện tự do với trẻ, không yêu cầu camera/micro/vị trí, và cha mẹ toàn quyền xuất hoặc xóa dữ liệu của con bất cứ lúc nào.
        </div>
      </div>
    `;

    container.querySelector('#tab-login').addEventListener('click', () => {
      mode = 'login'; errorMsg = ''; render();
    });
    container.querySelector('#tab-register').addEventListener('click', () => {
      mode = 'register'; errorMsg = ''; render();
    });

    container.querySelector('#auth-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = container.querySelector('#auth-submit');
      btn.disabled = true;
      btn.textContent = mode === 'login' ? 'Đang đăng nhập...' : 'Đang tạo tài khoản...';
      errorMsg = '';

      const email = container.querySelector('#email').value.trim();
      const password = container.querySelector('#password').value;
      const displayName = mode === 'register' ? container.querySelector('#displayName').value.trim() : '';

      try {
        const res = await api(mode === 'login' ? '/api/auth/login' : '/api/auth/register', {
          method: 'POST',
          body: mode === 'login' ? { email, password } : { email, password, displayName },
        });
        showToast(mode === 'login' ? `Chào mừng ${res.user.displayName}!` : 'Đã tạo tài khoản thành công!', 'ok');
        onAuthSuccess(res.user);
      } catch (err) {
        errorMsg = err.message || 'Không thực hiện được. Vui lòng thử lại.';
        render();
      }
    });
  };

  render();
}
