import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { createAppServer } from '../server/index.js';
import { hashPassword, newId } from '../server/auth.js';
import { nowIso } from '../server/db.js';

let server;
let db;
let baseUrl;

async function req(path, { method = 'GET', body, cookie } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (cookie) headers.Cookie = cookie;
  const res = await fetch(baseUrl + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const setCookie = res.headers.get('set-cookie');
  let json = {};
  try {
    json = await res.json();
  } catch { /* ignore */ }
  return { status: res.status, json, cookie: setCookie ? setCookie.split(';')[0] : cookie };
}

before(async () => {
  const created = (await createAppServer(':memory:'));
  server = created.server;
  db = created.db;
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${addr.port}`;
});

after(() => {
  server.close();
  db.close();
});

describe('API end-to-end: xác thực, cách ly dữ liệu, chơi, lịch sử, phân quyền & quản trị', () => {
  let parentACookie = '';
  let parentBCookie = '';
  let adminCookie = '';
  let childAId = '';
  let sessionId = '';

  it('health check trả về 18 dạng trò chơi và >= 90 bài đã duyệt', async () => {
    const r = await req('/api/health');
    assert.equal(r.status, 200);
    assert.equal(r.json.ok, true);
    assert.equal(r.json.gameTypes, 18);
    assert.ok(r.json.approvedExercises >= 90);
  });

  it('đăng ký 2 tài khoản cha mẹ và từ chối đăng ký trùng email', async () => {
    const a = await req('/api/auth/register', {
      method: 'POST',
      body: { email: 'me.a@test.local', password: 'password123', displayName: 'Mẹ A' },
    });
    assert.equal(a.status, 201);
    assert.equal(a.json.user.role, 'parent');
    parentACookie = a.cookie;

    const dup = await req('/api/auth/register', {
      method: 'POST',
      body: { email: 'me.a@test.local', password: 'password123', displayName: 'Mẹ A' },
    });
    assert.equal(dup.status, 409);

    const b = await req('/api/auth/register', {
      method: 'POST',
      body: { email: 'ba.b@test.local', password: 'password123', displayName: 'Ba B' },
    });
    assert.equal(b.status, 201);
    parentBCookie = b.cookie;
  
    // Các bước sau dùng toàn bộ ngân hàng bài nên cấp Gói gia đình cho tài khoản thử.
    await db.prepare(`INSERT INTO subscriptions (user_id, expires_at, updated_at) SELECT id, ?, ? FROM users`)
      .run('2099-01-01T00:00:00.000Z', new Date().toISOString());
  });

  it('chặn truy cập chưa đăng nhập và chặn tài khoản thường vào API quản trị', async () => {
    const unauth = await req('/api/children');
    assert.equal(unauth.status, 401);

    const forbidden = await req('/api/admin/overview', { cookie: parentACookie });
    assert.equal(forbidden.status, 403);
  });

  it('tạo hồ sơ trẻ cho Mẹ A và đảm bảo cách ly hoàn toàn với Ba B', async () => {
    const create = await req('/api/children', {
      method: 'POST',
      cookie: parentACookie,
      body: { nickname: 'Bé Mít', ageGroup: '6-8', avatar: 'star', interests: ['Vẽ tranh'] },
    });
    assert.equal(create.status, 201);
    childAId = create.json.child.id;

    // Parent B cannot read, edit, export, or delete child A
    const readB = await req(`/api/children/${childAId}`, { cookie: parentBCookie });
    assert.equal(readB.status, 404);
    const patchB = await req(`/api/children/${childAId}`, {
      method: 'PATCH', cookie: parentBCookie, body: { nickname: 'Hack' },
    });
    assert.equal(patchB.status, 404);
    const delB = await req(`/api/children/${childAId}`, { method: 'DELETE', cookie: parentBCookie });
    assert.equal(delB.status, 404);
    const recB = await req(`/api/recommendations?childId=${childAId}`, { cookie: parentBCookie });
    assert.equal(recB.status, 404);
  });

  it('chạy đầy đủ luồng chơi -> gợi ý -> hoàn thành -> lưu lịch sử -> đề xuất bài mới vận dụng', async () => {
    const comps = await req(`/api/competencies?childId=${childAId}`, { cookie: parentACookie });
    assert.equal(comps.status, 200);
    assert.equal(comps.json.competencies.length, 3);

    const ex = await req('/api/exercises/PAT-NEXT-001', { cookie: parentACookie });
    assert.equal(ex.status, 200);
    assert.ok(ex.json.exercise.hints.length >= 3);

    const start = await req('/api/sessions', {
      method: 'POST',
      cookie: parentACookie,
      body: { childId: childAId, exerciseId: 'PAT-NEXT-001', clientRequestId: 'req_test_1' },
    });
    assert.equal(start.status, 201);
    sessionId = start.json.session.id;

    // Idempotent retry returns same session
    const retry = await req('/api/sessions', {
      method: 'POST',
      cookie: parentACookie,
      body: { childId: childAId, exerciseId: 'PAT-NEXT-001', clientRequestId: 'req_test_1' },
    });
    assert.equal(retry.json.session.id, sessionId);

    // Finish session with observation
    const done = await req(`/api/sessions/${sessionId}`, {
      method: 'PATCH',
      cookie: parentACookie,
      body: {
        status: 'completed',
        hintsUsed: 0,
        childResponse: { selectedOptionId: 'B' },
        childExplanation: 'Cứ 1 táo rồi 1 cam lặp lại.',
        answerMatch: 'primary',
        supportLevel: 'independent',
        explanationQuality: 'clear',
        transferReadiness: 'ready',
        engagement: 'excited',
        parentObservation: 'Con tự nhìn ra quy luật nhanh.',
        durationSeconds: 180,
      },
    });
    assert.equal(done.status, 200);
    assert.equal(done.json.session.status, 'completed');

    // History persisted & isolated
    const histA = await req(`/api/children/${childAId}/history`, { cookie: parentACookie });
    assert.equal(histA.status, 200);
    assert.equal(histA.json.history.length, 1);
    assert.equal(histA.json.history[0].exerciseId, 'PAT-NEXT-001');

    const histB = await req(`/api/children/${childAId}/history`, { cookie: parentBCookie });
    assert.equal(histB.status, 404);

    // Recommendations suggest transfer exercise (DIFFERENT from PAT-NEXT-001)
    const rec = await req(`/api/recommendations?childId=${childAId}`, { cookie: parentACookie });
    assert.equal(rec.status, 200);
    assert.ok(rec.json.transferSuggestions.length >= 1);
    assert.notEqual(rec.json.transferSuggestions[0].exerciseId, 'PAT-NEXT-001');
    assert.equal(rec.json.transferSuggestions[0].gameTypeId, 'pat-next');

    // Export data works
    const exp = await req(`/api/children/${childAId}/export`, { cookie: parentACookie });
    assert.equal(exp.status, 200);
    assert.equal(exp.json.sessions.length, 1);
  });

  it('quản trị nội dung: tạo nháp -> chỉnh sửa nâng phiên bản -> kiểm duyệt -> phụ huynh mới thấy sau khi duyệt', async () => {
    const adminId = newId('usr');
    const ts = nowIso();
    (await db.prepare(
      `INSERT INTO users (id, email, password_hash, display_name, role, created_at, updated_at)
       VALUES (?, ?, ?, ?, 'admin', ?, ?)`
    ).run(adminId, 'admin@test.local', hashPassword('admin123'), 'Admin Kiểm Duyệt', ts, ts));

    const login = await req('/api/auth/login', {
      method: 'POST',
      body: { email: 'admin@test.local', password: 'admin123' },
    });
    assert.equal(login.status, 200);
    adminCookie = login.cookie;

    // Import new exercise: must stay pending_review (never auto-published!)
    const imp = await req('/api/admin/import', {
      method: 'POST',
      cookie: adminCookie,
      body: {
        exercises: [
          {
            id: 'PAT-NEXT-TEST-99',
            competencyId: 'pattern',
            gameTypeId: 'pat-next',
            templateId: 'TPL-PAT-NEXT-1',
            ageGroup: '6-8',
            title: 'Bài thử nghiệm quy trình duyệt',
            thinkingGoal: 'Kiểm thử nhập và duyệt.',
            difficulty: 1,
            question: 'Hình tiếp theo là gì?',
            displayData: {
              sequence: [
                { shape: 'circle', color: '#E54D42', label: 'Đỏ' },
                { shape: 'square', color: '#3B66B0', label: 'Xanh' },
                { shape: 'circle', color: '#E54D42', label: 'Đỏ' },
              ],
              options: [
                { id: 'A', item: { shape: 'square', color: '#3B66B0', label: 'Xanh' } },
                { id: 'B', item: { shape: 'circle', color: '#E54D42', label: 'Đỏ' } },
              ],
            },
            answer: { optionId: 'A' },
            acceptableAlternatives: [],
            explanation: 'Xen kẽ Đỏ – Xanh.',
            hints: [{ level: 1, text: 'Đọc từ trái sang phải.' }, { level: 2, text: 'Cặp 2 hình.' }, { level: 3, text: 'Sau Đỏ là Xanh.' }],
            parentGuide: { setup: 'Quan sát.', householdTip: 'Dùng thìa đũa.' },
            extensionQuestions: ['Sau Xanh là gì?'],
            observationCriteria: ['Nhận ra nhịp AB.', 'Giải thích bằng lời.'],
            reviewStatus: 'approved', // server MUST override to pending_review!
            contentVersion: '1.0',
          },
        ],
      },
    });
    assert.equal(imp.status, 200);
    assert.deepEqual(imp.json.imported, ['PAT-NEXT-TEST-99']);

    // Parent must NOT see pending_review exercise
    const parentCheck1 = await req('/api/exercises/PAT-NEXT-TEST-99', { cookie: parentACookie });
    assert.equal(parentCheck1.status, 404);

    // Admin updates -> version bumps 1.0 -> 1.1
    const patch = await req('/api/admin/exercises/PAT-NEXT-TEST-99', {
      method: 'PATCH',
      cookie: adminCookie,
      body: { title: 'Bài thử nghiệm (đã chỉnh câu chữ)', changeNote: 'Rõ nghĩa hơn' },
    });
    assert.equal(patch.status, 200);
    assert.equal(patch.json.exercise.contentVersion, '1.1');

    // Admin approves -> version bumps to 2.0, now parent can see it
    const approve = await req('/api/admin/exercises/PAT-NEXT-TEST-99/review', {
      method: 'POST',
      cookie: adminCookie,
      body: { action: 'approve' },
    });
    assert.equal(approve.status, 200);
    assert.equal(approve.json.exercise.contentVersion, '2.0');

    const parentCheck2 = await req('/api/exercises/PAT-NEXT-TEST-99', { cookie: parentACookie });
    assert.equal(parentCheck2.status, 200);

    // Check version history has 3 snapshots
    const vers = await req('/api/admin/exercises/PAT-NEXT-TEST-99/versions', { cookie: adminCookie });
    assert.equal(vers.status, 200);
    assert.equal(vers.json.versions.length, 3);
  });
});
