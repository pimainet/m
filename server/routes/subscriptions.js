import { nowIso } from '../db.js';

export function registerSubscriptionRoutes(router) {
  // Admin bật gói bằng tay sau khi nhận chuyển khoản.
  router.post('/api/admin/subscriptions', async ({ db, user, body, res }) => {
    if (user?.role !== 'admin') return res.json(403, { error: 'Chỉ quản trị viên được thực hiện.' });
    const email = String(body?.email || '').trim().toLowerCase();
    const months = Number(body?.months);
    if (!Number.isInteger(months) || months < 0 || months > 24) return res.json(400, { error: 'Số tháng từ 0 đến 24.' });

    const target = await db.prepare(`SELECT id FROM users WHERE email = ?`).get(email);
    if (!target) return res.json(404, { error: 'Không tìm thấy email này.' });

    const current = await db.prepare(`SELECT expires_at FROM subscriptions WHERE user_id = ?`).get(target.id);
    const now = nowIso();
    // Còn hạn thì cộng dồn; 0 tháng là tắt gói.
    const until = new Date(months && current?.expires_at > now ? current.expires_at : now);
    until.setMonth(until.getMonth() + months);

    await db.prepare(
      `INSERT INTO subscriptions (user_id, expires_at, updated_at) VALUES (?, ?, ?)
       ON CONFLICT (user_id) DO UPDATE SET expires_at = excluded.expires_at, updated_at = excluded.updated_at`
    ).run(target.id, until.toISOString(), now);
    return res.json(200, { email, expiresAt: until.toISOString() });
  });
}
