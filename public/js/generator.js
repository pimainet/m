// Sinh đề "tìm quy luật": đáp án được tính từ quy luật nên luôn khớp đề.
export const LEVELS = ['Xen kẽ AB', 'Hai giống một khác AAB', 'Ba món ABC', 'Số tăng dần'];
const UNITS = [[0, 1], [0, 0, 1], [0, 1, 2]];
const ITEMS = [['🍎', 'táo'], ['🍌', 'chuối'], ['🍊', 'cam'], ['🍓', 'dâu'], ['🥄', 'thìa'], ['🍃', 'lá'],
  ['⭐', 'ngôi sao'], ['🚗', 'ô tô'], ['🧸', 'gấu bông'], ['⚽', 'quả bóng'], ['🌸', 'bông hoa']];
const STORIES = ['Đoàn tàu bị rơi hàng ở toa cuối.', 'Bạn Thỏ đang xếp quà thì quên mất món tiếp theo.',
  'Bạn Gấu bày đồ thành hàng, còn thiếu một chỗ.', 'Cầu bị hổng một viên, phải đặt đúng thì mới qua được.'];

export function makeProblem(level, rand = Math.random) {
  const int = (n) => Math.floor(rand() * n);
  if (level === 3) {
    const s = 1 + int(5);
    const k = 1 + int(3);
    const seq = [s];
    for (let i = 0; i < 3; i++) seq.push(seq[i] + k + i);
    const answer = seq[3] + k + 3;
    return {
      level, seq: seq.map(String), answer: String(answer),
      story: 'Chú ếch nhảy trên các tảng đá có đánh số, càng nhảy càng xa.',
      prep: 'Sỏi hoặc hạt đậu để con xếp và đếm.',
      questions: [`Từ ${seq[0]} đến ${seq[1]} thêm mấy?`, `Từ ${seq[1]} đến ${seq[2]} thêm mấy? Có giống lần trước không?`, 'Vậy lần nhảy tới thêm mấy?'],
      twist: `Ba mẹ nói: "Chắc là ${seq[3] + k + 2}, vì thêm giống lần trước." Con thấy đúng không?`,
      create: 'Con nghĩ ra một dãy số có bước nhảy riêng để đố ba mẹ.',
    };
  }
  const unit = UNITS[level];
  const pool = [...ITEMS];
  const picks = [0, 1, 2].map(() => pool.splice(int(pool.length), 1)[0]);
  const at = (i) => picks[unit[i % unit.length]];
  const length = unit.length * 2 + int(unit.length);
  const seq = Array.from({ length }, (_, i) => at(i)[0]);
  const [icon, name] = at(length);
  const wrong = picks.slice(0, level === 2 ? 3 : 2).find((p) => p[0] !== icon);
  return {
    level, seq, answer: `${icon} ${name}`,
    story: STORIES[int(STORIES.length)],
    prep: 'Chỉ vào hình trên màn hình, hoặc dùng đồ thật bất kỳ để thay.',
    questions: ['Mình cùng chỉ tay đọc từ đầu hàng nhé. Con đọc được gì?', 'Con nghe thấy đoạn nào cứ lặp lại?', 'Vậy chỗ trống là gì? Vì sao con nghĩ thế?'],
    twist: `Ba mẹ hỏi: "Đặt ${wrong[1]} ${wrong[0]} vào đây được không?" Để con giải thích.`,
    create: 'Con lấy đồ trong nhà xếp một hàng có quy luật giống vậy để đố ba mẹ.',
  };
}

// Lên mức khi 3 trong 4 lần gần nhất con tự làm được, trải trên ít nhất 2 ngày.
export function nextState(state, solo, day) {
  const history = [...state.history, { solo, day }].slice(-4);
  const won = history.filter((h) => h.solo);
  const up = state.level < LEVELS.length - 1 && won.length >= 3 && new Set(won.map((h) => h.day)).size >= 2;
  return up
    ? { level: state.level + 1, history: [], helps: 0 }
    : { level: state.level, history, helps: solo ? 0 : state.helps + 1 };
}
