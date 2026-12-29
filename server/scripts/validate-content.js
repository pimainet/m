import { ALL_EXERCISES } from '../seed/index.js';
import { COMPETENCIES, GAME_TYPES, TEMPLATES } from '../seed/taxonomy.js';
import { validateExercise } from '../validator.js';

const gtMap = new Map(GAME_TYPES.map((g) => [g.id, g]));
const tplMap = new Map(TEMPLATES.map((t) => [t.id, t]));

let totalErrors = 0;
const seen = new Set();
const countByGt = new Map();

for (const ex of ALL_EXERCISES) {
  if (seen.has(ex.id)) {
    console.error(`[DUP] ${ex.id}`);
    totalErrors++;
  }
  seen.add(ex.id);
  const errs = validateExercise(ex, { gameTypesById: gtMap, templatesById: tplMap });
  if (errs.length > 0) {
    console.error(`[ERR] ${ex.id}:`, errs);
    totalErrors += errs.length;
  }
  countByGt.set(ex.gameTypeId, (countByGt.get(ex.gameTypeId) || 0) + 1);
}

console.log(`Competencies: ${COMPETENCIES.length}`);
console.log(`Game Types:   ${GAME_TYPES.length}`);
console.log(`Templates:    ${TEMPLATES.length}`);
console.log(`Exercises:    ${ALL_EXERCISES.length}`);
console.log(`Variants:     ${ALL_EXERCISES.reduce((a, e) => a + (e.variants?.length || 0), 0)}`);

for (const gt of GAME_TYPES) {
  const c = countByGt.get(gt.id) || 0;
  console.log(`  - ${gt.id}: ${c} bài`);
  if (c < 5) {
    console.error(`[LOW] ${gt.id} chỉ có ${c}/5 bài!`);
    totalErrors++;
  }
}

if (totalErrors > 0) {
  console.error(`Validation failed with ${totalErrors} error(s).`);
  process.exit(1);
}
console.log('ALL CONTENT VALIDATIONS PASSED.');
