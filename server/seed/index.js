import { nowIso, runInTransaction } from '../db.js';
import { validateExercise } from '../validator.js';
import { CLASSIFICATION_EXERCISES } from './classification.js';
import { PATTERN_EXERCISES } from './patterns.js';
import { REASONING_EXERCISES } from './reasoning.js';
import { COMPETENCIES, GAME_TYPES, TEMPLATES } from './taxonomy.js';

const SECOND_CRITERION_BY_GAME_TYPE = {
  'pat-next': 'Trẻ giải thích được quy luật lặp bằng lời của mình thay vì chỉ chọn theo cảm giác.',
  'pat-breaker': 'Trẻ biết chỉ rõ nên đổi phần tử sai thành hình gì để dãy đúng lại.',
  'pat-change': 'Trẻ mô tả được sự thay đổi giữa hai bước liền kề (tăng, giảm, to hơn, xoay hoặc dịch chuyển).',
  'pat-secret': 'Trẻ biết thử nêu giả thuyết và kiểm tra lại giả thuyết trên tất cả các ví dụ đã cho.',
  'pat-arrange': 'Trẻ chủ động đọc lại toàn bộ dãy sau khi xếp xong để tự kiểm tra tính đúng đắn.',
  'pat-create': 'Trẻ duy trì được quy luật nhất quán và tự tin đố lại cha mẹ đoán.',
  'cls-sort': 'Trẻ diễn đạt được tiêu chí chung của từng giỏ khi cha mẹ hỏi "vì sao con xếp vào đây?".',
  'cls-odd': 'Trẻ lắng nghe hoặc thử nghĩ xem có góc nhìn nào khác tạo ra đáp án thay thế không.',
  'cls-free': 'Trẻ giữ đúng một tiêu chí từ đầu đến cuối khi chia và đặt tên rõ ràng cho từng nhóm.',
  'cls-switch': 'Trẻ chuyển sang luật mới ở vòng 2 mà không bị kéo lại bởi thói quen của vòng 1.',
  'cls-common': 'Trẻ loại bỏ được các đặc điểm chỉ đúng với 1–2 vật để tìm điểm chung của cả nhóm.',
  'cls-multi': 'Trẻ kiểm tra từng thẻ điều kiện một và chấp nhận một vật có nhiều nhãn cùng lúc.',
  'rsn-clue': 'Trẻ dùng manh mối để loại trừ dần các lựa chọn sai thay vì đoán vội.',
  'rsn-path': 'Trẻ bình tĩnh điều chỉnh hướng đi khi gặp vật cản và thử đếm tổng số bước.',
  'rsn-choice': 'Trẻ nêu được điều gì có thể xảy ra nếu chọn một phương án khác.',
  'rsn-predict': 'Trẻ liên hệ được kết quả dự đoán với trải nghiệm thật trong sinh hoạt hàng ngày.',
  'rsn-constraint': 'Trẻ tự kiểm tra lại tổng/điều kiện giới hạn trước khi chốt phương án cuối cùng.',
  'rsn-multi': 'Trẻ cởi mở nghĩ thêm phương án khác sau khi đã có ý tưởng đầu tiên.',
};

const THIRD_CRITERION = 'Mức độ hứng thú và sẵn sàng tiếp tục hoạt động cùng cha mẹ.';

export const ALL_EXERCISES = [
  ...PATTERN_EXERCISES,
  ...CLASSIFICATION_EXERCISES,
  ...REASONING_EXERCISES,
].map((ex) => {
  const base = Array.isArray(ex.observationCriteria) ? [...ex.observationCriteria] : [];
  const extra = SECOND_CRITERION_BY_GAME_TYPE[ex.gameTypeId];
  if (base.length < 2 && extra && !base.includes(extra)) {
    base.push(extra);
  }
  if (base.length < 3 && !base.includes(THIRD_CRITERION)) {
    base.push(THIRD_CRITERION);
  }
  return { ...ex, observationCriteria: base };
});

