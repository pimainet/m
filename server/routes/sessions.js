import { newId } from '../auth.js';
import { canUse, LOCKED } from '../plan.js';
import { nowIso, safeJsonParse } from '../db.js';

const VALID_SUPPORT = new Set(['independent', 'light_hint', 'guided', 'co_solved']);
const VALID_EXPLAIN = new Set(['clear', 'partial', 'developing', 'not_asked']);
const VALID_TRANSFER = new Set(['ready', 'needs_practice', 'needs_review']);
const VALID_ENGAGEMENT = new Set(['excited', 'comfortable', 'tired', 'frustrated']);
const VALID_MATCH = new Set(['pending', 'primary', 'alternative', 'exploratory', 'needs_support', 'skipped']);

function formatSession(row) {
  return {
    id: row.id,
    childId: row.child_id,
    exerciseId: row.exercise_id,
    variantId: row.variant_id,
    competencyId: row.competency_id,
    gameTypeId: row.game_type_id,
    templateId: row.template_id,
    difficulty: row.difficulty,
    status: row.status,
    currentStep: row.current_step,
    hintsUsed: row.hints_used,
    rephraseUsed: row.rephrase_used,
    childResponse: safeJsonParse(row.child_response, {}),
    childExplanation: row.child_explanation,
    childCreatedChallenge: row.child_created_challenge,
    answerMatch: row.answer_match,
    supportLevel: row.support_level,
    explanationQuality: row.explanation_quality,
    transferReadiness: row.transfer_readiness,
    engagement: row.engagement,
    parentObservation: row.parent_observation,
    observationChecks: safeJsonParse(row.observation_checks, []),
    durationSeconds: row.duration_seconds,
    isReview: Boolean(row.is_review),
    startedAt: row.started_at,
    completedAt: row.completed_at,
    updatedAt: row.updated_at,
  };
}

