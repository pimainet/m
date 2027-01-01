// Bắp: cún con lông vàng, hay quên, cần bé giúp. Không bao giờ buồn hay trách khi bé nghỉ.
let seq = 0;
// Hoạt hình: Animated Noto Emoji của Google, giấy phép CC BY 4.0.
const DOG = 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f415/512.webp';

export function mascot(cleared = 0, mood = 'happy', size = 120) {
  const gifts = `${cleared >= 1 ? '🧣' : ''}${cleared >= 4 ? '⭐' : ''}${cleared >= 8 ? '👑' : ''}`;
  // Không tải được (mất mạng) thì dùng hình vẽ dự phòng.
  return `<span class="dog" style="width:${size}px">
    <img src="${DOG}" width="${size}" height="${size}" alt="" onerror="this.hidden=true;this.nextElementSibling.hidden=false">
    <span hidden>${mascotSvg(cleared, mood, size)}</span>
    ${gifts && size > 80 ? `<small>${gifts}</small>` : ''}
  </span>`;
}

function mascotSvg(cleared = 0, mood = 'happy', size = 120) {
  const id = `pup${++seq}`;
  const cheer = mood === 'cheer';
  const eyes = cheer
    ? '<path d="M66 82q11-14 22 0M112 82q11-14 22 0" fill="none" stroke="#3A2312" stroke-width="6" stroke-linecap="round"/>'
    : `<g class="pup-eyes">${[77, 123].map((x) => `<ellipse cx="${x}" cy="80" rx="12" ry="13" fill="#2B170B"/><circle cx="${x + 4}" cy="75" r="4.5" fill="#fff"/><circle cx="${x - 4}" cy="86" r="2" fill="#fff"/>`).join('')}</g>`;
  // Quà bé giúp Bắp tìm được: khăn (1 trạm), thẻ sao (4), vương miện (8).
  const scarf = cleared >= 1 ? '<path d="M62 132q38 20 76 0l-4 13q-34 17-68 0Z" fill="#E4573D"/><path d="M92 147l8 22 10-21Z" fill="#E4573D"/>' : '';
  const tag = cleared >= 4 ? '<path d="M101 150l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" fill="#FFD34D" stroke="#B98700" stroke-width="1.5"/>' : '';
  const crown = cleared >= 8 ? '<path d="M78 36l4-24 10 13 8-18 8 18 10-13 4 24Z" fill="#FFD34D" stroke="#B98700" stroke-width="2.5" stroke-linejoin="round"/>' : '';
  // Khi ăn mừng, Bắp giơ hai chân trước lên vẫy.
  const arms = cheer
    ? ['left', 'right'].map((side) => `<g class="pup-arm ${side}" transform="${side === 'right' ? 'translate(200 0) scale(-1 1)' : ''}"><g class="pup-wave"><path d="M62 150Q30 146 20 112" fill="none" stroke="#E0A052" stroke-width="22" stroke-linecap="round"/><circle cx="20" cy="110" r="14" fill="#FFF3DF" stroke="#C98334" stroke-width="2"/></g></g>`).join('')
    : '';
  return `<svg class="pup${cheer ? ' party-pup' : ''}" viewBox="0 0 200 210" width="${size}" height="${size * 1.05}" aria-hidden="true">
    <defs>
      <radialGradient id="${id}" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#F9C777"/><stop offset="1" stop-color="#D48A38"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="200" rx="66" ry="8" fill="#000" opacity=".12"/>
    <path class="pup-tail" d="M140 172q42-2 38-48-1-10-9-7-6 3-4 14 1 20-31 22Z" fill="url(#${id})"/>
    <path d="M58 140q-20 24-14 52 2 8 14 8h84q12 0 14-8 6-28-14-52-42-22-84 0Z" fill="url(#${id})"/>
    <path d="M76 140q24-10 48 0 8 30-24 48-32-18-24-48Z" fill="#FFF3DF"/>
    <g fill="#FFF3DF" stroke="#C98334" stroke-width="2"><ellipse cx="78" cy="193" rx="18" ry="11"/><ellipse cx="122" cy="193" rx="18" ry="11"/></g>
    <path d="M72 190v9M83 190v9M117 190v9M128 190v9" stroke="#C98334" stroke-width="2" stroke-linecap="round"/>
    ${scarf}${tag}
    <g class="pup-head">
      <ellipse cx="100" cy="82" rx="62" ry="56" fill="url(#${id})"/>
      <path class="pup-ear" d="M52 42Q18 40 14 88q-2 30 16 34 18 2 24-32 4-24 14-38Z" fill="#A9622A"/>
      <path class="pup-ear right" d="M148 42q34-2 38 46 2 30-16 34-18 2-24-32-4-24-14-38Z" fill="#A9622A"/>
      <path d="M100 32q-12 30-8 52-36 8-30 30 10 24 38 24t38-24q6-22-30-30 4-22-8-52Z" fill="#FFF3DF"/>
      <path d="M68 62q9-7 18-2M132 62q-9-7-18-2" fill="none" stroke="#8A4E1E" stroke-width="4" stroke-linecap="round"/>
      ${eyes}
      <path d="M86 98q14-9 28 0 1 10-14 15-15-5-14-15Z" fill="#2B170B"/><ellipse cx="95" cy="98" rx="5" ry="2.5" fill="#fff" opacity=".6"/>
      <path class="pup-tongue" d="M89 121q0 ${cheer ? 24 : 18} 11 ${cheer ? 24 : 18}t11-${cheer ? 24 : 18}Z" fill="#F4728A"/>
      <path d="M100 113v7M100 120q-9 10-22 3M100 120q9 10 22 3" fill="none" stroke="#3A2312" stroke-width="3" stroke-linecap="round"/>
      ${crown}
    </g>
    ${arms}
  </svg>`;
}

// Mỗi chặng 5 bài qua được, Bắp nhớ lại một mảnh chuyện. Câu sau còn bỏ ngỏ.
const MEMORIES = [
  'Gâu! Tớ nhớ rồi: tớ chạy theo một con bướm nên bị lạc!',
  'Nhà tớ có một ai đó hay huýt sáo gọi tớ. Ai nhỉ?',
  'Là một bạn nhỏ! Bạn ấy đeo cho tớ chiếc khăn đỏ.',
  'Trước nhà có một cái cổng màu gì đó... tớ sắp nhớ ra rồi.',
  'Cổng màu xanh! Bên cạnh có một cây thật to.',
  'Tớ ngửi thấy mùi bánh. Chắc mình đi đúng hướng rồi!',
  'Tớ nghe tiếng huýt sáo! Cậu có nghe thấy không?',
  'Kia là cái cổng xanh! Nhưng cửa đang đóng, làm sao mở đây?',
  'Về đến nhà rồi! Nhờ có cậu. Mai tớ kể cậu nghe bạn nhỏ ấy là ai nhé.',
];

export const memoryCount = (cleared) => Math.min(cleared, MEMORIES.length);
export const memories = (cleared) => MEMORIES.slice(0, memoryCount(cleared));

export function greeting(childName, cleared, last, today) {
  if (!last) return `Chào ${childName}! Gâu! Tớ là Bắp. Tớ đi lạc mất rồi. Cậu đi tìm cùng tớ nhé?`;
  if (cleared > last.cleared && memoryCount(cleared)) return memories(cleared).at(-1);
  if (last.day !== today) return `Gâu gâu! ${childName} đây rồi! Gặp cậu tớ vui lắm.`;
  return 'Mình qua trạm này nữa nhé, biết đâu tớ nhớ thêm được gì đó!';
}
