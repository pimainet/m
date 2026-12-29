import { hashPassword, newId } from '../auth.js';
import { closeDb, getDb, nowIso } from '../db.js';
import { seedContentBank } from '../seed/index.js';

const db = getDb();
(await seedContentBank(db));

const ts = nowIso();
const ensureUser = async (email, password, displayName, role) => {
  const found = (await db.prepare(`SELECT id FROM users WHERE email = ?`).get(email));
  if (found) {
    console.log(`User exists: ${email} (${role})`);
    return found.id;
  }
  const id = newId('usr');
  (await db.prepare(
    `INSERT INTO users (id, email, password_hash, display_name, role, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(id, email, hashPassword(password), displayName, role, ts, ts));
  console.log(`Created demo user: ${email} / ${password} (${role})`);
  return id;
};

const parentId = (await ensureUser('giadinh@mamtuduy.local', 'MamTuDuy@2026', 'Mẹ Minh Anh', 'parent'));
(await ensureUser('admin@mamtuduy.local', 'Admin@2026', 'Ban Kiểm Duyệt Nội Dung', 'admin'));

const existingChild = (await db.prepare(`SELECT id FROM children WHERE parent_id = ?`).get(parentId));
if (!existingChild) {
  const childId = newId('chd');
  (await db.prepare(
    `INSERT INTO children (id, parent_id, nickname, age_group, birth_year, avatar, interests, parent_note, archived, created_at, updated_at)
     VALUES (?, ?, ?, '6-8', 2019, 'sprout', ?, ?, 0, ?, ?)`
  ).run(
    childId,
    parentId,
    'Bé Sóc',
    JSON.stringify(['Khủng long', 'Vẽ tranh', 'Xếp hình']),
    'Thích hoạt động có đồ vật cầm tay, đôi khi hơi ngại khi giải thích thành lời.',
    ts,
    ts
  ));
  console.log('Created demo child profile: Bé Sóc (6-8 tuổi)');
}

(await closeDb());
