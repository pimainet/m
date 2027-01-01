import { play } from './sound.js';
import { mascot } from './mascot.js';

// Pháo giấy và sao khi con hoàn thành. Tự biến mất, không chặn thao tác.
export function celebrate(text = 'Giỏi quá!', cleared = 0) {
  document.getElementById('party')?.remove();
  play('win');
  const box = document.createElement('div');
  box.id = 'party';
  box.setAttribute('role', 'status');
  const icons = ['🎉', '⭐', '🎈', '🌟', '🌸'];
  box.innerHTML = Array.from({ length: 28 }, (_, i) =>
    `<i style="left:${(i * 37) % 100}%;animation-delay:${(i % 7) * 0.1}s">${icons[i % 5]}</i>`).join('')
    + `<div>${mascot(cleared, 'cheer', 170)}<b></b></div>`;
  box.querySelector('b').textContent = text;
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 3000);
}
