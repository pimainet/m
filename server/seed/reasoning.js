// Competency C: Suy luận và giải quyết vấn đề (6 game types × 5 exercises = 30 curated exercises + 60 variants)

const opt = (id, label, detail = '', shape = '', color = '') => ({
  id, label, detail, shape, color,
});

export const REASONING_EXERCISES = [
  // =========================================================================
  // 13. rsn-clue — Suy luận từ manh mối (5 bài)
  // =========================================================================
  {
    id: 'RSN-CLU-001',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-clue',
    templateId: 'TPL-RSN-CLU-1',
    ageGroup: '6-8',
    title: 'Chiếc hộp bí mật trong nhà',
    thinkingGoal: 'Đọc từng manh mối và loại trừ dần các đồ vật không khớp.',
    difficulty: 1,
    question: 'Con hãy đọc 3 manh mối để đoán xem món đồ nào đang giấu trong chiếc hộp nhé!',
    rephrasePrompt: 'Con kiểm tra từng manh mối một: món nào KHÔNG khớp thì gạch bỏ trong đầu!',
    whyPrompt: 'Manh mối nào giúp con loại được món sai cuối cùng?',
    challengePrompt: 'Con chọn 1 đồ vật trong phòng và tự đọc 3 manh mối cho ba mẹ đoán!',
    displayData: {
      clues: [
        'Món này dùng để ăn được.',
        'Món này có dạng tròn, không dài.',
        'Món này thường có màu đỏ (không phải cam).',
      ],
      options: [
        opt('A', 'Quả chuối', 'Vàng, dài', 'banana', '#F4C542'),
        opt('B', 'Quả bóng', 'Tròn, đỏ', 'ball', '#E54D42'),
        opt('C', 'Quả táo', 'Tròn, đỏ', 'apple', '#E54D42'),
        opt('D', 'Quả cam', 'Tròn, cam', 'orange', '#F08C2E'),
      ],
    },
    answer: { optionId: 'C' },
    acceptableAlternatives: [],
    explanation: 'Manh mối 1 loại Quả bóng (không ăn được). Manh mối 2 loại Quả chuối (dạng dài). Manh mối 3 loại Quả cam → chỉ còn Quả táo!',
    hints: [
      { level: 1, text: 'Thử gạch bỏ trước món nào KHÔNG ăn được.' },
      { level: 2, text: 'Trong 3 quả còn lại, quả nào có dạng dài thì loại luôn.' },
      { level: 3, text: 'So sánh màu sắc của 2 quả cuối cùng nhé!' },
    ],
    parentGuide: {
      setup: 'Cho con chạm nút "loại trừ" (nếu muốn) hoặc chỉ tay lần lượt để gạch bỏ từng món sai.',
      householdTip: 'Giấu 1 đồ vật dưới chiếc khăn rồi đọc 3 gợi ý từ mơ hồ đến rõ ràng.',
      avoid: 'Đừng đọc dồn 3 manh mối cùng một hơi nhanh quá.',
    },
    householdActivity: 'Trò chơi "Đố vui 3 gợi ý" khi ngồi chờ cơm hoặc trên đường đi học.',
    extensionQuestions: [
      'Nếu chỉ có 2 manh mối đầu tiên thì có đoán chắc chắn 1 đáp án được chưa?',
      'Con có thể viết thêm 1 manh mối khác để vẫn chỉ ra đúng Quả táo không?',
    ],
    observationCriteria: [
      'Trẻ kiểm tra từng manh mối tuần tự để loại trừ thay vì đoán ngay.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['manh-moi', 'loai-tru', 'co-ban'],
    variants: [
      {
        id: 'RSN-CLU-001-V1',
        label: 'Biến thể Đoán con vật',
        contextNote: 'Đổi sang loại trừ 4 con vật.',
        displayData: {
          clues: [
            'Bạn ấy có thể nuôi trong nhà làm thú cưng.',
            'Bạn ấy sống dưới nước, không đi trên sàn nhà.',
            'Bạn ấy bơi bằng vây và đuôi.',
          ],
          options: [
            opt('A', 'Con mèo', 'Đi trên cạn', 'cat', '#D97724'),
            opt('B', 'Con cá cảnh', 'Sống dưới nước', 'fish', '#3B66B0'),
            opt('C', 'Con chim', 'Biết bay', 'bird', '#2B8A6E'),
            opt('D', 'Con ong', 'Biết bay', 'bee', '#F2B830'),
          ],
        },
        answer: { optionId: 'B' },
      },
      {
        id: 'RSN-CLU-001-V2',
        label: 'Biến thể Đoán đồ dùng',
        contextNote: 'Loại trừ 4 đồ vật trong nhà.',
        displayData: {
          clues: [
            'Món này giúp con mang đi ra ngoài trời.',
            'Món này gập gọn lại được.',
            'Món này che được cả trời mưa lẫn trời nắng.',
          ],
          options: [
            opt('A', 'Cái gối', 'Để ngủ', 'pillow', '#8B5CF6'),
            opt('B', 'Cái ô (dù)', 'Che mưa nắng', 'umbrella', '#3B66B0'),
            opt('C', 'Kính râm', 'Chỉ che nắng', 'sunglasses', '#D97724'),
            opt('D', 'Quyển sách', 'Để đọc', 'book', '#2B8A6E'),
          ],
        },
        answer: { optionId: 'B' },
      },
    ],
  },

  {
    id: 'RSN-CLU-002',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-clue',
    templateId: 'TPL-RSN-CLU-1',
    ageGroup: '6-8',
    title: 'Chiếc cốc nước của ai?',
    thinkingGoal: 'Kết hợp manh mối phủ định ("không phải...") để tìm đúng chủ nhân.',
    difficulty: 2,
    question: 'Có 3 cái cốc màu Đỏ, Xanh, Vàng của Minh, Lan và An. Chiếc cốc của AN là màu nào?',
    rephrasePrompt: 'Con tìm xem Minh dùng cốc gì trước, rồi xem Lan dùng cốc gì — màu còn lại là của An!',
    whyPrompt: 'Vì sao con biết chắc cốc đó là của An?',
    challengePrompt: 'Con nói luôn màu cốc của cả Minh và Lan cho ba mẹ kiểm tra nhé!',
    displayData: {
      clues: [
        'Minh rất thích và chỉ dùng cốc màu Xanh.',
        'Lan KHÔNG dùng cốc màu Vàng.',
        'Mỗi bạn dùng đúng 1 màu cốc khác nhau.',
      ],
      options: [
        opt('A', 'Cốc màu Đỏ', 'Minh? Lan? An?', 'circle', '#E54D42'),
        opt('B', 'Cốc màu Xanh', 'Minh? Lan? An?', 'circle', '#3B66B0'),
        opt('C', 'Cốc màu Vàng', 'Minh? Lan? An?', 'circle', '#F2B830'),
      ],
    },
    answer: { optionId: 'C' },
    acceptableAlternatives: [],
    explanation: 'Minh dùng Xanh → còn Đỏ và Vàng cho Lan, An. Lan KHÔNG dùng Vàng → Lan dùng Đỏ. Vậy màu còn lại là Vàng thuộc về An!',
    hints: [
      { level: 1, text: 'Manh mối nào chắc chắn nhất? Gắn Minh với màu đó trước!' },
      { level: 2, text: 'Sau khi Minh lấy màu Xanh, chỉ còn lại Đỏ và Vàng thôi.' },
      { level: 3, text: 'Lan không lấy Vàng thì Lan phải lấy màu nào? Còn lại là của An!' },
    ],
    parentGuide: {
      setup: 'Lấy 3 vật thật khác màu (3 bút màu hoặc 3 cái nắp chai) đặt trước mặt con để ghép tên.',
      householdTip: 'Chơi trực tiếp trên bàn ăn với 3 cái bát/đũa khác màu của ba, mẹ và con.',
      avoid: 'Đừng giải thích bằng lời dài dòng — thao tác ghép vật thật giúp con hiểu ngay lập tức.',
    },
    householdActivity: 'Lấy 3 đồ vật khác màu và 3 mẩu giấy ghi tên người nhà, thay phiên nhau đọc manh mối để ghép.',
    extensionQuestions: [
      'Nếu không có manh mối "Lan không dùng Vàng" thì ta có biết chắc của An không?',
      'Con tự đổi manh mối để cốc của An thành màu Đỏ xem!',
    ],
    observationCriteria: [
      'Trẻ bắt đầu từ manh mối chắc chắn nhất rồi suy luận tiếp.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['phu-dinh', 'ghep-cap', 'logic'],
    variants: [
      {
        id: 'RSN-CLU-002-V1',
        label: 'Biến thể 3 món ăn sáng',
        contextNote: 'Phở, bánh mì, xôi.',
        displayData: {
          clues: [
            'Bố ăn bánh mì.',
            'Mẹ KHÔNG ăn xôi.',
            'Mỗi người ăn 1 món khác nhau: bánh mì, phở, xôi.',
          ],
          options: [
            opt('A', 'Bánh mì', '', 'box', '#D97724'),
            opt('B', 'Phở', '', 'cup', '#3B66B0'),
            opt('C', 'Xôi', '', 'circle', '#F2B830'),
          ],
        },
        question: 'Hỏi bé ăn món gì?',
        answer: { optionId: 'C' },
      },
      {
        id: 'RSN-CLU-002-V2',
        label: 'Biến thể 3 chiếc mũ',
        contextNote: 'Đổi tên bạn và màu mũ.',
        displayData: {
          clues: [
            'Hà đội mũ Tròn màu Tím.',
            'Nam KHÔNG đội mũ Vàng.',
            'Còn lại 2 mũ: Xanh lá và Vàng.',
          ],
          options: [
            opt('A', 'Mũ Tím', '', 'hat', '#8B5CF6'),
            opt('B', 'Mũ Xanh lá', '', 'hat', '#2B8A6E'),
            opt('C', 'Mũ Vàng', '', 'hat', '#F2B830'),
          ],
        },
        question: 'Hỏi Bo (bạn thứ 3) đội mũ màu gì?',
        answer: { optionId: 'C' },
      },
    ],
  },

  {
    id: 'RSN-CLU-003',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-clue',
    templateId: 'TPL-RSN-CLU-2',
    ageGroup: '6-8',
    title: 'Xếp hàng xem phim',
    thinkingGoal: 'Suy luận thứ tự đứng trước – sau từ các manh mối quan hệ.',
    difficulty: 2,
    question: 'Mèo, Chó và Thỏ xếp thành 1 hàng dọc mua vé. Ai đang đứng ĐẦU HÀNG (số 1)?',
    rephrasePrompt: 'Con xếp 3 bạn theo manh mối từ trái sang phải: ai đứng trước ai thì đặt trước!',
    whyPrompt: 'Con đọc lại thứ tự cả 3 bạn từ đầu đến cuối hàng xem đúng hết manh mối chưa?',
    challengePrompt: 'Dùng 3 món đồ chơi xếp thật thành hàng dọc để kiểm chứng!',
    displayData: {
      clues: [
        'Mèo đứng NGAY TRƯỚC Chó.',
        'Chó đứng NGAY TRƯỚC Thỏ.',
        'Cả hàng chỉ có đúng 3 bạn: Mèo, Chó, Thỏ.',
      ],
      options: [
        opt('A', 'Bạn Mèo', 'Đầu hàng', 'cat', '#D97724'),
        opt('B', 'Bạn Chó', 'Đầu hàng', 'dog', '#8B5CF6'),
        opt('C', 'Bạn Thỏ', 'Đầu hàng', 'heart', '#E54D42'),
      ],
    },
    answer: { optionId: 'A' },
    acceptableAlternatives: [],
    explanation: 'Mèo đứng trước Chó, Chó đứng trước Thỏ → thứ tự từ đầu đến cuối là: Mèo → Chó → Thỏ. Vậy Mèo đứng đầu hàng.',
    hints: [
      { level: 1, text: 'Nếu có 2 bạn xếp: Mèo trước, Chó sau.' },
      { level: 2, text: 'Thêm manh mối 2: Chó lại đứng trước Thỏ. Vậy Thỏ đứng ở đâu?' },
      { level: 3, text: 'Thứ tự là Mèo – Chó – Thỏ. Ai ở vị trí số 1?' },
    ],
    parentGuide: {
      setup: 'Chú ý sửa lại manh mối 2 cho gọn rõ trong bản đọc cùng con: "Chó đứng trước Thỏ."',
      householdTip: 'Xếp 3 cái chén/đồ chơi trên bàn theo đúng thứ tự nghe được.',
      avoid: 'Tránh giải trong đầu nếu con thấy rối — cứ vẽ 3 ô 1–2–3 ra giấy.',
    },
    householdActivity: 'Chơi xếp hàng gia đình: đọc 2 câu gợi ý rồi cả nhà tự đứng đúng thứ tự.',
    extensionQuestions: [
      'Vậy ai là người đứng cuối hàng?',
      'Nếu thêm bạn Chim đứng trước Mèo thì ai đứng đầu hàng mới?',
    ],
    observationCriteria: [
      'Trẻ nối chuỗi được 2 quan hệ thứ tự (A trước B, B trước C → A đầu tiên).',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['thu-tu', 'bac-cau', 'manh-moi'],
    variants: [
      {
        id: 'RSN-CLU-003-V1',
        label: 'Biến thể So sánh chiều cao',
        contextNote: 'Ai cao nhất trong 3 bạn?',
        question: 'Trong 3 bạn, ai cao nhất?',
        displayData: {
          clues: [
            'Lan cao hơn Minh.',
            'An cao hơn Lan.',
            'Chỉ có 3 bạn: An, Lan, Minh.',
          ],
          options: [
            opt('A', 'An', '', 'star', '#F2B830'),
            opt('B', 'Lan', '', 'circle', '#3B66B0'),
            opt('C', 'Minh', '', 'square', '#2B8A6E'),
          ],
        },
        answer: { optionId: 'A' },
      },
      {
        id: 'RSN-CLU-003-V2',
        label: 'Biến thể So sánh tốc độ',
        contextNote: 'Ai chạy chậm nhất?',
        question: 'Ai về đích cuối cùng?',
        displayData: {
          clues: [
            'Xe đạp chạy nhanh hơn đi bộ.',
            'Ô tô chạy nhanh hơn xe đạp.',
            'So sánh 3 cách: Ô tô, Xe đạp, Đi bộ.',
          ],
          options: [
            opt('A', 'Ô tô', '', 'car', '#E54D42'),
            opt('B', 'Xe đạp', '', 'bike', '#2B8A6E'),
            opt('C', 'Đi bộ', '', 'shoe', '#3B66B0'),
          ],
        },
        answer: { optionId: 'C' },
      },
    ],
  },

  {
    id: 'RSN-CLU-004',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-clue',
    templateId: 'TPL-RSN-CLU-2',
    ageGroup: '6-8',
    title: 'Con số bí mật dưới lá bài',
    thinkingGoal: 'Kết hợp manh mối khoảng giá trị, tính chẵn/lẻ và loại trừ số.',
    difficulty: 3,
    question: 'Mình đang úp 1 thẻ số bí mật. Đọc kỹ 3 manh mối để đoán xem đó là số mấy!',
    rephrasePrompt: 'Con viết các số lớn hơn 4 và nhỏ hơn 9 ra giấy trước, rồi loại dần từng số sai.',
    whyPrompt: 'Còn số nào khác cũng đúng cả 3 manh mối không?',
    challengePrompt: 'Thử úp 1 lá bài bất kỳ từ 1 đến 10 và ra 3 manh mối để ba mẹ đoán!',
    displayData: {
      clues: [
        'Số bí mật lớn hơn 4 và nhỏ hơn 9.',
        'Đó là một số chẵn (chia đều thành cặp đôi được).',
        'Số này KHÔNG phải là số 8.',
      ],
      options: [
        opt('A', 'Số 5', 'Lẻ', 'number', '#3B66B0'),
        opt('B', 'Số 6', 'Chẵn', 'number', '#2B8A6E'),
        opt('C', 'Số 7', 'Lẻ', 'number', '#D97724'),
        opt('D', 'Số 8', 'Chẵn', 'number', '#8B5CF6'),
      ],
    },
    answer: { optionId: 'B' },
    acceptableAlternatives: [],
    explanation: 'Các số giữa 4 và 9 là: 5, 6, 7, 8. Chỉ lấy số chẵn còn 6 và 8. Loại số 8 → đáp án duy nhất là số 6!',
    hints: [
      { level: 1, text: 'Con kể tên tất cả các số lớn hơn 4 và nhỏ hơn 9 trước nhé.' },
      { level: 2, text: 'Trong các số 5, 6, 7, 8 — số nào là số chẵn?' },
      { level: 3, text: 'Manh mối cuối loại đi số 8 rồi, chỉ còn 1 số thôi!' },
    ],
    parentGuide: {
      setup: 'Giấy bút rất hữu ích: viết 5 – 6 – 7 – 8 ra rồi để con tự gạch chéo số bị loại.',
      householdTip: 'Rút 1 thẻ số 1–10 bí mật, cho con hỏi tối đa 3 câu để đoán đúng.',
      avoid: 'Đừng nhẩm giúp con quá nhanh.',
    },
    householdActivity: 'Trò chơi "Thám tử con số": 1 người nghĩ 1 số từ 1–10, người kia đoán qua các câu hỏi đúng/sai.',
    extensionQuestions: [
      'Nếu bỏ manh mối cuối ("không phải số 8") thì có mấy đáp án đúng?',
      'Cần ít nhất mấy manh mối để chỉ ra chắc chắn số 7?',
    ],
    observationCriteria: [
      'Trẻ liệt kê đúng tập ứng viên rồi loại trừ theo từng điều kiện.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['so-hoc', 'loai-tru', 'thu-thach'],
    variants: [
      {
        id: 'RSN-CLU-004-V1',
        label: 'Biến thể Đoán số lẻ',
        contextNote: 'Đổi sang điều kiện số lẻ giữa 2 và 7, không phải 3.',
        displayData: {
          clues: [
            'Lớn hơn 2 và nhỏ hơn 7.',
            'Là số lẻ.',
            'KHÔNG phải số 3.',
          ],
          options: [
            opt('A', 'Số 3', '', 'number', '#D97724'),
            opt('B', 'Số 4', '', 'number', '#3B66B0'),
            opt('C', 'Số 5', '', 'number', '#2B8A6E'),
            opt('D', 'Số 6', '', 'number', '#8B5CF6'),
          ],
        },
        answer: { optionId: 'C' },
      },
      {
        id: 'RSN-CLU-004-V2',
        label: 'Biến thể Số lớn hơn 10',
        contextNote: 'Giữa 10 và 15, chia đều cho 2 bạn, lớn hơn 12.',
        displayData: {
          clues: [
            'Lớn hơn 10 và nhỏ hơn 15.',
            'Là số chẵn.',
            'Lớn hơn 12.',
          ],
          options: [
            opt('A', 'Số 11', '', 'number', '#D97724'),
            opt('B', 'Số 12', '', 'number', '#3B66B0'),
            opt('C', 'Số 13', '', 'number', '#8B5CF6'),
            opt('D', 'Số 14', '', 'number', '#2B8A6E'),
          ],
        },
        answer: { optionId: 'D' },
      },
    ],
  },

  {
    id: 'RSN-CLU-005',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-clue',
    templateId: 'TPL-RSN-CLU-2',
    ageGroup: '6-8',
    title: 'Ai để quên chiếc mũ trên bàn?',
    thinkingGoal: 'Tổng hợp nhiều manh mối đời thường để đưa ra kết luận có bằng chứng.',
    difficulty: 3,
    question: 'Trên bàn có để quên 1 chiếc mũ màu xanh. Dựa vào 3 manh mối sau, chiếc mũ đó của ai?',
    rephrasePrompt: 'Con kiểm tra từng bạn xem bạn nào vừa KHÔNG đội mũ, vừa thích màu xanh!',
    whyPrompt: 'Nếu chỉ nhìn manh mối "Hùng thích màu xanh" thì có đủ chưa?',
    challengePrompt: 'Thử nghĩ xem còn giả thuyết nào khác không (ví dụ bạn khác mượn mũ)?',
    displayData: {
      clues: [
        'Chiếc mũ bỏ quên có màu xanh dương.',
        'Khi ra về, Chi vẫn đang đội chiếc mũ hồng trên đầu.',
        'Chỉ có 3 bạn đến chơi: Chi, Minh, Hùng. Minh không có mũ màu xanh.',
      ],
      options: [
        opt('A', 'Của bạn Chi', 'Đội mũ hồng', 'hat', '#E54D42'),
        opt('B', 'Của bạn Minh', 'Không có mũ xanh', 'hat', '#D97724'),
        opt('C', 'Của bạn Hùng', 'Khớp manh mối', 'hat', '#3B66B0'),
      ],
    },
    answer: { optionId: 'C' },
    acceptableAlternatives: [],
    explanation: 'Chi đã đội mũ hồng về rồi. Minh không có mũ xanh. Vậy chỉ còn Hùng là phù hợp với tất cả manh mối.',
    hints: [
      { level: 1, text: 'Manh mối 2 cho thấy ai chắc chắn không bỏ quên mũ?' },
      { level: 2, text: 'Manh mối 3 loại thêm một bạn nữa vì không có mũ xanh.' },
      { level: 3, text: 'Chỉ còn lại 1 cái tên duy nhất!' },
    ],
    parentGuide: {
      setup: 'Giúp con tập thói quen "kết luận phải có bằng chứng từ manh mối".',
      householdTip: 'Hỏi con ngoài đời khi thấy đồ bỏ quên: "Mình nên kiểm tra điều gì trước khi đoán?".',
      avoid: 'Đừng quên khen con khi con nhận ra "không nên vội đổ lỗi cho người không đủ bằng chứng".',
    },
    householdActivity: 'Chơi trò "Thám tử nhí" tìm đồ vật bị ba mẹ cất nhẹ kèm 3 mẩu manh mối giấy.',
    extensionQuestions: [
      'Còn khả năng nào khác nữa không (ví dụ một bạn khác đến sau nữa)?',
      'Khi thấy đồ bỏ quên ở lớp, mình nên làm gì cho lịch sự?',
    ],
    observationCriteria: [
      'Trẻ giải thích được dựa trên bằng chứng loại trừ từng người.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['tham-tu', 'bang-chung', 'suy-luan'],
    variants: [
      {
        id: 'RSN-CLU-005-V1',
        label: 'Biến thể Ai tưới cây giúp mẹ?',
        contextNote: 'Suy luận từ dấu vết thực tế.',
        displayData: {
          clues: [
            'Bình tưới nhỏ được đặt lại sát chậu hoa.',
            'Anh Hai đi đá bóng cả chiều, chưa về nhà.',
            'Chỉ còn Ba và Bé ở nhà; Ba đang sửa xe ngoài sân.',
          ],
          options: [
            opt('A', 'Anh Hai', 'Đi đá bóng', 'ball', '#3B66B0'),
            opt('B', 'Ba', 'Sửa xe ngoài sân', 'wheel', '#6B7280'),
            opt('C', 'Bé', 'Ở nhà gần chậu hoa', 'leaf', '#2B8A6E'),
          ],
        },
        answer: { optionId: 'C' },
      },
      {
        id: 'RSN-CLU-005-V2',
        label: 'Biến thể Ai vẽ bức tranh mèo?',
        contextNote: 'Suy luận từ màu bút.',
        displayData: {
          clues: [
            'Bức tranh dùng bút sáp màu cam.',
            'Tú chỉ mang hộp bút chì đen.',
            'Na đi vắng. Chỉ có Na, Tú và Vy trong phòng vẽ.',
          ],
          options: [
            opt('A', 'Bạn Na', 'Đi vắng', 'sun', '#F2B830'),
            opt('B', 'Bạn Tú', 'Chỉ có chì đen', 'pencil', '#6B7280'),
            opt('C', 'Bạn Vy', 'Khớp manh mối', 'cat', '#D97724'),
          ],
        },
        answer: { optionId: 'C' },
      },
    ],
  },

  // =========================================================================
  // 14. rsn-path — Tìm đường và lập kế hoạch (5 bài)
  // =========================================================================
  {
    id: 'RSN-PTH-001',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-path',
    templateId: 'TPL-RSN-PTH-1',
    ageGroup: '6-8',
    title: 'Đưa chú mèo về đĩa cá',
    thinkingGoal: 'Lập kế hoạch đường đi ngắn gọn qua vật cản trên lưới 4×4.',
    difficulty: 1,
    question: 'Chạm từng ô liền kề (lên, xuống, trái, phải) để dẫn chú Mèo tới đĩa Cá mà không va vào hàng rào!',
    rephrasePrompt: 'Con nhìn bằng mắt trước xem đường nào thông thoáng rồi mới chạm từng ô nhé.',
    whyPrompt: 'Con đi tất cả mấy bước? Có đường nào ngắn hơn không?',
    challengePrompt: 'Thử đi vòng một đường KHÁC để vẫn tới được đĩa Cá!',
    displayData: {
      grid: {
        rows: 4,
        cols: 4,
        start: [0, 0],
        goal: [3, 3],
        startLabel: 'Mèo',
        goalLabel: 'Cá',
        walls: [[1, 0], [1, 1], [2, 2]],
        maxSteps: 10,
      },
    },
    answer: {
      path: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 3]],
      shortestSteps: 6,
    },
    acceptableAlternatives: [
      { answer: 'Mọi đường đi hợp lệ từ [0,0] đến [3,3] không chạm tường', reason: 'Miễn đến đích hợp lệ; sau đó gợi mở con tìm đường ngắn nhất (6 bước).' },
    ],
    explanation: 'Đi dọc hàng trên sang phải tới góc [0,3] rồi đi thẳng xuống [3,3] chỉ mất 6 bước (đường đi ngắn nhất)!',
    hints: [
      { level: 1, text: 'Ngay dưới ô Mèo là hàng rào, vậy bước đầu tiên phải đi hướng nào?' },
      { level: 2, text: 'Đi sang phải dọc theo hàng trên cùng sẽ tránh được cả 2 rào chắn.' },
      { level: 3, text: 'Khi tới góc trên bên phải, con chỉ cần đi thẳng xuống dưới là tới Cá!' },
    ],
    parentGuide: {
      setup: 'Khuyến khích con "vạch đường bằng mắt/tay" trước khi chạm từng ô.',
      householdTip: 'Đặt 3 chiếc gối làm chướng ngại vật trên sàn để con bước đi thực tế theo lệnh của ba mẹ.',
      avoid: 'Đừng vội chỉ ô tiếp theo — để con lùi lại (nút Quay lại) nếu đụng ngõ cụt.',
    },
    householdActivity: 'Trò chơi "Robot gia đình": đặt 2–3 gối làm tường, con lập kế hoạch bước tới lấy 1 đồ chơi.',
    extensionQuestions: [
      'Đường qua cột 2 (đi qua [1,2]) có tới đích được không? Mất mấy bước?',
      'Nếu thêm 1 hàng rào ở [1,3] thì đường nào còn đi được?',
    ],
    observationCriteria: [
      'Trẻ nhìn trước chướng ngại vật thay vì chạm mù từng ô.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['tim-duong', 'luoi-4x4', 'co-ban'],
    variants: [
      {
        id: 'RSN-PTH-001-V1',
        label: 'Biến thể Đổi vị trí tường',
        contextNote: 'Buộc trẻ rẽ xuống trước thay vì đi ngang.',
        displayData: {
          grid: {
            rows: 4, cols: 4, start: [0, 0], goal: [3, 3],
            startLabel: 'Mèo', goalLabel: 'Cá',
            walls: [[0, 1], [1, 1], [2, 3]], maxSteps: 10,
          },
        },
        answer: {
          path: [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3]],
          shortestSteps: 6,
        },
      },
      {
        id: 'RSN-PTH-001-V2',
        label: 'Biến thể Đường chữ S',
        contextNote: 'Hàng rào xen kẽ bắt buộc đổi hướng nhiều lần.',
        displayData: {
          grid: {
            rows: 4, cols: 4, start: [0, 0], goal: [3, 0],
            startLabel: 'Ong', goalLabel: 'Hoa',
            walls: [[1, 0], [1, 1], [1, 2]], maxSteps: 12,
          },
        },
        answer: {
          path: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [2, 2], [2, 1], [2, 0], [3, 0]],
          shortestSteps: 9,
        },
      },
    ],
  },

  {
    id: 'RSN-PTH-002',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-path',
    templateId: 'TPL-RSN-PTH-1',
    ageGroup: '6-8',
    title: 'Đường vòng tránh vũng nước',
    thinkingGoal: 'Tự quay đầu và đổi hướng khi phát hiện ngõ cụt.',
    difficulty: 2,
    question: 'Con hãy dẫn bạn Thỏ về nhà tránh các vũng nước bùn trên bản đồ!',
    rephrasePrompt: 'Thử đi xuống giữa bản đồ xem có kẹt không — nếu kẹt thì mình quay lại tìm lối khác nhé.',
    whyPrompt: 'Ô nào là "bẫy ngõ cụt" dễ làm mình đi nhầm nhất?',
    challengePrompt: 'Thử chỉ ra đường đi an toàn bằng lời (vd: sang phải 2 ô, xuống 1 ô...)',
    displayData: {
      grid: {
        rows: 4,
        cols: 4,
        start: [0, 0],
        goal: [3, 2],
        startLabel: 'Thỏ',
        goalLabel: 'Nhà',
        walls: [[0, 2], [1, 1], [2, 1], [2, 2]],
        maxSteps: 12,
      },
    },
    answer: {
      path: [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2]],
      shortestSteps: 5,
    },
    acceptableAlternatives: [],
    explanation: 'Đường sang phải bị vũng nước chặn ở [0,2] và [1,1]. Lối đi thông thoáng nhất là xuống thẳng cột trái rồi rẽ phải ở hàng đáy (5 bước).',
    hints: [
      { level: 1, text: 'Nếu đi sang phải ở hàng trên, con sẽ gặp gì ở ô thứ 3?' },
      { level: 2, text: 'Thử đi thẳng xuống theo cột ngoài cùng bên trái nhé.' },
      { level: 3, text: 'Khi tới góc dưới bên trái, chỉ cần rẽ phải 2 bước là tới Nhà!' },
    ],
    parentGuide: {
      setup: 'Giúp con thấy "gặp ngõ cụt rồi quay lại" là một bước bình thường khi giải quyết vấn đề.',
      householdTip: 'Vẽ ô vuông 4×4 trên giấy, đặt 4 viên kẹo/tẩy làm vũng nước để con dùng bút chì vẽ đường.',
      avoid: 'Đừng vội bảo "đường kia cụt đấy!" — hãy để con thử và tự rút ra.',
    },
    householdActivity: 'Vẽ mê cung mini 4×4 trên giấy nháp, hai mẹ con thay phiên nhau đố nhau tìm đường.',
    extensionQuestions: [
      'Nếu ta được phép đi chéo 1 góc thì đường có ngắn hơn không?',
      'Lối nào dài hơn nếu ta bỏ 1 vũng nước ở [2,2]?',
    ],
    observationCriteria: [
      'Trẻ bình tĩnh quay lui và đổi phương án khi gặp ngõ cụt.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['tim-duong', 'ngo-cut', 'ke-hoach'],
    variants: [
      {
        id: 'RSN-PTH-002-V1',
        label: 'Biến thể Lối rẽ phải',
        contextNote: 'Ngược lại: cột trái bị chặn, phải đi vòng bên phải.',
        displayData: {
          grid: {
            rows: 4, cols: 4, start: [0, 0], goal: [3, 1],
            startLabel: 'Thỏ', goalLabel: 'Nhà',
            walls: [[1, 0], [2, 1], [2, 2], [1, 2]], maxSteps: 12,
          },
        },
        answer: {
          path: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 3], [3, 2], [3, 1]],
          shortestSteps: 8,
        },
      },
      {
        id: 'RSN-PTH-002-V2',
        label: 'Biến thể Đi ngược từ góc dưới',
        contextNote: 'Xuất phát ở [3,0] lên [0,3].',
        displayData: {
          grid: {
            rows: 4, cols: 4, start: [3, 0], goal: [0, 3],
            startLabel: 'Ong', goalLabel: 'Tổ',
            walls: [[2, 0], [2, 1], [1, 2]], maxSteps: 12,
          },
        },
        answer: {
          path: [[3, 0], [3, 1], [3, 2], [3, 3], [2, 3], [1, 3], [0, 3]],
          shortestSteps: 6,
        },
      },
    ],
  },

  {
    id: 'RSN-PTH-003',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-path',
    templateId: 'TPL-RSN-PTH-2',
    ageGroup: '6-8',
    title: 'Ghé lấy chìa khóa rồi mới mở cửa',
    thinkingGoal: 'Lập kế hoạch 2 chặng: phải hoàn thành mục tiêu trung gian trước khi đến đích.',
    difficulty: 2,
    question: 'Cửa bị khóa! Con hãy dẫn bạn nhỏ ghé qua ô CHÌA KHÓA trước rồi mới đi đến ô ĐÍCH nhé!',
    rephrasePrompt: 'Chia đường làm 2 đoạn: đoạn 1 tới lấy chìa khóa, đoạn 2 từ chìa khóa đi tới cửa.',
    whyPrompt: 'Nếu quên lấy chìa khóa mà đi thẳng tới cửa thì sao?',
    challengePrompt: 'Thử đếm tổng số bước đi của cả 2 chặng!',
    displayData: {
      grid: {
        rows: 4,
        cols: 4,
        start: [0, 0],
        goal: [3, 3],
        waypoint: [2, 0],
        startLabel: 'Bé',
        waypointLabel: 'Chìa',
        goalLabel: 'Cửa',
        walls: [[1, 1], [1, 2], [3, 1]],
        maxSteps: 12,
      },
    },
    answer: {
      path: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [2, 3], [3, 3]],
      shortestSteps: 6,
    },
    acceptableAlternatives: [],
    explanation: 'Đi thẳng xuống để lấy chìa khóa ở [2,0] trước (2 bước), rồi rẽ ngang qua hàng 2 tới cột phải và bước xuống Cửa [3,3] (tổng 6 bước).',
    hints: [
      { level: 1, text: 'Bước đầu tiên: tìm xem chiếc Chìa khóa nằm ở đâu trên bản đồ.' },
      { level: 2, text: 'Đi thẳng xuống 2 ô sẽ nhặt được Chìa khóa.' },
      { level: 3, text: 'Có Chìa rồi thì rẽ phải đi ngang qua dưới hàng rào tới Cửa!' },
    ],
    parentGuide: {
      setup: 'Giúp con tập thói quen "chia việc lớn thành 2 bước nhỏ rõ ràng".',
      householdTip: 'Chơi thật trong phòng: muốn lấy snack ở bàn phải đi lấy chiếc đĩa ở bếp trước.',
      avoid: 'Đừng quên nhắc con kiểm tra xem đường đi đã chạm qua ô Chìa khóa chưa.',
    },
    householdActivity: 'Lập kế hoạch 3 bước buổi sáng: đánh răng → thay đồ → mang giày.',
    extensionQuestions: [
      'Trong cuộc sống có việc gì phải làm bước 1 xong mới làm bước 2 được?',
      'Còn đường nào đi qua Chìa khóa mà cũng tốn đúng 6 bước không?',
    ],
    observationCriteria: [
      'Trẻ lập kế hoạch đầy đủ cả 2 chặng (trạm giữa → đích cuối).',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['2-chang', 'lap-ke-hoach', 'chia-khoa'],
    variants: [
      {
        id: 'RSN-PTH-003-V1',
        label: 'Biến thể Hái hoa tặng mẹ',
        contextNote: 'Chìa khóa dời lên góc trên phải [0,3].',
        displayData: {
          grid: {
            rows: 4, cols: 4, start: [0, 0], goal: [3, 3], waypoint: [0, 3],
            startLabel: 'Bé', waypointLabel: 'Hoa', goalLabel: 'Mẹ',
            walls: [[1, 1], [2, 1], [2, 2]], maxSteps: 12,
          },
        },
        answer: {
          path: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 3]],
          shortestSteps: 6,
        },
      },
      {
        id: 'RSN-PTH-003-V2',
        label: 'Biến thể Mua sữa trên đường về',
        contextNote: 'Trạm trung gian ở giữa bản đồ [1,2].',
        displayData: {
          grid: {
            rows: 4, cols: 4, start: [0, 0], goal: [3, 0], waypoint: [1, 2],
            startLabel: 'Bé', waypointLabel: 'Sữa', goalLabel: 'Nhà',
            walls: [[1, 0], [2, 2]], maxSteps: 12,
          },
        },
        answer: {
          path: [[0, 0], [0, 1], [0, 2], [1, 2], [1, 1], [2, 1], [3, 1], [3, 0]],
          shortestSteps: 7,
        },
      },
    ],
  },

  {
    id: 'RSN-PTH-004',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-path',
    templateId: 'TPL-RSN-PTH-2',
    ageGroup: '6-8',
    title: 'Đường ngắn nhất không quá 6 bước',
    thinkingGoal: 'So sánh nhiều đường khả thi để tối ưu số bước đi trong giới hạn.',
    difficulty: 3,
    question: 'Chú Ong chỉ còn đủ sức bay tối đa 6 bước! Hãy tìm đường ngắn nhất về tổ!',
    rephrasePrompt: 'Con đừng đi vòng lên trên xa quá — chọn đường nào đi thẳng tiến dần về đích nhé!',
    whyPrompt: 'Nếu đi ngược lên hoặc sang trái 1 bước thì tốn thêm mấy bước?',
    challengePrompt: 'Thử đếm xem có mấy đường khác nhau mà đều ngắn đúng 6 bước!',
    displayData: {
      grid: {
        rows: 4,
        cols: 4,
        start: [0, 0],
        goal: [3, 3],
        startLabel: 'Ong',
        goalLabel: 'Tổ',
        walls: [[1, 2], [2, 1]],
        maxSteps: 6,
      },
    },
    answer: {
      path: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 3]],
      shortestSteps: 6,
    },
    acceptableAlternatives: [
      { answer: 'Đi viền trên: phải 3, xuống 3 (6 bước)', reason: 'Cả hai đường viền ngoài đều tối ưu 6 bước.' },
      { answer: 'Đi viền trái: xuống 3, phải 3 (6 bước)', reason: 'Đường rất rõ ràng và dễ nhớ!' },
    ],
    explanation: 'Từ [0,0] đến [3,3] luôn cần ít nhất 3 bước sang phải và 3 bước xuống dưới = 6 bước. Chỉ cần không đi ngược lại là đạt tối ưu!',
    hints: [
      { level: 1, text: 'Nếu mỗi bước đều tiến về phía Tổ (phải hoặc xuống) thì sẽ không bị thừa bước.' },
      { level: 2, text: 'Nhìn hai đường đi sát mép ngoài của bản đồ xem có vướng tường không.' },
      { level: 3, text: 'Đi phải 3 ô rồi xuống 3 ô = đúng 6 bước!' },
    ],
    parentGuide: {
      setup: 'Giúp con khám phá quy tắc rất hay: đi đúng hướng 3 phải + 3 xuống luôn bằng 6 bước!',
      householdTip: 'Đếm số viên gạch lát nền từ phòng khách sang bếp theo 2 cách đi khác nhau.',
      avoid: 'Đừng dừng lại ở 1 đường — hỏi con tìm thêm 1 đường ngắn 6 bước khác.',
    },
    householdActivity: 'Thử đi bộ từ cửa phòng đến bàn học bằng 2 lộ trình khác nhau và đếm số bước mỗi cách.',
    extensionQuestions: [
      'Đi vòng 1 ô sang trái thì có cần bù thêm 1 ô sang phải không?',
      'Vì sao ở giữa có 2 vật cản nhưng đường ngoài cùng vẫn ngắn đúng 6 bước?',
    ],
    observationCriteria: [
      'Trẻ hiểu nguyên tắc không đi lùi để tối ưu số bước.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['toi-uu', 'gioi-han-buoc', 'thu-thach'],
    variants: [
      {
        id: 'RSN-PTH-004-V1',
        label: 'Biến thể Giới hạn 6 bước khác tường',
        contextNote: 'Chặn góc trên phải buộc đi vòng qua giữa hoặc dưới.',
        displayData: {
          grid: {
            rows: 4, cols: 4, start: [0, 0], goal: [3, 3],
            startLabel: 'Ong', goalLabel: 'Tổ',
            walls: [[0, 3], [2, 2]], maxSteps: 6,
          },
        },
        answer: {
          path: [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3]],
          shortestSteps: 6,
        },
      },
      {
        id: 'RSN-PTH-004-V2',
        label: 'Biến thể Lưới 4×5',
        contextNote: 'Rộng hơn 1 cột (tối ưu 7 bước).',
        displayData: {
          grid: {
            rows: 4, cols: 5, start: [0, 0], goal: [3, 4],
            startLabel: 'Cá', goalLabel: 'Biển',
            walls: [[1, 1], [1, 2], [2, 3]], maxSteps: 7,
          },
        },
        answer: {
          path: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 4], [2, 4], [3, 4]],
          shortestSteps: 7,
        },
      },
    ],
  },

  {
    id: 'RSN-PTH-005',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-path',
    templateId: 'TPL-RSN-PTH-2',
    ageGroup: '6-8',
    title: 'Đặt thứ tự chuẩn bị đi dã ngoại',
    thinkingGoal: 'Lập kế hoạch đúng trình tự thời gian (việc gì phải làm trước việc gì).',
    difficulty: 2,
    question: 'Trước khi đi học bằng xe đạp, con chọn hành trình đúng thứ tự từ sáng tới lúc xuất phát!',
    rephrasePrompt: 'Con tưởng tượng buổi sáng bước từ nhà ra ngõ: bước nào làm trước, bước nào làm sau?',
    whyPrompt: 'Nếu đảo ngược "đội mũ" và "đi xe", hoặc "mở cửa" và "dắt xe" thì sao?',
    challengePrompt: 'Tối nay trước khi đi ngủ, con thử tự sắp xếp 4 việc cần làm đúng thứ tự nhé!',
    displayData: {
      grid: {
        rows: 3,
        cols: 4,
        start: [0, 0],
        goal: [2, 3],
        waypoint: [1, 2],
        startLabel: 'Nhà',
        waypointLabel: 'Nón',
        goalLabel: 'Trường',
        walls: [[0, 2], [1, 0], [2, 1]],
        maxSteps: 9,
      },
    },
    answer: {
      path: [[0, 0], [0, 1], [1, 1], [1, 2], [1, 3], [2, 3]],
      shortestSteps: 5,
    },
    acceptableAlternatives: [],
    explanation: 'Con cần đi ngang qua lấy Nón bảo hiểm ở [1,2] trước khi chạy tới Trường ở [2,3]. Tổng cộng 5 bước gọn gàng!',
    hints: [
      { level: 1, text: 'Trước khi đi tới Trường, con nhớ ghé lấy chiếc Nón nhé.' },
      { level: 2, text: 'Ở hàng trên có ô tường chặn ở [0,2], nên phải rẽ xuống ở [0,1].' },
      { level: 3, text: 'Từ [1,1] rẽ phải nhặt Nón ở [1,2], rồi tiếp sang phải và xuống đích!' },
    ],
    parentGuide: {
      setup: 'Gắn kỹ năng lập kế hoạch trên bản đồ với thói quen an toàn hàng ngày.',
      householdTip: 'Mỗi khi ra ngoài, hỏi con: "Mình cần làm 3 việc gì theo thứ tự trước khi mở cửa?".',
      avoid: 'Đừng nhầm hướng — cứ cùng con chỉ tay từ Nhà → Nón → Trường.',
    },
    householdActivity: 'Con tự lên danh sách 3 bước chuẩn bị đồ đi học trước khi đi ngủ.',
    extensionQuestions: [
      'Còn việc nào phải làm ở bước trung gian nữa nếu trời mưa?',
      'Lập kế hoạch trước giúp buổi sáng của mình bớt vội hơn thế nào?',
    ],
    observationCriteria: [
      'Trẻ giải thích được vì sao phải hoàn thành bước trung gian trước.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['an-toan', 'ke-hoach', '2-chang'],
    variants: [
      {
        id: 'RSN-PTH-005-V1',
        label: 'Biến thể Mang bình nước trước khi ra sân',
        contextNote: 'Ghép lộ trình qua bình nước rồi ra công viên.',
        displayData: {
          grid: {
            rows: 3, cols: 4, start: [0, 0], goal: [2, 3], waypoint: [2, 1],
            startLabel: 'Bé', waypointLabel: 'Nước', goalLabel: 'Sân',
            walls: [[0, 1], [1, 2]], maxSteps: 9,
          },
        },
        answer: {
          path: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [2, 3]],
          shortestSteps: 5,
        },
      },
      {
        id: 'RSN-PTH-005-V2',
        label: 'Biến thể Rửa tay trước khi ăn',
        contextNote: 'Đi từ Sân → Bồn rửa → Bàn ăn.',
        displayData: {
          grid: {
            rows: 3, cols: 4, start: [2, 0], goal: [0, 3], waypoint: [0, 1],
            startLabel: 'Sân', waypointLabel: 'Rửa', goalLabel: 'Bàn',
            walls: [[1, 0], [1, 2]], maxSteps: 9,
          },
        },
        answer: {
          path: [[2, 0], [2, 1], [1, 1], [0, 1], [0, 2], [0, 3]],
          shortestSteps: 5,
        },
      },
    ],
  },

  // =========================================================================
  // 15. rsn-choice — Chọn phương án phù hợp (5 bài)
  // =========================================================================
  {
    id: 'RSN-CHC-001',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-choice',
    templateId: 'TPL-RSN-CHC-1',
    ageGroup: '6-8',
    title: 'Làm đổ nước ra sàn nhà',
    thinkingGoal: 'Cân nhắc hậu quả và chọn phương án xử lý an toàn, có trách nhiệm.',
    difficulty: 1,
    question: 'Con vô tình làm đổ một cốc nước đầy ra sàn gạch ngay lối đi. Con chọn cách nào phù hợp nhất?',
    rephrasePrompt: 'Thử nghĩ xem mỗi cách sẽ khiến chuyện gì xảy ra tiếp theo nhé!',
    whyPrompt: 'Nếu cứ bỏ đi luôn thì người khác bước qua có thể bị sao?',
    challengePrompt: 'Nếu chỗ đó gần ổ điện hoặc là nước nóng thì con cần làm gì KHÁC đi?',
    displayData: {
      scenario: 'Một cốc nước lọc vừa đổ loang ra giữa sàn nhà trơn bóng.',
      options: [
        opt('A', 'Chạy đi chơi chỗ khác luôn cho đỡ bị mắng', 'Bỏ mặc chỗ trơn'),
        opt('B', 'Lấy khăn lau sạch ngay hoặc báo ba mẹ phụ lau', 'An toàn và có trách nhiệm'),
        opt('C', 'Lấy tờ vở sạch đang dùng để thấm hết nước', 'Hỏng tập vở'),
      ],
    },
    answer: { optionId: 'B' },
    acceptableAlternatives: [],
    explanation: 'Nước trên sàn gạch rất trơn, dễ gây trượt ngã. Lấy khăn lau sạch (hoặc báo người lớn phụ) là cách an toàn nhất.',
    hints: [
      { level: 1, text: 'Nếu bỏ mặc vũng nước ở lối đi, người nhà đi qua có nguy cơ gì?' },
      { level: 2, text: 'Đồ dùng nào phù hợp để thấm nước mà không bị hỏng?' },
      { level: 3, text: 'Chọn cách giữ an toàn cho mọi người và không làm hỏng đồ dùng.' },
    ],
    parentGuide: {
      setup: 'Không phán xét con — hãy cùng con nói ra điều gì sẽ xảy ra ở cả 3 phương án.',
      householdTip: 'Chỉ sẵn vị trí khăn lau bếp để khi sự cố thật xảy ra, con biết tự chủ động xử lý.',
      avoid: 'Đừng biến câu hỏi thành bài giảng đạo đức; tập trung vào logic nhân–quả.',
    },
    householdActivity: 'Thảo luận nhẹ nhàng 1 tình huống nhỏ tương tự từng xảy ra ở nhà và cách cả nhà đã xử lý.',
    extensionQuestions: [
      'Nếu đó là nước canh nóng hổi chứ không phải nước lọc thì con có tự lau ngay không?',
      'Nếu làm vỡ cái cốc thủy tinh thì việc ĐẦU TIÊN cần làm là gì?',
    ],
    observationCriteria: [
      'Trẻ giải thích được hệ quả của ít nhất 2 phương án.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['an-toan', 'trach-nhiem', 'tinh-huong'],
    variants: [
      {
        id: 'RSN-CHC-001-V1',
        label: 'Biến thể Đánh rơi vỏ chuối',
        contextNote: 'Xử lý rác tránh trơn trượt.',
        displayData: {
          scenario: 'Con làm rơi miếng vỏ chuối giữa hành lang.',
          options: [
            opt('A', 'Nhặt bỏ ngay vào thùng rác', 'Giữ lối đi an toàn'),
            opt('B', 'Đá nhẹ sang sát tường', 'Vẫn dễ trượt ngã'),
            opt('C', 'Mặc kệ vì lát nữa có người quét', 'Nguy hiểm cho người đi sau'),
          ],
        },
        answer: { optionId: 'A' },
      },
      {
        id: 'RSN-CHC-001-V2',
        label: 'Biến thể Thấy nước gần ổ điện',
        contextNote: 'Ưu tiên gọi người lớn để an toàn điện.',
        displayData: {
          scenario: 'Có vũng nước chảy ngay sát ổ cắm điện dưới đất.',
          options: [
            opt('A', 'Đứng tránh xa và gọi người lớn ngay lập tức', 'An toàn điện'),
            opt('B', 'Tự cầm khăn ướt lau ngay chỗ ổ cắm', 'Rất nguy hiểm'),
            opt('C', 'Lấy dép giẫm vào vũng nước', 'Nguy hiểm'),
          ],
        },
        answer: { optionId: 'A' },
      },
    ],
  },

  {
    id: 'RSN-CHC-002',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-choice',
    templateId: 'TPL-RSN-CHC-2',
    ageGroup: '6-8',
    title: 'Quên mang áo mưa khi trời sắp đổ mưa',
    thinkingGoal: 'Đưa ra quyết định hợp lý dựa trên tình hình thực tế trước mắt.',
    difficulty: 1,
    question: 'Còn 10 phút nữa tan học về thì mây đen kéo tới ầm ầm. Mình nên ưu tiên chọn cách nào?',
    rephrasePrompt: 'Con xét xem cách nào giúp mình không bị ướt và về nhà an toàn nhất?',
    whyPrompt: 'Vì sao chạy thật nhanh dưới trời mưa to lại chưa phải cách tốt?',
    challengePrompt: 'Lần tới trước khi đi học, mình kiểm tra gì để khỏi gặp tình huống này?',
    displayData: {
      scenario: 'Bầu trời tối sầm, sắp mưa rào lớn ngay giờ tan trường mà con quên áo mưa.',
      options: [
        opt('A', 'Chạy ù ra ngoài thật nhanh cho kịp trước khi ướt', 'Dễ trượt ngã & mắc mưa'),
        opt('B', 'Ở trong sảnh có mái che chờ ba mẹ hoặc trú mưa xong', 'An toàn, khô ráo'),
        opt('C', 'Ra đứng trú dưới gốc cây to ngoài sân', 'Nguy hiểm khi có sấm sét'),
      ],
    },
    answer: { optionId: 'B' },
    acceptableAlternatives: [],
    explanation: 'Trú dưới mái che trong sảnh trường và chờ ba mẹ đón hoặc tạnh mưa là an toàn nhất (không bao giờ trú dưới gốc cây to khi giông sét).',
    hints: [
      { level: 1, text: 'Nếu đang đứng trên đường mà trời đổ mưa rào thì có kịp chạy không?' },
      { level: 2, text: 'Khi có sấm sét, đứng dưới gốc cây to có an toàn không?' },
      { level: 3, text: 'Chỗ nào vừa khô ráo vừa an toàn để chờ người lớn?' },
    ],
    parentGuide: {
      setup: 'Trò chơi cực hữu ích để dạy kỹ năng an toàn tự nhiên qua suy luận.',
      householdTip: 'Chơi khi nghe tiếng mưa hoặc xem dự báo thời tiết cùng con.',
      avoid: 'Đừng quên hỏi con vì sao phương án C nguy hiểm.',
    },
    householdActivity: 'Thống nhất với con "điểm hẹn an toàn" khi trời mưa lúc tan học.',
    extensionQuestions: [
      'Nếu bạn học cùng có áo mưa rộng thì mình còn có thêm cách nào nữa?',
      'Buổi sáng chuẩn bị đi học có thể làm gì để không quên áo mưa?',
    ],
    observationCriteria: [
      'Trẻ biết đánh giá rủi ro của việc chạy vội và trú dưới gốc cây.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['an-toan', 'thoi-tiet', 'uu-tien'],
    variants: [
      {
        id: 'RSN-CHC-002-V1',
        label: 'Biến thể Quên mang bình nước đi chơi xa',
        contextNote: 'Chọn giải pháp thực tế khi thiếu đồ dùng.',
        displayData: {
          scenario: 'Sắp đi công viên nắng nóng mà con phát hiện chưa bỏ bình nước vào cặp.',
          options: [
            opt('A', 'Lấy nước bỏ thêm vào cặp ngay trước khi bước ra cửa', 'Chủ động giải quyết'),
            opt('B', 'Thôi kệ, khát thì nhịn cả buổi', 'Không tốt cho sức khỏe'),
            opt('C', 'Mang 3 món đồ chơi nặng nhưng bỏ qua nước', 'Chọn sai ưu tiên'),
          ],
        },
        answer: { optionId: 'A' },
      },
      {
        id: 'RSN-CHC-002-V2',
        label: 'Biến thể Đói bụng sát giờ cơm',
        contextNote: 'Chọn ăn nhẹ hợp lý thay vì ăn quá nhiều đồ ngọt.',
        displayData: {
          scenario: 'Còn 15 phút nữa là cả nhà ăn cơm tối nhưng con hơi đói.',
          options: [
            opt('A', 'Ăn luôn 1 gói bánh lớn đầy kem', 'Sẽ no mất bữa tối'),
            opt('B', 'Uống một ít nước lọc hoặc ăn 1 miếng táo nhỏ', 'Đỡ đói mà vẫn ngon bữa tối'),
            opt('C', 'Khóc ầm lên đòi ăn ngay', 'Không giải quyết được gì'),
          ],
        },
        answer: { optionId: 'B' },
      },
    ],
  },

  {
    id: 'RSN-CHC-003',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-choice',
    templateId: 'TPL-RSN-CHC-2',
    ageGroup: '6-8',
    title: 'Chọn món quà hợp với bạn nhỏ',
    thinkingGoal: 'Dựa vào thông tin sở thích và điều kiện để chọn phương án phù hợp nhất.',
    difficulty: 2,
    question: 'Sinh nhật em Bi (3 tuổi). Con nên chọn món quà nào phù hợp nhất với thông tin về em?',
    rephrasePrompt: 'Con đọc kỹ 2 điều về em Bi: 3 tuổi + thích nghe kể chuyện động vật.',
    whyPrompt: 'Vì sao bộ xếp hình 1000 mảnh siêu nhỏ chưa hợp với em Bi lúc này?',
    challengePrompt: 'Nếu mua quà cho chính ba hoặc mẹ, con sẽ chọn dựa trên thông tin gì?',
    displayData: {
      scenario: 'Em Bi mới 3 tuổi, rất thích hình con vật và chưa biết tự đọc chữ.',
      options: [
        opt('A', 'Bộ xếp hình 1000 mảnh rất nhỏ', 'Quá khó và dễ nuốt nhầm'),
        opt('B', 'Quyển sách tranh to nhiều hình động vật màu sắc', 'Hợp tuổi và đúng sở thích'),
        opt('C', 'Truyện chữ dày 300 trang không có tranh', 'Em chưa đọc được'),
      ],
    },
    answer: { optionId: 'B' },
    acceptableAlternatives: [],
    explanation: 'Em Bi 3 tuổi chưa đọc chữ được và có thể gặp nguy hiểm với mảnh nhỏ; sách tranh to nhiều hình con vật vừa an toàn vừa đúng sở thích!',
    hints: [
      { level: 1, text: 'Em bé 3 tuổi có tự đọc được sách nhiều chữ không?' },
      { level: 2, text: 'Mảnh xếp hình bé tí xíu có an toàn với em nhỏ không?' },
      { level: 3, text: 'Món nào vừa an toàn, vừa hợp với sở thích hình con vật?' },
    ],
    parentGuide: {
      setup: 'Giúp con luyện thói quen "nghĩ từ góc nhìn của người nhận" thay vì chỉ chọn thứ mình thích.',
      householdTip: 'Trước dịp sinh nhật người thân, cho con tự suy luận chọn quà/làm thiệp phù hợp.',
      avoid: 'Đừng quên hỏi con "nếu con là người tặng cho chính mình thì chọn khác đi đúng không?".',
    },
    householdActivity: 'Thử đóng vai "người tư vấn quà tặng" cho 2 người trong gia đình.',
    extensionQuestions: [
      'Một món quà tự tay con vẽ tặng có ý nghĩa thế nào?',
      'Khi em Bi lên 9 tuổi rồi thì lựa chọn có đổi khác không?',
    ],
    observationCriteria: [
      'Trẻ dựa vào cả độ tuổi lẫn sở thích của người khác để lựa chọn.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['goc-nhin', 'uu-tien', 'doi-song'],
    variants: [
      {
        id: 'RSN-CHC-003-V1',
        label: 'Biến thể Chọn chỗ đọc sách',
        contextNote: 'Đủ sáng và yên tĩnh.',
        displayData: {
          scenario: 'Con muốn ngồi đọc truyện tranh 20 phút.',
          options: [
            opt('A', 'Góc ghế gần cửa sổ thoáng và đủ ánh sáng', 'Sáng và dễ tập trung'),
            opt('B', 'Dưới gầm bàn tối om', 'Hại mắt'),
            opt('C', 'Ngay trước ti vi đang mở to', 'Ồn, khó đọc'),
          ],
        },
        answer: { optionId: 'A' },
      },
      {
        id: 'RSN-CHC-003-V2',
        label: 'Biến thể Chọn giày đi chạy bộ',
        contextNote: 'Chọn đồ phù hợp hoạt động.',
        displayData: {
          scenario: 'Sáng cuối tuần cả nhà đi bộ dài ở công viên.',
          options: [
            opt('A', 'Giày thể thao mềm, vừa chân', 'Thoải mái, bám đất'),
            opt('B', 'Ủng đi mưa nặng và cứng', 'Bí chân, khó chạy'),
            opt('C', 'Dép rộng hơn chân rất nhiều', 'Dễ tuột và vấp ngã'),
          ],
        },
        answer: { optionId: 'A' },
      },
    ],
  },

  {
    id: 'RSN-CHC-004',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-choice',
    templateId: 'TPL-RSN-CHC-2',
    ageGroup: '6-8',
    title: 'Chia 1 miếng bánh cuối cùng cho 2 bạn',
    thinkingGoal: 'Cân nhắc sự công bằng và tìm phương án hợp lý cho tình huống xã hội.',
    difficulty: 2,
    question: 'Còn đúng 1 chiếc bánh quy cuối cùng nhưng cả hai anh em đều thèm ăn. Cách nào hợp lý và công bằng nhất?',
    rephrasePrompt: 'Con đặt mình vào cả hai bạn xem cách nào khiến cả hai đều vui vẻ!',
    whyPrompt: 'Nếu 1 bạn lấy hết rồi ăn nhanh thì bạn kia cảm thấy thế nào?',
    challengePrompt: 'Nếu có tận 3 bạn thì con sẽ chia chiếc bánh như thế nào?',
    displayData: {
      scenario: 'Chỉ còn 1 chiếc bánh quy ngon nhất trên đĩa và cả hai anh em đều muốn ăn.',
      options: [
        opt('A', 'Ai chạy nhanh hơn thì lấy ăn hết', 'Một người buồn'),
        opt('B', 'Cắt đôi chia đều 2 phần bằng nhau (hoặc 1 bạn cắt, 1 bạn chọn trước)', 'Công bằng nhất!'),
        opt('C', 'Cãi nhau cho tới khi chiếc bánh bị bóp vụn', 'Chẳng ai ăn được ngon'),
      ],
    },
    answer: { optionId: 'B' },
    acceptableAlternatives: [],
    explanation: 'Chia đôi công bằng — nhất là quy tắc "1 bạn chia, 1 bạn chọn trước" — giúp cả hai đều được ăn và cảm thấy công bằng!',
    hints: [
      { level: 1, text: 'Có cách nào để cả hai đều được ăn chiếc bánh không?' },
      { level: 2, text: 'Một cái bánh có thể làm gì thành 2 phần?' },
      { level: 3, text: 'Mẹo hay: bạn chia luôn cố gắng chia thật đều vì bạn kia được chọn miếng trước!' },
    ],
    parentGuide: {
      setup: 'Kể cho con nghe mẹo "một người chia, một người chọn" — trẻ 6–8 tuổi cực thích quy tắc thông minh này!',
      householdTip: 'Áp dụng thật khi chia trái cây hoặc bánh ở nhà.',
      avoid: 'Đừng quên hỏi con vì sao cách "bạn chia không được chọn trước" lại rất công bằng.',
    },
    householdActivity: 'Thử nghiệm thật: cắt 1 quả táo hoặc chiếc bánh nhỏ theo luật "con chia, mẹ chọn trước".',
    extensionQuestions: [
      'Còn cách nào nữa ngoài chia đôi (ví dụ hôm nay nhường nhau)?',
      'Vì sao quy tắc "người chia để người kia chọn trước" lại tránh được việc chia lệch?',
    ],
    observationCriteria: [
      'Trẻ nghĩ tới cảm xúc và quyền lợi của cả hai bên khi chọn phương án.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['cong-bang', 'xa-hoi', 'giai-quyet'],
    variants: [
      {
        id: 'RSN-CHC-004-V1',
        label: 'Biến thể Chỉ có 1 xích đu',
        contextNote: 'Chia sẻ thời gian bằng luân phiên.',
        displayData: {
          scenario: 'Hai bạn nhỏ đều muốn chơi chiếc xích đu duy nhất trong công viên.',
          options: [
            opt('A', 'Cãi nhau xem ai đến trước', 'Mất vui'),
            opt('B', 'Thay phiên nhau mỗi bạn chơi 5 phút hoặc đếm 20 lần đẩy', 'Công bằng'),
            opt('C', 'Một bạn ngồi lì không xuống nữa', 'Không công bằng'),
          ],
        },
        answer: { optionId: 'B' },
      },
      {
        id: 'RSN-CHC-004-V2',
        label: 'Biến thể Hai bạn muốn vẽ 2 chủ đề khác nhau',
        contextNote: 'Tìm giải pháp dung hòa ý tưởng.',
        displayData: {
          scenario: 'Chỉ có 1 tờ giấy lớn, bạn A muốn vẽ biển, bạn B muốn vẽ rừng.',
          options: [
            opt('A', 'Chia giấy làm 2 phần hoặc vẽ khu rừng nằm sát bờ biển!', 'Sáng tạo & hợp tác'),
            opt('B', 'Xé đôi tờ giấy trong lúc giận dỗi', 'Hỏng giấy'),
            opt('C', 'Không ai vẽ nữa', 'Cả hai đều chán'),
          ],
        },
        answer: { optionId: 'A' },
      },
    ],
  },

  {
    id: 'RSN-CHC-005',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-choice',
    templateId: 'TPL-RSN-CHC-2',
    ageGroup: '6-8',
    title: 'Đồ chơi bị kẹt và đang muốn bỏ cuộc',
    thinkingGoal: 'Chọn cách giải quyết bình tĩnh, có tính suy luận khi gặp trục trặc nhỏ.',
    difficulty: 3,
    question: 'Con lắp một chiếc xe xếp hình nhưng 2 miếng bị kẹt chặt không rút ra được. Cách nào giúp giải quyết tốt nhất?',
    rephrasePrompt: 'Con xét xem cách nào giúp tháo ra được mà KHÔNG làm gãy đồ chơi hay đau tay!',
    whyPrompt: 'Cố bẻ mạnh hoặc dùng răng cắn có thể gây ra chuyện gì?',
    challengePrompt: 'Còn cách nào khác khi con gặp một bài khó tương tự?',
    displayData: {
      scenario: 'Hai miếng xếp hình nhựa mỏng dính chặt vào nhau không gỡ được bằng đầu ngón tay.',
      options: [
        opt('A', 'Dùng răng cắn mạnh để kéo ra', 'Hỏng răng & nuốt nhầm nhựa'),
        opt('B', 'Tạm dừng, xoay lắc nhẹ từng cạnh hoặc nhờ người lớn dùng dụng cụ tháo', 'An toàn & hiệu quả'),
        opt('C', 'Ném mạnh xuống sàn cho tự bung ra', 'Dễ vỡ đồ chơi'),
      ],
    },
    answer: { optionId: 'B' },
    acceptableAlternatives: [],
    explanation: 'Giữ bình tĩnh, thử cách khéo léo hơn (lắc nhẹ từng góc) hoặc nhờ hỗ trợ đúng dụng cụ giúp giữ an toàn cho cả người lẫn đồ vật.',
    hints: [
      { level: 1, text: 'Nếu dùng răng hoặc ném xuống sàn thì có an toàn không?' },
      { level: 2, text: 'Khi một việc khó chưa ra ngay, tạm dừng 1 chút có giúp nghĩ tốt hơn không?' },
      { level: 3, text: 'Chọn cách bảo vệ cả con lẫn bộ đồ chơi!' },
    ],
    parentGuide: {
      setup: 'Chủ động kết nối với cảm xúc thực: lúc bực mình ai cũng muốn vứt hoặc dùng sức mạnh.',
      householdTip: 'Nhắc lại bài học này mỗi khi con bị kẹt dây kéo, nút thắt hoặc lắp sai Lego.',
      avoid: 'Tránh phán xét "sao con nóng tính thế" — hãy nói "mình thử cách khéo hơn nhé!".',
    },
    householdActivity: 'Thực hành tháo một nút thắt nhẹ bằng cách bình tĩnh nới lỏng từng đầu dây.',
    extensionQuestions: [
      'Còn mẹo nào gỡ miếng Lego dính chặt an toàn nữa không?',
      'Cảm giác bực bội giúp ích hay làm khó mình khi gỡ đồ bị kẹt?',
    ],
    observationCriteria: [
      'Trẻ phân biệt được cách "dùng sức mạnh/bốc đồng" và cách "bình tĩnh suy xét".',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['binh-tinh', 'an-toan', 'giai-quyet'],
    variants: [
      {
        id: 'RSN-CHC-005-V1',
        label: 'Biến thể Dây giày bị thắt nút rối',
        contextNote: 'Áp dụng cùng cách suy nghĩ bình tĩnh.',
        displayData: {
          scenario: 'Dây giày bị thắt thành nút nhỏ chặt khi sắp đi học.',
          options: [
            opt('A', 'Càng kéo mạnh 2 đầu dây càng tốt', 'Nút càng siết chặt hơn!'),
            opt('B', 'Bình tĩnh nới lỏng từng vòng nhỏ ở giữa nút (hoặc nhờ ba mẹ)', 'Gỡ ra dễ dàng'),
            opt('C', 'Lấy kéo cắt đứt luôn dây giày', 'Hỏng đôi giày'),
          ],
        },
        answer: { optionId: 'B' },
      },
      {
        id: 'RSN-CHC-005-V2',
        label: 'Biến thể Giải bài khó chưa ra',
        contextNote: 'Liên hệ ngay việc học và chơi tư duy.',
        displayData: {
          scenario: 'Con nghĩ mãi một câu đố khó chưa ra đáp án.',
          options: [
            opt('A', 'Nghỉ một chút, đọc lại gợi ý hoặc nhờ ba mẹ gợi mở từng bước', 'Giữ hứng thú & tự hiểu'),
            opt('B', 'Bấm đại liên tục cho xong', 'Không hiểu bài'),
            opt('C', 'Đóng máy và nghĩ mình không làm được đâu', 'Mất cơ hội khám phá'),
          ],
        },
        answer: { optionId: 'A' },
      },
    ],
  },

  // =========================================================================
  // 16. rsn-predict — Dự đoán điều xảy ra (5 bài)
  // =========================================================================
  {
    id: 'RSN-PRD-001',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-predict',
    templateId: 'TPL-RSN-PRD-1',
    ageGroup: '6-8',
    title: 'Viên đá lạnh để trên đĩa giữa trời nắng',
    thinkingGoal: 'Dự đoán kết quả tự nhiên dựa trên quan sát nhân – quả.',
    difficulty: 1,
    question: 'Con đặt 1 viên đá lạnh lên cái đĩa dưới nắng trưa. 15 phút sau quay lại, chuyện gì sẽ xảy ra?',
    rephrasePrompt: 'Trời nắng nóng sẽ làm viên đá lạnh giữ nguyên hay thay đổi?',
    whyPrompt: 'Cái gì đã làm viên đá biến thành nước?',
    challengePrompt: 'Thử đặt 1 viên đá nhỏ vào bát ngoài trời (hoặc trên bàn bếp) và hẹn 5 phút quay lại xem!',
    displayData: {
      cause: 'Đặt viên đá lạnh lên đĩa dưới nắng ấm trong 15 phút.',
      options: [
        opt('A', 'Viên đá sẽ cứng hơn và to hơn', ''),
        opt('B', 'Viên đá tan chảy dần thành vũng nước trên đĩa', ''),
        opt('C', 'Viên đá biến thành viên kẹo', ''),
      ],
    },
    answer: { optionId: 'B' },
    acceptableAlternatives: [],
    explanation: 'Nhiệt nóng từ nắng làm đá lạnh tan chảy thành nước lỏng.',
    hints: [
      { level: 1, text: 'Cây kem cầm ngoài trời nắng lâu thì bị sao?' },
      { level: 2, text: 'Đá lạnh cũng giống kem: gặp nóng sẽ mềm ra và chảy đi.' },
      { level: 3, text: 'Đá lạnh làm từ nước, tan ra sẽ trở về dạng nước!' },
    ],
    parentGuide: {
      setup: 'Nếu có đá ở tủ lạnh, làm ngay thí nghiệm 3 phút trên 1 cái đĩa nhỏ — con nhớ cực lâu!',
      householdTip: 'Hỏi thêm: "Để 1 viên trong bóng râm và 1 viên ngoài nắng, viên nào tan nhanh hơn?".',
      avoid: 'Đừng nói "nhiệt độ chuyển trạng thái" — cứ để con nói "đá gặp nóng thì tan thành nước".',
    },
    householdActivity: 'Thí nghiệm mini: so sánh tốc độ tan của 2 viên đá đặt ở nơi nắng và nơi mát.',
    extensionQuestions: [
      'Nếu muốn giữ viên đá không bị tan thì mình phải đặt nó ở đâu?',
      'Cái nước tan ra đó nếu bỏ lại vào ngăn đá thì có đông cứng lại không?',
    ],
    observationCriteria: [
      'Trẻ liên hệ được nguyên nhân (nóng) và kết quả (tan thành nước).',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['nhan-qua', 'khoa-hoc', 'co-ban'],
    variants: [
      {
        id: 'RSN-PRD-001-V1',
        label: 'Biến thể Khăn ướt phơi ngoài nắng',
        contextNote: 'Dự đoán quá trình khô dần.',
        displayData: {
          cause: 'Phơi một chiếc khăn tay ướt dưới trời nắng có gió suốt buổi trưa.',
          options: [
            opt('A', 'Chiếc khăn sẽ khô dần đi', ''),
            opt('B', 'Chiếc khăn càng ướt đẫm hơn', ''),
            opt('C', 'Chiếc khăn biến mất luôn', ''),
          ],
        },
        answer: { optionId: 'A' },
      },
      {
        id: 'RSN-PRD-001-V2',
        label: 'Biến thể Quên tưới cây nhiều ngày',
        contextNote: 'Liên hệ nhu cầu nước của cây.',
        displayData: {
          cause: 'Chậu cây nhỏ đặt ngoài ban công nhưng suốt 1 tuần không ai tưới nước và không có mưa.',
          options: [
            opt('A', 'Cây sẽ lớn vọt lên thật cao', ''),
            opt('B', 'Lá cây héo rũ dần và đất khô cứng', ''),
            opt('C', 'Cây nở đầy hoa ngay lập tức', ''),
          ],
        },
        answer: { optionId: 'B' },
      },
    ],
  },

  {
    id: 'RSN-PRD-002',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-predict',
    templateId: 'TPL-RSN-PRD-1',
    ageGroup: '6-8',
    title: 'Đổ đầy nước vào cốc có sẵn nhiều bi',
    thinkingGoal: 'Dự đoán hiện tượng dâng mực nước khi thả vật rắn vào chất lỏng.',
    difficulty: 2,
    question: 'Cốc nước đã đổ GẦN ĐẦY sát miệng. Nếu con thả thêm 5 viên bi to vào cốc, điều gì sẽ xảy ra?',
    rephrasePrompt: 'Viên bi rơi xuống đáy sẽ chiếm chỗ của nước. Nước bị đẩy đi đâu?',
    whyPrompt: 'Nếu muốn nước KHÔNG tràn ra ngoài thì trước khi thả bi mình cần làm gì?',
    challengePrompt: 'Thử nghiệm thật bằng 1 cái cốc nhỏ, ít nước và vài viên sỏi sạch hoặc thìa nhé!',
    displayData: {
      cause: 'Một cốc nước gần đầy sát miệng → thả thêm 5 viên bi thủy tinh to vào.',
      options: [
        opt('A', 'Mực nước hạ thấp xuống', ''),
        opt('B', 'Mực nước dâng lên và có thể tràn ra ngoài miệng cốc', ''),
        opt('C', 'Viên bi tan biến vào nước', ''),
      ],
    },
    answer: { optionId: 'B' },
    acceptableAlternatives: [],
    explanation: 'Viên bi không tan và chiếm một phần chỗ bên trong cốc nên đẩy nước dâng lên cao → tràn khỏi miệng cốc.',
    hints: [
      { level: 1, text: 'Con nhớ khi bước vào bồn nước đầy, mực nước trong bồn có thay đổi không?' },
      { level: 2, text: 'Viên bi nặng sẽ chìm xuống đáy và chiếm chỗ.' },
      { level: 3, text: 'Nước đang sát miệng cốc rồi — nếu bị đẩy lên nữa thì sẽ ra sao?' },
    ],
    parentGuide: {
      setup: 'Đây chính là câu chuyện ngụ ngôn "Con quạ thông minh" bản đời thực!',
      householdTip: 'Làm thử ngay ở bồn rửa tay với 1 ly nước và 4–5 viên sỏi/đồng xu sạch.',
      avoid: 'Đừng chỉ bảo đáp án — làm thí nghiệm 1 phút sẽ khiến con ồ lên thích thú.',
    },
    householdActivity: 'Thí nghiệm "Con quạ bỏ sỏi": đánh dấu mực nước bằng chun/băng dính rồi thả từng vật nặng vào xem.',
    extensionQuestions: [
      'Con nhớ chuyện "Con quạ thông minh" không? Chú quạ làm cách đó để làm gì?',
      'Thả 1 chiếc lá nhẹ nổi trên mặt nước có làm mực nước dâng nhiều như thả hòn đá không?',
    ],
    observationCriteria: [
      'Trẻ giải thích được "vật chiếm chỗ làm nước dâng lên".',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['thi-nghiem', 'du-doan', 'nhan-qua'],
    variants: [
      {
        id: 'RSN-PRD-002-V1',
        label: 'Biến thể Thả đường vào nước khuấy đều',
        contextNote: 'So sánh vật tan vs vật không tan.',
        displayData: {
          cause: 'Cho 1 thìa đường vào cốc nước ấm rồi khuấy đều 1 phút.',
          options: [
            opt('A', 'Đường tan dần vào nước và nước có vị ngọt', ''),
            opt('B', 'Đường biến thành hòn đá cứng', ''),
            opt('C', 'Nước tự nhiên bay mất hết', ''),
          ],
        },
        answer: { optionId: 'A' },
      },
      {
        id: 'RSN-PRD-002-V2',
        label: 'Biến thể Để tháp gỗ lệch tâm',
        contextNote: 'Dự đoán thăng bằng.',
        displayData: {
          cause: 'Xếp 5 quyển sách chồng lên nhau nhưng quyển trên cùng lại đẩy thò ra ngoài gần hết mép.',
          options: [
            opt('A', 'Quyển sách trên cùng dễ bị mất thăng bằng và rơi xuống', ''),
            opt('B', 'Cả chồng sách tự dính chặt như keo', ''),
            opt('C', 'Các quyển sách tự xê dịch vào giữa', ''),
          ],
        },
        answer: { optionId: 'A' },
      },
    ],
  },

  {
    id: 'RSN-PRD-003',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-predict',
    templateId: 'TPL-RSN-PRD-1',
    ageGroup: '6-8',
    title: 'Đặt đồ ngọt quên đậy nắp',
    thinkingGoal: 'Dự đoán hậu quả quen thuộc từ quan sát sinh hoạt gia đình.',
    difficulty: 1,
    question: 'Một đĩa bánh ngọt để quên trên bàn không đậy lồng bàn suốt buổi chiều. Chuyện gì dễ xảy ra nhất?',
    rephrasePrompt: 'Con nghĩ xem bạn nhỏ nào hay đánh hơi thấy đường và bánh ngọt rất nhanh?',
    whyPrompt: 'Cần làm gì ngay sau khi ăn xong bánh?',
    challengePrompt: 'Tối nay kiểm tra quanh bếp xem đồ ăn đã được đậy kín hết chưa nhé!',
    displayData: {
      cause: 'Để đĩa bánh quy ngọt hở trên bàn bếp suốt nhiều giờ.',
      options: [
        opt('A', 'Kiến dễ kéo tới bu quanh đĩa bánh', ''),
        opt('B', 'Đĩa bánh tự biến thành trái cây tươi', ''),
        opt('C', 'Bánh tự đóng hộp cất vào tủ lạnh', ''),
      ],
    },
    answer: { optionId: 'A' },
    acceptableAlternatives: [],
    explanation: 'Đồ ngọt để hở dễ thu hút kiến và làm bánh bị ỉu (mất giòn).',
    hints: [
      { level: 1, text: 'Con từng thấy con vật tí xíu nào bò thành hàng tới chỗ hạt đường chưa?' },
      { level: 2, text: 'Đậy nắp kín hoặc cất hộp giúp giữ bánh giòn và không bị côn trùng bu vào.' },
      { level: 3, text: 'Phương án nào nói đến kiến?' },
    ],
    parentGuide: {
      setup: 'Liên hệ ngay thói quen giữ vệ sinh thực phẩm ở nhà.',
      householdTip: 'Hỏi thêm: "Để bánh giòn ngoài không khí ẩm lâu thì bánh cũng thay đổi thế nào?".',
      avoid: 'Tránh hù dọa — chỉ nói sự thật tự nhiên.',
    },
    householdActivity: 'Cả nhà cùng rà soát góc bếp xem những hộp nào đã đậy kín nắp.',
    extensionQuestions: [
      'Ngoài kiến ra, còn điều gì làm bánh quy không còn ngon như lúc mới mở?',
      'Vì sao mình không nên vứt vụn bánh xuống gầm giường?',
    ],
    observationCriteria: [
      'Trẻ đoán đúng hậu quả và nêu được cách phòng tránh.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['doi-song', 've-sinh', 'du-doan'],
    variants: [
      {
        id: 'RSN-PRD-003-V1',
        label: 'Biến thể Quên tắt vòi nước',
        contextNote: 'Dự đoán nước tràn và lãng phí.',
        displayData: {
          cause: 'Mở vòi nước chảy vào chậu đầy rồi chạy đi xem hoạt hình quên khóa vòi.',
          options: [
            opt('A', 'Nước sẽ tràn lênh láng ra sàn và gây lãng phí', ''),
            opt('B', 'Vòi nước tự động biến mất', ''),
            opt('C', 'Chậu tự to ra để chứa thêm nước', ''),
          ],
        },
        answer: { optionId: 'A' },
      },
      {
        id: 'RSN-PRD-003-V2',
        label: 'Biến thể Đóng tủ lạnh không chặt',
        contextNote: 'Dự đoán đồ lạnh mất hơi lạnh.',
        displayData: {
          cause: 'Cửa tủ lạnh bị kênh một chút suốt cả đêm không đóng kín.',
          options: [
            opt('A', 'Hơi lạnh thoát ra ngoài, đồ ăn kém mát và tốn điện', ''),
            opt('B', 'Cửa tủ tự biến thành đá', ''),
            opt('C', 'Tủ lạnh trở nên mát gấp đôi', ''),
          ],
        },
        answer: { optionId: 'A' },
      },
    ],
  },

  {
    id: 'RSN-PRD-004',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-predict',
    templateId: 'TPL-RSN-PRD-2',
    ageGroup: '6-8',
    title: 'Thay đổi 1 mắt xích trong chuỗi 2 bước',
    thinkingGoal: 'Dự đoán chuỗi hệ quả 2 bước khi thay đổi một điều kiện ban đầu.',
    difficulty: 2,
    question: 'Mỗi sáng đồng hồ báo thức đổ chuông giúp mẹ dậy nấu ăn sáng. Nếu TỐI NAY hết pin đồng hồ thì sáng mai điều gì dễ xảy ra?',
    rephrasePrompt: 'Con nối tiếp 2 bước: Hết pin → Không reo chuông → rồi chuyện gì tiếp theo?',
    whyPrompt: 'Còn cách nào khác để không bị dậy muộn không?',
    challengePrompt: 'Thử nghĩ xem nếu trời cúp điện buổi tối thì những việc nào trong nhà bị ảnh hưởng?',
    displayData: {
      cause: 'Đồng hồ báo thức hết pin qua đêm (không đặt báo thức dự phòng khác).',
      options: [
        opt('A', 'Đồng hồ không reo, nên sáng mai có nguy cơ dậy trễ và vội bữa sáng', ''),
        opt('B', 'Đồng hồ tự sạc đầy pin lại vào lúc nửa đêm', ''),
        opt('C', 'Trời sẽ không sáng nữa', ''),
      ],
    },
    answer: { optionId: 'A' },
    acceptableAlternatives: [],
    explanation: 'Chuỗi nhân–quả: hết pin → không có chuông báo → dễ dậy muộn → cả nhà bị cập rập buổi sáng.',
    hints: [
      { level: 1, text: 'Hết pin thì sáng mai đồng hồ có kêu "reng reng" được không?' },
      { level: 2, text: 'Nếu không có tiếng chuông gọi dậy đúng giờ thì sao?' },
      { level: 3, text: 'Hệ quả hợp lý nhất là dễ ngủ quá giờ!' },
    ],
    parentGuide: {
      setup: 'Khuyến khích con nói thành câu "Nếu... thì... rồi nên..." để rèn suy luận chuỗi.',
      householdTip: 'Hỏi con thêm: "Thế tại sao ba mẹ hay đặt báo thức trên 2 thiết bị hoặc đi ngủ sớm?".',
      avoid: 'Đừng quên hỏi giải pháp phòng ngừa sau khi đoán xong hệ quả.',
    },
    householdActivity: 'Chơi nối câu "Nếu... thì...": mỗi người nói tiếp 1 mắt xích vui nhộn.',
    extensionQuestions: [
      'Cách nào đơn giản giúp đề phòng đồng hồ hết pin?',
      'Đi ngủ sớm có giúp mình dễ tự dậy đúng giờ hơn không?',
    ],
    observationCriteria: [
      'Trẻ nối được ít nhất 2 bước nhân–quả liên tiếp.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['chuoi-nhan-qua', '2-buoc', 'du-doan'],
    variants: [
      {
        id: 'RSN-PRD-004-V1',
        label: 'Biến thể Quên sạc đèn pin đi cắm trại',
        contextNote: 'Hết pin → trời tối không thấy đường → khó tìm đồ.',
        displayData: {
          cause: 'Cả nhà đi dã ngoại buổi tối nhưng quên sạc pin cho đèn pin duy nhất.',
          options: [
            opt('A', 'Đến tối đèn không sáng, khó nhìn đường và khó dọn đồ', ''),
            opt('B', 'Đèn pin tự sáng rực hơn nhờ bóng tối', ''),
            opt('C', 'Bầu trời sẽ sáng như ban ngày', ''),
          ],
        },
        answer: { optionId: 'A' },
      },
      {
        id: 'RSN-PRD-004-V2',
        label: 'Biến thể Trộn màu xanh dương và vàng',
        contextNote: 'Dự đoán kết quả pha màu (có thể thử thật!).',
        displayData: {
          cause: 'Trộn đều màu nước xanh dương và màu vàng trên bảng pha màu.',
          options: [
            opt('A', 'Màu chuyển sang màu xanh lá cây', ''),
            opt('B', 'Màu biến thành trong suốt như nước lọc', ''),
            opt('C', 'Hai màu tự tách bay lên trời', ''),
          ],
        },
        answer: { optionId: 'A' },
      },
    ],
  },

  {
    id: 'RSN-PRD-005',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-predict',
    templateId: 'TPL-RSN-PRD-2',
    ageGroup: '6-8',
    title: 'Đặt gương trước đèn pin',
    thinkingGoal: 'Dự đoán sự thay đổi hướng của ánh sáng / bóng vật khi đổi vị trí nguồn sáng.',
    difficulty: 3,
    question: 'Con đứng quay lưng lại phía ánh đèn (đèn ở sau lưng). Cái bóng của con sẽ nằm ở phía nào?',
    rephrasePrompt: 'Ánh sáng đi từ sau lưng tới người con bị chắn lại — nên bóng tối xuất hiện ở phía nào?',
    whyPrompt: 'Nếu con bước tới gần bóng đèn hơn thì cái bóng có thay đổi kích cỡ không?',
    challengePrompt: 'Tối nay đứng trước đèn phòng hoặc đèn pin để tự kiểm chứng ngay nhé!',
    displayData: {
      cause: 'Bóng đèn chiếu từ phía sau lưng con thẳng về phía trước.',
      options: [
        opt('A', 'Cái bóng nằm ngay ở phía TRƯỚC mặt con', ''),
        opt('B', 'Cái bóng biến mất hoàn toàn', ''),
        opt('C', 'Cái bóng nằm tít sau lưng đèn', ''),
      ],
    },
    answer: { optionId: 'A' },
    acceptableAlternatives: [],
    explanation: 'Cơ thể con chắn ánh sáng từ phía sau, nên vùng tối (bóng) luôn rơi về phía đối diện với đèn — tức là phía trước mặt con!',
    hints: [
      { level: 1, text: 'Con hãy tưởng tượng đi ngược nắng buổi sáng (mặt trời sau lưng).' },
      { level: 2, text: 'Cái bóng luôn đứng ở phía ĐỐI DIỆN với nguồn sáng.' },
      { level: 3, text: 'Đèn sau lưng → đối diện là phía trước mặt con!' },
    ],
    parentGuide: {
      setup: 'Nếu có đèn pin điện thoại, tắt đèn phòng thử ngay 1 phút — trò chơi bóng tay trên tường cực hấp dẫn!',
      householdTip: 'Làm hình con chim hoặc con thỏ bằng bóng bàn tay trước tường.',
      avoid: 'Đừng giải thích "truyền thẳng ánh sáng" phức tạp — chỉ cần "người chắn sáng nên phía bên kia có bóng".',
    },
    householdActivity: 'Khám phá bóng tối: di chuyển bàn tay lại gần / ra xa đèn pin để xem bóng to lên hay nhỏ lại.',
    extensionQuestions: [
      'Nếu đèn ở thẳng ngay trên đỉnh đầu thì cái bóng ngắn hay dài?',
      'Đặt vật sát đèn thì bóng to hơn hay nhỏ hơn?',
    ],
    observationCriteria: [
      'Trẻ đoán đúng hướng bóng ngược phía với nguồn sáng.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['anh-sang', 'bong', 'thu-thach'],
    variants: [
      {
        id: 'RSN-PRD-005-V1',
        label: 'Biến thể Đưa tay lại gần đèn',
        contextNote: 'Dự đoán kích cỡ cái bóng trên tường.',
        displayData: {
          cause: 'Chiếu đèn pin cố định vào tường, rồi đưa bàn tay tiến SÁT lại gần bóng đèn hơn.',
          options: [
            opt('A', 'Bóng bàn tay trên tường trở nên TO hơn', ''),
            opt('B', 'Bóng bàn tay bé tí lại bằng hạt đậu', ''),
            opt('C', 'Bóng biến thành màu xanh lá', ''),
          ],
        },
        answer: { optionId: 'A' },
      },
      {
        id: 'RSN-PRD-005-V2',
        label: 'Biến thể Lắp bánh răng liền kề',
        contextNote: 'Hai bánh răng ăn khớp nhau xoay ngược chiều.',
        displayData: {
          cause: 'Hai bánh xe răng cưa khớp sát nhau. Bánh bên trái xoay theo chiều kim đồng hồ.',
          options: [
            opt('A', 'Bánh bên phải xoay NGƯỢC chiều kim đồng hồ', ''),
            opt('B', 'Bánh bên phải đứng im luôn', ''),
            opt('C', 'Cả hai bay lên', ''),
          ],
        },
        answer: { optionId: 'A' },
      },
    ],
  },

  // =========================================================================
  // 17. rsn-constraint — Giải quyết vấn đề có giới hạn (5 bài)
  // =========================================================================
  {
    id: 'RSN-CON-001',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-constraint',
    templateId: 'TPL-RSN-CON-1',
    ageGroup: '6-8',
    title: 'Đi chợ nhí với 10 xu',
    thinkingGoal: 'Chọn tổ hợp đồ vật sao cho tổng giá tiền không vượt quá ngân sách cho phép.',
    difficulty: 1,
    question: 'Con có đúng 10 xu. Hãy chọn 2 món đồ chơi mà con thích sao cho TỔNG TIỀN không quá 10 xu!',
    rephrasePrompt: 'Con chọn món 1, xem tốn mấy xu, rồi tính xem còn lại mấy xu để chọn món 2 nhé.',
    whyPrompt: 'Con tiêu hết mấy xu? Còn thừa mấy xu không?',
    challengePrompt: 'Con thử tìm xem còn cặp 2 món nào KHÁC cũng mua vừa với 10 xu không!',
    displayData: {
      budgetLabel: 'Ngân sách tối đa',
      limit: 10,
      unit: 'xu',
      minSelect: 2,
      maxSelect: 2,
      items: [
        { id: 'ball', label: 'Quả bóng', cost: 6, shape: 'ball', color: '#E54D42' },
        { id: 'pencil', label: 'Hộp bút sáp', cost: 4, shape: 'pencil', color: '#D97724' },
        { id: 'book', label: 'Sách tranh', cost: 5, shape: 'book', color: '#2B8A6E' },
        { id: 'car', label: 'Xe đồ chơi', cost: 8, shape: 'car', color: '#3B66B0' },
      ],
    },
    answer: {
      mode: 'constraint_combo',
      limit: 10,
      minSelect: 2,
      maxSelect: 2,
      validCombos: [['ball', 'pencil'], ['pencil', 'book']],
    },
    acceptableAlternatives: [
      { answer: 'Hộp bút sáp (4 xu) + Sách tranh (5 xu) = 9 xu', reason: 'Vẫn dưới 10 xu và còn dư 1 xu!' },
      { answer: 'Quả bóng (6 xu) + Hộp bút sáp (4 xu) = 10 xu', reason: 'Vừa khít 10 xu!' },
    ],
    explanation: 'Với 10 xu và cần 2 món: Quả bóng (6) + Bút sáp (4) = 10 xu; hoặc Bút sáp (4) + Sách tranh (5) = 9 xu (dư 1 xu). Các cặp có Xe (8) đều vượt quá 10 xu!',
    hints: [
      { level: 1, text: 'Nếu chọn Xe đồ chơi 8 xu thì chỉ còn lại 2 xu — có món nào giá 2 xu không?' },
      { level: 2, text: 'Thử cộng 4 xu (Bút sáp) với từng món còn lại xem cặp nào không quá 10.' },
      { level: 3, text: 'Có tận 2 cặp đúng luật: 6+4=10 và 4+5=9!' },
    ],
    parentGuide: {
      setup: 'Chơi trực tiếp bằng 10 hạt đậu/nút áo coi như 10 xu để con đếm bằng tay thật.',
      householdTip: 'Khi đi siêu thị, đưa con hạn mức nhỏ (vd 15–20k) để con tập tự chọn món trong giới hạn.',
      avoid: 'Đừng chỉ chấp nhận 1 cặp — khen con nếu con tìm ra CẢ 2 cặp hợp lệ!',
    },
    householdActivity: 'Chơi "Cửa hàng gia đình" với 10 chiếc nút áo làm xu và 4 đồ chơi gắn nhãn giá giấy.',
    extensionQuestions: [
      'Cặp nào giúp con tiết kiệm được 1 xu?',
      'Vì sao có 10 xu mà không mua được Quả bóng (6) cùng Sách tranh (5)?',
    ],
    observationCriteria: [
      'Trẻ kiểm tra tổng chi phí so với giới hạn 10 xu trước khi chốt.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['ngan-sach', 'gioi-han', 'to-hop'],
    variants: [
      {
        id: 'RSN-CON-001-V1',
        label: 'Biến thể Quầy trái cây 9 xu',
        contextNote: 'Ngân sách 9 xu, chọn 2 món.',
        displayData: {
          budgetLabel: 'Ngân sách tối đa',
          limit: 9, unit: 'xu', minSelect: 2, maxSelect: 2,
          items: [
            { id: 'apple', label: 'Táo đỏ', cost: 4, shape: 'apple', color: '#E54D42' },
            { id: 'orange', label: 'Cam tươi', cost: 5, shape: 'orange', color: '#F08C2E' },
            { id: 'banana', label: 'Chuối', cost: 3, shape: 'banana', color: '#F4C542' },
            { id: 'box', label: 'Giỏ nho lớn', cost: 8, shape: 'box', color: '#8B5CF6' },
          ],
        },
        answer: { mode: 'constraint_combo', limit: 9, minSelect: 2, maxSelect: 2 },
      },
      {
        id: 'RSN-CON-001-V2',
        label: 'Biến thể Mua 3 món nhỏ với 10 xu',
        contextNote: 'Tăng số lượng món chọn lên 3.',
        displayData: {
          budgetLabel: 'Ngân sách tối đa',
          limit: 10, unit: 'xu', minSelect: 3, maxSelect: 3,
          items: [
            { id: 'a', label: 'Bút chì', cost: 2, shape: 'pencil', color: '#D97724' },
            { id: 'b', label: 'Thước kẻ', cost: 3, shape: 'ruler', color: '#3B66B0' },
            { id: 'c', label: 'Sổ nhỏ', cost: 4, shape: 'book', color: '#2B8A6E' },
            { id: 'd', label: 'Bút màu hộp', cost: 6, shape: 'star', color: '#E54D42' },
          ],
        },
        answer: { mode: 'constraint_combo', limit: 10, minSelect: 3, maxSelect: 3 },
      },
    ],
  },

  {
    id: 'RSN-CON-002',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-constraint',
    templateId: 'TPL-RSN-CON-1',
    ageGroup: '6-8',
    title: 'Chiếc ba lô không được quá nặng',
    thinkingGoal: 'Lựa chọn đồ vật trong giới hạn sức chứa/trọng lượng của chiếc ba lô.',
    difficulty: 2,
    question: 'Chiếc ba lô đi học chỉ chịu được tối đa 8 kg. Con hãy chọn đúng 3 món bỏ vào sao cho không bị quá nặng!',
    rephrasePrompt: 'Cộng cân nặng của 3 món con chọn lại xem có lớn hơn 8 không nhé!',
    whyPrompt: 'Nếu bỏ thêm cuốn sách lớn (5 kg) thì con phải bỏ món nào ra?',
    challengePrompt: 'Con thử cân nhắc: ngoài nhẹ ra, khi đi dã ngoại món nào CẦN thiết nhất?',
    displayData: {
      budgetLabel: 'Tối đa chịu được',
      limit: 8,
      unit: 'kg',
      minSelect: 3,
      maxSelect: 3,
      items: [
        { id: 'water', label: 'Bình nước', cost: 2, shape: 'bottle', color: '#3B66B0' },
        { id: 'hat', label: 'Mũ rộng vành', cost: 1, shape: 'hat', color: '#F2B830' },
        { id: 'fruit', label: 'Hộp trái cây', cost: 3, shape: 'apple', color: '#E54D42' },
        { id: 'brick', label: 'Bộ xếp hình to', cost: 5, shape: 'box', color: '#6B7280' },
        { id: 'umbrella', label: 'Ô gấp gọn', cost: 2, shape: 'umbrella', color: '#2B8A6E' },
      ],
    },
    answer: { mode: 'constraint_combo', limit: 8, minSelect: 3, maxSelect: 3 },
    acceptableAlternatives: [
      { answer: 'Mọi tổ hợp 3 món có tổng ≤ 8 kg (vd: Nước+Mũ+Trái cây=6kg, Nước+Mũ+Ô=5kg, Mũ+Ô+Xếp hình=8kg...)', reason: 'Khuyến khích trẻ kiểm tra cả trọng lượng lẫn mức độ cần thiết!' },
    ],
    explanation: 'Có nhiều cách chọn 3 món không vượt quá 8 kg. Thậm chí chọn 1+2+3=6 kg vừa nhẹ vừa đầy đủ đồ cần dùng!',
    hints: [
      { level: 1, text: 'Nếu chọn Bộ xếp hình (5 kg) thì 2 món còn lại cộng lại không được quá 3 kg.' },
      { level: 2, text: 'Thử chọn 3 món nhẹ nhất: 1 kg, 2 kg và 2 kg xem tổng là mấy.' },
      { level: 3, text: 'Bình nước (2) + Mũ (1) + Trái cây (3) = 6 kg ≤ 8 kg!' },
    ],
    parentGuide: {
      setup: 'Hỏi thêm tiêu chí thực tế: "Cặp nhẹ rồi nhưng con có bị khát nước nếu không mang bình nước không?".',
      householdTip: 'Cho con tự xếp đồ vào ba lô đi chơi cuối tuần để cảm nhận sức nặng thật.',
      avoid: 'Đừng chỉ nhìn mỗi phép cộng — khen con nếu con để ý đến công dụng từng món.',
    },
    householdActivity: 'Thử chọn 3 món đồ thật cho chuyến đi công viên bỏ vào 1 chiếc túi nhỏ.',
    extensionQuestions: [
      'Cách chọn nào nặng đúng vừa khít 8 kg?',
      'Vì sao không nên mang theo Bộ xếp hình quá nặng khi đi bộ?',
    ],
    observationCriteria: [
      'Trẻ cộng đúng tổng trọng lượng và so sánh với giới hạn 8 kg.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['suc-chua', 'gioi-han', 'uu-tien'],
    variants: [
      {
        id: 'RSN-CON-002-V1',
        label: 'Biến thể Thuyền gỗ chở tối đa 7 kg',
        contextNote: 'Chọn 2 bạn vật qua sông cùng lúc.',
        displayData: {
          budgetLabel: 'Thuyền chở tối đa',
          limit: 7, unit: 'kg', minSelect: 2, maxSelect: 2,
          items: [
            { id: 'cat', label: 'Mèo', cost: 3, shape: 'cat', color: '#D97724' },
            { id: 'dog', label: 'Chó con', cost: 4, shape: 'dog', color: '#8B5CF6' },
            { id: 'bird', label: 'Chim', cost: 1, shape: 'bird', color: '#3B66B0' },
            { id: 'big', label: 'Gấu bông to', cost: 6, shape: 'heart', color: '#E54D42' },
          ],
        },
        answer: { mode: 'constraint_combo', limit: 7, minSelect: 2, maxSelect: 2 },
      },
      {
        id: 'RSN-CON-002-V2',
        label: 'Biến thể Kệ sách chịu lực 9 kg',
        contextNote: 'Chọn 3 hộp đồ chơi đặt lên kệ.',
        displayData: {
          budgetLabel: 'Kệ chịu tối đa',
          limit: 9, unit: 'kg', minSelect: 3, maxSelect: 3,
          items: [
            { id: 'a', label: 'Hộp bút', cost: 2, shape: 'pencil', color: '#D97724' },
            { id: 'b', label: 'Truyện tranh', cost: 3, shape: 'book', color: '#2B8A6E' },
            { id: 'c', label: 'Bóng nhựa', cost: 1, shape: 'ball', color: '#E54D42' },
            { id: 'd', label: 'Hộp gạch gỗ', cost: 6, shape: 'brick', color: '#6B7280' },
          ],
        },
        answer: { mode: 'constraint_combo', limit: 9, minSelect: 3, maxSelect: 3 },
      },
    ],
  },

  {
    id: 'RSN-CON-003',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-constraint',
    templateId: 'TPL-RSN-CON-2',
    ageGroup: '6-8',
    title: 'Quỹ thời gian 30 phút buổi tối',
    thinkingGoal: 'Lựa chọn hoạt động phù hợp trong giới hạn thời gian hữu hạn.',
    difficulty: 2,
    question: 'Trước khi đi ngủ chỉ còn đúng 30 phút! Con hãy chọn 2 hoạt động sao cho TỔNG THỜI GIAN không quá 30 phút!',
    rephrasePrompt: 'Cộng số phút của 2 hoạt động con thích nhất, xem có bị lố giờ đi ngủ không nhé.',
    whyPrompt: 'Nếu chọn "Xếp hình 25 phút" và "Đọc truyện 15 phút" thì bị lố mất mấy phút?',
    challengePrompt: 'Con thử lên lịch thật cho 30 phút tối nay của mình!',
    displayData: {
      budgetLabel: 'Thời gian tối đa',
      limit: 30,
      unit: 'phút',
      minSelect: 2,
      maxSelect: 2,
      items: [
        { id: 'read', label: 'Đọc truyện tranh', cost: 15, shape: 'book', color: '#2B8A6E' },
        { id: 'draw', label: 'Vẽ tranh nhỏ', cost: 15, shape: 'pencil', color: '#D97724' },
        { id: 'tidy', label: 'Cất đồ chơi', cost: 10, shape: 'box', color: '#3B66B0' },
        { id: 'puzzle', label: 'Xếp hình lớn', cost: 25, shape: 'puzzle', color: '#8B5CF6' },
      ],
    },
    answer: { mode: 'constraint_combo', limit: 30, minSelect: 2, maxSelect: 2 },
    acceptableAlternatives: [
      { answer: 'Đọc truyện (15) + Vẽ tranh (15) = 30 phút', reason: 'Vừa khít 30 phút!' },
      { answer: 'Đọc truyện (15) + Cất đồ chơi (10) = 25 phút', reason: 'Dư 5 phút thư giãn chuẩn bị ngủ.' },
      { answer: 'Vẽ tranh (15) + Cất đồ chơi (10) = 25 phút', reason: 'Rất hợp lý!' },
    ],
    explanation: 'Nếu chọn Xếp hình lớn (25 phút), thời gian còn lại chỉ là 5 phút nên không đủ ghép với bất kỳ việc nào khác!',
    hints: [
      { level: 1, text: 'Nếu chọn việc tốn 25 phút thì còn lại mấy phút?' },
      { level: 2, text: 'Việc nào ngắn nhất trong bảng? Cũng đã là 10 phút rồi!' },
      { level: 3, text: 'Thử chọn 2 việc từ 3 việc đầu tiên nhé.' },
    ],
    parentGuide: {
      setup: 'Giúp con cảm nhận giá trị thực tế của thời gian ("chọn cái này thì không kịp cái kia").',
      householdTip: 'Hẹn giờ đồng hồ 10–15 phút thực tế để con hình dung 15 phút dài bao lâu.',
      avoid: 'Đừng biến thành áp lực gấp gáp — chỉ coi như một bài toán lựa chọn vui.',
    },
    householdActivity: 'Thử cho con tự chọn 2 hoạt động trước giờ ngủ phù hợp quỹ 20–30 phút thật.',
    extensionQuestions: [
      'Còn 5 phút dư ra nếu chỉ dùng 25 phút thì mình làm gì cho thoải mái?',
      'Vì sao không nên chọn việc kéo dài 25 phút khi sắp hết giờ?',
    ],
    observationCriteria: [
      'Trẻ hiểu sự đánh đổi khi một hoạt động chiếm gần hết quỹ thời gian.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['thoi-gian', 'gioi-han', 'ke-hoach'],
    variants: [
      {
        id: 'RSN-CON-003-V1',
        label: 'Biến thể 20 phút ra chơi',
        contextNote: 'Giới hạn 20 phút, chọn 2 trò.',
        displayData: {
          budgetLabel: 'Giờ ra chơi tối đa',
          limit: 20, unit: 'phút', minSelect: 2, maxSelect: 2,
          items: [
            { id: 'a', label: 'Đuổi bắt', cost: 10, shape: 'star', color: '#E54D42' },
            { id: 'b', label: 'Uống nước & nghỉ', cost: 5, shape: 'bottle', color: '#3B66B0' },
            { id: 'c', label: 'Vẽ phấn sân', cost: 10, shape: 'pencil', color: '#2B8A6E' },
            { id: 'd', label: 'Đá bóng trận dài', cost: 18, shape: 'ball', color: '#D97724' },
          ],
        },
        answer: { mode: 'constraint_combo', limit: 20, minSelect: 2, maxSelect: 2 },
      },
      {
        id: 'RSN-CON-003-V2',
        label: 'Biến thể 40 phút cuối tuần',
        contextNote: 'Quỹ thời gian 40 phút, chọn 2 hoạt động.',
        displayData: {
          budgetLabel: 'Tối đa',
          limit: 40, unit: 'phút', minSelect: 2, maxSelect: 2,
          items: [
            { id: 'a', label: 'Đạp xe', cost: 20, shape: 'bike', color: '#2B8A6E' },
            { id: 'b', label: 'Đọc sách', cost: 20, shape: 'book', color: '#3B66B0' },
            { id: 'c', label: 'Tưới cây', cost: 10, shape: 'leaf', color: '#D97724' },
            { id: 'd', label: 'Xem phim dài', cost: 35, shape: 'tv', color: '#8B5CF6' },
          ],
        },
        answer: { mode: 'constraint_combo', limit: 40, minSelect: 2, maxSelect: 2 },
      },
    ],
  },

  {
    id: 'RSN-CON-004',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-constraint',
    templateId: 'TPL-RSN-CON-2',
    ageGroup: '6-8',
    title: 'Đủ 1 món mặn + 1 món tráng miệng trong 12 xu',
    thinkingGoal: 'Đáp ứng đồng thời 2 giới hạn: đủ loại món (danh mục) VÀ không vượt ngân sách.',
    difficulty: 3,
    question: 'Con có 12 xu. Chọn 2 món sao cho PHẢI có 1 đồ ăn chính + 1 đồ uống/trái cây VÀ tổng tiền ≤ 12 xu!',
    rephrasePrompt: 'Kiểm tra đủ 2 điều kiện: 1) Tổng không quá 12 xu; 2) Không chọn 2 món cùng loại!',
    whyPrompt: 'Cặp nào thỏa mãn cả 2 luật cùng lúc?',
    challengePrompt: 'Nếu tăng thêm 2 xu (14 xu) thì con sẽ đổi món nào?',
    displayData: {
      budgetLabel: 'Ngân sách tối đa',
      limit: 12,
      unit: 'xu',
      minSelect: 2,
      maxSelect: 2,
      extraRule: 'Chọn đúng 1 món ĂN + 1 món TRÁNG MIỆNG.',
      items: [
        { id: 'main1', label: 'Bánh mì (Món ăn)', cost: 7, category: 'main', shape: 'box', color: '#D97724' },
        { id: 'main2', label: 'Cơm nắm (Món ăn)', cost: 9, category: 'main', shape: 'circle', color: '#2B8A6E' },
        { id: 'des1', label: 'Quả cam (Tráng miệng)', cost: 5, category: 'dessert', shape: 'orange', color: '#F08C2E' },
        { id: 'des2', label: 'Quả chuối (Tráng miệng)', cost: 3, category: 'dessert', shape: 'banana', color: '#F4C542' },
      ],
    },
    answer: {
      mode: 'constraint_combo',
      limit: 12,
      minSelect: 2,
      maxSelect: 2,
      requireDistinctCategories: true,
    },
    acceptableAlternatives: [
      { answer: 'Bánh mì (7) + Quả cam (5) = 12 xu', reason: 'Vừa khít 12 xu và đủ 2 loại!' },
      { answer: 'Bánh mì (7) + Quả chuối (3) = 10 xu', reason: 'Đủ 2 loại và tiết kiệm 2 xu!' },
      { answer: 'Cơm nắm (9) + Quả chuối (3) = 12 xu', reason: 'Vừa khít 12 xu và đủ 2 loại!' },
    ],
    explanation: 'Chỉ cặp "Cơm nắm (9) + Quả cam (5) = 14 xu" là vượt ngân sách, và không được chọn 2 món cùng loại. 3 cặp còn lại đều thỏa cả 2 điều kiện!',
    hints: [
      { level: 1, text: 'Bước 1: chọn 1 món ăn trước (Bánh mì hoặc Cơm nắm).' },
      { level: 2, text: 'Bước 2: ghép với 1 món trái cây xem tổng có vượt 12 xu không.' },
      { level: 3, text: 'Chú ý: 9 + 5 = 14 sẽ bị lố tiền rồi!' },
    ],
    parentGuide: {
      setup: 'Giúp con tập kiểm tra lần lượt từng điều kiện (ngân sách + đúng loại).',
      householdTip: 'Chơi giả định gọi món ở quán ăn gia đình với thực đơn nhỏ 4 món.',
      avoid: 'Đừng quên hỏi con vì sao cặp "Cam (5) + Chuối (3) = 8 xu" lại chưa đạt (thiếu món ăn chính!).',
    },
    householdActivity: 'Vẽ thực đơn nhỏ gồm 2 món chính + 2 món phụ rồi cùng con chọn bữa xế dưới giới hạn.',
    extensionQuestions: [
      'Cặp nào không những hợp lệ mà còn để dành được 2 xu?',
      'Vì sao chọn cả Quả cam và Quả chuối dù rẻ hơn 12 xu vẫn sai yêu cầu?',
    ],
    observationCriteria: [
      'Trẻ kiểm soát đồng thời cả giới hạn tiền lẫn giới hạn chủng loại.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['2-gioi-han', 'ngan-sach', 'thu-thach'],
    variants: [
      {
        id: 'RSN-CON-004-V1',
        label: 'Biến thể 1 Áo + 1 Mũ tối đa 15 xu',
        contextNote: 'Cùng cấu trúc 2 giới hạn đổi sang trang phục.',
        displayData: {
          budgetLabel: 'Ngân sách tối đa',
          limit: 15, unit: 'xu', minSelect: 2, maxSelect: 2,
          extraRule: 'Chọn đúng 1 ÁO + 1 MŨ.',
          items: [
            { id: 's1', label: 'Áo thun (Áo)', cost: 9, category: 'shirt', shape: 'shirt', color: '#E54D42' },
            { id: 's2', label: 'Áo khoác (Áo)', cost: 12, category: 'shirt', shape: 'raincoat', color: '#3B66B0' },
            { id: 'h1', label: 'Mũ lưỡi trai (Mũ)', cost: 5, category: 'hat', shape: 'hat', color: '#F2B830' },
            { id: 'h2', label: 'Mũ len (Mũ)', cost: 7, category: 'hat', shape: 'hat', color: '#8B5CF6' },
          ],
        },
        answer: { mode: 'constraint_combo', limit: 15, minSelect: 2, maxSelect: 2, requireDistinctCategories: true },
      },
      {
        id: 'RSN-CON-004-V2',
        label: 'Biến thể 1 Đồ học + 1 Đồ chơi tối đa 11 xu',
        contextNote: 'Đổi sang học tập + vui chơi.',
        displayData: {
          budgetLabel: 'Ngân sách tối đa',
          limit: 11, unit: 'xu', minSelect: 2, maxSelect: 2,
          extraRule: 'Chọn đúng 1 ĐỒ HỌC + 1 ĐỒ CHƠI.',
          items: [
            { id: 'a1', label: 'Sách (Đồ học)', cost: 6, category: 'study', shape: 'book', color: '#2B8A6E' },
            { id: 'a2', label: 'Bút chì (Đồ học)', cost: 3, category: 'study', shape: 'pencil', color: '#D97724' },
            { id: 'b1', label: 'Bóng (Đồ chơi)', cost: 8, category: 'play', shape: 'ball', color: '#E54D42' },
            { id: 'b2', label: 'Diểu giấy (Đồ chơi)', cost: 5, category: 'play', shape: 'kite', color: '#3B66B0' },
          ],
        },
        answer: { mode: 'constraint_combo', limit: 11, minSelect: 2, maxSelect: 2, requireDistinctCategories: true },
      },
    ],
  },

  {
    id: 'RSN-CON-005',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-constraint',
    templateId: 'TPL-RSN-CON-2',
    ageGroup: '6-8',
    title: 'Xếp bàn tiệc đủ 6 ghế không quá 2 bàn',
    thinkingGoal: 'Tối ưu lựa chọn đơn vị (cỡ bàn) để đáp ứng số lượng người trong giới hạn ít bàn nhất.',
    difficulty: 3,
    question: 'Cả nhà có 6 người. Chỉ được dùng tối đa 2 chiếc bàn (không để ai đứng). Con chọn 2 chiếc bàn nào?',
    rephrasePrompt: 'Cộng số chỗ ngồi của 2 chiếc bàn con chọn xem có ĐỦ 6 chỗ không nhé!',
    whyPrompt: 'Cặp nào vừa khít 6 chỗ mà không thừa nhiều?',
    challengePrompt: 'Nếu có thêm bà ngoại sang chơi (7 người) thì con đổi bàn nào?',
    displayData: {
      budgetLabel: 'Tối thiểu đủ 6 chỗ — chỉ chọn',
      limit: 10,
      minTotal: 6,
      unit: 'chỗ',
      minSelect: 2,
      maxSelect: 2,
      extraRule: 'Cần từ 6 đến 10 chỗ ngồi với đúng 2 chiếc bàn.',
      items: [
        { id: 't1', label: 'Bàn nhỏ (2 chỗ)', cost: 2, shape: 'square', color: '#5B8FB9' },
        { id: 't2', label: 'Bàn vừa (3 chỗ)', cost: 3, shape: 'circle', color: '#2B8A6E' },
        { id: 't3', label: 'Bàn lớn (4 chỗ)', cost: 4, shape: 'diamond', color: '#D97724' },
        { id: 't4', label: 'Bàn nhỏ khác (2 chỗ)', cost: 2, shape: 'square', color: '#8B5CF6' },
      ],
    },
    answer: {
      mode: 'constraint_combo',
      limit: 10,
      minTotal: 6,
      minSelect: 2,
      maxSelect: 2,
    },
    acceptableAlternatives: [
      { answer: 'Bàn nhỏ (2) + Bàn lớn (4) = 6 chỗ', reason: 'Vừa khít 6 chỗ, không thừa không thiếu!' },
      { answer: 'Bàn vừa (3) + Bàn lớn (4) = 7 chỗ', reason: 'Đủ chỗ cho cả 6 người và dư 1 ghế dự phòng.' },
    ],
    explanation: 'Hai bàn nhỏ (2+2=4) và (2+3=5) đều thiếu chỗ! Chọn Bàn nhỏ (2) + Bàn lớn (4) = 6 chỗ vừa khít, hoặc Bàn vừa (3) + Bàn lớn (4) = 7 chỗ.',
    hints: [
      { level: 1, text: 'Nếu chọn 2 bàn nhỏ (2 chỗ + 2 chỗ) thì mới có 4 chỗ thôi, còn thiếu.' },
      { level: 2, text: 'Phải có ít nhất 1 chiếc bàn lớn (4 chỗ) để đủ 6 người.' },
      { level: 3, text: 'Bàn lớn 4 chỗ ghép với bàn 2 chỗ được đúng 6 chỗ!' },
    ],
    parentGuide: {
      setup: 'Giúp con phân biệt bài này khác các bài trước: lần này phải ĐỦ TỐI THIỂU 6 chỗ.',
      householdTip: 'Dùng hạt đậu làm "khách mời" xếp vào 2 chiếc đĩa nhỏ/lớn cho đủ chỗ.',
      avoid: 'Đừng quên khen con nếu con chọn 3+4=7 và nói "để dành 1 ghế nếu có khách tới!".',
    },
    householdActivity: 'Thử chia 6 chiếc thìa/cốc vào 2 khay sao cho vừa đủ gọn bàn ăn.',
    extensionQuestions: [
      'Cặp 2 bàn nào thừa ít chỗ nhất (vừa khít)?',
      'Nếu có 8 người thì 2 bàn ở đây có đủ nữa không?',
    ],
    observationCriteria: [
      'Trẻ hiểu đúng ràng buộc "đủ ít nhất 6 chỗ" thay vì chỉ cộng nhỏ hơn giới hạn.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['toi-thieu', 'sap-xep', 'thu-thach'],
    variants: [
      {
        id: 'RSN-CON-005-V1',
        label: 'Biến thể Đựng đủ 8 quả cam bằng 2 hộp',
        contextNote: 'Cùng cấu trúc chọn 2 hộp đủ chứa ít nhất 8 quả.',
        displayData: {
          budgetLabel: 'Tối thiểu đủ 8 quả — tối đa',
          limit: 12, minTotal: 8, unit: 'quả', minSelect: 2, maxSelect: 2,
          extraRule: 'Chọn 2 hộp chứa đủ ít nhất 8 quả cam.',
          items: [
            { id: 'b1', label: 'Hộp nhỏ (3 quả)', cost: 3, shape: 'box', color: '#5B8FB9' },
            { id: 'b2', label: 'Hộp vừa (4 quả)', cost: 4, shape: 'box', color: '#2B8A6E' },
            { id: 'b3', label: 'Hộp lớn (5 quả)', cost: 5, shape: 'box', color: '#D97724' },
            { id: 'b4', label: 'Hộp nhỏ khác (2 quả)', cost: 2, shape: 'box', color: '#8B5CF6' },
          ],
        },
        answer: { mode: 'constraint_combo', limit: 12, minTotal: 8, minSelect: 2, maxSelect: 2 },
      },
      {
        id: 'RSN-CON-005-V2',
        label: 'Biến thể Cần ít nhất 10 xu bằng 2 túi',
        contextNote: 'Chọn 2 túi đủ ít nhất 10 xu.',
        displayData: {
          budgetLabel: 'Cần ít nhất 10 xu — tối đa',
          limit: 15, minTotal: 10, unit: 'xu', minSelect: 2, maxSelect: 2,
          extraRule: 'Chọn 2 túi sao cho tổng ≥ 10 xu.',
          items: [
            { id: 'p1', label: 'Túi A (3 xu)', cost: 3, shape: 'circle', color: '#E54D42' },
            { id: 'p2', label: 'Túi B (4 xu)', cost: 4, shape: 'circle', color: '#3B66B0' },
            { id: 'p3', label: 'Túi C (6 xu)', cost: 6, shape: 'circle', color: '#2B8A6E' },
            { id: 'p4', label: 'Túi D (5 xu)', cost: 5, shape: 'circle', color: '#F2B830' },
          ],
        },
        answer: { mode: 'constraint_combo', limit: 15, minTotal: 10, minSelect: 2, maxSelect: 2 },
      },
    ],
  },

  // =========================================================================
  // 18. rsn-multi — Tìm nhiều cách giải quyết (5 bài)
  // =========================================================================
  {
    id: 'RSN-MUL-001',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-multi',
    templateId: 'TPL-RSN-MUL-1',
    ageGroup: '6-8',
    title: 'Quả bóng lăn vào gầm ghế sofa',
    thinkingGoal: 'Không dừng ở giải pháp đầu tiên: tìm ít nhất 2 cách khả thi và an toàn.',
    difficulty: 1,
    question: 'Quả bóng lăn sâu vào dưới gầm ghế sofa, tay con không với tới. Con chọn ÍT NHẤT 2 cách hợp lý để lấy ra!',
    rephrasePrompt: 'Đừng chỉ chọn 1 cách nhé! Nghĩ xem cách thứ hai khác cách đầu ở đâu?',
    whyPrompt: 'Con thích thử cách nào trước tiên? Vì sao?',
    challengePrompt: 'Con có nghĩ thêm được 1 cách sáng tạo riêng của mình nữa không?',
    displayData: {
      scenario: 'Quả bóng nhỏ lăn tuột sâu vào giữa gầm ghế sofa thấp.',
      minChoices: 2,
      options: [
        opt('A', 'Dùng cán chổi hoặc thước dài khều nhẹ bóng ra', 'Tận dụng dụng cụ dài'),
        opt('B', 'Nhờ người lớn nhấc/kéo nhẹ ghế ra một chút', 'Nhờ hỗ trợ an toàn'),
        opt('C', 'Chui đầu thật sâu vào chỗ chật dễ bị kẹt', 'Không an toàn'),
        opt('D', 'Nhìn từ phía bên kia ghế xem khoảng trống có gần hơn không', 'Đổi góc tiếp cận'),
      ],
    },
    answer: {
      mode: 'multi_solution',
      minChoices: 2,
      validOptionIds: ['A', 'B', 'D'],
    },
    acceptableAlternatives: [
      { answer: 'Tự nghĩ cách khác an toàn (vd: dùng gậy đồ chơi, thổi hoặc lăn bóng khác vào đẩy nhẹ)', reason: 'Rất sáng tạo và khuyến khích trẻ tự nhập thêm ý tưởng!' },
    ],
    explanation: 'Có nhiều cách an toàn: dùng đồ vật dài khều ra, đổi sang phía gần hơn, hoặc nhờ người lớn hỗ trợ dịch ghế.',
    hints: [
      { level: 1, text: 'Nếu tay mình ngắn không tới thì có món đồ nào dài ở nhà giúp mình không?' },
      { level: 2, text: 'Đi vòng sang mặt sau hoặc bên hông ghế thì có gần bóng hơn không?' },
      { level: 3, text: 'Chọn 2 hoặc 3 cách an toàn — tránh cách dễ bị kẹt đầu!' },
    ],
    parentGuide: {
      setup: 'Khuyến khích trẻ nói thêm ý tưởng tự nghĩ vào ô "Cách của riêng con".',
      householdTip: 'Hỏi con ngay mỗi khi có món đồ chơi rơi vào góc khó lấy ở nhà.',
      avoid: 'Đừng gạt bỏ ý tưởng hơi lạ của con trước khi cùng phân tích xem làm được không.',
    },
    householdActivity: 'Thử nghiệm thật: đặt 1 quả bóng cách xa tầm tay trên bàn, tìm 2 cách kéo nó lại không rời khỏi ghế.',
    extensionQuestions: [
      'Cách nào nhanh nhất? Cách nào cần thêm người hỗ trợ?',
      'Nếu dùng 1 quả bóng khác lăn vào va trúng thì có đẩy bóng ra được không?',
    ],
    observationCriteria: [
      'Trẻ nghĩ ra ít nhất 2 giải pháp an toàn khác nhau.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['nhieu-cach', 'an-toan', 'sang-tao'],
    variants: [
      {
        id: 'RSN-MUL-001-V1',
        label: 'Biến thể Quả bóng mắc trên bụi cây thấp',
        contextNote: 'Không trèo cây nguy hiểm.',
        displayData: {
          scenario: 'Quả bóng nhẹ kẹt trên cành bụi cây cao ngang đầu ba mẹ.',
          minChoices: 2,
          options: [
            opt('A', 'Nhờ người lớn với tay lấy xuống', 'An toàn'),
            opt('B', 'Lấy cán chổi hoặc cành dài khều nhẹ', 'Hiệu quả'),
            opt('C', 'Tự trèo lên hàng rào cao không ai giữ', 'Nguy hiểm té ngã'),
            opt('D', 'Rung nhẹ gốc cây thấp để bóng rơi ra', 'Khả thi nếu cây thấp'),
          ],
        },
        answer: { mode: 'multi_solution', minChoices: 2, validOptionIds: ['A', 'B', 'D'] },
      },
      {
        id: 'RSN-MUL-001-V2',
        label: 'Biến thể Không với tới quyển sách trên kệ cao',
        contextNote: 'Áp dụng tương tự trong nhà.',
        displayData: {
          scenario: 'Quyển truyện con thích nằm ở ngăn trên cao quá tầm với.',
          minChoices: 2,
          options: [
            opt('A', 'Nhờ ba mẹ hoặc anh/chị lớn lấy giúp', 'An toàn'),
            opt('B', 'Đứng lên ghế xoay có bánh xe', 'Rất nguy hiểm dễ trượt'),
            opt('C', 'Dùng ghế thấp vững chãi khi có người lớn đứng cạnh giữ', 'An toàn hơn'),
            opt('D', 'Chọn tạm quyển sách khác ở ngăn vừa tầm trong lúc chờ', 'Linh hoạt'),
          ],
        },
        answer: { mode: 'multi_solution', minChoices: 2, validOptionIds: ['A', 'C', 'D'] },
      },
    ],
  },

  {
    id: 'RSN-MUL-002',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-multi',
    templateId: 'TPL-RSN-MUL-1',
    ageGroup: '6-8',
    title: 'Quên mang hộp bút màu đến lớp',
    thinkingGoal: 'Linh hoạt xoay xở khi thiếu công cụ quen thuộc.',
    difficulty: 2,
    question: 'Đến giờ vẽ tranh con mới nhớ quên hộp bút màu ở nhà. Con tìm ÍT NHẤT 2 cách xoay xở hợp lý!',
    rephrasePrompt: 'Đừng vội buồn — vẫn vẽ được bằng cách nào hoặc nhờ ai?',
    whyPrompt: 'Còn cách vẽ đẹp bằng bút chì đen không?',
    challengePrompt: 'Thử vẽ 1 bức tranh nhỏ chỉ bằng 1 cây bút chì thường (tạo đậm – nhạt)!',
    displayData: {
      scenario: 'Giờ mỹ thuật sắp bắt đầu nhưng con để quên hộp bút màu ở nhà.',
      minChoices: 2,
      options: [
        opt('A', 'Lịch sự hỏi mượn bạn ngồi cạnh vài cây màu khi bạn không dùng', 'Hợp tác'),
        opt('B', 'Vẽ nét chì thật đẹp và tô bóng đậm nhạt trước, về nhà tô màu sau', 'Chủ động'),
        opt('C', 'Gấp sách ngồi khóc và bỏ trống cả tờ giấy', 'Bỏ cuộc sớm'),
        opt('D', 'Báo cô giáo xem lớp có hộp màu dùng chung không', 'Tìm nguồn hỗ trợ'),
      ],
    },
    answer: {
      mode: 'multi_solution',
      minChoices: 2,
      validOptionIds: ['A', 'B', 'D'],
    },
    acceptableAlternatives: [
      { answer: 'Dùng ý tưởng tự sáng tạo (vd: xin dùng chung theo nhóm bàn)', reason: 'Kỹ năng giải quyết vấn đề xã hội rất tốt.' },
    ],
    explanation: 'Khi thiếu đồ dùng, ta luôn có nhiều cách xoay xở: hỏi mượn lịch sự, hỏi cô giáo đồ dự phòng, hoặc vẽ chì trước rồi tô màu sau.',
    hints: [
      { level: 1, text: 'Có ai quanh mình có thể chia sẻ hoặc giúp đỡ không?' },
      { level: 2, text: 'Nếu không có màu thì con vẫn làm được phần nào của bức tranh trước?' },
      { level: 3, text: 'Chọn ít nhất 2 cách tích cực nhé!' },
    ],
    parentGuide: {
      setup: 'Giúp con bớt hoảng hốt mỗi khi quên đồ — vì luôn có nhiều hơn 1 lối ra.',
      householdTip: 'Hỏi con thêm mẹo chuẩn bị cặp buổi tối để ít quên đồ hơn.',
      avoid: 'Đừng la mắng khi con quên đồ; tập trung hỏi "bây giờ mình có những cách gì?".',
    },
    householdActivity: 'Chơi vẽ 1 bông hoa hoặc ngôi nhà chỉ bằng 1 chiếc bút chì duy nhất (dùng nét đậm–nhạt).',
    extensionQuestions: [
      'Trong 3 cách tốt ở trên, cách nào con thấy tự tin làm nhất?',
      'Lần sau nếu bạn khác quên đồ, con sẽ làm gì?',
    ],
    observationCriteria: [
      'Trẻ nghĩ ra được ít nhất 2 giải pháp bình tĩnh, khả thi.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['xoay-xo', 'nhieu-cach', 'hoc-duong'],
    variants: [
      {
        id: 'RSN-MUL-002-V1',
        label: 'Biến thể Hết giấy vẽ ở nhà',
        contextNote: 'Tận dụng mặt sau giấy nháp, hộp carton cũ...',
        displayData: {
          scenario: 'Con đang rất muốn vẽ nhưng hết sạch giấy trắng mới.',
          minChoices: 2,
          options: [
            opt('A', 'Vẽ vào mặt sau còn trắng của tờ giấy nháp cũ', 'Tiết kiệm, tái chế'),
            opt('B', 'Dùng mặt trong của thùng/bìa carton sạch làm tranh lớn', 'Sáng tạo'),
            opt('C', 'Vẽ thẳng lên bức tường sơn trắng của phòng khách', 'Làm bẩn nhà'),
            opt('D', 'Dùng bảng trắng/bảng phấn hoặc vẽ ngoài sân bằng phấn', 'Thay công cụ'),
          ],
        },
        answer: { mode: 'multi_solution', minChoices: 2, validOptionIds: ['A', 'B', 'D'] },
      },
      {
        id: 'RSN-MUL-002-V2',
        label: 'Biến thể Đứt dây buộc túi/hộp',
        contextNote: 'Tìm vật thay thế an toàn.',
        displayData: {
          scenario: 'Sợi dây buộc hộp quà bị đứt khi con đang gói tặng bà.',
          minChoices: 2,
          options: [
            opt('A', 'Dùng băng dính giấy hoặc dải ruy băng khác dán/buộc lại', 'Hiệu quả'),
            opt('B', 'Nối lại 2 đoạn dây vừa đứt nếu vẫn còn đủ dài', 'Tiết kiệm'),
            opt('C', 'Cứ để bung nắp hộp rơi hết đồ', 'Không gọn'),
            opt('D', 'Gấp giấy cũ thành dải dây nơ mới', 'Sáng tạo'),
          ],
        },
        answer: { mode: 'multi_solution', minChoices: 2, validOptionIds: ['A', 'B', 'D'] },
      },
    ],
  },

  {
    id: 'RSN-MUL-003',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-multi',
    templateId: 'TPL-RSN-MUL-2',
    ageGroup: '6-8',
    title: 'Làm sao giữ cốc nước không đổ trên bàn rung?',
    thinkingGoal: 'Đề xuất nhiều giải pháp vật lý/sắp xếp khác nhau và so sánh ưu nhược điểm.',
    difficulty: 2,
    question: 'Cái bàn học hơi chật nên con dễ quẹt tay làm đổ cốc nước vào vở. Tìm ÍT NHẤT 2 cách phòng tránh!',
    rephrasePrompt: 'Con thử nghĩ cách đổi vị trí cốc, đổi loại cốc, hoặc kê thêm gì đó!',
    whyPrompt: 'Cách nào vừa đơn giản vừa làm ngay được tối nay?',
    challengePrompt: 'Tối nay khi học bài, con thử áp dụng luôn cách con chọn nhé!',
    displayData: {
      scenario: 'Cốc nước lọc mở nắp thường bị đặt ngay sát quyển vở đang mở trên bàn chật.',
      minChoices: 2,
      options: [
        opt('A', 'Dùng bình nước có nắp vặn thay cho cốc hở', 'Chống đổ cực tốt'),
        opt('B', 'Đặt cốc ra một góc xa vở hoặc bàn phụ kế bên', 'Giảm nguy cơ ướt vở'),
        opt('C', 'Đổ ít nước hơn mỗi lần (chỉ nửa cốc)', 'Đỡ tràn nhiều nếu lỡ tay'),
        opt('D', 'Đặt cốc lên ngay chính giữa quyển vở cho dễ nhớ', 'Càng dễ đổ ướt vở!'),
      ],
    },
    answer: {
      mode: 'multi_solution',
      minChoices: 2,
      validOptionIds: ['A', 'B', 'C'],
    },
    acceptableAlternatives: [
      { answer: 'Dùng khay/giá kẹp bình nước cạnh bàn', reason: 'Ý tưởng thiết kế cực hay!' },
    ],
    explanation: 'Đổi sang bình có nắp, chuyển vị trí xa vở, hoặc rót vừa đủ đều giúp giảm hẳn nguy cơ ướt sách vở!',
    hints: [
      { level: 1, text: 'Nếu đổi từ cốc hở sang loại đựng khác thì sao?' },
      { level: 2, text: 'Đặt cốc ở chỗ nào để tay viết bài không vung trúng?' },
      { level: 3, text: 'Có tận 3 cách đều rất thông minh đấy!' },
    ],
    parentGuide: {
      setup: 'Giúp con phân biệt "phòng tránh từ trước" khác với "đổ rồi mới lau".',
      householdTip: 'Cùng con chọn ngay 1 vị trí cố định an toàn trên bàn học cho bình nước.',
      avoid: 'Đừng quên hỏi con ưu điểm của từng cách.',
    },
    householdActivity: 'Khảo sát bàn học thật: tìm 1 cải tiến nhỏ giúp góc học gọn và ít bị đổ đồ nhất.',
    extensionQuestions: [
      'Cách nào tốn ít công sức nhất nhưng vẫn rất hiệu quả?',
      'Còn góc nào trong nhà cũng cần sắp xếp lại kiểu phòng tránh như vậy?',
    ],
    observationCriteria: [
      'Trẻ nghĩ ra giải pháp phòng ngừa trước khi sự cố xảy ra.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['phong-tranh', 'thiet-ke', 'nhieu-cach'],
    variants: [
      {
        id: 'RSN-MUL-003-V1',
        label: 'Biến thể Hộp bút hay rơi xuống đất',
        contextNote: 'Áp dụng cách phòng ngừa tương tự.',
        displayData: {
          scenario: 'Mỗi lần viết bài bút hay lăn khỏi mặt bàn rơi xuống sàn.',
          minChoices: 2,
          options: [
            opt('A', 'Đặt bút nằm ngang vào rãnh hoặc hộp bút', 'Không lăn đi được'),
            opt('B', 'Dùng bút chì có cạnh lục giác thay vì tròn trơn', 'Khó lăn hơn'),
            opt('C', 'Kê 1 quyển vở hoặc thước chắn mép bàn', 'Giữ bút lại'),
            opt('D', 'Cứ để sát mép bàn rồi rơi lại cúi nhặt', 'Mất thời gian, dễ gãy ngòi'),
          ],
        },
        answer: { mode: 'multi_solution', minChoices: 2, validOptionIds: ['A', 'B', 'C'] },
      },
      {
        id: 'RSN-MUL-003-V2',
        label: 'Biến thể Chìa khóa hay thất lạc',
        contextNote: 'Đề xuất cách ghi nhớ và sắp xếp.',
        displayData: {
          scenario: 'Cả nhà hay tốn thời gian đi tìm chìa khóa trước khi ra cửa.',
          minChoices: 2,
          options: [
            opt('A', 'Làm 1 móc treo cố định ngay cạnh cửa ra vào', 'Dễ thấy và thành thói quen'),
            opt('B', 'Đặt 1 chiếc đĩa nhỏ đựng riêng chìa khóa trên tủ giày', 'Gọn gàng'),
            opt('C', 'Mỗi hôm bỏ vào một túi áo khác nhau cho bất ngờ', 'Càng khó tìm hơn'),
            opt('D', 'Gắn móc khóa màu nổi bật dễ nhìn', 'Dễ tìm thấy'),
          ],
        },
        answer: { mode: 'multi_solution', minChoices: 2, validOptionIds: ['A', 'B', 'D'] },
      },
    ],
  },

  {
    id: 'RSN-MUL-004',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-multi',
    templateId: 'TPL-RSN-MUL-2',
    ageGroup: '6-8',
    title: 'Làm sao để đo chiều dài cái bàn khi không có thước?',
    thinkingGoal: 'Tư duy sáng tạo tìm công cụ thay thế quen thuộc để giải quyết bài toán thực tế.',
    difficulty: 3,
    question: 'Cả nhà muốn biết cái bàn dài bao nhiêu nhưng chưa có thước kẻ. Con chọn ÍT NHẤT 2 cách để đo!',
    rephrasePrompt: 'Không có thước thì dùng thứ gì có độ dài đều nhau để đặt nối tiếp từ đầu này sang đầu kia bàn?',
    whyPrompt: 'Nếu đo bằng gang tay ba và gang tay con thì số lượng có giống nhau không? Vì sao?',
    challengePrompt: 'Đứng dậy đo thử chiều dài bàn ăn nhà mình bằng gang tay của con ngay nhé!',
    displayData: {
      scenario: 'Cần so sánh xem cái bàn ăn có kê lọt vào góc phòng mới không nhưng không tìm thấy thước.',
      minChoices: 2,
      options: [
        opt('A', 'Đo bằng gang tay (mấy gang tay của mẹ)', 'Rất tiện, luôn có sẵn'),
        opt('B', 'Dùng 1 sợi dây cắt đúng bằng chiều dài bàn để ướm vào góc phòng', 'Chính xác tuyệt đối!'),
        opt('C', 'Xếp nối tiếp quyển vở hoặc cây bút giống nhau dọc mép bàn', 'Đo theo đơn vị đều nhau'),
        opt('D', 'Nhắm mắt đoán bừa 1 con số bất kỳ', 'Không chính xác'),
      ],
    },
    answer: {
      mode: 'multi_solution',
      minChoices: 2,
      validOptionIds: ['A', 'B', 'C'],
    },
    acceptableAlternatives: [
      { answer: 'Đo bằng bước chân hoặc gạch lát nền dưới sàn', reason: 'Ý tưởng cực kỳ trực quan và thông minh!' },
    ],
    explanation: 'Sợi dây cắt bằng chiều dài bàn, gang tay hoặc vật giống nhau xếp nối tiếp đều là công cụ đo thay thế rất thông minh!',
    hints: [
      { level: 1, text: 'Dùng chính bàn tay của mình để đo thử xem!' },
      { level: 2, text: 'Nếu có 1 sợi dây dài, mình có thể kéo căng từ đầu bàn tới cuối bàn không?' },
      { level: 3, text: 'Vật nào có độ dài giống nhau đều xếp nối tiếp đo được hết!' },
    ],
    parentGuide: {
      setup: 'Bài này mang tính khám phá cực cao — làm thật với sợi dây hoặc gang tay ngay tại chỗ!',
      householdTip: 'Cùng con đo 1 cạnh bàn bằng gang tay con rồi bằng gang tay ba/mẹ để so sánh sự thú vị.',
      avoid: 'Đừng đòi hỏi số liệu cm chính xác.',
    },
    householdActivity: 'Thử nghiệm đo chiều rộng 1 chiếc bàn bằng 2 cách: gang tay và chiều dài 1 cây bút chì.',
    extensionQuestions: [
      'Trong 3 cách (gang tay, sợi dây, xếp bút), cách nào dễ ướm vào góc phòng nhất?',
      'Vì sao cùng 1 cái bàn mà con đo được 10 gang còn ba đo chỉ được 6 gang?',
    ],
    observationCriteria: [
      'Trẻ hiểu nguyên lý "đơn vị đo thay thế" và so sánh được ưu thế từng cách.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['do-luong', 'sang-tao', 'nhieu-cach'],
    variants: [
      {
        id: 'RSN-MUL-004-V1',
        label: 'Biến thể Đếm xem 1 rổ có nhiều hạt đậu không',
        contextNote: 'Suy nghĩ nhiều cách chia/đếm thông minh.',
        displayData: {
          scenario: 'Có một đĩa rất nhiều hạt đậu, muốn đếm nhanh mà ít bị nhầm.',
          minChoices: 2,
          options: [
            opt('A', 'Gom thành từng nhóm 5 hạt hoặc 10 hạt rồi đếm', 'Nhanh và dễ kiểm tra'),
            opt('B', 'Xếp thành từng hàng thẳng đều nhau', 'Dễ nhìn'),
            opt('C', 'Đổ lộn xộn rồi vừa đếm vừa trộn lại', 'Rất dễ đếm nhầm'),
            opt('D', 'Chia đôi cho 2 người đếm riêng rồi cộng lại', 'Hợp tác nhanh hơn'),
          ],
        },
        answer: { mode: 'multi_solution', minChoices: 2, validOptionIds: ['A', 'B', 'D'] },
      },
      {
        id: 'RSN-MUL-004-V2',
        label: 'Biến thể Cắt đôi tờ giấy không có thước/kéo',
        contextNote: 'Dùng cách gấp đôi!',
        displayData: {
          scenario: 'Muốn chia tờ giấy chữ nhật thành 2 nửa bằng nhau mà không có thước kẻ.',
          minChoices: 2,
          options: [
            opt('A', 'Gấp đôi cho 2 mép trùng khít rồi miết nếp giữa', 'Chính xác và nhanh nhất'),
            opt('B', 'Dùng sợi dây đo chiều dài rồi gập đôi dây tìm điểm giữa', 'Thông minh'),
            opt('C', 'Xé bừa không cần nhìn mép', 'Lệch hẳn 2 bên'),
            opt('D', 'Dùng một đồ vật hình chữ nhật nhỏ hơn đặt làm mốc so hai đầu', 'Khá chính xác'),
          ],
        },
        answer: { mode: 'multi_solution', minChoices: 2, validOptionIds: ['A', 'B', 'D'] },
      },
    ],
  },

  {
    id: 'RSN-MUL-005',
    competencyId: 'reasoning',
    gameTypeId: 'rsn-multi',
    templateId: 'TPL-RSN-MUL-2',
    ageGroup: '6-8',
    title: 'Làm sao giữ căn phòng mát hơn vào trưa nắng?',
    thinkingGoal: 'Đề xuất nhiều giải pháp tiết kiệm và thân thiện cho một vấn đề đời thường.',
    difficulty: 3,
    question: 'Trưa hè nắng nóng chiếu thẳng vào phòng. Ngoài cách bật máy lạnh thật thấp, con tìm ÍT NHẤT 2 cách giúp phòng mát hơn!',
    rephrasePrompt: 'Nghĩ xem ánh nắng đi vào phòng từ đâu, và mình làm sao để thông gió tự nhiên?',
    whyPrompt: 'Cách nào vừa giúp mát vừa tiết kiệm điện nhất?',
    challengePrompt: 'Trưa mai hai mẹ con thử kéo rèm phía có nắng xem phòng có dễ chịu hơn thật không!',
    displayData: {
      scenario: 'Mặt trời chiếu gay gắt xuyên qua cửa kính vào phòng làm căn phòng rất nóng.',
      minChoices: 2,
      options: [
        opt('A', 'Kéo rèm cửa lại để chắn nắng chiếu thẳng vào kính', 'Giảm nóng rõ rệt'),
        opt('B', 'Mở cửa sổ phía râm mát và dùng quạt để lưu thông gió', 'Tiết kiệm điện'),
        opt('C', 'Đóng hết rèm + bật máy lạnh ở mức vừa phải (26–27°C) kết hợp quạt', 'Mát đều & đỡ tốn điện'),
        opt('D', 'Mở tung cả cửa kính lúc nắng gắt khi đang bật máy lạnh', 'Vừa nóng vừa rất tốn điện'),
      ],
    },
    answer: {
      mode: 'multi_solution',
      minChoices: 2,
      validOptionIds: ['A', 'B', 'C'],
    },
    acceptableAlternatives: [
      { answer: 'Trồng thêm cây xanh ngoài ban công che bóng', reason: 'Giải pháp dài hạn tuyệt vời!' },
    ],
    explanation: 'Kéo rèm chắn nắng, thông gió phía râm mát, hoặc phối hợp quạt với nhiệt độ máy lạnh vừa phải đều giúp phòng mát và tiết kiệm điện hơn.',
    hints: [
      { level: 1, text: 'Thứ gì đang chiếu thẳng qua cửa kính làm nóng căn phòng?' },
      { level: 2, text: 'Đồ vật nào treo ngay cửa sổ giúp chắn ánh nắng đó?' },
      { level: 3, text: 'Khi đang bật máy lạnh thì tuyệt đối không mở toang cửa nhé.' },
    ],
    parentGuide: {
      setup: 'Khuyến khích con quan sát xem buổi trưa phòng nào trong nhà mát nhất và vì sao.',
      householdTip: 'Rủ con làm "đội trưởng tiết kiệm năng lượng" kéo rèm buổi trưa giúp gia đình.',
      avoid: 'Đừng quên hỏi ý tưởng dài hạn (ví dụ trồng thêm cây ngoài hiên).',
    },
    householdActivity: 'Thử đo cảm nhận: đứng sát cửa kính kéo rèm và không kéo rèm để con tự thấy khác biệt.',
    extensionQuestions: [
      'Vì sao uống nước đủ và mặc quần áo thoáng mát cũng giúp mình dễ chịu hơn?',
      'Buổi sáng sớm khi trời còn mát thì có nên mở cửa sổ đón gió không?',
    ],
    observationCriteria: [
      'Trẻ nghĩ ra nhiều hướng giải quyết (chắn nguồn nóng, thông gió, tiết kiệm điện).',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['doi-song', 'tiet-kiem', 'nhieu-cach'],
    variants: [
      {
        id: 'RSN-MUL-005-V1',
        label: 'Biến thể Giảm rác nhựa khi đi dã ngoại',
        contextNote: 'Nhiều cách bảo vệ môi trường khi đi chơi.',
        displayData: {
          scenario: 'Cả nhà đi công viên chơi cả buổi chiều và muốn mang ít rác nhựa nhất.',
          minChoices: 2,
          options: [
            opt('A', 'Mang bình nước cá nhân dùng nhiều lần', 'Giảm chai nhựa'),
            opt('B', 'Dùng hộp đựng trái cây rửa sạch dùng lại', 'Không cần túi nilon'),
            opt('C', 'Mang túi vải để đựng đồ dùng chung', 'Rất tiện'),
            opt('D', 'Mua thật nhiều chai nước dùng một lần rồi bỏ lại bãi cỏ', 'Gây ô nhiễm'),
          ],
        },
        answer: { mode: 'multi_solution', minChoices: 2, validOptionIds: ['A', 'B', 'C'] },
      },
      {
        id: 'RSN-MUL-005-V2',
        label: 'Biến thể Giúp ông bà đỡ mỏi khi đi chợ',
        contextNote: 'Tư duy đồng cảm và sáng tạo giải pháp.',
        displayData: {
          scenario: 'Bà hay phải xách túi rau nặng từ chợ về nhà hơi xa.',
          minChoices: 2,
          options: [
            opt('A', 'Dùng xe kéo đi chợ có bánh xe nhỏ', 'Đỡ mỏi tay'),
            opt('B', 'Ba mẹ hoặc con đi cùng xách phụ đồ', 'Hợp tác gia đình'),
            opt('C', 'Chia thành 2 lần mua nhỏ gọn nhẹ hơn', 'Giảm sức nặng'),
            opt('D', 'Mua dồn thêm thật nhiều đồ nặng một lần', 'Càng mệt hơn'),
          ],
        },
        answer: { mode: 'multi_solution', minChoices: 2, validOptionIds: ['A', 'B', 'C'] },
      },
    ],
  },
];
