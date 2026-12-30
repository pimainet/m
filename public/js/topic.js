// Chuyên đề đang học của từng bé. Chỉ ba mẹ mới đổi.
export const TOPICS = [['pattern', '🧩 Quy luật'], ['classification', '🧺 Phân loại'], ['reasoning', '🔍 Suy luận']];
const key = (childId) => `mtd_topic_${childId}`;

export function getTopic(childId) {
  try { return localStorage.getItem(key(childId)) || TOPICS[0][0]; } catch { return TOPICS[0][0]; }
}

export function setTopic(childId, topic) {
  try { localStorage.setItem(key(childId), topic); } catch { /* bỏ qua */ }
}

export function playHash(item) {
  const qs = new URLSearchParams({ ex: item.exerciseId });
  if (item.variantId) qs.set('variant', item.variantId);
  return `#/play?${qs}`;
}
