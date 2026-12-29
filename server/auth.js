import crypto from 'node:crypto';
import { config } from './config.js';
import { nowIso } from './db.js';

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, expectedHex] = storedHash.split(':');
  const derived = crypto.scryptSync(String(password), salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export async function createSession(db, userId) {
  const token = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashToken(token);
  const expiresAt = Date.now() + config.sessionTtlMs;
  (await db.prepare(
    `INSERT INTO auth_sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)`
  ).run(tokenHash, userId, expiresAt, nowIso()));
  return { token, expiresAt };
}

export async function deleteSession(db, token) {
  if (!token) return;
  (await db.prepare(`DELETE FROM auth_sessions WHERE token_hash = ?`).run(hashToken(token)));
}

export function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    try {
      out[k] = decodeURIComponent(v);
    } catch {
      out[k] = v;
    }
  }
  return out;
}

export function buildSessionCookie(token, maxAgeSeconds) {
  const parts = [
    `${config.cookieName}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (config.secureCookie) parts.push('Secure');
  return parts.join('; ');
}

export function clearSessionCookie() {
  return buildSessionCookie('', 0);
}

export async function getAuthenticatedUser(db, req) {
  const cookies = parseCookies(req.headers.cookie);
  let token = cookies[config.cookieName] || '';
  if (!token) {
    const authHeader = req.headers.authorization || '';
    if (authHeader.startsWith('Bearer ')) {
      token = authHeader.slice(7).trim();
    }
  }
  if (!token) return null;

  const row = (await db
    .prepare(
      `SELECT u.id, u.email, u.display_name, u.role, u.created_at, s.expires_at, p.expires_at AS premium_until
       FROM auth_sessions s
       JOIN users u ON u.id = s.user_id
       LEFT JOIN subscriptions p ON p.user_id = u.id
       WHERE s.token_hash = ?`
    )
    .get(hashToken(token)));

  if (!row) return null;
  if (row.expires_at < Date.now()) {
    (await deleteSession(db, token));
    return null;
  }

  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    role: row.role,
    premium: row.role === 'admin' || (row.premium_until || '') > nowIso(),
    createdAt: row.created_at,
    _token: token,
  };
}

export function newId(prefix = 'id') {
  return `${prefix}_${crypto.randomBytes(8).toString('hex')}`;
}
