import { renderClassificationEngine } from './classification.js';
import { renderPatternEngine } from './pattern.js';
import { renderReasoningEngine } from './reasoning.js';

const PATTERN_ENGINES = new Set([
  'sequence_next',
  'sequence_breaker',
  'sequence_change',
  'secret_rule',
  'sequence_arrange',
  'sequence_create',
]);

const CLASSIFICATION_ENGINES = new Set([
  'group_sort',
  'odd_one_out',
  'free_group',
  'rule_switch',
  'secret_common',
  'multi_classify',
]);

export function mountGameEngine(engine, displayData, state, ctx) {
  if (PATTERN_ENGINES.has(engine)) {
    return renderPatternEngine(engine, displayData, state, ctx);
  }
  if (CLASSIFICATION_ENGINES.has(engine)) {
    return renderClassificationEngine(engine, displayData, state, ctx);
  }
  return renderReasoningEngine(engine, displayData, state, ctx);
}
