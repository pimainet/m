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

// Mỗi chuyên đề là một vùng đất: bạn dẫn đường, nhiệm vụ và 6 báu vật.
export const WORLDS = {
  pattern: { name: 'Rừng Nhịp Điệu', guide: '🦉', bg: '#E3F4E4', quest: 'Khu rừng mất tiếng hát. Tìm đúng nhịp để gọi các bạn thú về!', prizes: ['🐿️', '🦌', '🦜', '🐢', '🦋', '🦚'] },
  classification: { name: 'Vườn Kho Báu', guide: '🐰', bg: '#FFF0D9', quest: 'Gió làm đồ đạc bay lung tung. Xếp lại để khu vườn nở hoa!', prizes: ['🌷', '🌻', '🍓', '🌵', '🍄', '🌳'] },
  reasoning: { name: 'Đảo Bí Ẩn', guide: '🦊', bg: '#E2EEFB', quest: 'Trên đảo có rương báu bị khóa. Lần theo manh mối để mở!', prizes: ['🗝️', '🧭', '🔭', '🗺️', '💎', '👑'] },
};

// Ba mẹ có thể ép mức; 0 là để ứng dụng tự chọn.
export function getLevel(childId) {
  try { return Number(localStorage.getItem(`mtd_level_${childId}`)) || 0; } catch { return 0; }
}
export function setLevel(childId, level) {
  try { localStorage.setItem(`mtd_level_${childId}`, level); } catch { /* bỏ qua */ }
}
export const pathUrl = (childId, topic) =>
  `/api/path?childId=${encodeURIComponent(childId)}&topic=${topic}&level=${getLevel(childId)}`;
