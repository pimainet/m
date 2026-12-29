import { freeExerciseIds } from '../plan.js';
import { buildChildProgressSummary, buildRecommendations } from '../recommendation.js';

export function registerRecommendationRoutes(router) {
  router.get('/api/recommendations', async ({ db, user, query, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const childId = query.get('childId');
    if (!childId) return res.json(400, { error: 'Thiếu childId.' });

    const child = (await db
      .prepare(`SELECT id FROM children WHERE id = ? AND parent_id = ? AND archived = 0`)
      .get(childId, user.id));
    if (!child) return res.json(404, { error: 'Không tìm thấy hồ sơ trẻ.' });

    return res.json(200, (await buildRecommendations(db, childId, { allowed: user.premium ? null : await freeExerciseIds(db) })));
  });

  router.get('/api/children/:id/summary', async ({ db, user, params, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const child = (await db
      .prepare(`SELECT id FROM children WHERE id = ? AND parent_id = ? AND archived = 0`)
      .get(params.id, user.id));
    if (!child) return res.json(404, { error: 'Không tìm thấy hồ sơ trẻ.' });

    return res.json(200, (await buildChildProgressSummary(db, params.id)));
  });
}
