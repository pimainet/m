import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { getAuthenticatedUser } from './auth.js';
import { config } from './config.js';
import { closeDb, getDb } from './db.js';
import { registerAdminRoutes } from './routes/admin.js';
import { registerAuthRoutes } from './routes/auth.js';
import { registerChildrenRoutes } from './routes/children.js';
import { registerContentRoutes } from './routes/content.js';
import { registerRecommendationRoutes } from './routes/recommendations.js';
import { registerSubscriptionRoutes } from './routes/subscriptions.js';
import { registerPathRoutes } from './routes/path.js';
import { registerSessionRoutes } from './routes/sessions.js';
import { seedContentBank } from './seed/index.js';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

function createRouter() {
  const routes = [];
  const add = (method, pattern, handler) => {
    const keys = [];
    const regexStr = pattern.replace(/:([a-zA-Z0-9_]+)/g, (_, k) => {
      keys.push(k);
      return '([^/]+)';
    });
    routes.push({ method, regex: new RegExp(`^${regexStr}$`), keys, handler });
  };
  return {
    routes,
    get: (p, h) => add('GET', p, h),
    post: (p, h) => add('POST', p, h),
    patch: (p, h) => add('PATCH', p, h),
    delete: (p, h) => add('DELETE', p, h),
  };
}

function readJsonBody(req) {
  // Vercel đọc sẵn nội dung vào req.body.
  if (process.env.VERCEL) {
    try {
      const b = req.body;
      if (b !== undefined) return Promise.resolve(typeof b === 'string' || Buffer.isBuffer(b) ? JSON.parse(b.toString() || '{}') : b);
    } catch {
      return Promise.reject(new Error('INVALID_JSON'));
    }
  }
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 2 * 1024 * 1024) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function serveStatic(req, res, pathname) {
  const safePath = pathname === '/' ? '/index.html' : pathname;
  let decoded;
  try {
    decoded = decodeURIComponent(safePath);
    if (decoded.includes('\0')) throw new URIError('NUL');
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad request');
    return;
  }
  const resolved = path.resolve(config.publicDir, '.' + decoded);
  if (resolved !== config.publicDir && !resolved.startsWith(config.publicDir + path.sep)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  let filePath = resolved;
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    // SPA fallback for non-API routes without file extension
    if (!path.extname(safePath)) {
      filePath = path.join(config.publicDir, 'index.html');
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const cacheControl = ext === '.html' || safePath === '/sw.js' ? 'no-cache' : 'public, max-age=3600';
  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
    'X-Content-Type-Options': 'nosniff',
  });
  fs.createReadStream(filePath).pipe(res);
}

export function createAppServer(customDbPath) {
  const db = getDb(customDbPath);
  // Trên Supabase, bảng và bài tập được nạp một lần bằng `npm run setup:db`.
  const ready = customDbPath || !process.env.DATABASE_URL ? seedContentBank(db) : Promise.resolve();
  ready.catch((err) => console.error('[SEED]', err));

  const router = createRouter();
  router.get('/api/health', async ({ res }) => {
    const exCount = (await db.prepare(`SELECT COUNT(*) as c FROM exercises WHERE review_status = 'approved'`).get()).c;
    const gtCount = (await db.prepare(`SELECT COUNT(*) as c FROM game_types`).get()).c;
    return res.json(200, { ok: true, service: 'mam-tu-duy', approvedExercises: exCount, gameTypes: gtCount });
  });

  registerAuthRoutes(router);
  registerChildrenRoutes(router);
  registerContentRoutes(router);
  registerSessionRoutes(router);
  registerRecommendationRoutes(router);
  registerAdminRoutes(router);
  registerPathRoutes(router);
  registerSubscriptionRoutes(router);

  const server = http.createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

    res.json = (status, payload) => {
      if (res.writableEnded) return;
      const body = JSON.stringify(payload);
      res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(body);
    };

    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = url.pathname;

    if (!pathname.startsWith('/api/')) {
      return serveStatic(req, res, pathname);
    }

    const match = router.routes.find((r) => r.method === req.method && r.regex.test(pathname));
    if (!match) {
      return res.json(404, { error: 'Không tìm thấy endpoint API.' });
    }

    try {
      const m = pathname.match(match.regex);
      const params = {};
      match.keys.forEach((k, idx) => {
        params[k] = decodeURIComponent(m[idx + 1]);
      });

      await ready;
      const body = req.method === 'POST' || req.method === 'PATCH' || req.method === 'PUT' ? await readJsonBody(req) : {};
      const user = (await getAuthenticatedUser(db, req));

      await match.handler({
        db,
        req,
        res,
        params,
        query: url.searchParams,
        body,
        user,
      });
    } catch (err) {
      if (err.message === 'INVALID_JSON') {
        return res.json(400, { error: 'Dữ liệu JSON không hợp lệ.' });
      }
      if (err.message === 'PAYLOAD_TOO_LARGE') {
        return res.json(413, { error: 'Dữ liệu gửi lên quá lớn.' });
      }
      console.error('[API ERROR]', req.method, pathname, err);
      return res.json(500, { error: 'Đã xảy ra lỗi máy chủ. Vui lòng thử lại sau.' });
    }
  });

  return { server, db };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
if (isMain) {
  const { server } = createAppServer();
  server.listen(config.port, config.host, () => {
    console.log(`Mầm Tư Duy server running at http://${config.host}:${config.port}`);
  });
  process.on('SIGINT', () => {
    server.close(async () => {
      (await closeDb());
      process.exit(0);
    });
  });
}
