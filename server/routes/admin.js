import { newId } from '../auth.js';
import { nowIso, runInTransaction, safeJsonParse } from '../db.js';
import { bumpVersion, validateExercise } from '../validator.js';
import { serializeExercise } from './content.js';

function requireAdmin(user, res) {
  if (!user) {
    res.json(401, { error: 'Vui lòng đăng nhập.' });
    return false;
  }
  if (user.role !== 'admin') {
    res.json(403, { error: 'Chức năng quản trị nội dung chỉ dành cho tài khoản người kiểm duyệt (admin).' });
    return false;
  }
  return true;
}

async function loadMaps(db) {
  const gts = (await db.prepare(`SELECT id, competency_id as competencyId, title, engine FROM game_types`).all());
  const tpls = (await db.prepare(`SELECT id, game_type_id as gameTypeId, title FROM templates`).all());
  return {
    gameTypesById: new Map(gts.map((g) => [g.id, g])),
    templatesById: new Map(tpls.map((t) => [t.id, t])),
  };
}

async function snapshotExercise(db, exId, version, changeNote, changedBy) {
  const row = (await db.prepare(`SELECT * FROM exercises WHERE id = ?`).get(exId));
  if (!row) return;
  const variants = (await db.prepare(`SELECT * FROM exercise_variants WHERE exercise_id = ?`).all(exId));
  (await db.prepare(
    `INSERT INTO exercise_versions (exercise_id, version, change_note, changed_by, snapshot, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(exId, version, changeNote, changedBy, JSON.stringify(serializeExercise(row, variants)), nowIso()));
}

export function registerAdminRoutes(router) {
  router.get('/api/admin/overview', async ({ db, user, res }) => {
    if (!requireAdmin(user, res)) return;
    const totalExercises = (await db.prepare(`SELECT COUNT(*) as c FROM exercises`).get()).c;
    const byStatus = (await db
      .prepare(`SELECT review_status as status, COUNT(*) as count FROM exercises GROUP BY review_status`)
      .all());
    const totalTemplates = (await db.prepare(`SELECT COUNT(*) as c FROM templates`).get()).c;
    const totalVariants = (await db.prepare(`SELECT COUNT(*) as c FROM exercise_variants`).get()).c;
    const totalGameTypes = (await db.prepare(`SELECT COUNT(*) as c FROM game_types`).get()).c;
    const perGameType = (await db
      .prepare(
        `SELECT g.id, g.title, g.competency_id as competencyId, g.target_bank_size as targetBankSize,
                COUNT(CASE WHEN e.review_status = 'approved' THEN 1 END) as approvedCount,
                COUNT(e.id) as totalCount,
                (SELECT COUNT(*) FROM templates t WHERE t.game_type_id = g.id AND t.status = 'active') as templateCount
         FROM game_types g
         LEFT JOIN exercises e ON e.game_type_id = g.id
         GROUP BY g.id
         ORDER BY g.sort_order ASC`
      )
      .all());
    return res.json(200, {
      totalGameTypes,
      totalTemplates,
      totalExercises,
      totalVariants,
      byStatus,
      perGameType,
    });
  });

  router.get('/api/admin/templates', async ({ db, user, query, res }) => {
    if (!requireAdmin(user, res)) return;
    const gameTypeId = query.get('gameTypeId');
    const rows = gameTypeId
      ? (await db.prepare(`SELECT * FROM templates WHERE game_type_id = ? ORDER BY id`).all(gameTypeId))
      : (await db.prepare(`SELECT * FROM templates ORDER BY game_type_id, id`).all());
    return res.json(200, {
      templates: (await Promise.all(rows.map(async (t) => ({
        id: t.id,
        gameTypeId: t.game_type_id,
        title: t.title,
        thinkingStructure: t.thinking_structure,
        difficultyRange: t.difficulty_range,
        slotSchema: safeJsonParse(t.slot_schema, {}),
        ageGroups: safeJsonParse(t.age_groups, ['6-8']),
        status: t.status,
        exerciseCount: (await db.prepare(`SELECT COUNT(*) as c FROM exercises WHERE template_id = ?`).get(t.id)).c,
        createdAt: t.created_at,
        updatedAt: t.updated_at,
      })))),
    });
  });

  router.post('/api/admin/templates', async ({ db, user, body, res }) => {
    if (!requireAdmin(user, res)) return;
    const id = String(body?.id || '').trim() || newId('tpl');
    const gameTypeId = String(body?.gameTypeId || '').trim();
    const title = String(body?.title || '').trim();
    const thinkingStructure = String(body?.thinkingStructure || '').trim();
    if (!gameTypeId || !title || !thinkingStructure) {
      return res.json(400, { error: 'Thiếu gameTypeId, title hoặc thinkingStructure.' });
    }
    const gt = (await db.prepare(`SELECT id FROM game_types WHERE id = ?`).get(gameTypeId));
    if (!gt) return res.json(400, { error: 'Dạng trò chơi không tồn tại.' });
    if ((await db.prepare(`SELECT id FROM templates WHERE id = ?`).get(id))) {
      return res.json(409, { error: `Mã mẫu gốc ${id} đã tồn tại.` });
    }
    const ts = nowIso();
    (await db.prepare(
      `INSERT INTO templates (id, game_type_id, title, thinking_structure, difficulty_range, slot_schema, age_groups, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?, ?)`
    ).run(
      id,
      gameTypeId,
      title,
      thinkingStructure,
      String(body?.difficultyRange || '1-3'),
      JSON.stringify(body?.slotSchema || {}),
      JSON.stringify(Array.isArray(body?.ageGroups) ? body.ageGroups : ['6-8']),
      ts,
      ts
    ));
    return res.json(201, { id });
  });

  router.get('/api/admin/exercises', async ({ db, user, query, res }) => {
    if (!requireAdmin(user, res)) return;
    const status = query.get('status') || '';
    const gameTypeId = query.get('gameTypeId') || '';
    const ageGroup = query.get('ageGroup') || '';
    const q = (query.get('q') || '').trim().toLowerCase();

    const clauses = [];
    const params = [];
    if (status) {
      clauses.push('review_status = ?');
      params.push(status);
    }
    if (gameTypeId) {
      clauses.push('game_type_id = ?');
      params.push(gameTypeId);
    }
    if (ageGroup) {
      clauses.push('age_group = ?');
      params.push(ageGroup);
    }
    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    let rows = (await db.prepare(`SELECT * FROM exercises ${where} ORDER BY updated_at DESC, id ASC`).all(...params));
    if (q) {
      rows = rows.filter(
        (r) =>
          r.id.toLowerCase().includes(q) ||
          r.title.toLowerCase().includes(q) ||
          r.question.toLowerCase().includes(q)
      );
    }
    return res.json(200, {
      exercises: (await Promise.all(rows.map(async (r) => {
        const variants = (await db.prepare(`SELECT * FROM exercise_variants WHERE exercise_id = ? ORDER BY id`).all(r.id));
        return serializeExercise(r, variants);
      }))),
    });
  });

  // Create new exercise (always enters draft or pending_review — never auto-approved unless explicit admin action!)
  router.post('/api/admin/exercises', async ({ db, user, body, res }) => {
    if (!requireAdmin(user, res)) return;
    const maps = (await loadMaps(db));
    const id = String(body?.id || '').trim() || newId('EX').toUpperCase();
    const ex = {
      ...body,
      id,
      reviewStatus: body?.reviewStatus === 'pending_review' ? 'pending_review' : 'draft',
      contentVersion: body?.contentVersion || '1.0',
    };
    const errors = validateExercise(ex, maps);
    if (errors.length > 0) {
      return res.json(400, { error: 'Bài tập chưa đạt chuẩn kiểm tra.', details: errors });
    }
    if ((await db.prepare(`SELECT id FROM exercises WHERE id = ?`).get(id))) {
      return res.json(409, { error: `Mã bài tập ${id} đã tồn tại.` });
    }

    const ts = nowIso();
    (await runInTransaction(db, async () => {
      (await db.prepare(
        `INSERT INTO exercises (
          id, competency_id, game_type_id, template_id, age_group, title, thinking_goal, difficulty,
          question, rephrase_prompt, why_prompt, challenge_prompt,
          display_data, answer, acceptable_alternatives, explanation, hints,
          parent_guide, household_activity, extension_questions, observation_criteria,
          review_status, content_version, tags, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        ex.id, ex.competencyId, ex.gameTypeId, ex.templateId, ex.ageGroup,
        ex.title.trim(), ex.thinkingGoal.trim(), Number(ex.difficulty),
        ex.question.trim(), String(ex.rephrasePrompt || ''), String(ex.whyPrompt || ''), String(ex.challengePrompt || ''),
        JSON.stringify(ex.displayData), JSON.stringify(ex.answer), JSON.stringify(ex.acceptableAlternatives),
        ex.explanation.trim(), JSON.stringify(ex.hints), JSON.stringify(ex.parentGuide),
        String(ex.householdActivity || ''), JSON.stringify(ex.extensionQuestions), JSON.stringify(ex.observationCriteria),
        ex.reviewStatus, ex.contentVersion, JSON.stringify(Array.isArray(ex.tags) ? ex.tags : []),
        ts, ts
      ));
      (await snapshotExercise(db, ex.id, ex.contentVersion, 'Tạo mới bài tập', user.email));
    }));

    const row = (await db.prepare(`SELECT * FROM exercises WHERE id = ?`).get(id));
    return res.json(201, { exercise: serializeExercise(row, []) });
  });

  // Update exercise (creates new minor version snapshot)
  router.patch('/api/admin/exercises/:id', async ({ db, user, params, body, res }) => {
    if (!requireAdmin(user, res)) return;
    const existing = (await db.prepare(`SELECT * FROM exercises WHERE id = ?`).get(params.id));
    if (!existing) return res.json(404, { error: 'Không tìm thấy bài tập.' });

    const current = serializeExercise(existing, []);
    const merged = {
      ...current,
      ...body,
      id: existing.id,
      reviewStatus: current.reviewStatus === 'approved' && body?.requireReReview ? 'pending_review' : current.reviewStatus,
      contentVersion: bumpVersion(current.contentVersion, 'minor'),
    };
    const errors = validateExercise(merged, (await loadMaps(db)));
    if (errors.length > 0) {
      return res.json(400, { error: 'Nội dung cập nhật chưa đạt chuẩn.', details: errors });
    }

    const ts = nowIso();
    (await runInTransaction(db, async () => {
      (await db.prepare(
        `UPDATE exercises SET
          competency_id = ?, game_type_id = ?, template_id = ?, age_group = ?,
          title = ?, thinking_goal = ?, difficulty = ?,
          question = ?, rephrase_prompt = ?, why_prompt = ?, challenge_prompt = ?,
          display_data = ?, answer = ?, acceptable_alternatives = ?, explanation = ?, hints = ?,
          parent_guide = ?, household_activity = ?, extension_questions = ?, observation_criteria = ?,
          review_status = ?, content_version = ?, tags = ?, updated_at = ?
         WHERE id = ?`
      ).run(
        merged.competencyId, merged.gameTypeId, merged.templateId, merged.ageGroup,
        merged.title, merged.thinkingGoal, Number(merged.difficulty),
        merged.question, String(merged.rephrasePrompt || ''), String(merged.whyPrompt || ''), String(merged.challengePrompt || ''),
        JSON.stringify(merged.displayData), JSON.stringify(merged.answer), JSON.stringify(merged.acceptableAlternatives),
        merged.explanation, JSON.stringify(merged.hints), JSON.stringify(merged.parentGuide),
        String(merged.householdActivity || ''), JSON.stringify(merged.extensionQuestions), JSON.stringify(merged.observationCriteria),
        merged.reviewStatus, merged.contentVersion, JSON.stringify(merged.tags || []),
        ts, existing.id
      ));
      (await snapshotExercise(db, existing.id, merged.contentVersion, String(body?.changeNote || 'Cập nhật nội dung'), user.email));
    }));

    const row = (await db.prepare(`SELECT * FROM exercises WHERE id = ?`).get(existing.id));
    const variants = (await db.prepare(`SELECT * FROM exercise_variants WHERE exercise_id = ? ORDER BY id`).all(existing.id));
    return res.json(200, { exercise: serializeExercise(row, variants) });
  });

  // Review workflow: approve / submit / deprecate
  router.post('/api/admin/exercises/:id/review', async ({ db, user, params, body, res }) => {
    if (!requireAdmin(user, res)) return;
    const existing = (await db.prepare(`SELECT * FROM exercises WHERE id = ?`).get(params.id));
    if (!existing) return res.json(404, { error: 'Không tìm thấy bài tập.' });

    const action = String(body?.action || '');
    const map = {
      submit: 'pending_review',
      approve: 'approved',
      deprecate: 'deprecated',
      draft: 'draft',
    };
    const nextStatus = map[action];
    if (!nextStatus) return res.json(400, { error: 'Hành động kiểm duyệt không hợp lệ.' });

    if (nextStatus === 'approved') {
      const errors = validateExercise(serializeExercise(existing, []), (await loadMaps(db)));
      if (errors.length > 0) {
        return res.json(400, { error: 'Không thể xuất bản bài tập còn lỗi.', details: errors });
      }
    }

    const nextVersion = nextStatus === 'approved' ? bumpVersion(existing.content_version, 'major') : existing.content_version;
    const ts = nowIso();
    (await runInTransaction(db, async () => {
      (await db.prepare(
        `UPDATE exercises SET review_status = ?, reviewed_by = ?, reviewed_at = ?, content_version = ?, updated_at = ?
         WHERE id = ?`
      ).run(nextStatus, user.email, ts, nextVersion, ts, existing.id));
      (await snapshotExercise(db, existing.id, nextVersion, String(body?.note || `Chuyển trạng thái: ${nextStatus}`), user.email));
    }));

    const row = (await db.prepare(`SELECT * FROM exercises WHERE id = ?`).get(existing.id));
    return res.json(200, { exercise: serializeExercise(row, []) });
  });

  // Variant management
  router.post('/api/admin/exercises/:id/variants', async ({ db, user, params, body, res }) => {
    if (!requireAdmin(user, res)) return;
    const existing = (await db.prepare(`SELECT id FROM exercises WHERE id = ?`).get(params.id));
    if (!existing) return res.json(404, { error: 'Không tìm thấy bài tập.' });

    const label = String(body?.label || '').trim();
    const contextNote = String(body?.contextNote || '').trim();
    if (!label || !contextNote) {
      return res.json(400, { error: 'Cần nhập tên biến thể và ghi chú thay đổi bối cảnh.' });
    }
    const id = String(body?.id || '').trim() || `${params.id}-V${Math.floor(Math.random() * 900 + 100)}`;
    const ts = nowIso();
    (await db.prepare(
      `INSERT INTO exercise_variants (id, exercise_id, label, context_note, question, display_data, answer, explanation, hints, status, content_version, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '1.0', ?, ?)`
    ).run(
      id,
      params.id,
      label,
      contextNote,
      body?.question ? String(body.question) : null,
      body?.displayData ? JSON.stringify(body.displayData) : null,
      body?.answer ? JSON.stringify(body.answer) : null,
      body?.explanation ? String(body.explanation) : null,
      body?.hints ? JSON.stringify(body.hints) : null,
      body?.status === 'approved' ? 'approved' : 'draft',
      ts,
      ts
    ));
    return res.json(201, { id });
  });

  // Version history
  router.get('/api/admin/exercises/:id/versions', async ({ db, user, params, res }) => {
    if (!requireAdmin(user, res)) return;
    const rows = (await db
      .prepare(`SELECT id, version, change_note, changed_by, created_at FROM exercise_versions WHERE exercise_id = ? ORDER BY id DESC`)
      .all(params.id));
    return res.json(200, { versions: rows });
  });

  // Safe bulk JSON import (imports as pending_review, NEVER auto-publishes!)
  router.post('/api/admin/import', async ({ db, user, body, res }) => {
    if (!requireAdmin(user, res)) return;
    const items = Array.isArray(body?.exercises) ? body.exercises : [];
    if (items.length === 0) return res.json(400, { error: 'Danh sách bài tập rỗng.' });

    const maps = (await loadMaps(db));
    const report = { imported: [], rejected: [] };
    const ts = nowIso();

    (await runInTransaction(db, async () => {
      for (const raw of items) {
        const ex = {
          ...raw,
          reviewStatus: 'pending_review', // Enforce human review before publishing
          contentVersion: raw.contentVersion || '1.0',
        };
        const errors = validateExercise(ex, maps);
        if (errors.length > 0) {
          report.rejected.push({ id: ex.id || '(không có mã)', errors });
          continue;
        }
        if ((await db.prepare(`SELECT id FROM exercises WHERE id = ?`).get(ex.id))) {
          report.rejected.push({ id: ex.id, errors: ['Mã bài tập đã tồn tại (không ghi đè tự động)'] });
          continue;
        }
        (await db.prepare(
          `INSERT INTO exercises (
            id, competency_id, game_type_id, template_id, age_group, title, thinking_goal, difficulty,
            question, rephrase_prompt, why_prompt, challenge_prompt,
            display_data, answer, acceptable_alternatives, explanation, hints,
            parent_guide, household_activity, extension_questions, observation_criteria,
            review_status, content_version, tags, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending_review', ?, ?, ?, ?)`
        ).run(
          ex.id, ex.competencyId, ex.gameTypeId, ex.templateId, ex.ageGroup,
          ex.title, ex.thinkingGoal, Number(ex.difficulty),
          ex.question, String(ex.rephrasePrompt || ''), String(ex.whyPrompt || ''), String(ex.challengePrompt || ''),
          JSON.stringify(ex.displayData), JSON.stringify(ex.answer), JSON.stringify(ex.acceptableAlternatives),
          ex.explanation, JSON.stringify(ex.hints), JSON.stringify(ex.parentGuide),
          String(ex.householdActivity || ''), JSON.stringify(ex.extensionQuestions), JSON.stringify(ex.observationCriteria),
          ex.contentVersion, JSON.stringify(ex.tags || []), ts, ts
        ));
        (await snapshotExercise(db, ex.id, ex.contentVersion, 'Nhập từ JSON (chờ kiểm duyệt)', user.email));
        report.imported.push(ex.id);
      }
    }));

    return res.json(200, report);
  });

  // Export full bank as JSON
  router.get('/api/admin/export', async ({ db, user, res }) => {
    if (!requireAdmin(user, res)) return;
    const rows = (await db.prepare(`SELECT * FROM exercises ORDER BY competency_id, game_type_id, id`).all());
    const exercises = (await Promise.all(rows.map(async (r) => {
      const variants = (await db.prepare(`SELECT * FROM exercise_variants WHERE exercise_id = ? ORDER BY id`).all(r.id));
      return serializeExercise(r, variants);
    })));
    return res.json(200, { exportedAt: nowIso(), count: exercises.length, exercises });
  });
}
