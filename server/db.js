import { AsyncLocalStorage } from 'node:async_hooks';
import { SCHEMA } from './schema.js';

// Postgres (Supabase) khi có DATABASE_URL; không có thì dùng PGlite để chạy thử và kiểm thử.
const tx = new AsyncLocalStorage();
let dbInstance = null;

export function toPostgres(sql) {
  let n = 0;
  let out = sql
    .replace(/'[^']*'|\?/g, (m) => (m === '?' ? `$${++n}` : m))
    .replace(/\bLIKE\b/g, 'ILIKE')
    .replace(/\b(as)\s+([a-z]+[A-Z]\w*)/gi, '$1 "$2"');
  if (/INSERT OR IGNORE/i.test(out)) out = out.replace(/INSERT OR IGNORE/i, 'INSERT') + ' ON CONFLICT DO NOTHING';
  return out;
}

async function connect(memory) {
  const url = memory ? '' : process.env.DATABASE_URL;
  if (url) {
    const { default: pg } = await import('pg');
    pg.types.setTypeParser(20, Number);
    const local = /@(localhost|127\.0\.0\.1)/.test(url);
    const pool = new pg.Pool({ connectionString: url, max: 3, ssl: local ? false : { rejectUnauthorized: false } });
    return {
      query: (q, p) => (tx.getStore() || pool).query(q, p),
      exec: (q) => pool.query(q),
      async transaction(fn) {
        const client = await pool.connect();
        try {
          await client.query('BEGIN');
          const result = await tx.run(client, fn);
          await client.query('COMMIT');
          return result;
        } catch (err) {
          await client.query('ROLLBACK').catch(() => {});
          throw err;
        } finally {
          client.release();
        }
      },
      close: () => pool.end(),
    };
  }
  if (process.env.VERCEL) throw new Error('Thiếu biến môi trường DATABASE_URL.');
  const { PGlite } = await import('@electric-sql/pglite');
  const lite = new PGlite(memory || !process.env.PGLITE_DIR ? undefined : process.env.PGLITE_DIR);
  await lite.exec(SCHEMA);
  return {
    query: (q, p) => (tx.getStore() || lite).query(q, p),
    exec: (q) => lite.exec(q),
    transaction: (fn) => lite.transaction((t) => tx.run(t, fn)),
    close: () => lite.close(),
  };
}

export function getDb(customPath) {
  if (dbInstance && !customPath) return dbInstance;
  let pending;
  const driver = () => (pending ||= connect(Boolean(customPath)));
  const query = async (sql, params) => (await driver()).query(toPostgres(sql), params);
  const db = {
    prepare: (sql) => ({
      get: async (...p) => (await query(sql, p)).rows[0],
      all: async (...p) => (await query(sql, p)).rows,
      run: async (...p) => {
        const r = await query(sql, p);
        return { changes: r.rowCount ?? r.affectedRows ?? 0 };
      },
    }),
    exec: async (sql) => (await driver()).exec(sql),
    transaction: async (fn) => (await driver()).transaction(fn),
    close: async () => (await driver()).close(),
  };
  if (!customPath) dbInstance = db;
  return db;
}

export async function closeDb() {
  if (dbInstance) await dbInstance.close();
  dbInstance = null;
}

export async function runInTransaction(db, fn) {
  return db.transaction(fn);
}

export function safeJsonParse(raw, fallback) {
  if (raw == null) return fallback;
  if (typeof raw !== 'string') return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function nowIso() {
  return new Date().toISOString();
}
