import { safeJsonParse } from '../db.js';
import { canUse, freeExerciseIds, LOCKED } from '../plan.js';

export function serializeExercise(row, variants = []) {
  return {
    id: row.id,
    competencyId: row.competency_id,
    gameTypeId: row.game_type_id,
    templateId: row.template_id,
    ageGroup: row.age_group,
    title: row.title,
    thinkingGoal: row.thinking_goal,
    difficulty: row.difficulty,
    question: row.question,
    rephrasePrompt: row.rephrase_prompt,
    whyPrompt: row.why_prompt,
    challengePrompt: row.challenge_prompt,
    displayData: safeJsonParse(row.display_data, {}),
    answer: safeJsonParse(row.answer, {}),
    acceptableAlternatives: safeJsonParse(row.acceptable_alternatives, []),
    explanation: row.explanation,
    hints: safeJsonParse(row.hints, []),
    parentGuide: safeJsonParse(row.parent_guide, {}),
    householdActivity: row.household_activity,
    extensionQuestions: safeJsonParse(row.extension_questions, []),
    observationCriteria: safeJsonParse(row.observation_criteria, []),
    reviewStatus: row.review_status,
    reviewedBy: row.reviewed_by,
    reviewedAt: row.reviewed_at,
    contentVersion: row.content_version,
    tags: safeJsonParse(row.tags, []),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    variants: variants.map((v) => ({
      id: v.id,
      exerciseId: v.exercise_id,
      label: v.label,
      contextNote: v.context_note,
      question: v.question,
      displayData: v.display_data ? safeJsonParse(v.display_data, null) : null,
      answer: v.answer ? safeJsonParse(v.answer, null) : null,
      explanation: v.explanation,
      hints: v.hints ? safeJsonParse(v.hints, null) : null,
      status: v.status,
      contentVersion: v.content_version,
    })),
  };
}

