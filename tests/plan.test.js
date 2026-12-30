import assert from 'node:assert/strict';
import { it } from 'node:test';
import { createAppServer } from '../server/index.js';

it('khóa bài trả phí, admin kích hoạt rồi tắt được', async () => {
  const { server, db } = createAppServer(':memory:');
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/api`;
  const call = async (path, cookie, body) => {
    const res = await fetch(base + path, { method: body ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    return { status: res.status, cookie: res.headers.get('set-cookie')?.split(';')[0], data: await res.json() };
  };
  const join = async (email) => (await call('/auth/register', '', { email, password: 'matkhau1', displayName: 'Me' })).cookie;
  const parent = await join('p@b.vn');
  const admin = await join('a@b.vn');
  await db.prepare(`UPDATE users SET role = 'admin' WHERE email = ?`).run('a@b.vn');
  const kid = (await call('/children', parent, { nickname: 'Soc', ageGroup: '6-8' })).data.child;

  assert.equal((await call('/exercises/PAT-NEXT-001', parent)).status, 200);
  assert.equal((await call('/exercises/PAT-NEXT-005', parent)).status, 403);
  assert.equal((await call('/sessions', parent, { childId: kid.id, exerciseId: 'PAT-NEXT-005' })).status, 403);
  // Lộ trình: bám một chuyên đề, làm được thì sang bài kế, không nhảy chủ đề.
  const path = () => call(`/path?childId=${kid.id}&topic=pattern`, parent).then((r) => r.data);
  const first = (await path()).next;
  const s = (await call('/sessions', parent, { childId: kid.id, exerciseId: first.exerciseId })).data.session;
  await fetch(`${base}/sessions/${s.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', cookie: parent }, body: JSON.stringify({ status: 'completed', supportLevel: 'independent' }) });
  const after = await path();
  assert.equal(after.done, 1);
  assert.equal(after.next.exerciseId, first.exerciseId);
  assert.notEqual(after.next.variantId, first.variantId);
  assert.equal((await call(`/path?childId=${kid.id}&topic=pattern`, admin)).status, 404);
  assert.equal((await call('/admin/subscriptions', parent, { email: 'p@b.vn', months: 1 })).status, 403);

  assert.equal((await call('/admin/subscriptions', admin, { email: 'p@b.vn', months: 1 })).status, 200);
  assert.equal((await call('/exercises/PAT-NEXT-005', parent)).status, 200);
  assert.equal((await call('/auth/me', parent)).data.user.premium, true);

  await call('/admin/subscriptions', admin, { email: 'p@b.vn', months: 0 });
  assert.equal((await call('/exercises/PAT-NEXT-005', parent)).status, 403);
  server.close();
});
