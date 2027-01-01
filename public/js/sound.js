// Âm thanh tổng hợp bằng Web Audio: không cần tệp, chạy được khi mất mạng.
const KEY = 'mtd_mute';
let ctx;

export function isMuted() {
  try { return localStorage.getItem(KEY) === '1'; } catch { return false; }
}
export function toggleMute() {
  const next = !isMuted();
  try { localStorage.setItem(KEY, next ? '1' : '0'); } catch { /* bỏ qua */ }
  return next;
}

// Mỗi nốt: [tần số, bắt đầu (giây), độ dài (giây)]
const SOUNDS = {
  tap: { type: 'triangle', notes: [[520, 0, 0.07]] },
  pick: { type: 'sine', notes: [[660, 0, 0.08], [990, 0.06, 0.1]] },
  win: { type: 'triangle', notes: [[523, 0, 0.16], [659, 0.13, 0.16], [784, 0.26, 0.16], [1047, 0.39, 0.45], [1319, 0.5, 0.4]] },
  soft: { type: 'sine', notes: [[392, 0, 0.18], [330, 0.16, 0.25]] },
};

export function play(name) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio || isMuted()) return;
  try {
    ctx ||= new Audio();
    if (ctx.state === 'suspended') ctx.resume();
    const { type, notes } = SOUNDS[name];
    for (const [freq, at, len] of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + at;
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.18, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + len + 0.02);
    }
  } catch { /* máy không cho phát thì thôi */ }
}

// Mọi nút đều có tiếng; chọn đáp án có tiếng riêng.
export function bindUiSounds() {
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('button, a, summary, [role="button"]');
    if (!el || el.disabled) return;
    play(el.closest('#game-mount') ? 'pick' : 'tap');
  }, true);
}
