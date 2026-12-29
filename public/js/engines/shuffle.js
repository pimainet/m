// Xáo thứ tự hiển thị để đáp án đúng không luôn nằm một chỗ.
// Cố định theo nội dung: vẽ lại màn hình không làm đáp án nhảy vị trí.
function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function stableShuffle(list) {
  const seed = JSON.stringify(list);
  return [...list].sort((a, b) => hash(`${a.id}|${seed}`) - hash(`${b.id}|${seed}`));
}

export const letter = (i) => String.fromCharCode(65 + i);
