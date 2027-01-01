// Đọc to câu hỏi cho bé chưa biết đọc. Giọng tiếng Việt phụ thuộc từng máy.
export function speak(text, onFail) {
  const s = window.speechSynthesis;
  if (!s) return onFail('Máy này không hỗ trợ đọc to.');
  const voices = s.getVoices();
  const vi = voices.find((v) => v.lang.toLowerCase().startsWith('vi'));
  if (voices.length && !vi) return onFail('Máy chưa có giọng tiếng Việt. Ba mẹ đọc giúp con nhé.');
  s.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'vi-VN';
  u.rate = 0.9;
  if (vi) u.voice = vi;
  u.onerror = () => onFail('Chưa đọc được. Ba mẹ đọc giúp con nhé.');
  s.speak(u);
}
