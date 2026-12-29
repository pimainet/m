// Crisp, playful, zero-external-dependency inline SVGs for UI & all 18 game engines.

export const UI_ICONS = {
  logo: `<svg viewBox="0 0 64 64" width="40" height="40"><rect width="64" height="64" rx="18" fill="#2B8A6E"/><path d="M32 48V28M32 32c-10 0-16-6-16-14 8 0 14 4 16 14zm0-4c2-10 8-14 16-14 0 8-6 14-16 14z" fill="#FFF7E8" stroke="#FFF7E8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>`,
  games: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><circle cx="17" cy="17" r="4"/></svg>`,
  history: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  profile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6"/></svg>`,
  admin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4v6c0 4.5-3.5 7.5-8 8-4.5-.5-8-3.5-8-8V7l8-4z"/><path d="M9 12l2 2 4-4"/></svg>`,
  back: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
  lightbulb: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.5 1.1 1.3 1.2 2.1h4.6c.1-.8.5-1.6 1.2-2.1A6 6 0 0 0 12 3z"/></svg>`,
  pattern: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="7" r="2.5"/><rect x="14.5" y="4.5" width="5" height="5" rx="1"/><rect x="3.5" y="14.5" width="5" height="5" rx="1"/><circle cx="17" cy="17" r="2.5"/></svg>`,
  classify: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="10" width="8" height="10" rx="2"/><rect x="13" y="10" width="8" height="10" rx="2"/><circle cx="7" cy="6" r="2"/><polygon points="17,3.5 19.5,7.5 14.5,7.5"/></svg>`,
  reason: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
  play: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M7 5v14l11-7z"/></svg>`,
};

export const AVATARS = {
  sprout: { label: 'Mầm non', emoji: '🌱', bg: '#E6F4EF' },
  star: { label: 'Sao nhỏ', emoji: '⭐', bg: '#FEF6DC' },
  cat: { label: 'Mèo con', emoji: '🐱', bg: '#FDF0E3' },
  bear: { label: 'Gấu bông', emoji: '🐻', bg: '#F2EBE3' },
  rabbit: { label: 'Thỏ trắng', emoji: '🐰', bg: '#FCEEF3' },
  fox: { label: 'Cáo nhỏ', emoji: '🦊', bg: '#FDECE4' },
  panda: { label: 'Gấu trúc', emoji: '🐼', bg: '#EEF1F4' },
  sun: { label: 'Nắng sớm', emoji: '☀️', bg: '#FEF6DC' },
};

const EMOJI_MAP = {
  apple: '🍎',
  orange: '🍊',
  banana: '🍌',
  sun: '☀️',
  moon: '🌙',
  cloud: '☁️',
  rain: '🌧️',
  cat: '🐱',
  dog: '🐶',
  fish: '🐟',
  bird: '🐦',
  bee: '🐝',
  butterfly: '🦋',
  flower: '🌸',
  leaf: '🍃',
  mushroom: '🍄',
  ball: '⚽',
  wheel: '🛞',
  book: '📘',
  box: '📦',
  brick: '🧱',
  pillow: '🛏️',
  marble: '🔮',
  ruler: '📏',
  plane: '✈️',
  car: '🚗',
  bike: '🚲',
  boat: '⛵',
  lamp: '💡',
  fan: '🌀',
  tv: '📺',
  fridge: '🧊',
  broom: '🧹',
  chair: '🪑',
  spoon: ' spoon',
  cup: '🥤',
  pencil: '✏️',
  shoe: '👟',
  sock: '🧦',
  hat: '🧢',
  umbrella: '☂️',
  sunglasses: '🕶️',
  raincoat: '🧥',
  boot: '🥾',
  shirt: '👕',
  bottle: '🧴',
  battery: '🔋',
  kite: '🪁',
  puzzle: '🧩',
  key: '🔑',
  clock: '🕒',
  chopstick: '🥢',
  balance: '⚖️',
};
EMOJI_MAP.spoon = '🥄';

export function renderAvatar(avatarKey, sizeClass = '') {
  const info = AVATARS[avatarKey] || AVATARS.sprout;
  return `<span class="avatar-circle ${sizeClass}" style="background:${info.bg}">${info.emoji}</span>`;
}

