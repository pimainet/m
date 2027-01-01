// Cảnh nền sống động: trời, đồi, mây trôi, cây đung đưa, sinh vật bay. Chỉ để ngắm.
const SCENES = {
  pattern: { sun: '☀️', fly: ['🦋', '🐝', '🐦', '🍃'], ground: ['🌳', '🌲', '🍄', '🌼'] },
  classification: { sun: '🌞', fly: ['🐞', '🦋', '🐝', '🌸'], ground: ['🌻', '🌷', '🥕', '🌿'] },
  reasoning: { sun: '🌤️', fly: ['🕊️', '🐠', '🐬', '✨'], ground: ['🌴', '🐚', '🦀', '⛵'] },
};

const spread = (list, cls, count, style) => Array.from({ length: count }, (_, i) =>
  `<i class="${cls}" style="${style(i)}">${list[i % list.length]}</i>`).join('');

// tall: bản đồ dài thì rải sinh vật và cây dọc suốt đường đi.
export function scene(topic, tall = false) {
  const s = SCENES[topic];
  return `<div class="scene" aria-hidden="true">
    <i class="sun">${s.sun}</i>
    ${spread(['☁️'], 'cloud', 3, (i) => `top:${i * (tall ? 28 : 14) + 4}%;animation-duration:${22 + i * 9}s;animation-delay:-${i * 11}s`)}
    ${spread(s.fly, 'fly', tall ? 10 : 3, (i) => `top:${tall ? 12 + i * 8.5 : 12 + i * 22}%;left:${(i * 37 + 6) % 86}%;animation-delay:-${i * 1.3}s;animation-duration:${5 + (i % 4)}s`)}
    ${tall ? spread(s.ground, 'plant', 12, (i) => `top:${16 + i * 6.8}%;${i % 2 ? 'left' : 'right'}:${2 + (i % 3) * 4}%;animation-delay:-${i * 0.7}s`)
    : `<div class="hill"></div>${spread(s.ground, 'plant', 4, (i) => `bottom:${4 + (i % 2) * 8}px;left:${[3, 17, 70, 85][i]}%;animation-delay:-${i}s`)}`}
  </div>`;
}
