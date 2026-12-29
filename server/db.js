import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { config } from './config.js';

let dbInstance = null;

export function getDb(customPath) {
  if (dbInstance && !customPath) return dbInstance;

  const dbPath = customPath || config.dbPath;
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA busy_timeout = 5000;');

  migrate(db);

  if (!customPath) {
    dbInstance = db;
  }
  return db;
}

export function closeDb() {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}

export function runInTransaction(db, fn) {
  db.exec('BEGIN IMMEDIATE;');
  try {
    const result = fn();
    db.exec('COMMIT;');
    return result;
  } catch (err) {
    try {
      db.exec('ROLLBACK;');
    } catch {
      // ignore rollback failure if already closed
    }
    throw err;
  }
}

function migrate(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      display_name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'parent' CHECK (role IN ('parent', 'admin')),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS auth_sessions (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_auth_sessions_user ON auth_sessions(user_id);

    CREATE TABLE IF NOT EXISTS children (
      id TEXT PRIMARY KEY,
      parent_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      nickname TEXT NOT NULL,
      age_group TEXT NOT NULL CHECK (age_group IN ('3-4', '4-5', '6-8', '9-10')),
      birth_year INTEGER,
      avatar TEXT NOT NULL DEFAULT 'sprout',
      interests TEXT NOT NULL DEFAULT '[]',
      parent_note TEXT NOT NULL DEFAULT '',
      archived INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_children_parent ON children(parent_id);

    CREATE TABLE IF NOT EXISTS competencies (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      short_title TEXT NOT NULL,
      description TEXT NOT NULL,
      color TEXT NOT NULL,
      icon TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS game_types (
      id TEXT PRIMARY KEY,
      competency_id TEXT NOT NULL REFERENCES competencies(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      short_title TEXT NOT NULL,
      description TEXT NOT NULL,
      engine TEXT NOT NULL,
      icon TEXT NOT NULL,
      min_age_group TEXT NOT NULL DEFAULT '6-8',
      target_bank_size INTEGER NOT NULL DEFAULT 100,
      sort_order INTEGER NOT NULL DEFAULT 0
    );
    CREATE INDEX IF NOT EXISTS idx_game_types_comp ON game_types(competency_id);

    CREATE TABLE IF NOT EXISTS templates (
      id TEXT PRIMARY KEY,
      game_type_id TEXT NOT NULL REFERENCES game_types(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      thinking_structure TEXT NOT NULL,
      difficulty_range TEXT NOT NULL DEFAULT '1-3',
      slot_schema TEXT NOT NULL DEFAULT '{}',
      age_groups TEXT NOT NULL DEFAULT '["6-8"]',
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'deprecated')),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_templates_gt ON templates(game_type_id);

    CREATE TABLE IF NOT EXISTS exercises (
      id TEXT PRIMARY KEY,
      competency_id TEXT NOT NULL REFERENCES competencies(id),
      game_type_id TEXT NOT NULL REFERENCES game_types(id),
      template_id TEXT NOT NULL REFERENCES templates(id),
      age_group TEXT NOT NULL CHECK (age_group IN ('3-4', '4-5', '6-8', '9-10')),
      title TEXT NOT NULL,
      thinking_goal TEXT NOT NULL,
      difficulty INTEGER NOT NULL CHECK (difficulty IN (1, 2, 3)),
      question TEXT NOT NULL,
      rephrase_prompt TEXT NOT NULL DEFAULT '',
      why_prompt TEXT NOT NULL DEFAULT '',
      challenge_prompt TEXT NOT NULL DEFAULT '',
      display_data TEXT NOT NULL,
      answer TEXT NOT NULL,
      acceptable_alternatives TEXT NOT NULL DEFAULT '[]',
      explanation TEXT NOT NULL,
      hints TEXT NOT NULL,
      parent_guide TEXT NOT NULL,
      household_activity TEXT NOT NULL DEFAULT '',
      extension_questions TEXT NOT NULL DEFAULT '[]',
      observation_criteria TEXT NOT NULL DEFAULT '[]',
      review_status TEXT NOT NULL DEFAULT 'draft' CHECK (review_status IN ('draft', 'pending_review', 'approved', 'deprecated')),
      reviewed_by TEXT,
      reviewed_at TEXT,
      content_version TEXT NOT NULL DEFAULT '1.0',
      tags TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_exercises_gt_status ON exercises(game_type_id, review_status);
    CREATE INDEX IF NOT EXISTS idx_exercises_comp_age ON exercises(competency_id, age_group, review_status);
    CREATE INDEX IF NOT EXISTS idx_exercises_template ON exercises(template_id);

    CREATE TABLE IF NOT EXISTS exercise_variants (
      id TEXT PRIMARY KEY,
      exercise_id TEXT NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
      label TEXT NOT NULL,
      context_note TEXT NOT NULL,
      question TEXT,
      display_data TEXT,
      answer TEXT,
      explanation TEXT,
      hints TEXT,
      status TEXT NOT NULL DEFAULT 'approved' CHECK (status IN ('draft', 'approved', 'deprecated')),
      content_version TEXT NOT NULL DEFAULT '1.0',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_variants_exercise ON exercise_variants(exercise_id);

    CREATE TABLE IF NOT EXISTS exercise_versions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      exercise_id TEXT NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
      version TEXT NOT NULL,
      change_note TEXT NOT NULL,
      changed_by TEXT,
      snapshot TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_versions_exercise ON exercise_versions(exercise_id);

    CREATE TABLE IF NOT EXISTS activity_sessions (
      id TEXT PRIMARY KEY,
      client_request_id TEXT,
      parent_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      child_id TEXT NOT NULL REFERENCES children(id) ON DELETE CASCADE,
      exercise_id TEXT NOT NULL REFERENCES exercises(id),
      variant_id TEXT,
      competency_id TEXT NOT NULL,
      game_type_id TEXT NOT NULL,
      template_id TEXT NOT NULL,
      difficulty INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'ended_early')),
      current_step TEXT NOT NULL DEFAULT 'guide',
      hints_used INTEGER NOT NULL DEFAULT 0,
      rephrase_used INTEGER NOT NULL DEFAULT 0,
      child_response TEXT NOT NULL DEFAULT '{}',
      child_explanation TEXT NOT NULL DEFAULT '',
      child_created_challenge TEXT NOT NULL DEFAULT '',
      answer_match TEXT NOT NULL DEFAULT 'pending' CHECK (answer_match IN ('pending', 'primary', 'alternative', 'exploratory', 'needs_support', 'skipped')),
      support_level TEXT CHECK (support_level IN ('independent', 'light_hint', 'guided', 'co_solved')),
      explanation_quality TEXT CHECK (explanation_quality IN ('clear', 'partial', 'developing', 'not_asked')),
      transfer_readiness TEXT CHECK (transfer_readiness IN ('ready', 'needs_practice', 'needs_review')),
      engagement TEXT CHECK (engagement IN ('excited', 'comfortable', 'tired', 'frustrated')),
      parent_observation TEXT NOT NULL DEFAULT '',
      observation_checks TEXT NOT NULL DEFAULT '[]',
      duration_seconds INTEGER NOT NULL DEFAULT 0,
      is_review INTEGER NOT NULL DEFAULT 0,
      started_at TEXT NOT NULL,
      completed_at TEXT,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_sessions_child_date ON activity_sessions(child_id, started_at DESC);
    CREATE INDEX IF NOT EXISTS idx_sessions_parent ON activity_sessions(parent_id);
    CREATE UNIQUE INDEX IF NOT EXISTS idx_sessions_client_req ON activity_sessions(parent_id, client_request_id) WHERE client_request_id IS NOT NULL;
  `);
}

export function safeJsonParse(raw, fallback) {
  if (raw == null) return fallback;
  if (typeof raw !== 'string') return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function nowIso() {
  return new Date().toISOString();
}
