// Gói miễn phí: 1 bài (dễ nhất) mỗi dạng trò chơi.
export async function freeExerciseIds(db) {
  const rows = await db
    .prepare(`SELECT id, game_type_id FROM exercises WHERE review_status = 'approved' ORDER BY difficulty, id`)
    .all();
  const first = new Map();
  for (const r of rows) if (!first.has(r.game_type_id)) first.set(r.game_type_id, r.id);
  return new Set(first.values());
}

export async function canUse(db, user, exerciseId) {
  return user.premium || (await freeExerciseIds(db)).has(exerciseId);
}

export const LOCKED = { error: 'Bài này thuộc Gói gia đình.' };
