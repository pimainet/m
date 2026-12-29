import { api } from '../api.js';

export function mountSubscriptionCard(before, ctx) {
  const card = document.createElement('div');
  card.id = 'sub-card';
  card.className = 'card';
  card.style.margin = '12px auto';
  card.style.maxWidth = '720px';
  card.innerHTML = `<h3>Kích hoạt Gói gia đình</h3>
    <div class="field"><label for="sub-email">Email phụ huynh</label><input id="sub-email" type="email"></div>
    <div class="field"><label for="sub-months">Số tháng (0 = tắt gói)</label><input id="sub-months" type="number" min="0" max="24" value="1"></div>
    <button type="button" class="btn btn-primary">Kích hoạt</button>`;
  before.parentNode.insertBefore(card, before);
  card.querySelector('button').addEventListener('click', async () => {
    try {
      const r = await api('/api/admin/subscriptions', {
        method: 'POST',
        body: { email: card.querySelector('#sub-email').value, months: Number(card.querySelector('#sub-months').value) },
      });
      ctx.showToast(`${r.email}: dùng đến ${new Date(r.expiresAt).toLocaleDateString('vi-VN')}`, 'ok');
    } catch (err) {
      ctx.showToast(err.message, 'err');
    }
  });
}
