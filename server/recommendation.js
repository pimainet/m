import { safeJsonParse } from './db.js';

/**
 * Generates thoughtful, balanced practice suggestions for a child.
 * Key principles:
 * - Never auto-escalates difficulty just from "correct answers".
 * - Prefers unseen exercises on the same skill to check transfer (vận dụng).
 * - Recommends gentle review when support was high or explanation still developing.
 * - Balances across all 3 competencies so families experience variety.
 * - Respects engagement (if child seemed tired/frustrated, keeps level gentle).
 */
export async function buildRecommendations(db, childId, { limit = 6, allowed = null } = {}) {
  const child = (await db.prepare(`SELECT * FROM children WHERE id = ?`).get(childId));
  if (!child) return { todayPlan: [], transferSuggestions: [], reviewSuggestions: [], balancedNext: [], summary: null };

  const competencies = (await db.prepare(`SELECT * FROM competencies ORDER BY sort_order ASC`).all());
  const gameTypes = (await db.prepare(`SELECT * FROM game_types ORDER BY sort_order ASC`).all());
  const gtMap = new Map(gameTypes.map((g) => [g.id, g]));
  const compMap = new Map(competencies.map((c) => [c.id, c]));

  // Pull approved exercises suitable for the child's age group first; fallback to all approved if age group not yet populated
  let exercises = (await db
    .prepare(
      `SELECT * FROM exercises
       WHERE review_status = 'approved' AND age_group = ?
       ORDER BY game_type_id, difficulty, id`
    )
    .all(child.age_group));

  if (allowed) exercises = exercises.filter((e) => allowed.has(e.id));

  let ageGroupNotice = null;
  if (exercises.length === 0) {
    exercises = (await db
      .prepare(
        `SELECT * FROM exercises
         WHERE review_status = 'approved'
         ORDER BY game_type_id, difficulty, id`
      )
      .all());
    if (allowed) exercises = exercises.filter((e) => allowed.has(e.id));
    ageGroupNotice = `Nội dung chuyên biệt cho nhóm tuổi ${child.age_group} đang được biên soạn. Hiện hiển thị các bài đã kiểm duyệt gần nhất (6–8 tuổi) để cha mẹ tham khảo điều chỉnh cùng con.`;
  }

  const sessions = (await db
    .prepare(
      `SELECT * FROM activity_sessions
       WHERE child_id = ? AND status IN ('completed', 'ended_early')
       ORDER BY COALESCE(completed_at, started_at) DESC`
    )
    .all(childId));

  const completedByExercise = new Map();
  const sessionsByGameType = new Map();
  const lastCompAt = new Map();
  const recentGameTypes = [];

  for (const s of sessions) {
    const arr = completedByExercise.get(s.exercise_id) || [];
    arr.push(s);
    completedByExercise.set(s.exercise_id, arr);

    const gtArr = sessionsByGameType.get(s.game_type_id) || [];
    gtArr.push(s);
    sessionsByGameType.set(s.game_type_id, gtArr);

    if (!lastCompAt.has(s.competency_id)) {
      lastCompAt.set(s.competency_id, s.completed_at || s.started_at);
    }
    if (recentGameTypes.length < 4 && !recentGameTypes.includes(s.game_type_id)) {
      recentGameTypes.push(s.game_type_id);
    }
  }

  const formatSuggestion = async (ex, reason, kind, priority = 0) => {
    const gt = gtMap.get(ex.game_type_id);
    const comp = compMap.get(ex.competency_id);
    const variants = (await db
      .prepare(`SELECT id, label, context_note FROM exercise_variants WHERE exercise_id = ? AND status = 'approved' ORDER BY id`)
      .all(ex.id));
    return {
      exerciseId: ex.id,
      title: ex.title,
      question: ex.question,
      competencyId: ex.competency_id,
      competencyTitle: comp ? comp.short_title : ex.competency_id,
      competencyColor: comp ? comp.color : '#2f855a',
      gameTypeId: ex.game_type_id,
      gameTypeTitle: gt ? gt.title : ex.game_type_id,
      engine: gt ? gt.engine : '',
      icon: gt ? gt.icon : 'sparkle',
      difficulty: ex.difficulty,
      ageGroup: ex.age_group,
      thinkingGoal: ex.thinking_goal,
      kind, // 'transfer' | 'review' | 'new_skill' | 'balanced'
      reason,
      variantCount: variants.length,
      suggestedVariant: variants.length > 0 ? variants[0] : null,
      _priority: priority,
    };
  };

  // 1. Transfer suggestions: skills the child practiced recently where they showed readiness or clear thinking,
  //    picking a *different unseen* exercise of the same game type at the same or gently adjusted level.
  const transferSuggestions = [];
  for (const [gtId, gtSessions] of sessionsByGameType.entries()) {
    const latest = gtSessions[0];
    const gtTitle = gtMap.get(gtId)?.title || gtId;
    const isTiredOrFrustrated = latest.engagement === 'tired' || latest.engagement === 'frustrated';
    const isSteady =
      !isTiredOrFrustrated &&
      (latest.transfer_readiness === 'ready' ||
        latest.support_level === 'independent' ||
        (latest.support_level === 'light_hint' && latest.explanation_quality === 'clear'));

    if (!isSteady) continue;

    // Pick unseen exercise of same game type; do NOT jump difficulty solely on correct answer —
    // keep same difficulty unless parent marked transfer_readiness = 'ready' AND explanation was 'clear'
    const allowStepUp = latest.transfer_readiness === 'ready' && latest.explanation_quality === 'clear' && latest.support_level === 'independent';
    const maxDiff = allowStepUp ? Math.min(3, latest.difficulty + 1) : latest.difficulty;

    const candidates = exercises.filter(
      (ex) =>
        ex.game_type_id === gtId &&
        !completedByExercise.has(ex.id) &&
        ex.difficulty <= maxDiff
    );
    if (candidates.length > 0) {
      // Prefer same difficulty first to verify transfer before stepping up
      candidates.sort((a, b) => {
        const da = Math.abs(a.difficulty - latest.difficulty);
        const dbDiff = Math.abs(b.difficulty - latest.difficulty);
        if (da !== dbDiff) return da - dbDiff;
        return a.difficulty - b.difficulty;
      });
      const picked = candidates[0];
      const reason =
        picked.difficulty === latest.difficulty
          ? `Con đã làm quen tốt dạng "${gtTitle}". Thử một tình huống mới cùng mức để xem con vận dụng nhé.`
          : `Con tự làm và giải thích rõ ở bài trước. Cha mẹ có thể thử thêm một bước nhẹ ở dạng "${gtTitle}".`;
      transferSuggestions.push((await formatSuggestion(picked, reason, 'transfer', 90)));
    }
  }

  // 2. Review suggestions: skills where child needed substantial support, explanation is developing,
  //    or ended early / parent marked needs_review. Prefer a variant or another exercise of same skill!
  const reviewSuggestions = [];
  const now = Date.now();
  for (const [gtId, gtSessions] of sessionsByGameType.entries()) {
    const latest = gtSessions[0];
    const gtTitle = gtMap.get(gtId)?.title || gtId;
    const daysSince = (now - new Date(latest.completed_at || latest.started_at).getTime()) / (1000 * 60 * 60 * 24);

    const needsReview =
      latest.transfer_readiness === 'needs_review' ||
      latest.support_level === 'co_solved' ||
      latest.support_level === 'guided' ||
      latest.explanation_quality === 'developing' ||
      latest.status === 'ended_early' ||
      (daysSince >= 7 && gtSessions.length === 1);

    if (!needsReview) continue;

    // Prefer an unseen gentle exercise (difficulty <= latest) to avoid rote memorization
    const unseenGentle = exercises.find(
      (ex) => ex.game_type_id === gtId && !completedByExercise.has(ex.id) && ex.difficulty <= latest.difficulty
    );
    const sameEx = exercises.find((ex) => ex.id === latest.exercise_id);
    const picked = unseenGentle || sameEx;
    if (!picked) continue;

    let reason = `Ôn lại nhẹ nhàng dạng "${gtTitle}" với cách gợi mở từng bước.`;
    if (latest.status === 'ended_early') {
      reason = `Buổi trước con dừng sớm ở dạng "${gtTitle}". Cha mẹ có thể thử lại khi con thoải mái.`;
    } else if (unseenGentle) {
      reason = `Con vừa cần đồng hành nhiều ở dạng "${gtTitle}". Đổi sang bài mới tương đương để con thử tự quan sát lại nhé.`;
    }
    const variants = (await db
      .prepare(`SELECT id, label, context_note FROM exercise_variants WHERE exercise_id = ? AND status = 'approved' ORDER BY id`)
      .all(picked.id));
    const altVariant =
      picked.id === latest.exercise_id
        ? variants.find((v) => v.id !== latest.variant_id) || variants[0] || null
        : variants[0] || null;
    const item = (await formatSuggestion(picked, reason, 'review', 85));
    item.suggestedVariant = altVariant;
    reviewSuggestions.push(item);
  }

  // 3. New balanced skills across the 3 competencies (least recently practiced competency first)
  const orderedComps = [...competencies].sort((a, b) => {
    const ta = lastCompAt.get(a.id) || '';
    const tb = lastCompAt.get(b.id) || '';
    if (!ta && tb) return -1;
    if (ta && !tb) return 1;
    return ta.localeCompare(tb);
  });

  const balancedNext = [];
  const usedGameTypes = new Set();
  for (const comp of orderedComps) {
    const compExercises = exercises.filter((ex) => ex.competency_id === comp.id);
    const unpracticedGtEx = compExercises.filter(
      (ex) => !sessionsByGameType.has(ex.game_type_id) && !usedGameTypes.has(ex.game_type_id)
    );
    const unseenEx = compExercises.filter(
      (ex) => !completedByExercise.has(ex.id) && !usedGameTypes.has(ex.game_type_id)
    );
    const pool = unpracticedGtEx.length > 0 ? unpracticedGtEx : unseenEx;
    if (pool.length === 0) continue;

    // Gentle start: prefer difficulty 1 or 2 for new skills
    pool.sort((a, b) => a.difficulty - b.difficulty);
    const picked = pool[0];
    usedGameTypes.add(picked.game_type_id);
    const reason =
      unpracticedGtEx.length > 0
        ? `Hoạt động mới trong nhóm "${comp.short_title}" để con khám phá đa dạng hơn.`
        : `Cân bằng luyện tập ở nhóm "${comp.short_title}" bằng một tình huống con chưa gặp.`;
    balancedNext.push((await formatSuggestion(picked, reason, 'new_skill', 80)));
  }

  // Build "Today's short plan" (3 varied activities, max 1 per competency when possible)
  const todayPlan = [];
  const seenIds = new Set();
  const seenComps = new Set();
  const combined = [...balancedNext, ...transferSuggestions, ...reviewSuggestions];

  // Prioritize variety of competencies first
  for (const item of combined) {
    if (todayPlan.length >= 3) break;
    if (seenIds.has(item.exerciseId) || seenComps.has(item.competencyId)) continue;
    todayPlan.push(item);
    seenIds.add(item.exerciseId);
    seenComps.add(item.competencyId);
  }
  for (const item of combined) {
    if (todayPlan.length >= 3) break;
    if (seenIds.has(item.exerciseId)) continue;
    todayPlan.push(item);
    seenIds.add(item.exerciseId);
  }

  // Clean internal fields
  const strip = ({ _priority, ...rest }) => rest;

  return {
    ageGroupNotice,
    todayPlan: todayPlan.map(strip),
    transferSuggestions: transferSuggestions.slice(0, limit).map(strip),
    reviewSuggestions: reviewSuggestions.slice(0, limit).map(strip),
    balancedNext: balancedNext.slice(0, limit).map(strip),
    totalSessions: sessions.length,
    uniqueExercisesDone: completedByExercise.size,
    totalApprovedExercises: exercises.length,
  };
}