export function renderTokenVisual(token) {
  if (!token) return '';
  const shape = token.shape || 'circle';
  const color = token.color || '#2B8A6E';
  const sizePx = token.size === 'xl' ? 56 : token.size === 'lg' ? 46 : token.size === 'sm' ? 26 : 36;
  const rot = Number(token.rot || 0);

  if (shape === 'number') {
    const text = token.badge || token.label || '?';
    return `<svg viewBox="0 0 48 48" width="${sizePx}" height="${sizePx}" aria-hidden="true">
      <rect x="4" y="4" width="40" height="40" rx="12" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="2.5"/>
      <text x="24" y="31" text-anchor="middle" font-size="${String(text).length >= 2 ? 18 : 22}" font-weight="800" fill="${color}">${escapeHtml(String(text))}</text>
    </svg>`;
  }

  if (shape === 'dots') {
    const count = Math.max(0, Math.min(12, parseInt(token.badge, 10) || 0));
    const cols = count <= 2 ? count : count <= 4 ? 2 : count <= 6 ? 3 : 4;
    const rows = Math.ceil(count / (cols || 1));
    const circles = [];
    for (let i = 0; i < count; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const x = 24 + (c - (cols - 1) / 2) * (cols >= 4 ? 8.5 : 11);
      const y = 24 + (r - (rows - 1) / 2) * (rows >= 3 ? 9 : 11);
      circles.push(`<circle cx="${x}" cy="${y}" r="${cols >= 4 ? 3.2 : 4}" fill="${color}"/>`);
    }
    return `<svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="12" fill="${color}" fill-opacity="0.1" stroke="${color}" stroke-opacity="0.4" stroke-width="2"/>
      ${circles.join('')}
    </svg>`;
  }

  if (shape === 'pos') {
    const match = String(token.badge || '1/4').match(/(\d+)\/(\d+)/);
    const active = match ? parseInt(match[1], 10) : 1;
    const total = match ? parseInt(match[2], 10) : 4;
    const w = 14;
    const gap = 3;
    const totalW = total * w + (total - 1) * gap;
    const cells = [];
    for (let i = 1; i <= total; i++) {
      const x = 4 + (i - 1) * (w + gap);
      cells.push(`<rect x="${x}" y="8" width="${w}" height="18" rx="4" fill="#FFF" stroke="#CBD5E1" stroke-width="1.5"/>`);
      if (i === active) {
        cells.push(`<circle cx="${x + w / 2}" cy="17" r="5" fill="${color}"/>`);
      }
    }
    return `<svg viewBox="0 0 ${totalW + 8} 34" width="${Math.min(82, totalW + 8)}" height="34" aria-hidden="true">${cells.join('')}</svg>`;
  }

  if (shape === 'circle') {
    return `<svg viewBox="0 0 48 48" width="${sizePx}" height="${sizePx}"><circle cx="24" cy="24" r="18" fill="${color}"/></svg>`;
  }
  if (shape === 'square') {
    return `<svg viewBox="0 0 48 48" width="${sizePx}" height="${sizePx}"><rect x="7" y="7" width="34" height="34" rx="7" fill="${color}"/></svg>`;
  }
  if (shape === 'triangle') {
    return `<svg viewBox="0 0 48 48" width="${sizePx}" height="${sizePx}"><polygon points="24,6 43,40 5,40" fill="${color}" stroke="${color}" stroke-width="3" stroke-linejoin="round"/></svg>`;
  }
  if (shape === 'diamond') {
    return `<svg viewBox="0 0 48 48" width="${sizePx}" height="${sizePx}"><polygon points="24,4 42,24 24,44 6,24" fill="${color}"/></svg>`;
  }
  if (shape === 'star') {
    return `<svg viewBox="0 0 48 48" width="${sizePx}" height="${sizePx}"><polygon points="24,4 29.8,17.2 44,18.4 33.2,27.8 36.4,42 24,34.4 11.6,42 14.8,27.8 4,18.4 18.2,17.2" fill="${color}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/></svg>`;
  }
  if (shape === 'heart') {
    return `<svg viewBox="0 0 48 48" width="${sizePx}" height="${sizePx}"><path d="M24 41S6 30.2 6 17.5C6 11.6 10.6 7 16.2 7c3.3 0 6.2 1.6 7.8 4 1.6-2.4 4.5-4 7.8-4C37.4 7 42 11.6 42 17.5 42 30.2 24 41 24 41z" fill="${color}"/></svg>`;
  }
  if (shape === 'arrow') {
    return `<svg viewBox="0 0 48 48" width="${sizePx}" height="${sizePx}" style="transform:rotate(${rot}deg)"><path d="M24 7L39 23H30V41H18V23H9L24 7Z" fill="${color}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/></svg>`;
  }

  if (EMOJI_MAP[shape]) {
    return `<span style="font-size:${sizePx}px;line-height:1.1;display:inline-block" aria-hidden="true">${EMOJI_MAP[shape]}</span>`;
  }

  return `<svg viewBox="0 0 48 48" width="${sizePx}" height="${sizePx}"><circle cx="24" cy="24" r="16" fill="${color}"/></svg>`;
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function difficultyLabel(d) {
  if (Number(d) === 1) return 'Nhẹ nhàng';
  if (Number(d) === 2) return 'Vừa sức';
  return 'Thử thách';
}

export function supportLabel(s) {
  const map = {
    independent: 'Tự làm được',
    light_hint: 'Cần gợi ý nhẹ',
    guided: 'Cần đồng hành',
    co_solved: 'Cùng làm với cha mẹ',
  };
  return map[s] || 'Chưa ghi nhận';
}

export function explanationLabel(s) {
  const map = {
    clear: 'Giải thích rõ ràng',
    partial: 'Đang tập diễn đạt',
    developing: 'Cần gợi mở thêm',
    not_asked: 'Chưa hỏi hôm nay',
  };
  return map[s] || 'Chưa ghi nhận';
}

export function transferLabel(s) {
  const map = {
    ready: 'Sẵn sàng thử bài mới',
    needs_practice: 'Nên luyện thêm cùng mức',
    needs_review: 'Nên ôn nhẹ lại sau',
  };
  return map[s] || 'Chưa đánh giá';
}

export function engagementLabel(s) {
  const map = {
    excited: 'Hào hứng',
    comfortable: 'Thoải mái',
    tired: 'Hơi mệt',
    frustrated: 'Chưa muốn tiếp tục',
  };
  return map[s] || '—';
}

export function statusLabel(s) {
  const map = {
    draft: 'Bản nháp',
    pending_review: 'Chờ duyệt',
    approved: 'Đã xuất bản',
    deprecated: 'Ngừng dùng',
  };
  return map[s] || s;
}

export function formatDateVi(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function formatDateTimeVi(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
}