export function registerSessionRoutes(router) {
  // Start a new activity session (or idempotently resume by clientRequestId)
  router.post('/api/sessions', async ({ db, user, body, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const childId = String(body?.childId || '');
    const exerciseId = String(body?.exerciseId || '');
    const variantId = body?.variantId ? String(body.variantId) : null;
    const isReview = body?.isReview ? 1 : 0;
    const clientRequestId = body?.clientRequestId ? String(body.clientRequestId).slice(0, 80) : null;

    const child = (await db
      .prepare(`SELECT id FROM children WHERE id = ? AND parent_id = ? AND archived = 0`)
      .get(childId, user.id));
    if (!child) return res.json(404, { error: 'Không tìm thấy hồ sơ trẻ.' });

    const ex = (await db
      .prepare(`SELECT * FROM exercises WHERE id = ? AND (review_status = 'approved' OR ? = 'admin')`)
      .get(exerciseId, user.role));
    if (!ex) return res.json(404, { error: 'Không tìm thấy bài tập.' });

    if (!(await canUse(db, user, ex.id))) return res.json(403, LOCKED);

    if (clientRequestId) {
      const existing = (await db
        .prepare(`SELECT * FROM activity_sessions WHERE parent_id = ? AND client_request_id = ?`)
        .get(user.id, clientRequestId));
      if (existing) {
        return res.json(200, { session: formatSession(existing) });
      }
    }

    if (variantId) {
      const v = (await db
        .prepare(`SELECT id FROM exercise_variants WHERE id = ? AND exercise_id = ? AND status = 'approved'`)
        .get(variantId, exerciseId));
      if (!v) return res.json(400, { error: 'Biến thể không hợp lệ.' });
    }

    const id = newId('ses');
    const ts = nowIso();
    (await db.prepare(
      `INSERT INTO activity_sessions (
        id, client_request_id, parent_id, child_id, exercise_id, variant_id,
        competency_id, game_type_id, template_id, difficulty,
        status, current_step, is_review, started_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'in_progress', 'guide', ?, ?, ?)`
    ).run(id, clientRequestId, user.id, childId, ex.id, variantId, ex.competency_id, ex.game_type_id, ex.template_id, ex.difficulty, isReview, ts, ts));

    const row = (await db.prepare(`SELECT * FROM activity_sessions WHERE id = ?`).get(id));
    return res.json(201, { session: formatSession(row) });
  });

  // Get in-progress sessions for quick resume
  router.get('/api/sessions/active', async ({ db, user, query, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const childId = query.get('childId');
    let rows;
    if (childId) {
      rows = (await db
        .prepare(
          `SELECT s.*, e.title as exercise_title, g.title as game_type_title, c.nickname as child_nickname
           FROM activity_sessions s
           JOIN exercises e ON e.id = s.exercise_id
           JOIN game_types g ON g.id = s.game_type_id
           JOIN children c ON c.id = s.child_id
           WHERE s.parent_id = ? AND s.child_id = ? AND s.status = 'in_progress'
           ORDER BY s.updated_at DESC LIMIT 5`
        )
        .all(user.id, childId));
    } else {
      rows = (await db
        .prepare(
          `SELECT s.*, e.title as exercise_title, g.title as game_type_title, c.nickname as child_nickname
           FROM activity_sessions s
           JOIN exercises e ON e.id = s.exercise_id
           JOIN game_types g ON g.id = s.game_type_id
           JOIN children c ON c.id = s.child_id
           WHERE s.parent_id = ? AND s.status = 'in_progress'
           ORDER BY s.updated_at DESC LIMIT 5`
        )
        .all(user.id));
    }
    return res.json(200, {
      sessions: rows.map((r) => ({
        ...formatSession(r),
        exerciseTitle: r.exercise_title,
        gameTypeTitle: r.game_type_title,
        childNickname: r.child_nickname,
      })),
    });
  });

  // Get full session detail
  router.get('/api/sessions/:id', async ({ db, user, params, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const row = (await db
      .prepare(`SELECT * FROM activity_sessions WHERE id = ? AND parent_id = ?`)
      .get(params.id, user.id));
    if (!row) return res.json(404, { error: 'Không tìm thấy phiên hoạt động.' });
    return res.json(200, { session: formatSession(row) });
  });

  // Update progress or finish session (handles completed & ended_early)
  router.patch('/api/sessions/:id', async ({ db, user, params, body, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const row = (await db
      .prepare(`SELECT * FROM activity_sessions WHERE id = ? AND parent_id = ?`)
      .get(params.id, user.id));
    if (!row) return res.json(404, { error: 'Không tìm thấy phiên hoạt động.' });

    const status =
      body?.status && ['in_progress', 'completed', 'ended_early'].includes(body.status)
        ? body.status
        : row.status;
    const currentStep = body?.currentStep !== undefined ? String(body.currentStep).slice(0, 30) : row.current_step;
    const hintsUsed =
      body?.hintsUsed !== undefined ? Math.max(0, Math.min(20, Number(body.hintsUsed) || 0)) : row.hints_used;
    const rephraseUsed =
      body?.rephraseUsed !== undefined ? Math.max(0, Math.min(20, Number(body.rephraseUsed) || 0)) : row.rephrase_used;
    const childResponse =
      body?.childResponse !== undefined ? JSON.stringify(body.childResponse) : row.child_response;
    const childExplanation =
      body?.childExplanation !== undefined ? String(body.childExplanation).slice(0, 1000) : row.child_explanation;
    const childCreatedChallenge =
      body?.childCreatedChallenge !== undefined
        ? String(body.childCreatedChallenge).slice(0, 1000)
        : row.child_created_challenge;
    const answerMatch =
      body?.answerMatch !== undefined && VALID_MATCH.has(body.answerMatch)
        ? body.answerMatch
        : row.answer_match;
    const supportLevel =
      body?.supportLevel !== undefined
        ? VALID_SUPPORT.has(body.supportLevel) ? body.supportLevel : null
        : row.support_level;
    const explanationQuality =
      body?.explanationQuality !== undefined
        ? VALID_EXPLAIN.has(body.explanationQuality) ? body.explanationQuality : null
        : row.explanation_quality;
    const transferReadiness =
      body?.transferReadiness !== undefined
        ? VALID_TRANSFER.has(body.transferReadiness) ? body.transferReadiness : null
        : row.transfer_readiness;
    const engagement =
      body?.engagement !== undefined
        ? VALID_ENGAGEMENT.has(body.engagement) ? body.engagement : null
        : row.engagement;
    const parentObservation =
      body?.parentObservation !== undefined ? String(body.parentObservation).slice(0, 1500) : row.parent_observation;
    const observationChecks =
      body?.observationChecks !== undefined && Array.isArray(body.observationChecks)
        ? JSON.stringify(body.observationChecks.map((x) => String(x).slice(0, 200)).slice(0, 20))
        : row.observation_checks;
    const durationSeconds =
      body?.durationSeconds !== undefined
        ? Math.max(0, Math.min(14400, Math.round(Number(body.durationSeconds) || 0)))
        : row.duration_seconds;

    const ts = nowIso();
    const completedAt =
      status === 'completed' || status === 'ended_early'
        ? row.completed_at || ts
        : row.completed_at;

    (await db.prepare(
      `UPDATE activity_sessions SET
        status = ?, current_step = ?, hints_used = ?, rephrase_used = ?,
        child_response = ?, child_explanation = ?, child_created_challenge = ?,
        answer_match = ?, support_level = ?, explanation_quality = ?,
        transfer_readiness = ?, engagement = ?, parent_observation = ?,
        observation_checks = ?, duration_seconds = ?, completed_at = ?, updated_at = ?
       WHERE id = ? AND parent_id = ?`
    ).run(
      status, currentStep, hintsUsed, rephraseUsed,
      childResponse, childExplanation, childCreatedChallenge,
      answerMatch, supportLevel, explanationQuality,
      transferReadiness, engagement, parentObservation,
      observationChecks, durationSeconds, completedAt, ts,
      params.id, user.id
    ));

    const updated = (await db.prepare(`SELECT * FROM activity_sessions WHERE id = ?`).get(params.id));
    return res.json(200, { session: formatSession(updated) });
  });

  // History list for a child
  router.get('/api/children/:id/history', async ({ db, user, params, query, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const child = (await db
      .prepare(`SELECT id FROM children WHERE id = ? AND parent_id = ? AND archived = 0`)
      .get(params.id, user.id));
    if (!child) return res.json(404, { error: 'Không tìm thấy hồ sơ trẻ.' });

    const limit = Math.min(100, Math.max(1, Number(query.get('limit') || 30)));
    const competencyId = query.get('competencyId') || '';

    let rows;
    if (competencyId) {
      rows = (await db
        .prepare(
          `SELECT s.*, e.title as exercise_title, g.title as game_type_title, c.short_title as competency_title, c.color as competency_color
           FROM activity_sessions s
           JOIN exercises e ON e.id = s.exercise_id
           JOIN game_types g ON g.id = s.game_type_id
           JOIN competencies c ON c.id = s.competency_id
           WHERE s.child_id = ? AND s.parent_id = ? AND s.competency_id = ? AND s.status IN ('completed', 'ended_early')
           ORDER BY COALESCE(s.completed_at, s.started_at) DESC
           LIMIT ?`
        )
        .all(params.id, user.id, competencyId, limit));
    } else {
      rows = (await db
        .prepare(
          `SELECT s.*, e.title as exercise_title, g.title as game_type_title, c.short_title as competency_title, c.color as competency_color
           FROM activity_sessions s
           JOIN exercises e ON e.id = s.exercise_id
           JOIN game_types g ON g.id = s.game_type_id
           JOIN competencies c ON c.id = s.competency_id
           WHERE s.child_id = ? AND s.parent_id = ? AND s.status IN ('completed', 'ended_early')
           ORDER BY COALESCE(s.completed_at, s.started_at) DESC
           LIMIT ?`
        )
        .all(params.id, user.id, limit));
    }

    return res.json(200, {
      history: rows.map((r) => ({
        ...formatSession(r),
        exerciseTitle: r.exercise_title,
        gameTypeTitle: r.game_type_title,
        competencyTitle: r.competency_title,
        competencyColor: r.competency_color,
      })),
    });
  });

  // Delete single session record
  router.delete('/api/sessions/:id', async ({ db, user, params, res }) => {
    if (!user) return res.json(401, { error: 'Vui lòng đăng nhập.' });
    const info = (await db
      .prepare(`DELETE FROM activity_sessions WHERE id = ? AND parent_id = ?`)
      .run(params.id, user.id));
    if (info.changes === 0) return res.json(404, { error: 'Không tìm thấy phiên hoạt động.' });
    return res.json(200, { ok: true });
  });
}
