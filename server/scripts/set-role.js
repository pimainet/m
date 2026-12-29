import { closeDb, getDb, nowIso } from '../db.js';

const [, , emailArg, roleArg = 'admin'] = process.argv;
if (!emailArg || !['parent', 'admin'].includes(roleArg)) {
  console.log('Usage: npm run make-admin -- <email> [parent|admin]');
  process.exit(1);
}

const db = getDb();
const email = emailArg.trim().toLowerCase();
const info = (await db
  .prepare(`UPDATE users SET role = ?, updated_at = ? WHERE email = ?`)
  .run(roleArg, nowIso(), email));

if (info.changes === 0) {
  console.error(`Không tìm thấy tài khoản với email: ${email}`);
  process.exit(1);
}
console.log(`Đã cập nhật quyền của ${email} thành "${roleArg}".`);
(await closeDb());
