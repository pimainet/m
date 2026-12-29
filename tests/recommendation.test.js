import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { closeDb, getDb, nowIso } from '../server/db.js';
import { buildRecommendations } from '../server/recommendation.js';
import { seedContentBank } from '../server/seed/index.js';

describe('Hệ thống đề xuất luyện tập', () => {
  it('không tự động tăng độ khó nếu trẻ trả lời đúng nhưng cần hỗ trợ nhiều hoặc đang mệt', async () => {
    const db = getDb(':memory:');
    (await seedContentBank(db));
    const ts = nowIso();
    (await db.prepare(`INSERT INTO users (id, email, password_hash, display_name, role, created_at, updated_at) VALUES ('u1','u1@t.local','x','Mẹ','parent',?,?)`).run(ts, ts));
    (await db.prepare(`INSERT INTO children (id, parent_id, nickname, age_group, created_at, updated_at) VALUES ('c1','u1','Bé','6-8',?,?)`).run(ts, ts));

    // Child got primary answer right BUT co_solved and felt tired
    (await db.prepare(
      `INSERT INTO activity_sessions (
        id, parent_id, child_id, exercise_id, competency_id, game_type_id, template_id, difficulty,
        status, answer_match, support_level, explanation_quality, transfer_readiness, engagement, started_at, completed_at, updated_at
      ) VALUES ('s1','u1','c1','PAT-NEXT-001','pattern','pat-next','TPL-PAT-NEXT-1',1,'completed','primary','co_solved','developing','needs_review','tired',?,?,?)`
    ).run(ts, ts, ts));

    const recs = (await buildRecommendations(db, 'c1'));
    assert.equal(recs.transferSuggestions.length, 0, 'Không được đẩy lên bài khó hơn khi con đang mệt/cần hỗ trợ nhiều');
    assert.ok(recs.reviewSuggestions.length >= 1, 'Phải gợi ý ôn lại nhẹ nhàng');
    assert.equal(recs.reviewSuggestions[0].difficulty, 1);

    db.close();
    (await closeDb());
  });

  it('ưu tiên bài mới chưa gặp cùng kỹ năng để kiểm tra vận dụng khi con tự làm và giải thích rõ', async () => {
    const db = getDb(':memory:');
    (await seedContentBank(db));
    const ts = nowIso();
    (await db.prepare(`INSERT INTO users (id, email, password_hash, display_name, role, created_at, updated_at) VALUES ('u2','u2@t.local','x','Ba','parent',?,?)`).run(ts, ts));
    (await db.prepare(`INSERT INTO children (id, parent_id, nickname, age_group, created_at, updated_at) VALUES ('c2','u2','Bo','6-8',?,?)`).run(ts, ts));

    (await db.prepare(
      `INSERT INTO activity_sessions (
        id, parent_id, child_id, exercise_id, competency_id, game_type_id, template_id, difficulty,
        status, answer_match, support_level, explanation_quality, transfer_readiness, engagement, started_at, completed_at, updated_at
      ) VALUES ('s2','u2','c2','CLS-ODD-001','classification','cls-odd','TPL-CLS-ODD-1',1,'completed','primary','independent','clear','ready','excited',?,?,?)`
    ).run(ts, ts, ts));

    const recs = (await buildRecommendations(db, 'c2'));
    assert.ok(recs.transferSuggestions.length >= 1);
    const t = recs.transferSuggestions[0];
    assert.equal(t.gameTypeId, 'cls-odd');
    assert.notEqual(t.exerciseId, 'CLS-ODD-001');
    db.close();
  });

  it('cân bằng 3 nhóm năng lực trong kế hoạch gợi ý hôm nay', async () => {
    const db = getDb(':memory:');
    (await seedContentBank(db));
    const ts = nowIso();
    (await db.prepare(`INSERT INTO users (id, email, password_hash, display_name, role, created_at, updated_at) VALUES ('u3','u3@t.local','x','Mẹ','parent',?,?)`).run(ts, ts));
    (await db.prepare(`INSERT INTO children (id, parent_id, nickname, age_group, created_at, updated_at) VALUES ('c3','u3','Mít','6-8',?,?)`).run(ts, ts));

    const recs = (await buildRecommendations(db, 'c3'));
    assert.equal(recs.todayPlan.length, 3);
    const comps = new Set(recs.todayPlan.map((x) => x.competencyId));
    assert.equal(comps.size, 3, 'Kế hoạch hôm nay nên có đủ 3 nhóm năng lực');
    db.close();
  });
});
