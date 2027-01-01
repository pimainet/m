// Ghép nội dung bài gốc với biến thể.
// Nguyên tắc: biến thể đổi đề thì KHÔNG dùng lại lời giải/gợi ý/câu hỏi của bài gốc.
// Phần biến thể chưa biên soạn được sinh từ chính dữ liệu của biến thể.

const quote = (list) => list.map((x) => `“${x}”`).join(', ');
const labelOf = (list, id) => {
  const found = (list || []).find((o) => o.id === id);
  return found?.item?.label || found?.label || id;
};

const QUESTIONS = {
  sequence_next: () => 'Ô dấu ? nên là hình nào?',
  sequence_change: () => 'Ô dấu ? nên là gì?',
  sequence_breaker: () => 'Có 1 ô đang đặt lạc nhịp. Con chạm vào ô đó nhé!',
  sequence_arrange: () => 'Con chọn hình phù hợp đặt vào các ô trống nhé!',
  sequence_create: () => 'Con tự ghép một dãy theo quy luật của mình nhé!',
  secret_rule: () => 'Con tìm luật bí mật rồi chọn đáp án nhé!',
  group_sort: (d) => `Con xếp từng món vào đúng giỏ: ${quote((d.baskets || []).map((b) => b.label))}.`,
  odd_one_out: () => 'Món nào không cùng nhóm với các món còn lại?',
  free_group: () => 'Con tự chia các món thành 2 nhóm và đặt tên nhé!',
  rule_switch: (d) => `Chia theo 2 vòng: ${(d.switchRules || []).map((r) => r.label).join(' → ')}`,
  secret_common: () => 'Các món này có điểm chung gì?',
  multi_classify: (d) => `“${d.target?.label || 'Món này'}” thuộc những nhóm nào? Con chọn tất cả thẻ đúng.`,
  clue_deduce: () => 'Con đọc các manh mối rồi chọn đáp án đúng nhé!',
  path_plan: (d) => `Con dẫn đường từ “${d.grid?.startLabel || 'Bắt đầu'}” đến “${d.grid?.goalLabel || 'Đích'}”${
    d.grid?.waypoint ? `, nhớ ghé “${d.grid.waypointLabel || 'Trạm'}”` : ''
  }.`,
  scenario_choice: () => 'Trong tình huống này, con sẽ chọn cách nào?',
  predict_event: () => 'Con đoán điều gì sẽ xảy ra tiếp theo?',
  constraint_solve: (d) => `Con chọn sao cho đúng giới hạn ${d.limit ?? ''} ${d.unit || ''}.`,
  multi_solution: () => 'Con tìm ít nhất 2 cách hợp lý nhé!',
};

const HINTS = {
  sequence_next: ['Đọc to từng ô từ trái sang phải.', 'Nhóm nào đang được lặp lại?', 'Ô ngay trước dấu ? là gì? Ở nhóm trước, sau nó là gì?'],
  sequence_change: ['So sánh hai ô đứng cạnh nhau.', 'Qua mỗi bước, điều gì thay đổi?', 'Áp dụng đúng thay đổi đó cho ô cuối cùng.'],
  sequence_breaker: ['Đọc to cả dãy từ trái sang phải.', 'Tìm nhóm được lặp lại ở đầu dãy.', 'So từng nhóm tiếp theo với nhóm đầu.'],
  sequence_arrange: ['Nhìn những ô đã có sẵn.', 'Nhóm nào đang được lặp lại?', 'Đọc to đến ô trống xem tai con chờ nghe gì.'],
  secret_rule: ['Xem kỹ từng ví dụ.', 'Các ví dụ đúng giống nhau ở điểm nào?', 'Thử luật con nghĩ trên tất cả ví dụ.'],
  group_sort: ['Đọc tên từng giỏ trước.', 'Bắt đầu với món con thấy dễ nhất.', 'Với món còn phân vân, hỏi: mình hay gặp nó ở đâu, dùng làm gì?'],
  odd_one_out: ['Đọc tên tất cả các món.', 'Phần lớn các món giống nhau ở điểm nào?', 'Món nào không có điểm giống đó?'],
  rule_switch: ['Đọc kỹ luật của vòng đang chơi.', 'Mỗi lần chỉ nhìn một đặc điểm.', 'Sang vòng 2 thì tạm quên luật vòng 1.'],
  secret_common: ['Nói về từng món: nó có gì, làm được gì?', 'Thử từng lựa chọn với món đầu tiên.', 'Đáp án phải đúng với TẤT CẢ các món.'],
  multi_classify: ['Có thể có nhiều thẻ đúng.', 'Xét từng thẻ một.', 'Với mỗi thẻ, hỏi: món này có đúng như vậy không?'],
  clue_deduce: ['Đọc chậm manh mối đầu tiên.', 'Gạch bỏ đáp án không hợp manh mối đó.', 'Lần lượt dùng các manh mối còn lại.'],
  path_plan: ['Tìm ô xuất phát và ô đích.', 'Nhìn trước chỗ nào bị chặn.', 'Đi thử từng bước, sai thì lùi lại.'],
  scenario_choice: ['Kể lại chuyện đang xảy ra.', 'Với mỗi cách, điều gì sẽ đến tiếp theo?', 'Cách nào an toàn và giải quyết được việc?'],
  predict_event: ['Kể lại chuyện đang xảy ra.', 'Con từng thấy chuyện tương tự chưa?', 'Lúc đó điều gì đã xảy ra?'],
  constraint_solve: ['Đọc to giới hạn trước.', 'Thử chọn rồi cộng lại.', 'Nếu quá hoặc thiếu, đổi một món.'],
  multi_solution: ['Nghĩ một cách trước.', 'Có ai giúp được, hoặc đồ vật nào dùng được?', 'Cách con chọn có an toàn không?'],
};