export async function seedContentBank(db) {
  const ts = nowIso();
  const gtMap = new Map(GAME_TYPES.map((g) => [g.id, g]));
  const tplMap = new Map(TEMPLATES.map((t) => [t.id, t]));

  // Validate all curated content before seeding
  const validationErrors = [];
  const seenIds = new Set();
  for (const ex of ALL_EXERCISES) {
    if (seenIds.has(ex.id)) {
      validationErrors.push(`${ex.id}: Mã bài tập bị trùng`);
    }
    seenIds.add(ex.id);
    const errs = validateExercise(ex, { gameTypesById: gtMap, templatesById: tplMap });
    if (errs.length > 0) {
      validationErrors.push(`${ex.id}: ${errs.join('; ')}`);
    }
  }
  if (validationErrors.length > 0) {
    throw new Error(`Lỗi kiểm tra ngân hàng bài tập:\n${validationErrors.join('\n')}`);
  }

  (await runInTransaction(db, async () => {
    const upsertComp = db.prepare(`
      INSERT INTO competencies (id, code, title, short_title, description, color, icon, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        code = excluded.code,
        title = excluded.title,
        short_title = excluded.short_title,
        description = excluded.description,
        color = excluded.color,
        icon = excluded.icon,
        sort_order = excluded.sort_order
    `);
    for (const c of COMPETENCIES) {
      (await upsertComp.run(c.id, c.code, c.title, c.shortTitle, c.description, c.color, c.icon, c.sortOrder));
    }

    const upsertGt = db.prepare(`
      INSERT INTO game_types (id, competency_id, title, short_title, description, engine, icon, min_age_group, target_bank_size, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        competency_id = excluded.competency_id,
        title = excluded.title,
        short_title = excluded.short_title,
        description = excluded.description,
        engine = excluded.engine,
        icon = excluded.icon,
        min_age_group = excluded.min_age_group,
        target_bank_size = excluded.target_bank_size,
        sort_order = excluded.sort_order
    `);
    for (const g of GAME_TYPES) {
      (await upsertGt.run(g.id, g.competencyId, g.title, g.shortTitle, g.description, g.engine, g.icon, g.minAgeGroup, g.targetBankSize, g.sortOrder));
    }

    const insertTpl = db.prepare(`
      INSERT OR IGNORE INTO templates (id, game_type_id, title, thinking_structure, difficulty_range, slot_schema, age_groups, status, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?, ?)
    `);
    for (const t of TEMPLATES) {
      (await insertTpl.run(t.id, t.gameTypeId, t.title, t.thinkingStructure, t.difficultyRange, JSON.stringify(t.slotSchema || {}), JSON.stringify(['6-8']), ts, ts));
    }

    // Never overwrite user/admin-edited exercises on restart: INSERT OR IGNORE
    const insertEx = db.prepare(`
      INSERT OR IGNORE INTO exercises (
        id, competency_id, game_type_id, template_id, age_group, title, thinking_goal, difficulty,
        question, rephrase_prompt, why_prompt, challenge_prompt,
        display_data, answer, acceptable_alternatives, explanation, hints,
        parent_guide, household_activity, extension_questions, observation_criteria,
        review_status, reviewed_by, reviewed_at, content_version, tags, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insertVariant = db.prepare(`
      INSERT OR IGNORE INTO exercise_variants (
        id, exercise_id, label, context_note, question, display_data, answer, explanation, hints, status, content_version, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'approved', '1.0', ?, ?)
    `);

    const insertVersion = db.prepare(`
      INSERT INTO exercise_versions (exercise_id, version, change_note, changed_by, snapshot, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const checkVer = db.prepare(`SELECT COUNT(*) as c FROM exercise_versions WHERE exercise_id = ?`);

    for (const ex of ALL_EXERCISES) {
      const info = (await insertEx.run(
        ex.id,
        ex.competencyId,
        ex.gameTypeId,
        ex.templateId,
        ex.ageGroup,
        ex.title,
        ex.thinkingGoal,
        ex.difficulty,
        ex.question,
        ex.rephrasePrompt || '',
        ex.whyPrompt || '',
        ex.challengePrompt || '',
        JSON.stringify(ex.displayData),
        JSON.stringify(ex.answer),
        JSON.stringify(ex.acceptableAlternatives || []),
        ex.explanation,
        JSON.stringify(ex.hints),
        JSON.stringify(ex.parentGuide),
        ex.householdActivity || '',
        JSON.stringify(ex.extensionQuestions || []),
        JSON.stringify(ex.observationCriteria || []),
        ex.reviewStatus || 'approved',
        'ban-kiem-duyet-mvp',
        ts,
        ex.contentVersion || '1.0',
        JSON.stringify(ex.tags || []),
        ts,
        ts
      ));

      if (info.changes > 0 && (await checkVer.get(ex.id)).c === 0) {
        (await insertVersion.run(ex.id, ex.contentVersion || '1.0', 'Khởi tạo ngân hàng bài tập MVP đã kiểm duyệt', 'ban-kiem-duyet-mvp', JSON.stringify(ex), ts));
      }

      if (Array.isArray(ex.variants)) {
        for (let i = 0; i < ex.variants.length; i++) {
          const v = ex.variants[i];
          (await insertVariant.run(
            v.id || `${ex.id}-V${i + 1}`,
            ex.id,
            v.label,
            v.contextNote,
            v.question || null,
            v.displayData ? JSON.stringify(v.displayData) : null,
            v.answer ? JSON.stringify(v.answer) : null,
            v.explanation || null,
            v.hints ? JSON.stringify(v.hints) : null,
            ts,
            ts
          ));
        }
      }
    }
  }));

  return {
    competencies: COMPETENCIES.length,
    gameTypes: GAME_TYPES.length,
    templates: TEMPLATES.length,
    exercises: ALL_EXERCISES.length,
    variants: ALL_EXERCISES.reduce((acc, e) => acc + (e.variants?.length || 0), 0),
  };
}

// Allow running directly via `npm run seed`
import path from 'node:path';
import { getDb, closeDb } from '../db.js';
const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
if (isMain) {
  const db = getDb();
  const summary = (await seedContentBank(db));
  console.log('Seeded content bank:', summary);
  (await closeDb());
}
