import { closeDb, getDb } from '../db.js';
import { SCHEMA } from '../schema.js';
import { seedContentBank } from '../seed/index.js';

if (!process.env.DATABASE_URL) {
  console.error('Hãy đặt DATABASE_URL trỏ tới Supabase trước.');
  process.exit(1);
}
const db = getDb();
await db.exec(SCHEMA);
console.log('Đã tạo bảng và nạp bài:', await seedContentBank(db));
await closeDb();
