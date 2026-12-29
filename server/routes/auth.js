import { config } from '../config.js';
import {
  buildSessionCookie,
  clearSessionCookie,
  createSession,
  deleteSession,
  hashPassword,
  newId,
  verifyPassword,
} from '../auth.js';
import { nowIso } from '../db.js';

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function registerAuthRoutes(router) {
  router.post('/api/auth/register', async ({ db, body, res }) => {
    const email = String(body?.email || '').trim().toLowerCase();
    const password = String(body?.password || '');
    const displayName = String(body?.displayName || '').trim();

    if (!isValidEmail(email)) {
      return res.json(400, { error: 'Vui lòng nhập địa chỉ email hợp lệ.' });
    }
    if (password.length < 6) {
      return res.json(400, { error: 'Mật khẩu cần có ít nhất 6 ký tự.' });
    }
    if (displayName.length < 2) {
      return res.json(400, { error: 'Vui lòng nhập tên gọi của cha mẹ (ít nhất 2 ký tự).' });
    }

    const existing = (await db.prepare(`SELECT id FROM users WHERE email = ?`).get(email));
    if (existing) {
      return res.json(409, { error: 'Email này đã được đăng ký. Vui lòng đăng nhập.' });
    }

    const id = newId('usr');
    const role = config.adminEmails.has(email) ? 'admin' : 'parent';
    const ts = nowIso();
    (await db.prepare(
      `INSERT INTO users (id, email, password_hash, display_name, role, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).run(id, email, hashPassword(password), displayName, role, ts, ts));

    const { token } = (await createSession(db, id));
    res.setHeader('Set-Cookie', buildSessionCookie(token, Math.floor(config.sessionTtlMs / 1000)));
    return res.json(201, {
      user: { id, email, displayName, role, createdAt: ts },
    });
  });

  router.post('/api/auth/login', async ({ db, body, res }) => {
    const email = String(body?.email || '').trim().toLowerCase();
    const password = String(body?.password || '');

    if (!email || !password) {
      return res.json(400, { error: 'Vui lòng nhập đầy đủ email và mật khẩu.' });
    }

    const user = (await db.prepare(`SELECT * FROM users WHERE email = ?`).get(email));
    if (!user || !verifyPassword(password, user.password_hash)) {
      return res.json(401, { error: 'Email hoặc mật khẩu chưa đúng.' });
    }

    const { token } = (await createSession(db, user.id));
    res.setHeader('Set-Cookie', buildSessionCookie(token, Math.floor(config.sessionTtlMs / 1000)));
    return res.json(200, {
      user: {
        id: user.id,
        email: user.email,
        displayName: user.display_name,
        role: user.role,
        createdAt: user.created_at,
      },
    });
  });

  router.post('/api/auth/logout', async ({ db, user, res }) => {
    if (user && user._token) {
      (await deleteSession(db, user._token));
    }
    res.setHeader('Set-Cookie', clearSessionCookie());
    return res.json(200, { ok: true });
  });

  router.get('/api/auth/me', async ({ db, user, res }) => {
    if (!user) {
      return res.json(401, { error: 'Chưa đăng nhập.' });
    }
    const childrenCount = (await db
      .prepare(`SELECT COUNT(*) as c FROM children WHERE parent_id = ? AND archived = 0`)
      .get(user.id)).c;
    return res.json(200, {
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
        createdAt: user.createdAt,
        premium: user.premium,
        childrenCount,
      },
    });
  });
}
