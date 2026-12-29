import { newId } from '../auth.js';
import { nowIso, safeJsonParse } from '../db.js';

const VALID_AGES = new Set(['3-4', '4-5', '6-8', '9-10']);
const VALID_AVATARS = new Set(['sprout', 'star', 'cat', 'bear', 'rabbit', 'fox', 'panda', 'sun']);

function formatChild(row) {
  return {
    id: row.id,
    nickname: row.nickname,
    ageGroup: row.age_group,
    birthYear: row.birth_year,
    avatar: row.avatar,
    interests: safeJsonParse(row.interests, []),
    parentNote: row.parent_note,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function registerChildrenRoutes(router) {
  router.get('/api/children', async ({ db, user, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const rows = (await db
      .prepare(`SELECT * FROM children WHERE parent_id = ? AND archived = 0 ORDER BY created_at ASC`)
      .all(user.id));
    const data = (await Promise.all(rows.map(async (row) => {
      const stats = (await db
        .prepare(
          `SELECT COUNT(*) as sessions,
                  COUNT(DISTINCT CASE WHEN status = 'completed' THEN exercise_id END) as uniqueExercises
           FROM activity_sessions WHERE child_id = ? AND parent_id = ? AND status IN ('completed', 'ended_early')`
        )
        .get(row.id, user.id));
      return {
        ...formatChild(row),
        sessionCount: stats.sessions || 0,
        uniqueExercisesDone: stats.uniqueExercises || 0,
      };
    })));
    return res.json(200, { children: data });
  });

  router.post('/api/children', async ({ db, user, body, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const nickname = String(body?.nickname || '').trim();
    const ageGroup = String(body?.ageGroup || '6-8');
    const avatar = VALID_AVATARS.has(body?.avatar) ? body.avatar : 'sprout';
    const interests = Array.isArray(body?.interests)
      ? body.interests.map((s) => String(s).trim()).filter(Boolean).slice(0, 8)
      : [];
    const parentNote = String(body?.parentNote || '').trim().slice(0, 500);
    let birthYear = body?.birthYear ? Number(body.birthYear) : null;
    if (birthYear && (!Number.isInteger(birthYear) || birthYear < 2012 || birthYear > 2026)) {
      birthYear = null;
    }

    if (nickname.length < 1 || nickname.length > 40) {
      return res.json(400, { error: 'Tên gọi ở nhà của bé cần từ 1 đến 40 ký tự.' });
    }
    if (!VALID_AGES.has(ageGroup)) {
      return res.json(400, { error: 'Nhóm tuổi chưa hợp lệ.' });
    }

    const id = newId('chd');
    const ts = nowIso();
    (await db.prepare(
      `INSERT INTO children (id, parent_id, nickname, age_group, birth_year, avatar, interests, parent_note, archived, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`
    ).run(id, user.id, nickname, ageGroup, birthYear, avatar, JSON.stringify(interests), parentNote, ts, ts));

    const row = (await db.prepare(`SELECT * FROM children WHERE id = ?`).get(id));
    return res.json(201, { child: formatChild(row) });
  });

  router.get('/api/children/:id', async ({ db, user, params, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const row = (await db
      .prepare(`SELECT * FROM children WHERE id = ? AND parent_id = ? AND archived = 0`)
      .get(params.id, user.id));
    if (!row) return res.json(404, { error: 'Không tìm thấy hồ sơ trẻ.' });
    return res.json(200, { child: formatChild(row) });
  });

  router.patch('/api/children/:id', async ({ db, user, params, body, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const row = (await db
      .prepare(`SELECT * FROM children WHERE id = ? AND parent_id = ? AND archived = 0`)
      .get(params.id, user.id));
    if (!row) return res.json(404, { error: 'Không tìm thấy hồ sơ trẻ.' });

    const nickname = body?.nickname !== undefined ? String(body.nickname).trim() : row.nickname;
    const ageGroup = body?.ageGroup !== undefined ? String(body.ageGroup) : row.age_group;
    const avatar = body?.avatar !== undefined && VALID_AVATARS.has(body.avatar) ? body.avatar : row.avatar;
    const interests =
      body?.interests !== undefined
        ? Array.isArray(body.interests)
          ? body.interests.map((s) => String(s).trim()).filter(Boolean).slice(0, 8)
          : safeJsonParse(row.interests, [])
        : safeJsonParse(row.interests, []);
    const parentNote = body?.parentNote !== undefined ? String(body.parentNote).trim().slice(0, 500) : row.parent_note;
    let birthYear = row.birth_year;
    if (body?.birthYear !== undefined) {
      const y = body.birthYear ? Number(body.birthYear) : null;
      birthYear = y && Number.isInteger(y) && y >= 2012 && y <= 2026 ? y : null;
    }

    if (nickname.length < 1 || nickname.length > 40) {
      return res.json(400, { error: 'Tên gọi ở nhà của bé cần từ 1 đến 40 ký tự.' });
    }
    if (!VALID_AGES.has(ageGroup)) {
      return res.json(400, { error: 'Nhóm tuổi chưa hợp lệ.' });
    }

    (await db.prepare(
      `UPDATE children
       SET nickname = ?, age_group = ?, birth_year = ?, avatar = ?, interests = ?, parent_note = ?, updated_at = ?
       WHERE id = ? AND parent_id = ?`
    ).run(nickname, ageGroup, birthYear, avatar, JSON.stringify(interests), parentNote, nowIso(), params.id, user.id));

    const updated = (await db.prepare(`SELECT * FROM children WHERE id = ?`).get(params.id));
    return res.json(200, { child: formatChild(updated) });
  });

  // Full export of child's data (privacy control)
  router.get('/api/children/:id/export', async ({ db, user, params, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const row = (await db
      .prepare(`SELECT * FROM children WHERE id = ? AND parent_id = ? AND archived = 0`)
      .get(params.id, user.id));
    if (!row) return res.json(404, { error: 'Không tìm thấy hồ sơ trẻ.' });

    const sessions = (await db
      .prepare(`SELECT * FROM activity_sessions WHERE child_id = ? AND parent_id = ? ORDER BY started_at DESC`)
      .all(params.id, user.id));

    return res.json(200, {
      exportedAt: nowIso(),
      child: formatChild(row),
      sessions: sessions.map((s) => ({
        ...s,
        child_response: safeJsonParse(s.child_response, {}),
        observation_checks: safeJsonParse(s.observation_checks, []),
      })),
    });
  });

  // Delete child profile & associated activity sessions (parent privacy control)
  router.delete('/api/children/:id', async ({ db, user, params, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const row = (await db
      .prepare(`SELECT id FROM children WHERE id = ? AND parent_id = ? AND archived = 0`)
      .get(params.id, user.id));
    if (!row) return res.json(404, { error: 'Không tìm thấy hồ sơ trẻ.' });

    (await db.prepare(`DELETE FROM children WHERE id = ? AND parent_id = ?`).run(params.id, user.id));
    return res.json(200, { ok: true, deletedId: params.id });
  });
}
