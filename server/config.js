import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, '..');

export const config = {
  port: Number(process.env.PORT || 3000),
  host: process.env.HOST || '127.0.0.1',
  dbPath: process.env.DB_PATH || path.join(ROOT_DIR, 'data', 'mam_tu_duy.sqlite'),
  publicDir: path.join(ROOT_DIR, 'public'),
  sessionTtlMs: Number(process.env.SESSION_TTL_DAYS || 14) * 24 * 60 * 60 * 1000,
  cookieName: 'mtd_session',
  secureCookie: process.env.COOKIE_SECURE === 'true' || Boolean(process.env.VERCEL),
  adminEmails: new Set(
    (process.env.ADMIN_EMAILS || '')
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
  ),
};