export async function buildChildProgressSummary(db, childId) {
  const child = (await db.prepare(`SELECT * FROM children WHERE id = ?`).get(childId));
  if (!child) return null;

  const competencies = (await db.prepare(`SELECT * FROM competencies ORDER BY sort_order ASC`).all());
  const gameTypes = (await db.prepare(`SELECT * FROM game_types ORDER BY sort_order ASC`).all());
  const sessions = (await db
    .prepare(
      `SELECT * FROM activity_sessions
       WHERE child_id = ? AND status IN ('completed', 'ended_early')
       ORDER BY COALESCE(completed_at, started_at) DESC`
    )
    .all(childId));

  const countByEx = new Map();
  for (const gt of gameTypes) {
    const cnt = (await db
      .prepare(`SELECT COUNT(*) as c FROM exercises WHERE game_type_id = ? AND review_status = 'approved'`)
      .get(gt.id)).c;
    countByEx.set(gt.id, cnt);
  }

  const byCompetency = competencies.map((comp) => {
    const compGts = gameTypes.filter((g) => g.competency_id === comp.id);
    const gtStats = compGts.map((gt) => {
      const gtSessions = sessions.filter((s) => s.game_type_id === gt.id);
      const uniqueDone = new Set(gtSessions.filter((s) => s.status === 'completed').map((s) => s.exercise_id)).size;
      const latest = gtSessions[0] || null;
      const supportCounts = { independent: 0, light_hint: 0, guided: 0, co_solved: 0 };
      const explanationCounts = { clear: 0, partial: 0, developing: 0, not_asked: 0 };
      for (const s of gtSessions) {
        if (s.support_level && supportCounts[s.support_level] !== undefined) supportCounts[s.support_level]++;
        if (s.explanation_quality && explanationCounts[s.explanation_quality] !== undefined) explanationCounts[s.explanation_quality]++;
      }
      return {
        gameTypeId: gt.id,
        title: gt.title,
        shortTitle: gt.short_title,
        icon: gt.icon,
        totalExercises: countByEx.get(gt.id) || 0,
        uniqueExercisesDone: uniqueDone,
        sessionCount: gtSessions.length,
        latestSupportLevel: latest?.support_level || null,
        latestExplanationQuality: latest?.explanation_quality || null,
        latestTransferReadiness: latest?.transfer_readiness || null,
        lastPracticedAt: latest ? (latest.completed_at || latest.started_at) : null,
        supportCounts,
        explanationCounts,
      };
    });

    const compSessions = sessions.filter((s) => s.competency_id === comp.id);
    return {
      competencyId: comp.id,
      code: comp.code,
      title: comp.title,
      shortTitle: comp.short_title,
      color: comp.color,
      icon: comp.icon,
      sessionCount: compSessions.length,
      practicedGameTypes: gtStats.filter((g) => g.sessionCount > 0).length,
      totalGameTypes: compGts.length,
      gameTypes: gtStats,
    };
  });

  const supportSummary = { independent: 0, light_hint: 0, guided: 0, co_solved: 0 };
  const explanationSummary = { clear: 0, partial: 0, developing: 0, not_asked: 0 };
  const transferSummary = { ready: 0, needs_practice: 0, needs_review: 0 };
  let totalMinutes = 0;

  for (const s of sessions) {
    if (s.support_level && supportSummary[s.support_level] !== undefined) supportSummary[s.support_level]++;
    if (s.explanation_quality && explanationSummary[s.explanation_quality] !== undefined) explanationSummary[s.explanation_quality]++;
    if (s.transfer_readiness && transferSummary[s.transfer_readiness] !== undefined) transferSummary[s.transfer_readiness]++;
    totalMinutes += Math.round((s.duration_seconds || 0) / 60);
  }

  const completedSessions = sessions.filter((s) => s.status === 'completed');
  const uniqueCompleted = new Set(completedSessions.map((s) => s.exercise_id)).size;

  return {
    child: {
      id: child.id,
      nickname: child.nickname,
      ageGroup: child.age_group,
      avatar: child.avatar,
      interests: safeJsonParse(child.interests, []),
    },
    totals: {
      totalSessions: sessions.length,
      completedSessions: completedSessions.length,
      endedEarlySessions: sessions.length - completedSessions.length,
      uniqueExercisesDone: uniqueCompleted,
      totalMinutes,
      supportSummary,
      explanationSummary,
      transferSummary,
    },
    byCompetency,
  };
}
