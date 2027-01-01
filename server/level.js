// Mức 1..3. Tự làm 4 bài liền thì lên mức; cần giúp 2 bài liền thì xuống mức.
export function childLevel(ageGroup, sessions) {
  let level = /^(9|10)/.test(String(ageGroup)) ? 2 : 1;
  let up = 0;
  let down = 0;
  for (const s of sessions) {
    if (s.support_level === 'independent') {
      down = 0;
      if (++up === 4) { level = Math.min(3, level + 1); up = 0; }
    } else if (s.support_level) {
      up = 0;
      if (++down === 2) { level = Math.max(1, level - 1); down = 0; }
    }
  }
  return level;
}