export function registerContentRoutes(router) {
  router.get('/api/competencies', async ({ db, user, query, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const childId = query.get('childId');
    let childCompleted = new Set();
    let childAttempts = new Map();
    if (childId) {
      const owns = (await db.prepare(`SELECT id FROM children WHERE id = ? AND parent_id = ?`).get(childId, user.id));
      if (owns) {
        const rows = (await db
          .prepare(
            `SELECT game_type_id, exercise_id, status FROM activity_sessions
             WHERE child_id = ? AND parent_id = ? AND status IN ('completed', 'ended_early')`
          )
          .all(childId, user.id));
        for (const r of rows) {
          if (r.status === 'completed') childCompleted.add(r.exercise_id);
          const s = childAttempts.get(r.game_type_id) || new Set();
          s.add(r.exercise_id);
          childAttempts.set(r.game_type_id, s);
        }
      }
    }

    const comps = (await db.prepare(`SELECT * FROM competencies ORDER BY sort_order ASC`).all());
    const gts = (await db.prepare(`SELECT * FROM game_types ORDER BY sort_order ASC`).all());

    const result = (await Promise.all(comps.map(async (c) => {
      const compGts = (await Promise.all(gts
        .filter((g) => g.competency_id === c.id)
        .map(async (g) => {
          const exRows = (await db
            .prepare(`SELECT id FROM exercises WHERE game_type_id = ? AND review_status = 'approved'`)
            .all(g.id));
          const doneCount = exRows.filter((e) => childCompleted.has(e.id)).length;
          return {
            id: g.id,
            competencyId: g.competency_id,
            title: g.title,
            shortTitle: g.short_title,
            description: g.description,
            engine: g.engine,
            icon: g.icon,
            minAgeGroup: g.min_age_group,
            targetBankSize: g.target_bank_size,
            exerciseCount: exRows.length,
            completedCount: doneCount,
          };
        })));
      return {
        id: c.id,
        code: c.code,
        title: c.title,
        shortTitle: c.short_title,
        description: c.description,
        color: c.color,
        icon: c.icon,
        gameTypes: compGts,
        totalExercises: compGts.reduce((acc, g) => acc + g.exerciseCount, 0),
        completedExercises: compGts.reduce((acc, g) => acc + g.completedCount, 0),
      };
    })));

    return res.json(200, { competencies: result });
  });

  router.get('/api/game-types/:id/exercises', async ({ db, user, params, query, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const gt = (await db.prepare(`SELECT * FROM game_types WHERE id = ?`).get(params.id));
    if (!gt) return res.json(404, { error: 'Không tìm thấy dạng trò chơi.' });

    const comp = (await db.prepare(`SELECT * FROM competencies WHERE id = ?`).get(gt.competency_id));
    const childId = query.get('childId');
    const historyByEx = new Map();
    if (childId) {
      const owns = (await db.prepare(`SELECT id FROM children WHERE id = ? AND parent_id = ?`).get(childId, user.id));
      if (owns) {
        const sRows = (await db
          .prepare(
            `SELECT exercise_id, status, support_level, explanation_quality, transfer_readiness, completed_at, started_at
             FROM activity_sessions
             WHERE child_id = ? AND game_type_id = ? AND status IN ('completed', 'ended_early')
             ORDER BY COALESCE(completed_at, started_at) DESC`
          )
          .all(childId, gt.id));
        for (const s of sRows) {
          if (!historyByEx.has(s.exercise_id)) {
            historyByEx.set(s.exercise_id, s);
          }
        }
      }
    }

    const exercises = (await db
      .prepare(
        `SELECT * FROM exercises
         WHERE game_type_id = ? AND review_status = 'approved'
         ORDER BY difficulty ASC, id ASC`
      )
      .all(gt.id));

    const free = user.premium ? null : await freeExerciseIds(db);
    return res.json(200, {
      competency: comp
        ? { id: comp.id, code: comp.code, title: comp.title, shortTitle: comp.short_title, color: comp.color, icon: comp.icon }
        : null,
      gameType: {
        id: gt.id,
        competencyId: gt.competency_id,
        title: gt.title,
        shortTitle: gt.short_title,
        description: gt.description,
        engine: gt.engine,
        icon: gt.icon,
        minAgeGroup: gt.min_age_group,
      },
      exercises: (await Promise.all(exercises.map(async (ex) => {
        const vCount = (await db
          .prepare(`SELECT COUNT(*) as c FROM exercise_variants WHERE exercise_id = ? AND status = 'approved'`)
          .get(ex.id)).c;
        const last = historyByEx.get(ex.id) || null;
        return {
          id: ex.id,
          title: free && !free.has(ex.id) ? `🔒 ${ex.title}` : ex.title,
          thinkingGoal: ex.thinking_goal,
          difficulty: ex.difficulty,
          ageGroup: ex.age_group,
          question: ex.question,
          templateId: ex.template_id,
          contentVersion: ex.content_version,
          variantCount: vCount,
          lastSession: last
            ? {
                status: last.status,
                supportLevel: last.support_level,
                explanationQuality: last.explanation_quality,
                transferReadiness: last.transfer_readiness,
                date: last.completed_at || last.started_at,
              }
            : null,
        };
      }))),
    });
  });

  router.get('/api/exercises/:id', async ({ db, user, params, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const row = (await db
      .prepare(`SELECT * FROM exercises WHERE id = ? AND (review_status = 'approved' OR ? = 'admin')`)
      .get(params.id, user.role));
    if (!row) return res.json(404, { error: 'Không tìm thấy bài tập đã kiểm duyệt.' });

    if (!(await canUse(db, user, row.id))) return res.json(403, LOCKED);

    const gt = (await db.prepare(`SELECT * FROM game_types WHERE id = ?`).get(row.game_type_id));
    const comp = (await db.prepare(`SELECT * FROM competencies WHERE id = ?`).get(row.competency_id));
    const tpl = (await db.prepare(`SELECT * FROM templates WHERE id = ?`).get(row.template_id));
    const variants = (await db
      .prepare(`SELECT * FROM exercise_variants WHERE exercise_id = ? AND status = 'approved' ORDER BY id ASC`)
      .all(row.id));

    return res.json(200, {
      exercise: serializeExercise(row, variants),
      gameType: gt
        ? { id: gt.id, title: gt.title, shortTitle: gt.short_title, engine: gt.engine, icon: gt.icon }
        : null,
      competency: comp
        ? { id: comp.id, code: comp.code, title: comp.title, shortTitle: comp.short_title, color: comp.color }
        : null,
      template: tpl
        ? { id: tpl.id, title: tpl.title, thinkingStructure: tpl.thinking_structure }
        : null,
    });
  });
}