function describeAnswer(engine, d, a) {
  switch (engine) {
    case 'sequence_next':
    case 'sequence_change':
    case 'secret_rule':
    case 'odd_one_out':
    case 'secret_common':
    case 'clue_deduce':
    case 'scenario_choice':
    case 'predict_event':
      return `Đáp án tham khảo: “${labelOf(d.options, a.optionId)}”.`;
    case 'sequence_breaker':
      return `Ô ${a.index + 1} đang lạc nhịp${d.shouldBe ? `, đúng ra phải là “${d.shouldBe}”` : ''}.`;
    case 'sequence_arrange':
      return `Dãy đúng: ${(a.slotLabels || []).join(' – ')}.`;
    case 'group_sort':
      return (d.baskets || [])
        .map((b) => `${b.label}: ${(d.items || []).filter((i) => a.mapping?.[i.id] === b.id).map((i) => i.label).join(', ')}`)
        .join('. ') + '.';
    case 'rule_switch':
      return (d.switchRules || [])
        .map((r, n) => `${r.label} — ${r.baskets
          .map((b) => `${b.label}: ${(d.items || []).filter((i) => a[`round${n + 1}`]?.[i.id] === b.id).map((i) => i.label).join(', ')}`)
          .join('; ')}`)
        .join('. ') + '.';
    case 'multi_classify':
      return `Các thẻ đúng: ${quote((a.tagIds || []).map((id) => labelOf(d.tags, id)))}.`;
    case 'multi_solution':
      return `Những cách hợp lý: ${quote((a.validOptionIds || []).map((id) => labelOf(d.options, id)))}.`;
    case 'path_plan':
      return `Đường ngắn nhất dài ${a.shortestSteps} bước.`;
    default:
      return 'Hãy để con kể cách làm của mình. Bài này có thể có nhiều cách đúng.';
  }
}

export function resolveContent(exercise, engine, variantId) {
  const variant = (exercise.variants || []).find((v) => v.id === variantId) || null;
  if (!variant) {
    return {
      variant,
      question: exercise.question,
      displayData: exercise.displayData,
      answer: exercise.answer,
      explanation: exercise.explanation,
      hints: exercise.hints || [],
      alternatives: exercise.acceptableAlternatives || [],
      rephrasePrompt: exercise.rephrasePrompt,
      whyPrompt: exercise.whyPrompt,
      challengePrompt: exercise.challengePrompt,
      extensionQuestions: exercise.extensionQuestions || [],
    };
  }
  const displayData = variant.displayData || exercise.displayData;
  const answer = variant.answer || exercise.answer;
  // Bài soi gương có luật riêng: phải nói rõ, nếu không bé đi tìm nhóm lặp lại.
  const mirror = engine === 'sequence_breaker' && /soi gương/i.test(exercise.question || '');
  const content = {
    variant,
    question: variant.question || QUESTIONS[engine]?.(displayData) || exercise.question,
    displayData,
    answer,
    explanation: variant.explanation || describeAnswer(engine, displayData, answer),
    hints: variant.hints || HINTS[engine] || [],
    alternatives: [],
    rephrasePrompt: '',
    whyPrompt: 'Vì sao con chọn như vậy?',
    challengePrompt: '',
    extensionQuestions: [],
  };
  if (mirror) {
    content.question = variant.question || 'Hàng này xếp soi gương: hai bên giống nhau. Ô nào đang bị lệch?';
    content.hints = variant.hints || [
      'Đặt một ngón tay vào ô đầu, một ngón vào ô cuối. Hai ô có giống nhau không?',
      'Nhích cả hai ngón vào trong một ô rồi so tiếp.',
      'Cặp nào không giống nhau?',
    ];
  }
  return content;
}
