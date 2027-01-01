import { freeExerciseIds } from '../plan.js';
import { childLevel } from '../level.js';

// Lộ trình một chuyên đề: từ dễ đến khó, mỗi bài kèm các biến thể để luyện kỹ.
export function registerPathRoutes(router) {
  router.get('/api/path', async ({ db, user, query, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const childId = query.get('childId');
    const topic = query.get('topic');
    const child = await db.prepare(`SELECT id, age_group FROM children WHERE id = ? AND parent_id = ? AND archived = 0`).get(childId, user.id);
    if (!child) return res.json(404, { error: 'Không tìm thấy hồ sơ bé.' });

    let exercises = await db.prepare(
      `SELECT e.id, e.title, e.difficulty, e.game_type_id, g.title AS stage FROM exercises e JOIN game_types g ON g.id = e.game_type_id
       WHERE g.competency_id = ? AND e.review_status = 'approved' ORDER BY g.sort_order, e.difficulty, e.id`
    ).all(topic);
    if (!user.premium) {
      const free = await freeExerciseIds(db);
      exercises = exercises.filter((e) => free.has(e.id));
    }
    const variants = await db.prepare(`SELECT id, exercise_id FROM exercise_variants ORDER BY id`).all();
    const items = exercises.flatMap((e) =>
      ['', ...variants.filter((v) => v.exercise_id === e.id).map((v) => v.id)]
        .map((variantId) => ({ exerciseId: e.id, variantId, title: e.title, difficulty: Number(e.difficulty), type: e.game_type_id, stage: e.stage })));

    const sessions = await db.prepare(
      `SELECT exercise_id, variant_id, support_level, status FROM activity_sessions WHERE child_id = ? ORDER BY updated_at`
    ).all(childId);
    const keyOf = (ex, v) => `${ex}|${v || ''}`;
    const solved = new Set(sessions
      .filter((s) => s.status === 'completed' && s.support_level === 'independent')
      .map((s) => keyOf(s.exercise_id, s.variant_id)));
    const lastRow = sessions.at(-1);
    const last = lastRow && keyOf(lastRow.exercise_id, lastRow.variant_id);

    const isDone = (i) => solved.has(keyOf(i.exerciseId, i.variantId));
    // Trình độ của riêng bé: khởi đầu theo tuổi, rồi tự điều chỉnh theo cách bé làm.
    const known = new Map(items.map((i) => [keyOf(i.exerciseId, i.variantId), i]));
    const auto = childLevel(child.age_group, sessions.filter((s) => s.status === 'completed' && known.has(keyOf(s.exercise_id, s.variant_id))));
    const chosen = Number(query.get('level'));
    const level = [1, 2, 3].includes(chosen) ? chosen : auto;

    // Mỗi chặng tối đa 5 bài của một dạng; tự làm được 80% là qua.
    const stages = [];
    for (const type of new Set(items.map((i) => i.type))) {
      const all = items.filter((i) => i.type === type);
      for (let at = 0; at < all.length; at += 5) {
        const list = all.slice(at, at + 5);
        const count = list.filter(isDone).length;
        const won = count >= Math.ceil(list.length * 0.8);
        // Chặng quá dễ so với bé thì được đi tắt (không tính là đã nhận báu vật).
        const skipped = !won && list.every((i) => i.difficulty < level);
        stages.push({ title: list[0].stage, done: count, total: list.length, cleared: won, skipped, list });
      }
    }
    const found = stages.findIndex((s) => !s.cleared && !s.skipped);
    const current = found === -1 ? stages.length - 1 : found;
    const open = (stages[current]?.list || []).filter((i) => !isDone(i));
    const next = open.find((i) => keyOf(i.exerciseId, i.variantId) !== last) || open[0] || items[0] || null;
    const done = items.filter(isDone).length;
    return res.json(200, {
      next, done, total: items.length, current, level, auto,
      stages: stages.map(({ list, ...s }) => ({ ...s, play: list.find((i) => !isDone(i)) || list[0] })),
      mastered: items.length > 0 && found === -1,
    });
  });
}
