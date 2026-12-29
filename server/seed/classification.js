// Competency B: Phân loại và nhận biết đặc điểm (6 game types × 5 exercises = 30 curated exercises + 60 variants)

const item = (id, shape, color, label, extra = {}) => ({
  id, shape, color, label, ...extra,
});

export const CLASSIFICATION_EXERCISES = [
  // =========================================================================
  // 7. cls-sort — Đưa đồ vật về đúng nhóm (5 bài)
  // =========================================================================
  {
    id: 'CLS-SRT-001',
    competencyId: 'classification',
    gameTypeId: 'cls-sort',
    templateId: 'TPL-CLS-SRT-1',
    ageGroup: '6-8',
    title: 'Đồ ăn hay đồ dùng học tập?',
    thinkingGoal: 'Phân loại đồ vật quen thuộc dựa trên công dụng chính.',
    difficulty: 1,
    question: 'Con hãy giúp xếp từng món đồ vào đúng chiếc giỏ: "Đồ ăn được" và "Đồ dùng học tập"!',
    rephrasePrompt: 'Với từng món, con tự hỏi: "Mình ăn món này hay mình dùng nó để học bài?"',
    whyPrompt: 'Cả 3 món trong giỏ Đồ dùng học tập giống nhau ở điểm nào?',
    challengePrompt: 'Con nhìn quanh phòng và kể thêm 1 món cho mỗi giỏ nhé!',
    displayData: {
      baskets: [
        { id: 'food', label: 'Đồ ăn được', color: '#2B8A6E' },
        { id: 'study', label: 'Đồ dùng học tập', color: '#3B66B0' },
      ],
      items: [
        item('i1', 'apple', '#E54D42', 'Quả táo'),
        item('i2', 'book', '#3B66B0', 'Quyển sách'),
        item('i3', 'banana', '#F4C542', 'Quả chuối'),
        item('i4', 'pencil', '#D97724', 'Bút chì'),
        item('i5', 'orange', '#F08C2E', 'Quả cam'),
        item('i6', 'ruler', '#5B8FB9', 'Thước kẻ'),
      ],
    },
    answer: {
      mapping: { i1: 'food', i2: 'study', i3: 'food', i4: 'study', i5: 'food', i6: 'study' },
    },
    acceptableAlternatives: [],
    explanation: 'Táo, chuối, cam là đồ ăn. Sách, bút chì, thước kẻ dùng để học tập.',
    hints: [
      { level: 1, text: 'Con hãy chọn món dễ nhất trước — món nào mình ăn được khi đói?' },
      { level: 2, text: 'Mỗi chiếc giỏ cần đúng 3 món.' },
      { level: 3, text: 'Những món còn lại dùng trong cặp sách đi học đấy.' },
    ],
    parentGuide: {
      setup: 'Để con chạm vào món đồ rồi chạm vào chiếc giỏ con chọn.',
      householdTip: 'Bày 6 món thật (bát, thìa, bút, tẩy, quyển vở, quả cam) lên bàn và dùng 2 cái rổ để xếp.',
      avoid: 'Tránh nhắc trước khi con còn đang đọc tên từng món.',
    },
    householdActivity: 'Phụ ba mẹ phân loại đồ khô và đồ dùng khi dọn gọn bàn ăn hoặc bàn học.',
    extensionQuestions: [
      'Một cục tẩy có mùi thơm giống quả dâu thì xếp vào giỏ nào? Vì sao?',
      'Nếu chia theo màu sắc thay vì công dụng thì sẽ chia ra sao?',
    ],
    observationCriteria: [
      'Trẻ xếp đúng theo công dụng và giải thích được tiêu chí.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['cong-dung', 'doi-song', 'co-ban'],
    variants: [
      {
        id: 'CLS-SRT-001-V1',
        label: 'Biến thể Ở bếp hay Phòng ngủ',
        contextNote: 'Đổi sang phân loại theo phòng trong nhà.',
        displayData: {
          baskets: [
            { id: 'kitchen', label: 'Nhà bếp', color: '#D97724' },
            { id: 'bedroom', label: 'Phòng ngủ', color: '#8B5CF6' },
          ],
          items: [
            item('i1', 'spoon', '#6B7280', 'Cái thìa'),
            item('i2', 'pillow', '#5B8FB9', 'Cái gối'),
            item('i3', 'cup', '#2B8A6E', 'Cái cốc'),
            item('i4', 'lamp', '#F2B830', 'Đèn ngủ'),
          ],
        },
        answer: { mapping: { i1: 'kitchen', i2: 'bedroom', i3: 'kitchen', i4: 'bedroom' } },
      },
      {
        id: 'CLS-SRT-001-V2',
        label: 'Biến thể Biết bay hay Bơi dưới nước',
        contextNote: 'Phân loại theo môi trường sống của con vật.',
        displayData: {
          baskets: [
            { id: 'sky', label: 'Biết bay', color: '#3B66B0' },
            { id: 'water', label: 'Sống dưới nước', color: '#2B8A6E' },
          ],
          items: [
            item('i1', 'bird', '#3B66B0', 'Chim'),
            item('i2', 'fish', '#2B8A6E', 'Cá'),
            item('i3', 'butterfly', '#D97724', 'Bướm'),
            item('i4', 'bee', '#F2B830', 'Ong'),
          ],
        },
        answer: { mapping: { i1: 'sky', i2: 'water', i3: 'sky', i4: 'sky' } },
      },
    ],
  },

  {
    id: 'CLS-SRT-002',
    competencyId: 'classification',
    gameTypeId: 'cls-sort',
    templateId: 'TPL-CLS-SRT-2',
    ageGroup: '6-8',
    title: 'Nổi trên nước hay chìm xuống?',
    thinkingGoal: 'Dự đoán và phân loại dựa trên tính chất vật lý trong đời thực.',
    difficulty: 2,
    question: 'Nếu thả nhẹ từng món đồ vào chậu nước, món nào sẽ nổi và món nào sẽ chìm?',
    rephrasePrompt: 'Con nghĩ xem món nào nhẹ, có hơi bên trong (như phao, lá cây) và món nào đặc nặng (như đá, chìa khóa)?',
    whyPrompt: 'Vì sao chiếc lá nhẹ nhưng lại nổi còn hòn đá nhỏ vẫn chìm?',
    challengePrompt: 'Tối nay khi tắm hoặc rửa tay, hai ba con thử thả 3 món an toàn vào chậu nước kiểm chứng nhé!',
    displayData: {
      baskets: [
        { id: 'float', label: 'Nổi trên nước', color: '#3B66B0' },
        { id: 'sink', label: 'Chìm xuống đáy', color: '#6B7280' },
      ],
      items: [
        item('i1', 'leaf', '#2B8A6E', 'Chiếc lá'),
        item('i2', 'brick', '#D97724', 'Viên gạch'),
        item('i3', 'ball', '#E54D42', 'Bóng nhựa rỗng'),
        item('i4', 'key', '#F2B830', 'Chìa khóa sắt'),
        item('i5', 'boat', '#5B8FB9', 'Thuyền giấy'),
        item('i6', 'marble', '#8B5CF6', 'Viên bi thủy tinh'),
      ],
    },
    answer: {
      mapping: { i1: 'float', i2: 'sink', i3: 'float', i4: 'sink', i5: 'float', i6: 'sink' },
    },
    acceptableAlternatives: [],
    explanation: 'Chiếc lá, bóng nhựa rỗng, thuyền giấy nhẹ hơn nên nổi. Gạch, chìa khóa sắt, viên bi đặc và nặng nên chìm xuống đáy.',
    hints: [
      { level: 1, text: 'Thử tưởng tượng cầm từng món trên tay: món nào nặng tay nhất?' },
      { level: 2, text: 'Những đồ vật bằng sắt, đá hoặc thủy tinh đặc thường sẽ làm gì trong nước?' },
      { level: 3, text: 'Bóng có không khí ở trong và chiếc lá mỏng sẽ nổi lên mặt nước.' },
    ],
    parentGuide: {
      setup: 'Cho con dự đoán trước rồi hãy kiểm tra — nếu đoán sai cũng vui vì được làm thí nghiệm thật!',
      householdTip: 'Chuẩn bị 1 thau nước nhỏ với 1 chiếc thìa inox, 1 nút chai nhựa, 1 cái lá, 1 đồng xu để con thử nghiệm.',
      avoid: 'Tránh bắt con nhớ thuộc — hãy để con rút kinh nghiệm từ vật liệu.',
    },
    householdActivity: 'Thí nghiệm nhỏ "Nổi hay Chìm" tại chậu nước phòng tắm với 4 món đồ an toàn.',
    extensionQuestions: [
      'Cái thuyền bằng sắt rất nặng nhưng tại sao lại nổi được trên biển?',
      'Nếu thuyền giấy bị ngấm nước lâu thì chuyện gì sẽ xảy ra?',
    ],
    observationCriteria: [
      'Trẻ giải thích được liên hệ giữa vật liệu/độ đặc và việc nổi–chìm.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['noi-chim', 'thi-nghiem', 'vat-ly'],
    variants: [
      {
        id: 'CLS-SRT-002-V1',
        label: 'Biến thể Cần điện / Không cần điện',
        contextNote: 'Phân loại theo nguồn năng lượng hoạt động.',
        displayData: {
          baskets: [
            { id: 'elec', label: 'Cần điện / pin', color: '#F08C2E' },
            { id: 'manual', label: 'Không cần điện', color: '#2B8A6E' },
          ],
          items: [
            item('i1', 'fan', '#3B66B0', 'Quạt máy'),
            item('i2', 'broom', '#D97724', 'Cái chổi'),
            item('i3', 'tv', '#8B5CF6', 'Ti vi'),
            item('i4', 'chair', '#2B8A6E', 'Cái ghế'),
          ],
        },
        answer: { mapping: { i1: 'elec', i2: 'manual', i3: 'elec', i4: 'manual' } },
      },
      {
        id: 'CLS-SRT-002-V2',
        label: 'Biến thể Cứng hay Mềm',
        contextNote: 'Phân loại theo cảm giác khi sờ.',
        displayData: {
          baskets: [
            { id: 'soft', label: 'Mềm mại', color: '#8B5CF6' },
            { id: 'hard', label: 'Cứng chắc', color: '#6B7280' },
          ],
          items: [
            item('i1', 'pillow', '#5B8FB9', 'Cái gối'),
            item('i2', 'brick', '#D97724', 'Viên gạch'),
            item('i3', 'shirt', '#E54D42', 'Chiếc áo'),
            item('i4', 'spoon', '#6B7280', 'Cái thìa sắt'),
          ],
        },
        answer: { mapping: { i1: 'soft', i2: 'hard', i3: 'soft', i4: 'hard' } },
      },
    ],
  },

  {
    id: 'CLS-SRT-003',
    competencyId: 'classification',
    gameTypeId: 'cls-sort',
    templateId: 'TPL-CLS-SRT-1',
    ageGroup: '6-8',
    title: 'Đồ dùng cho ngày nắng hay ngày mưa?',
    thinkingGoal: 'Liên hệ đặc điểm đồ vật với hoàn cảnh sử dụng trong thực tế.',
    difficulty: 1,
    question: 'Khi chuẩn bị ra ngoài, món nào hợp với ngày nắng gắt, món nào hợp với ngày trời mưa?',
    rephrasePrompt: 'Con tưởng tượng bước ra cửa vào 2 ngày khác nhau: ngày nắng chang chang và ngày mưa rào.',
    whyPrompt: 'Nếu mang nhầm áo mưa đi giữa trời nắng trưa thì sẽ thấy thế nào?',
    challengePrompt: 'Nếu cả ngày vừa có lúc nắng vừa có lúc mưa thì con chọn mang món nào hữu ích nhất?',
    displayData: {
      baskets: [
        { id: 'sun', label: 'Ngày nắng', color: '#F08C2E' },
        { id: 'rain', label: 'Ngày mưa', color: '#3B66B0' },
      ],
      items: [
        item('i1', 'umbrella', '#3B66B0', 'Ô che mưa'),
        item('i2', 'sunglasses', '#D97724', 'Kính râm'),
        item('i3', 'boot', '#5B8FB9', 'Ủng đi mưa'),
        item('i4', 'hat', '#F2B830', 'Mũ rộng vành'),
        item('i5', 'raincoat', '#2B8A6E', 'Áo mưa'),
        item('i6', 'fan', '#E54D42', 'Quạt tay'),
      ],
    },
    answer: {
      mapping: { i1: 'rain', i2: 'sun', i3: 'rain', i4: 'sun', i5: 'rain', i6: 'sun' },
    },
    acceptableAlternatives: [
      { answer: 'Chiếc ô (dù) cho vào cả ngày nắng', reason: 'Thực tế chiếc ô che được cả nắng lẫn mưa — rất đáng khen nếu con phát hiện ra!' },
    ],
    explanation: 'Kính râm, mũ rộng vành, quạt tay giúp chống nắng nóng. Ô, ủng đi mưa, áo mưa giúp tránh ướt. (Riêng chiếc ô có thể che cả nắng nữa!)',
    hints: [
      { level: 1, text: 'Món nào giúp người mình không bị ướt?' },
      { level: 2, text: 'Món nào giúp che mắt và làm mát khi trời nóng?' },
      { level: 3, text: 'Ủng và áo mưa chắc chắn dành cho ngày mưa rồi!' },
    ],
    parentGuide: {
      setup: 'Nếu con bảo "cái ô che nắng cũng được mà!", hãy khen ngay tư duy thực tế của con.',
      householdTip: 'Mỗi sáng trước khi đi học, nhờ con nhìn trời rồi chọn 1 đồ dùng phù hợp.',
      avoid: 'Đừng ép câu trả lời cứng nhắc nếu con đưa lý do thực tế hợp lý.',
    },
    householdActivity: 'Cùng con soạn giả định 2 chiếc ba lô nhỏ: "Đi biển ngày nắng" và "Đi học ngày mưa".',
    extensionQuestions: [
      'Còn món đồ nào dùng được cả khi nắng lẫn khi mưa không?',
      'Ngày trời rét lạnh thì mình sẽ lập thêm một giỏ khác gồm những gì?',
    ],
    observationCriteria: [
      'Trẻ phân loại đúng theo thời tiết và nhận ra trường hợp giao thoa (chiếc ô).',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['thoi-tiet', 'thuc-te', 'da-nghia'],
    variants: [
      {
        id: 'CLS-SRT-003-V1',
        label: 'Biến thể Ngày hay Đêm',
        contextNote: 'Đổi sang hoạt động/đồ vật ban ngày và ban đêm.',
        displayData: {
          baskets: [
            { id: 'day', label: 'Ban ngày', color: '#F2B830' },
            { id: 'night', label: 'Ban đêm', color: '#5B67CA' },
          ],
          items: [
            item('i1', 'sun', '#F2B830', 'Mặt trời'),
            item('i2', 'moon', '#5B67CA', 'Mặt trăng'),
            item('i3', 'pillow', '#8B5CF6', 'Cái gối ngủ'),
            item('i4', 'sunglasses', '#D97724', 'Kính râm'),
          ],
        },
        answer: { mapping: { i1: 'day', i2: 'night', i3: 'night', i4: 'day' } },
      },
      {
        id: 'CLS-SRT-003-V2',
        label: 'Biến thể Trong nhà hay Ngoài trời',
        contextNote: 'Phân loại đồ dùng/trò chơi theo không gian.',
        displayData: {
          baskets: [
            { id: 'indoor', label: 'Chơi trong nhà', color: '#2B8A6E' },
            { id: 'outdoor', label: 'Chơi ngoài trời', color: '#D97724' },
          ],
          items: [
            item('i1', 'book', '#3B66B0', 'Đọc sách'),
            item('i2', 'kite', '#E54D42', 'Thả diều'),
            item('i3', 'bike', '#2B8A6E', 'Đạp xe'),
            item('i4', 'puzzle', '#8B5CF6', 'Xếp hình'),
          ],
        },
        answer: { mapping: { i1: 'indoor', i2: 'outdoor', i3: 'outdoor', i4: 'indoor' } },
      },
    ],
  },

  {
    id: 'CLS-SRT-004',
    competencyId: 'classification',
    gameTypeId: 'cls-sort',
    templateId: 'TPL-CLS-SRT-2',
    ageGroup: '6-8',
    title: 'Phân loại rác 3 ngăn ở nhà',
    thinkingGoal: 'Phân loại vào 3 nhóm cùng lúc dựa trên bản chất vật liệu.',
    difficulty: 2,
    question: 'Giúp gia đình bỏ đúng 3 thùng rác: "Thức ăn thừa / lá cây", "Đồ tái chế (giấy, chai nhựa)" và "Cần xử lý riêng (pin cũ)"!',
    rephrasePrompt: 'Con xét từng món: nó là đồ tự nhiên mau phân hủy, đồ nhựa/giấy tái chế được, hay pin nguy hiểm?',
    whyPrompt: 'Vì sao không nên ném pin cũ chung với vỏ chuối?',
    challengePrompt: 'Tối nay khi dọn nhà, con thử nhìn xem gia đình mình bỏ chai nhựa ở đâu nhé!',
    displayData: {
      baskets: [
        { id: 'organic', label: 'Hữu cơ (vỏ quả, lá)', color: '#2B8A6E' },
        { id: 'recycle', label: 'Tái chế (giấy, nhựa)', color: '#3B66B0' },
        { id: 'hazard', label: 'Pin / rác đặc biệt', color: '#E54D42' },
      ],
      items: [
        item('i1', 'banana', '#F4C542', 'Vỏ chuối'),
        item('i2', 'bottle', '#3B66B0', 'Chai nhựa sạch'),
        item('i3', 'battery', '#E54D42', 'Viên pin cũ'),
        item('i4', 'leaf', '#2B8A6E', 'Lá cây rụng'),
        item('i5', 'box', '#D97724', 'Thùng giấy carton'),
        item('i6', 'apple', '#E54D42', 'Lõi quả táo'),
      ],
    },
    answer: {
      mapping: { i1: 'organic', i2: 'recycle', i3: 'hazard', i4: 'organic', i5: 'recycle', i6: 'organic' },
    },
    acceptableAlternatives: [],
    explanation: 'Vỏ chuối, lá cây, lõi táo là rác hữu cơ. Chai nhựa sạch và thùng carton tái chế được. Pin cũ có chất hại nên bỏ riêng.',
    hints: [
      { level: 1, text: 'Món nào đến từ cây cối và thức ăn tự nhiên?' },
      { level: 2, text: 'Món nào làm từ giấy hoặc nhựa còn dùng làm đồ mới được?' },
      { level: 3, text: 'Chỉ còn 1 món có chứa hóa chất không được vứt lẫn — đó là viên pin cũ.' },
    ],
    parentGuide: {
      setup: 'Trò chơi gắn liền thói quen tốt hàng ngày ở gia đình.',
      householdTip: 'Chuẩn bị 3 tờ giấy ghi nhãn đặt cạnh nhau, cho con thử xếp 3 món rác sạch thật.',
      avoid: 'Tránh biến thành bài học nặng nề — chỉ nhấn mạnh lý do "pin làm bẩn đất và nước".',
    },
    householdActivity: 'Thực hành phân loại vỏ hộp sữa, vỏ trái cây và giấy nháp sau giờ ăn chiều.',
    extensionQuestions: [
      'Còn cách nào tái sử dụng thùng giấy carton ở nhà thay vì vứt đi không?',
      'Nếu chai nhựa còn đầy nước ngọt thì có bỏ ngay vào thùng tái chế không?',
    ],
    observationCriteria: [
      'Trẻ quản lý được 3 nhóm phân loại cùng lúc.',
      'Trẻ hiểu lý do cần tách riêng pin cũ.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['3-nhom', 'moi-truong', 'doi-song'],
    variants: [
      {
        id: 'CLS-SRT-004-V1',
        label: 'Biến thể 3 phương tiện đi lại',
        contextNote: 'Đường bộ, đường thủy, đường hàng không.',
        displayData: {
          baskets: [
            { id: 'land', label: 'Đường bộ', color: '#D97724' },
            { id: 'water', label: 'Đường thủy', color: '#3B66B0' },
            { id: 'air', label: 'Đường không', color: '#8B5CF6' },
          ],
          items: [
            item('i1', 'car', '#E54D42', 'Ô tô'),
            item('i2', 'boat', '#3B66B0', 'Tàu thủy'),
            item('i3', 'plane', '#8B5CF6', 'Máy bay'),
            item('i4', 'bike', '#2B8A6E', 'Xe đạp'),
          ],
        },
        answer: { mapping: { i1: 'land', i2: 'water', i3: 'air', i4: 'land' } },
      },
      {
        id: 'CLS-SRT-004-V2',
        label: 'Biến thể 3 nhóm hình học',
        contextNote: 'Xếp theo số cạnh: 0 cạnh, 3 cạnh, 4 cạnh.',
        displayData: {
          baskets: [
            { id: 'c0', label: 'Không góc nhọn', color: '#3B66B0' },
            { id: 'c3', label: '3 cạnh', color: '#2B8A6E' },
            { id: 'c4', label: '4 cạnh', color: '#D97724' },
          ],
          items: [
            item('i1', 'circle', '#3B66B0', 'Hình tròn'),
            item('i2', 'triangle', '#2B8A6E', 'Tam giác'),
            item('i3', 'square', '#E54D42', 'Hình vuông'),
            item('i4', 'diamond', '#8B5CF6', 'Hình thoi'),
          ],
        },
        answer: { mapping: { i1: 'c0', i2: 'c3', i3: 'c4', i4: 'c4' } },
      },
    ],
  },

  {
    id: 'CLS-SRT-005',
    competencyId: 'classification',
    gameTypeId: 'cls-sort',
    templateId: 'TPL-CLS-SRT-2',
    ageGroup: '6-8',
    title: 'Đồ có thể xếp chồng hay dễ lăn?',
    thinkingGoal: 'Phân loại theo đặc tính hình học 3D ảnh hưởng tới cách cất giữ.',
    difficulty: 3,
    question: 'Cất đồ vào kệ: món nào mặt phẳng nên xếp chồng lên nhau gọn gàng, món nào cong tròn dễ lăn mất?',
    rephrasePrompt: 'Thử tưởng tượng đặt món đó đứng yên trên mặt bàn hơi dốc: nó đứng im hay lăn đi?',
    whyPrompt: 'Nếu muốn xếp quả cam lên bàn mà không lăn thì con sẽ làm cách nào?',
    challengePrompt: 'Tìm quanh nhà 1 món vừa có mặt phẳng vừa lăn được (như hộp sữa tròn / lon nước)!',
    displayData: {
      baskets: [
        { id: 'stack', label: 'Mặt phẳng (dễ xếp chồng)', color: '#D97724' },
        { id: 'roll', label: 'Tròn cong (dễ lăn)', color: '#3B66B0' },
      ],
      items: [
        item('i1', 'book', '#2B8A6E', 'Quyển sách'),
        item('i2', 'ball', '#E54D42', 'Quả bóng'),
        item('i3', 'box', '#D97724', 'Hộp quà'),
        item('i4', 'orange', '#F08C2E', 'Quả cam'),
        item('i5', 'brick', '#6B7280', 'Khối gạch vuông'),
        item('i6', 'marble', '#8B5CF6', 'Viên bi'),
      ],
    },
    answer: {
      mapping: { i1: 'stack', i2: 'roll', i3: 'stack', i4: 'roll', i5: 'stack', i6: 'roll' },
    },
    acceptableAlternatives: [],
    explanation: 'Sách, hộp quà, gạch vuông có mặt phẳng nên chồng lên nhau được. Bóng, cam, viên bi cong tròn nên dễ lăn.',
    hints: [
      { level: 1, text: 'Nếu con đặt chồng 2 món giống nhau lên nhau, món nào sẽ đứng vững?' },
      { level: 2, text: 'Món nào có bề mặt phẳng lì?' },
      { level: 3, text: 'Những vật tròn vo như quả cam hay viên bi dễ lăn lóc xuống sàn.' },
    ],
    parentGuide: {
      setup: 'Chủ động lấy 1 quyển sách và 1 quả cam để con tự đặt thử chồng lên nhau.',
      householdTip: 'Khám phá thêm hộp tròn (hình trụ): đặt đứng thì xếp chồng được, đặt nằm thì lăn!',
      avoid: 'Đừng dùng tên hình khối 3D phức tạp (hình cầu/hình lập phương) nếu con chưa cần.',
    },
    householdActivity: 'Thử nghiệm xếp chồng 4 món đồ thật trong nhà và xem món nào "vừa xếp chồng được vừa lăn được".',
    extensionQuestions: [
      'Cái lon sữa đặt nằm xuống sẽ lăn, nhưng đặt đứng lên thì sao?',
      'Vì sao bánh xe ô tô lại làm hình tròn chứ không làm hình vuông?',
    ],
    observationCriteria: [
      'Trẻ giải thích dựa trên mặt phẳng / mặt cong.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['hinh-3d', 'xep-chong', 'lan-duoc'],
    variants: [
      {
        id: 'CLS-SRT-005-V1',
        label: 'Biến thể Có bánh xe / Không bánh xe',
        contextNote: 'Phân loại phương tiện/đồ vật di chuyển bằng bánh xe.',
        displayData: {
          baskets: [
            { id: 'wheel', label: 'Có bánh xe', color: '#3B66B0' },
            { id: 'nowheel', label: 'Không có bánh xe', color: '#2B8A6E' },
          ],
          items: [
            item('i1', 'car', '#E54D42', 'Ô tô'),
            item('i2', 'boat', '#3B66B0', 'Thuyền'),
            item('i3', 'bike', '#2B8A6E', 'Xe đạp'),
            item('i4', 'plane', '#8B5CF6', 'Tàu ngầm / thuyền giấy'),
          ],
        },
        answer: { mapping: { i1: 'wheel', i2: 'nowheel', i3: 'wheel', i4: 'nowheel' } },
      },
      {
        id: 'CLS-SRT-005-V2',
        label: 'Biến thể Giữ nước được / Bị chảy qua',
        contextNote: 'Phân loại vật kín và vật hở/rỗng.',
        displayData: {
          baskets: [
            { id: 'hold', label: 'Đựng được nước', color: '#3B66B0' },
            { id: 'leak', label: 'Không đựng được', color: '#D97724' },
          ],
          items: [
            item('i1', 'cup', '#3B66B0', 'Cốc thủy tinh'),
            item('i2', 'spoon', '#6B7280', 'Dĩa / nĩa'),
            item('i3', 'bottle', '#2B8A6E', 'Chai nhựa'),
            item('i4', 'ruler', '#D97724', 'Thước kẻ'),
          ],
        },
        answer: { mapping: { i1: 'hold', i2: 'leak', i3: 'hold', i4: 'leak' } },
      },
    ],
  },

  // =========================================================================
  // 8. cls-odd — Tìm vật không cùng nhóm (5 bài)
  // =========================================================================
  {
    id: 'CLS-ODD-001',
    competencyId: 'classification',
    gameTypeId: 'cls-odd',
    templateId: 'TPL-CLS-ODD-1',
    ageGroup: '6-8',
    title: 'Ai lạc vào vườn trái cây?',
    thinkingGoal: 'Tìm điểm chung của 3 phần tử và tách phần tử không cùng nhóm.',
    difficulty: 1,
    question: 'Trong 4 món này có 1 món không cùng nhóm với 3 món còn lại. Con chọn món nào?',
    rephrasePrompt: 'Con tìm 3 món giống nhau nhất ở đây, rồi xem món nào đứng lẻ ra.',
    whyPrompt: '3 món còn lại có điểm gì chung?',
    challengePrompt: 'Con hãy nghĩ ra 1 câu đố tương tự gồm 3 đồ dùng học tập và 1 món đồ bếp!',
    displayData: {
      options: [
        { id: 'A', item: item('a', 'apple', '#E54D42', 'Quả táo') },
        { id: 'B', item: item('b', 'orange', '#F08C2E', 'Quả cam') },
        { id: 'C', item: item('c', 'shoe', '#3B66B0', 'Đôi giày') },
        { id: 'D', item: item('d', 'banana', '#F4C542', 'Quả chuối') },
      ],
    },
    answer: { optionId: 'C' },
    acceptableAlternatives: [],
    explanation: 'Táo, cam, chuối đều là trái cây ăn được. Đôi giày là đồ đi ở chân, không ăn được.',
    hints: [
      { level: 1, text: 'Đọc tên cả 4 món: có 3 món cùng mua ở sạp trái cây.' },
      { level: 2, text: 'Món nào không dùng để ăn?' },
      { level: 3, text: 'Tìm đồ vật mang ở chân!' },
    ],
    parentGuide: {
      setup: 'Hỏi lý do trước khi nói đúng hay sai: cách giải thích quan trọng ngang đáp án.',
      householdTip: 'Đặt 3 chiếc thìa và 1 cây bút trên bàn để con tự chỉ ra vật lạc nhóm.',
      avoid: 'Tránh nói "giày không phải trái cây" thay con.',
    },
    householdActivity: 'Trò chơi "Tìm khách lạ": thay phiên nhau bày 4 đồ vật trong nhà, 3 cái cùng nhóm và 1 cái khác.',
    extensionQuestions: [
      'Nếu xét về màu sắc thì món nào cũng có thể coi là khác biệt?',
      'Con thay "Đôi giày" bằng 1 loại quả khác thì cả 4 sẽ cùng nhóm đấy!',
    ],
    observationCriteria: [
      'Trẻ gọi tên được nhóm chung (trái cây / đồ ăn).',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['khac-nhom', 'trai-cay', 'co-ban'],
    variants: [
      {
        id: 'CLS-ODD-001-V1',
        label: 'Biến thể Động vật',
        contextNote: '3 con vật và 1 cái ghế.',
        displayData: {
          options: [
            { id: 'A', item: item('a', 'cat', '#D97724', 'Con mèo') },
            { id: 'B', item: item('b', 'dog', '#8B5CF6', 'Con chó') },
            { id: 'C', item: item('c', 'bird', '#3B66B0', 'Con chim') },
            { id: 'D', item: item('d', 'chair', '#2B8A6E', 'Cái ghế') },
          ],
        },
        answer: { optionId: 'D' },
      },
      {
        id: 'CLS-ODD-001-V2',
        label: 'Biến thể Phương tiện',
        contextNote: '3 phương tiện giao thông và 1 bông hoa.',
        displayData: {
          options: [
            { id: 'A', item: item('a', 'car', '#E54D42', 'Ô tô') },
            { id: 'B', item: item('b', 'flower', '#D97724', 'Bông hoa') },
            { id: 'C', item: item('c', 'bike', '#2B8A6E', 'Xe đạp') },
            { id: 'D', item: item('d', 'boat', '#3B66B0', 'Thuyền') },
          ],
        },
        answer: { optionId: 'B' },
      },
    ],
  },

  {
    id: 'CLS-ODD-002',
    competencyId: 'classification',
    gameTypeId: 'cls-odd',
    templateId: 'TPL-CLS-ODD-2',
    ageGroup: '6-8',
    title: 'Bốn hình đa góc nhìn',
    thinkingGoal: 'Khám phá rằng cùng 1 bộ hình có thể có nhiều đáp án khác nhau tùy tiêu chí.',
    difficulty: 2,
    question: 'Trong 4 hình này, con chọn hình nào khác biệt nhất? (Mỗi cách nhìn đều có thể đúng nếu con giải thích rõ!)',
    rephrasePrompt: 'Con nhìn cả HÌNH DÁNG lẫn MÀU SẮC xem có mấy cách để tìm ra "bạn khác biệt".',
    whyPrompt: 'Còn có thể chọn một hình KHÁC làm hình lạc nhóm theo lý do khác không?',
    challengePrompt: 'Thử đố ba mẹ tìm một đáp án khác với đáp án con vừa chọn!',
    displayData: {
      options: [
        { id: 'A', item: item('a', 'circle', '#E54D42', 'Tròn đỏ') },
        { id: 'B', item: item('b', 'circle', '#E54D42', 'Tròn đỏ') },
        { id: 'C', item: item('c', 'square', '#E54D42', 'Vuông đỏ') },
        { id: 'D', item: item('d', 'circle', '#3B66B0', 'Tròn xanh') },
      ],
    },
    answer: { optionId: 'C' },
    acceptableAlternatives: [
      { answer: 'optionId:D', reason: 'Xét về MÀU SẮC thì 3 hình màu đỏ, riêng Tròn xanh màu xanh — hoàn toàn hợp lý!' },
    ],
    explanation: 'Có 2 đáp án đều đúng! Xét HÌNH DÁNG: Vuông đỏ khác biệt (3 hình tròn). Xét MÀU SẮC: Tròn xanh khác biệt (3 hình đỏ).',
    hints: [
      { level: 1, text: 'Đầu tiên thử chỉ nhìn hình dáng: có mấy hình tròn?' },
      { level: 2, text: 'Bây giờ quên hình đi, chỉ nhìn màu sắc: có mấy hình màu đỏ?' },
      { level: 3, text: 'Cả hai bạn Vuông đỏ và Tròn xanh đều có lý do để khác biệt!' },
    ],
    parentGuide: {
      setup: 'Đây là bài cực hay giúp trẻ thoát khỏi tư duy "chỉ có 1 đáp án duy nhất".',
      householdTip: 'Bày 2 cốc trắng, 1 cốc đỏ, 1 bát trắng để tìm cả 2 đáp án (khác màu hoặc khác loại).',
      avoid: 'Tuyệt đối đừng chấm sai khi con chọn Tròn xanh — hãy hỏi thêm "Còn bạn nào khác nữa theo cách nhìn khác không?"',
    },
    householdActivity: 'Tìm 4 chiếc bút màu/đồ chơi sao cho có ít nhất 2 cách chỉ ra "món khác nhóm".',
    extensionQuestions: [
      'Vì sao câu hỏi này có tận 2 đáp án đúng?',
      'Ngoài đời có khi nào hai người nhìn khác nhau mà cả hai đều có lý không?',
    ],
    observationCriteria: [
      'Trẻ tìm được đáp án thứ nhất và có khả năng đổi góc nhìn tìm thêm đáp án thứ hai.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['da-dap-an', 'goc-nhin', 'linh-hoat'],
    variants: [
      {
        id: 'CLS-ODD-002-V1',
        label: 'Biến thể Kích cỡ + Hình dáng',
        contextNote: 'Có thể chọn hình nhỏ (cỡ) hoặc tam giác (hình).',
        displayData: {
          options: [
            { id: 'A', item: item('a', 'star', '#F2B830', 'Sao to', { size: 'lg' }) },
            { id: 'B', item: item('b', 'star', '#F2B830', 'Sao to', { size: 'lg' }) },
            { id: 'C', item: item('c', 'star', '#F2B830', 'Sao nhỏ', { size: 'sm' }) },
            { id: 'D', item: item('d', 'heart', '#F2B830', 'Tim to', { size: 'lg' }) },
          ],
        },
        answer: { optionId: 'C' },
        acceptableAlternatives: [
          { answer: 'optionId:D', reason: 'Xét hình dáng thì Tim khác 3 hình Sao.' },
        ],
      },
      {
        id: 'CLS-ODD-002-V2',
        label: 'Biến thể Con vật (màu + môi trường)',
        contextNote: 'Có thể chọn cá (sống dưới nước) hoặc quạ/mèo.',
        displayData: {
          options: [
            { id: 'A', item: item('a', 'bird', '#3B66B0', 'Chim xanh') },
            { id: 'B', item: item('b', 'bird', '#3B66B0', 'Chim xanh') },
            { id: 'C', item: item('c', 'fish', '#3B66B0', 'Cá xanh') },
            { id: 'D', item: item('d', 'bird', '#E54D42', 'Chim đỏ') },
          ],
        },
        answer: { optionId: 'C' },
        acceptableAlternatives: [
          { answer: 'optionId:D', reason: 'Chim đỏ khác màu so với 3 bạn màu xanh.' },
        ],
      },
    ],
  },

  {
    id: 'CLS-ODD-003',
    competencyId: 'classification',
    gameTypeId: 'cls-odd',
    templateId: 'TPL-CLS-ODD-1',
    ageGroup: '6-8',
    title: 'Đồ vật nào không cần điện?',
    thinkingGoal: 'Phân biệt nhóm đồ vật dựa trên thuộc tính chức năng ẩn (năng lượng hoạt động).',
    difficulty: 2,
    question: 'Cả 4 đều là đồ dùng trong nhà, nhưng có 1 món hoạt động KHÁC 3 món kia. Con tìm được không?',
    rephrasePrompt: 'Khi cúp điện, món nào vẫn dùng bình thường ngay được?',
    whyPrompt: 'Ba món kia cần thứ gì thì mới chạy được?',
    challengePrompt: 'Con thử chỉ tay 2 đồ vật trong phòng khách cũng cần điện!',
    displayData: {
      options: [
        { id: 'A', item: item('a', 'tv', '#8B5CF6', 'Ti vi') },
        { id: 'B', item: item('b', 'fan', '#3B66B0', 'Quạt máy') },
        { id: 'C', item: item('c', 'fridge', '#5B8FB9', 'Tủ lạnh') },
        { id: 'D', item: item('d', 'broom', '#D97724', 'Cái chổi') },
      ],
    },
    answer: { optionId: 'D' },
    acceptableAlternatives: [
      { answer: 'optionId:C', reason: 'Nếu con giải thích "tủ lạnh dùng để bảo quản đồ ăn, không phải ở phòng khách" cũng rất hay — hãy khen rồi gợi ý thêm tiêu chí dùng điện.' },
    ],
    explanation: 'Ti vi, quạt máy, tủ lạnh đều phải cắm điện mới chạy. Cái chổi chỉ cần tay mình cầm quét thôi.',
    hints: [
      { level: 1, text: 'Nếu tối nay nhà bị mất điện thì món nào vẫn dùng được?' },
      { level: 2, text: 'Ba món nào có dây cắm vào ổ điện?' },
      { level: 3, text: 'Cái chổi có cần ổ điện không?' },
    ],
    parentGuide: {
      setup: 'Câu hỏi "khi mất điện" giúp trẻ tự bật ra đặc điểm chung mà không cần mớm từ "điện".',
      householdTip: 'Đi dạo 1 vòng phòng bếp và đếm xem có mấy đồ vật cắm điện.',
      avoid: 'Đừng nhắc trẻ chạm tay vào ổ điện — chỉ đứng nhìn từ xa và chỉ tay.',
    },
    householdActivity: 'Trò chơi "Nếu mất điện": cả nhà kể tên đồ dùng vẫn hoạt động tốt khi không có điện.',
    extensionQuestions: [
      'Cái quạt giấy khác cái quạt máy ở điểm nào?',
      'Con còn biết đồ chơi nào chạy bằng pin không?',
    ],
    observationCriteria: [
      'Trẻ suy nghĩ đến đặc điểm ẩn (cần điện) thay vì chỉ nhìn màu sắc/kích cỡ.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['thuoc-tinh-an', 'dien', 'doi-song'],
    variants: [
      {
        id: 'CLS-ODD-003-V1',
        label: 'Biến thể Có bánh xe',
        contextNote: '3 xe có bánh, 1 thuyền đi dưới nước.',
        displayData: {
          options: [
            { id: 'A', item: item('a', 'car', '#E54D42', 'Ô tô') },
            { id: 'B', item: item('b', 'bike', '#2B8A6E', 'Xe đạp') },
            { id: 'C', item: item('c', 'boat', '#3B66B0', 'Thuyền') },
            { id: 'D', item: item('d', 'wheel', '#6B7280', 'Xe đẩy') },
          ],
        },
        answer: { optionId: 'C' },
      },
      {
        id: 'CLS-ODD-003-V2',
        label: 'Biến thể Vật phát sáng',
        contextNote: '3 nguồn sáng, 1 quyển sách.',
        displayData: {
          options: [
            { id: 'A', item: item('a', 'sun', '#F2B830', 'Mặt trời') },
            { id: 'B', item: item('b', 'lamp', '#F08C2E', 'Đèn bàn') },
            { id: 'C', item: item('c', 'book', '#2B8A6E', 'Quyển sách') },
            { id: 'D', item: item('d', 'star', '#8B5CF6', 'Ngôi sao') },
          ],
        },
        answer: { optionId: 'C' },
      },
    ],
  },

  {
    id: 'CLS-ODD-004',
    competencyId: 'classification',
    gameTypeId: 'cls-odd',
    templateId: 'TPL-CLS-ODD-1',
    ageGroup: '6-8',
    title: 'Tìm con số phá nhóm chẵn',
    thinkingGoal: 'Áp dụng quy luật số chẵn/lẻ để tách phần tử không cùng nhóm.',
    difficulty: 2,
    question: 'Trong 4 con số này, có 1 số khác biệt với 3 số còn lại. Số nào vậy?',
    rephrasePrompt: 'Con thử ghép cặp đôi từng 2 chiếc xem số nào ghép bị dư ra 1.',
    whyPrompt: 'Ba số kia có chung tính chất gì?',
    challengePrompt: 'Thay số bị lạc bằng 1 số khác cùng nhóm với 3 số kia nhé!',
    displayData: {
      options: [
        { id: 'A', item: item('a', 'number', '#2B8A6E', '2', { badge: '2' }) },
        { id: 'B', item: item('b', 'number', '#2B8A6E', '4', { badge: '4' }) },
        { id: 'C', item: item('c', 'number', '#2B8A6E', '7', { badge: '7' }) },
        { id: 'D', item: item('d', 'number', '#2B8A6E', '8', { badge: '8' }) },
      ],
    },
    answer: { optionId: 'C' },
    acceptableAlternatives: [
      { answer: 'optionId:D', reason: 'Nếu con nói 8 là số lớn nhất hoặc 2 là bé nhất — hãy ghi nhận đó là so sánh lớn/bé rồi gợi ý thử chia đôi thành cặp.' },
    ],
    explanation: '2, 4, 8 đều là số chẵn (chia đều cho 2 được). Riêng 7 là số lẻ (chia đôi sẽ dư 1).',
    hints: [
      { level: 1, text: 'Nếu có từng ấy viên kẹo và chia đều cho 2 bạn...' },
      { level: 2, text: 'Số 2, số 4, số 8 có chia đều được không?' },
      { level: 3, text: '7 viên kẹo chia cho 2 bạn thì bị lẻ 1 viên!' },
    ],
    parentGuide: {
      setup: 'Giúp con dùng hình ảnh "chia kẹo cho 2 anh em" để thấy số 7 đặc biệt.',
      householdTip: 'Đổ 7 hạt đậu ra bàn và bảo con chia 2 phần bằng nhau.',
      avoid: 'Đừng chỉ chấm sai nếu con nói "vì số 2 bé nhất" — hãy hướng dẫn tiêu chí chung của cả 3 số.',
    },
    householdActivity: 'Chia thử 4, 6, 7, 8 hạt lạc vào 2 chén để thấy số nào vừa đủ, số nào dư.',
    extensionQuestions: [
      'Thế số 10 có cùng nhóm với 2, 4, 8 không?',
      'Số 1, 3, 5 sẽ hợp với số nào trong 4 số trên?',
    ],
    observationCriteria: [
      'Trẻ giải thích dựa trên chẵn/lẻ thay vì chỉ nói "nó khác số".',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['so-hoc', 'chan-le', 'khac-nhom'],
    variants: [
      {
        id: 'CLS-ODD-004-V1',
        label: 'Biến thể 3 số lẻ, 1 số chẵn',
        contextNote: 'Đảo ngược nhóm sang tìm số chẵn lạc nhóm.',
        displayData: {
          options: [
            { id: 'A', item: item('a', 'number', '#D97724', '3', { badge: '3' }) },
            { id: 'B', item: item('b', 'number', '#D97724', '5', { badge: '5' }) },
            { id: 'C', item: item('c', 'number', '#D97724', '6', { badge: '6' }) },
            { id: 'D', item: item('d', 'number', '#D97724', '9', { badge: '9' }) },
          ],
        },
        answer: { optionId: 'C' },
      },
      {
        id: 'CLS-ODD-004-V2',
        label: 'Biến thể Nhóm đếm 5',
        contextNote: '5, 10, 15 và 12.',
        displayData: {
          options: [
            { id: 'A', item: item('a', 'number', '#3B66B0', '5', { badge: '5' }) },
            { id: 'B', item: item('b', 'number', '#3B66B0', '10', { badge: '10' }) },
            { id: 'C', item: item('c', 'number', '#3B66B0', '12', { badge: '12' }) },
            { id: 'D', item: item('d', 'number', '#3B66B0', '15', { badge: '15' }) },
          ],
        },
        answer: { optionId: 'C' },
      },
    ],
  },

  {
    id: 'CLS-ODD-005',
    competencyId: 'classification',
    gameTypeId: 'cls-odd',
    templateId: 'TPL-CLS-ODD-2',
    ageGroup: '6-8',
    title: 'Hình nào không cùng số cạnh?',
    thinkingGoal: 'So sánh đặc điểm hình học (cạnh thẳng vs đường cong) và tìm góc nhìn thay thế.',
    difficulty: 3,
    question: 'Quan sát 4 hình sau: hình nào lạc nhóm nhất? Con giải thích lý do nhé!',
    rephrasePrompt: 'Con đếm số cạnh thẳng và số góc nhọn của từng hình xem có 3 hình nào giống nhau?',
    whyPrompt: 'Còn có thể chọn một hình khác nữa không nếu xét kích thước hoặc hướng?',
    challengePrompt: 'Vẽ lại 4 hình đó lên giấy và thêm 1 hình thứ 5 cùng nhóm với 3 hình đa số!',
    displayData: {
      options: [
        { id: 'A', item: item('a', 'square', '#3B66B0', 'Hình vuông') },
        { id: 'B', item: item('b', 'diamond', '#3B66B0', 'Hình thoi') },
        { id: 'C', item: item('c', 'circle', '#3B66B0', 'Hình tròn') },
        { id: 'D', item: item('d', 'square', '#3B66B0', 'Chữ nhật đứng', { size: 'sm' }) },
      ],
    },
    answer: { optionId: 'C' },
    acceptableAlternatives: [
      { answer: 'optionId:D', reason: 'Nếu con chọn hình nhỏ vì kích cỡ khác 3 hình to thì vẫn có cơ sở quan sát tốt!' },
    ],
    explanation: 'Hình vuông, hình thoi và hình chữ nhật đều có 4 cạnh thẳng. Hình tròn chỉ có đường cong, không có cạnh hay góc nhọn.',
    hints: [
      { level: 1, text: 'Con hãy lấy ngón tay vuốt theo viền ngoài từng hình.' },
      { level: 2, text: 'Có mấy hình có cạnh thẳng và góc nhọn?' },
      { level: 3, text: 'Hình nào chỉ là 1 đường cong trơn tru không có góc?' },
    ],
    parentGuide: {
      setup: 'Cho con đếm thật từng cạnh của 4 hình bằng ngón tay.',
      householdTip: 'Tìm 3 vật mặt phẳng 4 cạnh (sách, đĩa vuông, hộp) và 1 vật tròn (chén, đồng hồ) bày chung.',
      avoid: 'Đừng chỉ bảo "đó là hình tròn" — hãy để con nói "vì nó không có góc".',
    },
    householdActivity: 'Chơi "Sờ đoán hình": bịt mắt cho con sờ 3 vật có cạnh và 1 quả bóng tròn để tìm vật khác nhóm.',
    extensionQuestions: [
      'Nếu thêm 1 hình tam giác vào thì nó đứng gần nhóm 3 hình 4 cạnh hay nhóm hình tròn hơn?',
      'Hình vuông xoay nghiêng 1 chút có giống hình thoi không?',
    ],
    observationCriteria: [
      'Trẻ dựa vào số cạnh / đường cong để phân loại.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['hinh-hoc', 'canh-goc', 'da-goc-nhin'],
    variants: [
      {
        id: 'CLS-ODD-005-V1',
        label: 'Biến thể Hình tam giác khác 4 cạnh',
        contextNote: '3 hình 4 cạnh và 1 hình 3 cạnh.',
        displayData: {
          options: [
            { id: 'A', item: item('a', 'square', '#2B8A6E', 'Vuông') },
            { id: 'B', item: item('b', 'diamond', '#2B8A6E', 'Thoi') },
            { id: 'C', item: item('c', 'triangle', '#2B8A6E', 'Tam giác') },
            { id: 'D', item: item('d', 'square', '#2B8A6E', 'Vuông nhỏ', { size: 'sm' }) },
          ],
        },
        answer: { optionId: 'C' },
      },
      {
        id: 'CLS-ODD-005-V2',
        label: 'Biến thể Mũi tên lệch hướng',
        contextNote: '3 mũi tên cùng hướng, 1 mũi tên ngược.',
        displayData: {
          options: [
            { id: 'A', item: item('a', 'arrow', '#D97724', 'Lên', { rot: 0 }) },
            { id: 'B', item: item('b', 'arrow', '#D97724', 'Lên', { rot: 0 }) },
            { id: 'C', item: item('c', 'arrow', '#D97724', 'Xuống', { rot: 180 }) },
            { id: 'D', item: item('d', 'arrow', '#D97724', 'Lên', { rot: 0 }) },
          ],
        },
        answer: { optionId: 'C' },
      },
    ],
  },

  // =========================================================================
  // 9. cls-free — Tự chia nhóm theo cách của trẻ (5 bài)
  // =========================================================================
  {
    id: 'CLS-FRE-001',
    competencyId: 'classification',
    gameTypeId: 'cls-free',
    templateId: 'TPL-CLS-FRE-1',
    ageGroup: '6-8',
    title: 'Bộ sưu tập hình sắc màu',
    thinkingGoal: 'Tự chọn một tiêu chí rõ ràng để chia 6 hình thành 2 nhóm và đặt tên nhóm.',
    difficulty: 1,
    question: 'Không có sẵn nhãn giỏ! Con hãy tự chia 6 hình này thành 2 nhóm theo ý của con, rồi đặt tên cho mỗi nhóm nhé!',
    rephrasePrompt: 'Con có thể chia theo MÀU SẮC, hoặc theo HÌNH DÁNG, hoặc theo bất kỳ cách nào hợp lý!',
    whyPrompt: 'Con chọn chia theo quy tắc gì? Đọc tên 2 nhóm của con cho ba mẹ nghe nhé!',
    challengePrompt: 'Thử chia lại một lần nữa theo cách KHÁC với cách vừa rồi xem nào!',
    displayData: {
      items: [
        item('i1', 'circle', '#E54D42', 'Tròn đỏ'),
        item('i2', 'circle', '#3B66B0', 'Tròn xanh'),
        item('i3', 'square', '#E54D42', 'Vuông đỏ'),
        item('i4', 'square', '#3B66B0', 'Vuông xanh'),
        item('i5', 'triangle', '#E54D42', 'Tam giác đỏ'),
        item('i6', 'circle', '#E54D42', 'Tròn đỏ nhỏ', { size: 'sm' }),
      ],
      suggestedCriteria: ['Theo màu sắc (Đỏ / Xanh)', 'Theo hình dáng (Tròn / Có cạnh thẳng)', 'Theo kích cỡ (To / Nhỏ)'],
    },
    answer: { mode: 'free_group', minGroups: 2 },
    acceptableAlternatives: [
      { answer: 'Chia theo màu đỏ / xanh', reason: 'Tiêu chí màu sắc rất rõ ràng và nhất quán.' },
      { answer: 'Chia theo hình tròn / hình có góc', reason: 'Tiêu chí hình học rất tốt.' },
      { answer: 'Chia theo cỡ to / nhỏ', reason: 'Cũng hoàn toàn hợp lý!' },
    ],
    explanation: 'Trong tư duy phân loại, điều quan trọng là trẻ tự đặt ra một tiêu chí và áp dụng nhất quán cho mọi món đồ.',
    hints: [
      { level: 1, text: 'Con nhìn xem ở đây có mấy màu sắc?' },
      { level: 2, text: 'Nếu không chia theo màu, con có thể chia theo "hình tròn" và "hình có góc thẳng"!' },
      { level: 3, text: 'Chọn 1 cách con thích rồi đưa đủ 6 hình vào 2 nhóm nhé.' },
    ],
    parentGuide: {
      setup: 'Nhắc con: "Bài này không có đúng sai duy nhất, miễn là con giải thích được vì sao xếp thế!"',
      householdTip: 'Đổ 8 viên Lego hoặc kẹp quần áo khác màu – cỡ ra bàn cho con tự đặt tên 2 nhóm.',
      avoid: 'Đừng vội gợi ý "chia theo màu đi" — để con tự quyết định.',
    },
    householdActivity: 'Lấy 8 chiếc tất hoặc 8 đồ chơi nhỏ và để con chia thành 2 nhóm rồi đặt tên.',
    extensionQuestions: [
      'Cách chia thứ hai của con có làm thay đổi bạn nào sang nhóm kia không?',
      'Có món nào đứng ở giữa không biết chọn nhóm nào không?',
    ],
    observationCriteria: [
      'Trẻ đặt được tên cho cả 2 nhóm và xếp nhất quán theo tên đó.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['tu-chia', 'sang-tao', 'mo'],
    variants: [
      {
        id: 'CLS-FRE-001-V1',
        label: 'Biến thể Thế giới con vật',
        contextNote: 'Đổi sang 6 con vật để trẻ chia theo môi trường/số chân/cánh.',
        displayData: {
          items: [
            item('i1', 'cat', '#D97724', 'Mèo'),
            item('i2', 'dog', '#8B5CF6', 'Chó'),
            item('i3', 'bird', '#3B66B0', 'Chim'),
            item('i4', 'fish', '#2B8A6E', 'Cá'),
            item('i5', 'bee', '#F2B830', 'Ong'),
            item('i6', 'butterfly', '#E54D42', 'Bướm'),
          ],
          suggestedCriteria: ['Biết bay / Không bay', 'Có chân / Không chân', 'Nuôi trong nhà / Ngoài thiên nhiên'],
        },
      },
      {
        id: 'CLS-FRE-001-V2',
        label: 'Biến thể Trái cây & đồ ăn',
        contextNote: 'Chia theo màu sắc, vị hoặc hình dáng.',
        displayData: {
          items: [
            item('i1', 'apple', '#E54D42', 'Táo đỏ'),
            item('i2', 'orange', '#F08C2E', 'Cam'),
            item('i3', 'banana', '#F4C542', 'Chuối'),
            item('i4', 'leaf', '#2B8A6E', 'Rau xanh'),
            item('i5', 'mushroom', '#D97724', 'Nấm'),
            item('i6', 'flower', '#E54D42', 'Hoa dâm bụt'),
          ],
          suggestedCriteria: ['Ăn được / Không ăn', 'Tròn / Dài', 'Màu nóng / Màu xanh'],
        },
      },
    ],
  },

  {
    id: 'CLS-FRE-002',
    competencyId: 'classification',
    gameTypeId: 'cls-free',
    templateId: 'TPL-CLS-FRE-1',
    ageGroup: '6-8',
    title: 'Dọn bàn đồ chơi tự do',
    thinkingGoal: 'Áp dụng cách phân nhóm thực tế để sắp xếp đồ vật gia đình.',
    difficulty: 1,
    question: '6 món đồ đang bày lộn xộn. Con chia thành 2 nhóm để cất cho gọn theo cách con thấy dễ tìm nhất!',
    rephrasePrompt: 'Con tưởng tượng nhà có 2 cái rổ. Con sẽ bỏ gì chung với gì để sau này cần là lấy ngay?',
    whyPrompt: 'Nếu bạn nhỏ khác đến chơi, bạn ấy có dễ hiểu cách chia của con không?',
    challengePrompt: 'Thử đi quanh góc học tập của con và đặt ra 2 nhóm đồ dùng giống cách này!',
    displayData: {
      items: [
        item('i1', 'book', '#3B66B0', 'Sách truyện'),
        item('i2', 'pencil', '#D97724', 'Bút chì'),
        item('i3', 'ball', '#E54D42', 'Quả bóng'),
        item('i4', 'car', '#2B8A6E', 'Xe đồ chơi'),
        item('i5', 'ruler', '#5B8FB9', 'Thước kẻ'),
        item('i6', 'puzzle', '#8B5CF6', 'Bộ xếp hình'),
      ],
      suggestedCriteria: ['Học tập / Đồ chơi', 'Có cạnh phẳng / Dạng khối tròn nhỏ', 'Dùng một mình / Chơi cùng bạn'],
    },
    answer: { mode: 'free_group', minGroups: 2 },
    acceptableAlternatives: [
      { answer: 'Học tập (sách, bút, thước) và Vui chơi (bóng, xe, xếp hình)', reason: 'Cách sắp xếp rất thực tế và dễ tìm.' },
      { answer: 'Đồ mềm/nhẹ và đồ cứng, hoặc chơi trong nhà / ngoài trời', reason: 'Mọi tiêu chí rõ ràng đều được chấp nhận.' },
    ],
    explanation: 'Phân loại giúp cuộc sống gọn gàng hơn vì ta biết rõ đồ gì nằm ở đâu.',
    hints: [
      { level: 1, text: 'Món nào con mang đi học? Món nào con để chơi ở nhà?' },
      { level: 2, text: 'Hoặc con thử chia: món nào chơi yên tĩnh, món nào vận động chạy nhảy!' },
      { level: 3, text: 'Đặt tên cho 2 chiếc rổ rồi xếp hết 6 món vào nhé.' },
    ],
    parentGuide: {
      setup: 'Khuyến khích con giải thích lợi ích của cách chia ("để khỏi tìm lâu").',
      householdTip: 'Sau bài này, giao cho con tự nghĩ cách chia 2 ngăn bàn học thật của mình.',
      avoid: 'Đừng áp đặt chỉ một cách chia đúng.',
    },
    householdActivity: 'Cùng con sắp xếp lại 1 kệ sách hoặc 1 hộp đồ chơi theo nhãn do chính con đặt.',
    extensionQuestions: [
      'Quyển sách truyện tranh nên vào nhóm học tập hay nhóm giải trí? Vì sao?',
      'Nếu có 3 chiếc rổ thì con sẽ đặt tên thế nào?',
    ],
    observationCriteria: [
      'Trẻ hiểu mục đích thực tế của việc phân nhóm là giúp dễ quản lý và tìm kiếm.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['doi-song', 'sap-xep', 'tu-chia'],
    variants: [
      {
        id: 'CLS-FRE-002-V1',
        label: 'Biến thể Đồ dùng nhà bếp',
        contextNote: 'Đổi sang 6 món đồ bếp.',
        displayData: {
          items: [
            item('i1', 'spoon', '#6B7280', 'Thìa'),
            item('i2', 'cup', '#3B66B0', 'Cốc thủy tinh'),
            item('i3', 'bottle', '#2B8A6E', 'Chai nước'),
            item('i4', 'apple', '#E54D42', 'Quả táo'),
            item('i5', 'banana', '#F4C542', 'Quả chuối'),
            item('i6', 'box', '#D97724', 'Hộp bánh'),
          ],
          suggestedCriteria: ['Dụng cụ / Thức ăn', 'Ăn được / Không ăn', 'Dễ vỡ / Không dễ vỡ'],
        },
      },
      {
        id: 'CLS-FRE-002-V2',
        label: 'Biến thể Chuẩn bị đi du lịch',
        contextNote: 'Chia đồ vào 2 ngăn va-li.',
        displayData: {
          items: [
            item('i1', 'shirt', '#E54D42', 'Áo thun'),
            item('i2', 'shoe', '#3B66B0', 'Giày thể thao'),
            item('i3', 'hat', '#F2B830', 'Mũ'),
            item('i4', 'umbrella', '#5B8FB9', 'Ô che mưa'),
            item('i5', 'sunglasses', '#D97724', 'Kính râm'),
            item('i6', 'bottle', '#2B8A6E', 'Bình nước'),
          ],
          suggestedCriteria: ['Quần áo mặc trên người / Đồ mang kèm', 'Trời nắng / Trời mưa'],
        },
      },
    ],
  },

  {
    id: 'CLS-FRE-003',
    competencyId: 'classification',
    gameTypeId: 'cls-free',
    templateId: 'TPL-CLS-FRE-2',
    ageGroup: '6-8',
    title: 'Đoàn phương tiện 2 cách chia',
    thinkingGoal: 'Tự tạo một cách chia, rồi linh hoạt nghĩ thêm cách chia thứ hai khác hẳn.',
    difficulty: 2,
    question: 'Con hãy chia 6 phương tiện sau thành 2 nhóm. Xong rồi thử nghĩ xem còn cách chia KHÁC không nhé!',
    rephrasePrompt: 'Cách 1 con có thể chia nơi nó chạy (trên đất / nước / trời). Cách 2 thử nhìn số bánh xe hoặc kích thước xem!',
    whyPrompt: 'Hai cách chia của con khác nhau ở chỗ nào?',
    challengePrompt: 'Thử chọn 1 món đồ chơi xe ở nhà và nói 2 cách xếp nhóm nó!',
    displayData: {
      items: [
        item('i1', 'car', '#E54D42', 'Ô tô'),
        item('i2', 'bike', '#2B8A6E', 'Xe đạp'),
        item('i3', 'boat', '#3B66B0', 'Thuyền buồm'),
        item('i4', 'plane', '#8B5CF6', 'Máy bay'),
        item('i5', 'wheel', '#D97724', 'Xe cút kít'),
        item('i6', 'kite', '#F2B830', 'Cánh diều'),
      ],
      suggestedCriteria: ['Dưới mặt đất / Trên trời-nước', 'Có bánh xe / Không bánh xe', 'Dùng động cơ / Không động cơ'],
    },
    answer: { mode: 'free_group', minGroups: 2 },
    acceptableAlternatives: [
      { answer: 'Mọi tiêu chí nhất quán do trẻ tự nghĩ', reason: 'Ưu tiên tư duy đa chiều và khả năng đổi góc nhìn.' },
    ],
    explanation: 'Cùng một nhóm phương tiện ta có thể chia theo môi trường di chuyển, có bánh xe hay không, hoặc có dùng nhiên liệu/động cơ hay không.',
    hints: [
      { level: 1, text: 'Cái nào chạy trên đường? Cái nào không chạy trên đường?' },
      { level: 2, text: 'Cái nào có bánh xe quay tròn?' },
      { level: 3, text: 'Cái nào dùng sức người đạp/đẩy, cái nào dùng máy móc/gió?' },
    ],
    parentGuide: {
      setup: 'Ghi nhận cách 1 trước, rồi mới hỏi câu thần chú: "Hay lắm! Thế còn cách nào khác không?"',
      householdTip: 'Chơi khi đi đường: con nhìn xe cộ rồi tự nghĩ 2 cách chia khác nhau.',
      avoid: 'Đừng vội gợi ý cách 2 nếu con đang suy nghĩ.',
    },
    householdActivity: 'Khi đi ngoài đường, thi xem ai nghĩ ra nhiều cách chia nhóm xe cộ nhất.',
    extensionQuestions: [
      'Cánh diều có chở được người không? Nếu xét "chở người được / không" thì nhóm sẽ thế nào?',
      'Con thích cách chia nào nhất? Vì sao?',
    ],
    observationCriteria: [
      'Trẻ nghĩ ra được ít nhất 2 tiêu chí phân loại khác nhau.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['hai-cach', 'phuong-tien', 'linh-hoat'],
    variants: [
      {
        id: 'CLS-FRE-003-V1',
        label: 'Biến thể Nhóm chữ số',
        contextNote: 'Chia 6 số 1, 2, 4, 5, 8, 9 thành 2 nhóm.',
        displayData: {
          items: [
            item('i1', 'number', '#3B66B0', '1', { badge: '1' }),
            item('i2', 'number', '#3B66B0', '2', { badge: '2' }),
            item('i3', 'number', '#3B66B0', '4', { badge: '4' }),
            item('i4', 'number', '#3B66B0', '5', { badge: '5' }),
            item('i5', 'number', '#3B66B0', '8', { badge: '8' }),
            item('i6', 'number', '#3B66B0', '9', { badge: '9' }),
          ],
          suggestedCriteria: ['Chẵn / Lẻ', 'Nhỏ hơn 5 / Từ 5 trở lên', 'Có nét cong / Chỉ nét thẳng (khi viết)'],
        },
      },
      {
        id: 'CLS-FRE-003-V2',
        label: 'Biến thể Nhóm thiên nhiên',
        contextNote: 'Mặt trời, trăng, sao, mây, mưa, cây.',
        displayData: {
          items: [
            item('i1', 'sun', '#F2B830', 'Mặt trời'),
            item('i2', 'moon', '#5B67CA', 'Mặt trăng'),
            item('i3', 'star', '#F08C2E', 'Ngôi sao'),
            item('i4', 'cloud', '#5B8FB9', 'Đám mây'),
            item('i5', 'rain', '#3B66B0', 'Mưa'),
            item('i6', 'leaf', '#2B8A6E', 'Lá cây'),
          ],
          suggestedCriteria: ['Tự phát sáng / Không tự sáng', 'Ban ngày / Ban đêm', 'Trên bầu trời / Dưới mặt đất'],
        },
      },
    ],
  },

  {
    id: 'CLS-FRE-004',
    competencyId: 'classification',
    gameTypeId: 'cls-free',
    templateId: 'TPL-CLS-FRE-2',
    ageGroup: '6-8',
    title: '6 con số bí mật của con',
    thinkingGoal: 'Tự khám phá nhiều tiêu chí số học và độ lớn để gom nhóm.',
    difficulty: 2,
    question: 'Con hãy gom 6 số sau thành 2 nhóm bất kỳ theo quy tắc của con và đặt tên thật hay cho 2 nhóm!',
    rephrasePrompt: 'Con có thể so sánh số LỚN hơn / BÉ hơn 5, hoặc số CHẴN / LẺ!',
    whyPrompt: 'Ba mẹ đọc thử 1 số mới là "7" — con sẽ xếp số 7 vào nhóm nào của con?',
    challengePrompt: 'Tự đặt tên nhóm thật ngầu như "Đội Nhỏ Xíu" và "Đội Siêu To" hoặc "Đội Chẵn Đôi"!',
    displayData: {
      items: [
        item('i1', 'number', '#2B8A6E', '2', { badge: '2' }),
        item('i2', 'number', '#2B8A6E', '3', { badge: '3' }),
        item('i3', 'number', '#2B8A6E', '6', { badge: '6' }),
        item('i4', 'number', '#2B8A6E', '7', { badge: '7' }),
        item('i5', 'number', '#2B8A6E', '8', { badge: '8' }),
        item('i6', 'number', '#2B8A6E', '10', { badge: '10' }),
      ],
      suggestedCriteria: ['Số nhỏ (2,3) / Số lớn (6,7,8,10)', 'Số chẵn (2,6,8,10) / Số lẻ (3,7)', '1 chữ số / 2 chữ số'],
    },
    answer: { mode: 'free_group', minGroups: 2 },
    acceptableAlternatives: [
      { answer: 'Mọi cách chia nhất quán', reason: 'Kiểm tra khả năng giải thích và mở rộng với số mới.' },
    ],
    explanation: 'Cùng 6 con số, trẻ có thể chia theo chẵn/lẻ, độ lớn, hoặc số lượng chữ số — rồi kiểm tra thêm một số mới vào nhóm.',
    hints: [
      { level: 1, text: 'Có số nào nhỏ hơn 5 và số nào lớn hơn 5 không?' },
      { level: 2, text: 'Thử xem số nào chia đều thành từng cặp 2 không bị lẻ?' },
      { level: 3, text: 'Chỉ cần chọn 1 cách và xếp đủ 6 số là tuyệt vời rồi!' },
    ],
    parentGuide: {
      setup: 'Khi con chia xong, hãy hỏi tiếp "Vậy số 4 sẽ vào nhóm nào của con?" để kiểm tra con có hiểu luật mình đặt ra không.',
      householdTip: 'Viết 6 số ra giấy mẩu cho con tự gom thành 2 đống trên bàn.',
      avoid: 'Đừng bắt buộc con phải chia theo chẵn/lẻ.',
    },
    householdActivity: 'Dùng bộ thẻ số 1–10 hoặc lá bài Tây (A–10) để con tự chia 2 nhóm và đố ba mẹ đoán quy tắc.',
    extensionQuestions: [
      'Trong 2 nhóm của con, nhóm nào đang có nhiều số hơn?',
      'Con có thể tìm 1 quy tắc làm 2 nhóm bằng nhau (3 số mỗi nhóm) không?',
    ],
    observationCriteria: [
      'Trẻ áp dụng được quy tắc tự đặt cho một số mới do cha mẹ đưa ra.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['so-hoc', 'tu-chia', 'van-dung'],
    variants: [
      {
        id: 'CLS-FRE-004-V1',
        label: 'Biến thể Thẻ hình + số lượng',
        contextNote: 'Đổi sang thẻ chấm tròn từ 1 đến 6.',
        displayData: {
          items: [
            item('i1', 'dots', '#D97724', '1 chấm', { badge: '1' }),
            item('i2', 'dots', '#D97724', '2 chấm', { badge: '2' }),
            item('i3', 'dots', '#D97724', '3 chấm', { badge: '3' }),
            item('i4', 'dots', '#D97724', '4 chấm', { badge: '4' }),
            item('i5', 'dots', '#D97724', '5 chấm', { badge: '5' }),
            item('i6', 'dots', '#D97724', '6 chấm', { badge: '6' }),
          ],
          suggestedCriteria: ['Ít (1-3) / Nhiều (4-6)', 'Chẵn / Lẻ'],
        },
      },
      {
        id: 'CLS-FRE-004-V2',
        label: 'Biến thể Số từ 5 đến 20',
        contextNote: 'Dùng dãy số lớn hơn một chút.',
        displayData: {
          items: [
            item('i1', 'number', '#8B5CF6', '5', { badge: '5' }),
            item('i2', 'number', '#8B5CF6', '9', { badge: '9' }),
            item('i3', 'number', '#8B5CF6', '10', { badge: '10' }),
            item('i4', 'number', '#8B5CF6', '12', { badge: '12' }),
            item('i5', 'number', '#8B5CF6', '15', { badge: '15' }),
            item('i6', 'number', '#8B5CF6', '20', { badge: '20' }),
          ],
          suggestedCriteria: ['1 chữ số / 2 chữ số', 'Đếm 5 (5,10,15,20) / Số khác', 'Dưới 10 / Từ 10 trở lên'],
        },
      },
    ],
  },

  {
    id: 'CLS-FRE-005',
    competencyId: 'classification',
    gameTypeId: 'cls-free',
    templateId: 'TPL-CLS-FRE-2',
    ageGroup: '6-8',
    title: 'Đố ba mẹ đoán luật chia nhóm của con',
    thinkingGoal: 'Đóng vai người ra đề: tự thiết lập quy tắc phân loại kín đáo và phản hồi gợi ý.',
    difficulty: 3,
    question: 'Con chia 6 món đồ thành 2 nhóm theo MỘT BÍ MẬT của riêng con, KHÔNG nói tên nhóm vội, rồi để ba mẹ đoán!',
    rephrasePrompt: 'Con cứ bí mật nghĩ trong đầu 1 lý do, xếp các món về 2 phía, rồi đố ba mẹ xem con chia kiểu gì.',
    whyPrompt: 'Nếu ba mẹ đoán nhầm, con sẽ gợi ý cho ba mẹ một câu thế nào?',
    challengePrompt: 'Thử xem con đặt được 1 luật khiến cả nhà bất ngờ không!',
    displayData: {
      items: [
        item('i1', 'sun', '#F2B830', 'Mặt trời'),
        item('i2', 'lamp', '#F08C2E', 'Đèn bàn'),
        item('i3', 'book', '#2B8A6E', 'Quyển sách'),
        item('i4', 'apple', '#E54D42', 'Quả táo'),
        item('i5', 'ball', '#3B66B0', 'Quả bóng'),
        item('i6', 'star', '#8B5CF6', 'Ngôi sao'),
      ],
      suggestedCriteria: ['Tự sáng sáng / Không phát sáng', 'Cầm tay được / Quá to hoặc ở xa', 'Dạng tròn / Dạng khác'],
    },
    answer: { mode: 'free_group', minGroups: 2 },
    acceptableAlternatives: [
      { answer: 'Mọi quy tắc bí mật nhất quán', reason: 'Mục tiêu rèn tư duy ngược: tạo quy tắc và truyền đạt gợi ý.' },
    ],
    explanation: 'Khi trẻ giữ bí mật quy luật để người lớn đoán, trẻ phải tự kiểm chứng xem mọi món đồ có thực sự tuân đúng luật không.',
    hints: [
      { level: 1, text: 'Con có thể nghĩ: thứ gì ở tít trên trời và thứ gì ở dưới nhà mình?' },
      { level: 2, text: 'Hoặc thứ gì phát ra ánh sáng, thứ gì không?' },
      { level: 3, text: 'Hoặc đơn giản: món nào con sờ tận tay được?' },
    ],
    parentGuide: {
      setup: 'Hãy thật sự đoán thử! Nếu đoán sai, hỏi con "Ủa, thế quyển sách có giống quả táo chỗ nào vậy?".',
      householdTip: 'Rất vui khi chơi cùng 6 món bất kỳ trên bàn ăn trong lúc chờ cơm.',
      avoid: 'Đừng đòi hỏi luật phải giống sách giáo khoa — sự ngộ nghĩnh có lý của trẻ mới là điều quý giá.',
    },
    householdActivity: 'Chơi 2 ván "Người chia bí mật" trên thảm phòng khách bằng 6 đồ chơi bất kỳ.',
    extensionQuestions: [
      'Khi thấy người khác đoán nhầm, mình rút kinh nghiệm gì khi đặt tên/chọn luật?',
      'Có đồ vật nào khó xếp vào cả 2 nhóm của con không?',
    ],
    observationCriteria: [
      'Trẻ giữ vững 1 quy tắc xuyên suốt mà không đổi giữa chừng.',
      'Trẻ biết đưa gợi ý nhẹ khi ba mẹ đoán chưa trúng.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['doi-vai', 'bi-mat', 'phan-loai'],
    variants: [
      {
        id: 'CLS-FRE-005-V1',
        label: 'Biến thể 6 món đồ cá nhân',
        contextNote: 'Áo, giày, mũ, kính râm, gối, đồng hồ/đèn.',
        displayData: {
          items: [
            item('i1', 'shirt', '#E54D42', 'Áo thun'),
            item('i2', 'shoe', '#3B66B0', 'Giày'),
            item('i3', 'hat', '#F2B830', 'Mũ'),
            item('i4', 'sunglasses', '#D97724', 'Kính râm'),
            item('i5', 'pillow', '#8B5CF6', 'Gối'),
            item('i6', 'umbrella', '#2B8A6E', 'Ô dù'),
          ],
          suggestedCriteria: ['Mặc/đeo trên người / Không mặc', 'Dùng đi ngủ / Đi ra ngoài'],
        },
      },
      {
        id: 'CLS-FRE-005-V2',
        label: 'Biến thể 6 hình cơ bản',
        contextNote: 'Tạo quy luật bí mật từ màu sắc/cạnh/cỡ.',
        displayData: {
          items: [
            item('i1', 'circle', '#E54D42', 'Tròn đỏ', { size: 'lg' }),
            item('i2', 'circle', '#3B66B0', 'Tròn xanh', { size: 'sm' }),
            item('i3', 'triangle', '#E54D42', 'Tam giác đỏ', { size: 'sm' }),
            item('i4', 'square', '#3B66B0', 'Vuông xanh', { size: 'lg' }),
            item('i5', 'star', '#E54D42', 'Sao đỏ', { size: 'lg' }),
            item('i6', 'diamond', '#3B66B0', 'Thoi xanh', { size: 'sm' }),
          ],
          suggestedCriteria: ['Màu đỏ / xanh', 'Cỡ to / nhỏ', 'Có đường cong / Có góc nhọn'],
        },
      },
    ],
  },

  // =========================================================================
  // 10. cls-switch — Đổi luật phân loại (5 bài)
  // =========================================================================
  {
    id: 'CLS-SWT-001',
    competencyId: 'classification',
    gameTypeId: 'cls-switch',
    templateId: 'TPL-CLS-SWT-1',
    ageGroup: '6-8',
    title: 'Đổi từ MÀU SẮC sang HÌNH DÁNG',
    thinkingGoal: 'Linh hoạt gác lại luật cũ để phân loại lại chính xác cùng một bộ đồ vật theo luật mới.',
    difficulty: 1,
    question: 'Vòng 1 xếp theo MÀU SẮC. Vòng 2 đổi luật: xếp lại theo HÌNH DÁNG nhé!',
    rephrasePrompt: 'Ở vòng 2, con nhớ "quên màu sắc đi", chỉ nhìn xem nó là Tròn hay Vuông thôi!',
    whyPrompt: 'Có hình nào ở vòng 1 ở chung nhóm nhưng sang vòng 2 lại tách ra không?',
    challengePrompt: 'Con đứng lên làm nhanh động tác: hô "màu" thì chỉ theo màu, hô "hình" thì chỉ theo hình!',
    displayData: {
      items: [
        item('i1', 'circle', '#E54D42', 'Tròn đỏ'),
        item('i2', 'square', '#E54D42', 'Vuông đỏ'),
        item('i3', 'circle', '#3B66B0', 'Tròn xanh'),
        item('i4', 'square', '#3B66B0', 'Vuông xanh'),
      ],
      switchRules: [
        {
          round: 1,
          label: 'Vòng 1: Chia theo MÀU SẮC',
          baskets: [
            { id: 'red', label: 'Màu đỏ', color: '#E54D42' },
            { id: 'blue', label: 'Màu xanh', color: '#3B66B0' },
          ],
        },
        {
          round: 2,
          label: 'Vòng 2: Đổi sang HÌNH DÁNG!',
          baskets: [
            { id: 'circle', label: 'Hình tròn', color: '#2B8A6E' },
            { id: 'square', label: 'Hình vuông', color: '#D97724' },
          ],
        },
      ],
    },
    answer: {
      round1: { i1: 'red', i2: 'red', i3: 'blue', i4: 'blue' },
      round2: { i1: 'circle', i2: 'square', i3: 'circle', i4: 'square' },
    },
    acceptableAlternatives: [],
    explanation: 'Ở vòng 1 "Tròn đỏ" đi cùng "Vuông đỏ". Sang vòng 2 đổi luật, "Tròn đỏ" phải chuyển sang đứng cùng "Tròn xanh"!',
    hints: [
      { level: 1, text: 'Ở vòng 1 chỉ quan tâm màu đỏ hay xanh.' },
      { level: 2, text: 'Sang vòng 2, nhắc to trong đầu: "Quên màu đi! Chỉ xem Tròn hay Vuông!"' },
      { level: 3, text: 'Mỗi giỏ ở vòng 2 sẽ có 1 hình đỏ và 1 hình xanh đấy.' },
    ],
    parentGuide: {
      setup: 'Trò chơi rèn khả năng "chuyển số" linh hoạt của não — rất tốt cho trẻ 6–8 tuổi.',
      householdTip: 'Dùng 4 miếng Lego (2 đỏ to/nhỏ, 2 xanh to/nhỏ): đổi luật liên tục giữa màu sắc và kích cỡ.',
      avoid: 'Tránh hối thúc tốc độ ngay lần đầu con đổi luật.',
    },
    householdActivity: 'Trò chơi "Đổi luật chớp nhoáng": 4 món đồ trên bàn, ba mẹ hô "theo màu!" rồi đổi "theo cỡ!".',
    extensionQuestions: [
      'Hình nào vừa có thể là "Màu đỏ" vừa là "Hình tròn"?',
      'Khi chuyển từ vòng 1 sang vòng 2, con thấy lúc đầu hơi quen tay nhầm không?',
    ],
    observationCriteria: [
      'Trẻ không bị kẹt lại ở luật vòng 1 khi chuyển sang vòng 2.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['doi-luat', 'linh-hoat', 'mau-hinh'],
    variants: [
      {
        id: 'CLS-SWT-001-V1',
        label: 'Biến thể Màu sắc → Kích cỡ',
        contextNote: 'Đổi từ Đỏ/Xanh sang To/Nhỏ.',
        displayData: {
          items: [
            item('i1', 'star', '#E54D42', 'Sao đỏ to', { size: 'lg' }),
            item('i2', 'star', '#E54D42', 'Sao đỏ nhỏ', { size: 'sm' }),
            item('i3', 'star', '#3B66B0', 'Sao xanh to', { size: 'lg' }),
            item('i4', 'star', '#3B66B0', 'Sao xanh nhỏ', { size: 'sm' }),
          ],
          switchRules: [
            {
              round: 1,
              label: 'Vòng 1: Theo MÀU',
              baskets: [
                { id: 'red', label: 'Đỏ', color: '#E54D42' },
                { id: 'blue', label: 'Xanh', color: '#3B66B0' },
              ],
            },
            {
              round: 2,
              label: 'Vòng 2: Theo KÍCH CỠ!',
              baskets: [
                { id: 'big', label: 'To', color: '#2B8A6E' },
                { id: 'small', label: 'Nhỏ', color: '#D97724' },
              ],
            },
          ],
        },
        answer: {
          round1: { i1: 'red', i2: 'red', i3: 'blue', i4: 'blue' },
          round2: { i1: 'big', i2: 'small', i3: 'big', i4: 'small' },
        },
      },
      {
        id: 'CLS-SWT-001-V2',
        label: 'Biến thể Hình → Màu',
        contextNote: 'Đảo ngược thứ tự đổi luật.',
        displayData: {
          items: [
            item('i1', 'heart', '#8B5CF6', 'Tim tím'),
            item('i2', 'heart', '#F2B830', 'Tim vàng'),
            item('i3', 'triangle', '#8B5CF6', 'Tam giác tím'),
            item('i4', 'triangle', '#F2B830', 'Tam giác vàng'),
          ],
          switchRules: [
            {
              round: 1,
              label: 'Vòng 1: Theo HÌNH',
              baskets: [
                { id: 'heart', label: 'Hình tim', color: '#E54D42' },
                { id: 'tri', label: 'Tam giác', color: '#2B8A6E' },
              ],
            },
            {
              round: 2,
              label: 'Vòng 2: Theo MÀU!',
              baskets: [
                { id: 'purple', label: 'Tím', color: '#8B5CF6' },
                { id: 'yellow', label: 'Vàng', color: '#F2B830' },
              ],
            },
          ],
        },
        answer: {
          round1: { i1: 'heart', i2: 'heart', i3: 'tri', i4: 'tri' },
          round2: { i1: 'purple', i2: 'yellow', i3: 'purple', i4: 'yellow' },
        },
      },
    ],
  },

  {
    id: 'CLS-SWT-002',
    competencyId: 'classification',
    gameTypeId: 'cls-switch',
    templateId: 'TPL-CLS-SWT-1',
    ageGroup: '6-8',
    title: 'Đổi từ LOẠI ĐỒ VẬT sang MÀU SẮC',
    thinkingGoal: 'Tách khỏi thói quen phân loại theo nghĩa (ăn được/học tập) sang đặc điểm bề ngoài (màu).',
    difficulty: 2,
    question: 'Vòng 1 chia theo Công dụng. Vòng 2 quên công dụng đi — chia theo Màu sắc!',
    rephrasePrompt: 'Lần 2, quả táo đỏ lại đứng cùng với cây bút đỏ đấy! Con kiểm tra kỹ màu nhé.',
    whyPrompt: 'Quả táo và bút chì khác hẳn nhau mà sao vòng 2 vẫn đứng chung một giỏ?',
    challengePrompt: 'Tìm 2 món đồ khác hẳn công dụng trong phòng nhưng lại cùng màu!',
    displayData: {
      items: [
        item('i1', 'apple', '#E54D42', 'Táo đỏ'),
        item('i2', 'pencil', '#E54D42', 'Bút đỏ'),
        item('i3', 'leaf', '#2B8A6E', 'Lá xanh'),
        item('i4', 'book', '#2B8A6E', 'Sách xanh'),
      ],
      switchRules: [
        {
          round: 1,
          label: 'Vòng 1: Thiên nhiên hay Đồ học tập?',
          baskets: [
            { id: 'nat', label: 'Thiên nhiên', color: '#2B8A6E' },
            { id: 'stu', label: 'Đồ học tập', color: '#3B66B0' },
          ],
        },
        {
          round: 2,
          label: 'Vòng 2: Đổi sang MÀU SẮC!',
          baskets: [
            { id: 'red', label: 'Màu đỏ', color: '#E54D42' },
            { id: 'green', label: 'Màu xanh lá', color: '#2B8A6E' },
          ],
        },
      ],
    },
    answer: {
      round1: { i1: 'nat', i2: 'stu', i3: 'nat', i4: 'stu' },
      round2: { i1: 'red', i2: 'red', i3: 'green', i4: 'green' },
    },
    acceptableAlternatives: [],
    explanation: 'Cùng 4 món, vòng 1 nhóm theo nguồn gốc/công dụng (Táo+Lá), vòng 2 nhóm theo màu (Táo+Bút đỏ).',
    hints: [
      { level: 1, text: 'Ở vòng 1, cây mọc ra thứ gì?' },
      { level: 2, text: 'Sang vòng 2, chỉ nhìn xem món nào có màu đỏ.' },
      { level: 3, text: 'Quả táo và bút chì đều màu đỏ nên ở chung 1 giỏ!' },
    ],
    parentGuide: {
      setup: 'Giúp con thấy hai vật rất khác nhau vẫn có thể đứng chung nhóm nếu đổi tiêu chí.',
      householdTip: 'Gom 1 cái cốc xanh, 1 áo xanh, 1 thìa inox, 1 chìa khóa inox để đổi luật Màu vs Công dụng.',
      avoid: 'Đừng quên khen con khi con tự phát hiện sự bất ngờ "ô táo đứng chung bút!".',
    },
    householdActivity: 'Thử thách "Truy tìm đồ cùng màu": 30 giây gom 3 món khác loại nhưng cùng một màu.',
    extensionQuestions: [
      'Còn có thể đặt thêm luật thứ 3 cho 4 món này không?',
      'Cây bút và quyển sách khác nhau thế nào nhưng lại cùng giỏ vòng 1?',
    ],
    observationCriteria: [
      'Trẻ chuyển đổi dễ dàng giữa tiêu chí chức năng và tiêu chí thị giác.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['doi-luat', 'cong-dung', 'mau-sac'],
    variants: [
      {
        id: 'CLS-SWT-002-V1',
        label: 'Biến thể Thức ăn → Hình dáng',
        contextNote: 'Đổi từ trái cây/đồ dùng sang tròn/dài.',
        displayData: {
          items: [
            item('i1', 'orange', '#F08C2E', 'Quả cam'),
            item('i2', 'ball', '#E54D42', 'Quả bóng'),
            item('i3', 'banana', '#F4C542', 'Quả chuối'),
            item('i4', 'ruler', '#5B8FB9', 'Thước kẻ'),
          ],
          switchRules: [
            {
              round: 1,
              label: 'Vòng 1: Ăn được hay Không?',
              baskets: [
                { id: 'eat', label: 'Ăn được', color: '#2B8A6E' },
                { id: 'no', label: 'Không ăn được', color: '#6B7280' },
              ],
            },
            {
              round: 2,
              label: 'Vòng 2: Tròn hay Dài?',
              baskets: [
                { id: 'round', label: 'Dạng tròn', color: '#F08C2E' },
                { id: 'long', label: 'Dạng dài', color: '#3B66B0' },
              ],
            },
          ],
        },
        answer: {
          round1: { i1: 'eat', i2: 'no', i3: 'eat', i4: 'no' },
          round2: { i1: 'round', i2: 'round', i3: 'long', i4: 'long' },
        },
      },
      {
        id: 'CLS-SWT-002-V2',
        label: 'Biến thể Con vật → Màu sắc',
        contextNote: 'Đổi từ Biết bay/Không bay sang Màu xanh/Nóng.',
        displayData: {
          items: [
            item('i1', 'bird', '#3B66B0', 'Chim xanh'),
            item('i2', 'fish', '#3B66B0', 'Cá xanh'),
            item('i3', 'butterfly', '#D97724', 'Bướm cam'),
            item('i4', 'cat', '#D97724', 'Mèo cam'),
          ],
          switchRules: [
            {
              round: 1,
              label: 'Vòng 1: Biết bay / Không bay',
              baskets: [
                { id: 'fly', label: 'Biết bay', color: '#3B66B0' },
                { id: 'nofly', label: 'Không bay', color: '#2B8A6E' },
              ],
            },
            {
              round: 2,
              label: 'Vòng 2: Theo màu lông/cánh',
              baskets: [
                { id: 'blue', label: 'Màu xanh', color: '#3B66B0' },
                { id: 'orange', label: 'Màu cam', color: '#D97724' },
              ],
            },
          ],
        },
        answer: {
          round1: { i1: 'fly', i2: 'nofly', i3: 'fly', i4: 'nofly' },
          round2: { i1: 'blue', i2: 'blue', i3: 'orange', i4: 'orange' },
        },
      },
    ],
  },

  {
    id: 'CLS-SWT-003',
    competencyId: 'classification',
    gameTypeId: 'cls-switch',
    templateId: 'TPL-CLS-SWT-2',
    ageGroup: '6-8',
    title: 'Đổi luật con số: Chẵn/Lẻ → Lớn/Nhỏ',
    thinkingGoal: 'Linh hoạt áp dụng hai khái niệm số học khác nhau cho cùng một tập số.',
    difficulty: 2,
    question: 'Vòng 1 chia số CHẴN và LẺ. Vòng 2 đổi luật: chia số NHỎ (dưới 5) và LỚN (từ 5 trở lên)!',
    rephrasePrompt: 'Ở vòng 2 đừng nghĩ chẵn lẻ nữa nhé, chỉ so với số 5 thôi!',
    whyPrompt: 'Số nào ở cả vòng 1 và vòng 2 đều đứng yên bên phải?',
    challengePrompt: 'Tự đọc thêm 1 số mới như số 6 và xếp vào đúng giỏ ở cả 2 vòng!',
    displayData: {
      items: [
        item('i1', 'number', '#2B8A6E', '2', { badge: '2' }),
        item('i2', 'number', '#2B8A6E', '3', { badge: '3' }),
        item('i3', 'number', '#2B8A6E', '8', { badge: '8' }),
        item('i4', 'number', '#2B8A6E', '9', { badge: '9' }),
      ],
      switchRules: [
        {
          round: 1,
          label: 'Vòng 1: Chẵn hay Lẻ?',
          baskets: [
            { id: 'even', label: 'Số chẵn', color: '#3B66B0' },
            { id: 'odd', label: 'Số lẻ', color: '#D97724' },
          ],
        },
        {
          round: 2,
          label: 'Vòng 2: Dưới 5 hay Từ 5 trở lên?',
          baskets: [
            { id: 'lt5', label: 'Nhỏ hơn 5', color: '#2B8A6E' },
            { id: 'ge5', label: 'Từ 5 trở lên', color: '#8B5CF6' },
          ],
        },
      ],
    },
    answer: {
      round1: { i1: 'even', i2: 'odd', i3: 'even', i4: 'odd' },
      round2: { i1: 'lt5', i2: 'lt5', i3: 'ge5', i4: 'ge5' },
    },
    acceptableAlternatives: [],
    explanation: 'Vòng 1: chẵn (2, 8) – lẻ (3, 9). Vòng 2: nhỏ hơn 5 (2, 3) – từ 5 trở lên (8, 9).',
    hints: [
      { level: 1, text: 'Số nào chia đều thành từng cặp đôi là số chẵn.' },
      { level: 2, text: 'Sang vòng 2 chỉ cần hỏi: số này nhỏ hơn 5 hay lớn hơn 5?' },
      { level: 3, text: 'Số 2 và 3 nhỏ hơn 5; số 8 và 9 lớn hơn 5.' },
    ],
    parentGuide: {
      setup: 'Giúp con phân biệt rõ 2 tiêu chí độc lập của cùng 1 con số.',
      householdTip: 'Dùng 4 lá bài 2, 3, 8, 9 để đổi luật thật nhanh trên bàn.',
      avoid: 'Tránh nhầm giữa "chẵn" và "lớn".',
    },
    householdActivity: 'Rút 4 lá bài bất kỳ từ bộ bài và đổi luật chia 2 lần liên tiếp.',
    extensionQuestions: [
      'Có số nào vừa là số chẵn vừa lớn hơn 5 không?',
      'Số 1 thì nằm ở giỏ nào trong cả hai vòng?',
    ],
    observationCriteria: [
      'Trẻ tách bạch rõ ràng tiêu chí chẵn/lẻ và lớn/nhỏ.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['doi-luat', 'so-hoc', 'chan-le'],
    variants: [
      {
        id: 'CLS-SWT-003-V1',
        label: 'Biến thể Đổi ngược thứ tự',
        contextNote: 'Vòng 1 lớn/nhỏ trước, vòng 2 chẵn/lẻ.',
        displayData: {
          items: [
            item('i1', 'number', '#3B66B0', '1', { badge: '1' }),
            item('i2', 'number', '#3B66B0', '4', { badge: '4' }),
            item('i3', 'number', '#3B66B0', '6', { badge: '6' }),
            item('i4', 'number', '#3B66B0', '7', { badge: '7' }),
          ],
          switchRules: [
            {
              round: 1,
              label: 'Vòng 1: Dưới 5 hay Từ 5 trở lên?',
              baskets: [
                { id: 'lt5', label: 'Nhỏ hơn 5', color: '#2B8A6E' },
                { id: 'ge5', label: 'Từ 5 trở lên', color: '#8B5CF6' },
              ],
            },
            {
              round: 2,
              label: 'Vòng 2: Chẵn hay Lẻ?',
              baskets: [
                { id: 'even', label: 'Số chẵn', color: '#3B66B0' },
                { id: 'odd', label: 'Số lẻ', color: '#D97724' },
              ],
            },
          ],
        },
        answer: {
          round1: { i1: 'lt5', i2: 'lt5', i3: 'ge5', i4: 'ge5' },
          round2: { i1: 'odd', i2: 'even', i3: 'even', i4: 'odd' },
        },
      },
      {
        id: 'CLS-SWT-003-V2',
        label: 'Biến thể Số có 1 / 2 chữ số',
        contextNote: 'Đổi sang so sánh số chữ số và chẵn/lẻ.',
        displayData: {
          items: [
            item('i1', 'number', '#D97724', '4', { badge: '4' }),
            item('i2', 'number', '#D97724', '7', { badge: '7' }),
            item('i3', 'number', '#D97724', '10', { badge: '10' }),
            item('i4', 'number', '#D97724', '13', { badge: '13' }),
          ],
          switchRules: [
            {
              round: 1,
              label: 'Vòng 1: 1 hay 2 chữ số?',
              baskets: [
                { id: 'd1', label: '1 chữ số', color: '#2B8A6E' },
                { id: 'd2', label: '2 chữ số', color: '#8B5CF6' },
              ],
            },
            {
              round: 2,
              label: 'Vòng 2: Chẵn hay Lẻ?',
              baskets: [
                { id: 'even', label: 'Số chẵn', color: '#3B66B0' },
                { id: 'odd', label: 'Số lẻ', color: '#D97724' },
              ],
            },
          ],
        },
        answer: {
          round1: { i1: 'd1', i2: 'd1', i3: 'd2', i4: 'd2' },
          round2: { i1: 'even', i2: 'odd', i3: 'even', i4: 'odd' },
        },
      },
    ],
  },

  {
    id: 'CLS-SWT-004',
    competencyId: 'classification',
    gameTypeId: 'cls-switch',
    templateId: 'TPL-CLS-SWT-2',
    ageGroup: '6-8',
    title: 'Đổi luật sinh vật: Bay hay Dưới nước → Nuôi ở nhà?',
    thinkingGoal: 'Chuyển đổi linh hoạt giữa 2 tiêu chí sinh học khác nhau.',
    difficulty: 2,
    question: 'Vòng 1 chia theo Cách di chuyển. Vòng 2 đổi luật: Loài nào có thể nuôi trong nhà / Loài nào hoang dã ngoài tự nhiên?',
    rephrasePrompt: 'Vòng 1 xem bạn nào có cánh bay nhé. Vòng 2 xem bạn nào thường sống cùng gia đình mình!',
    whyPrompt: 'Có loài vật nào vừa biết bơi vừa có thể nuôi ở nhà không?',
    challengePrompt: 'Thử kể thêm 1 loài vật có thể sống gần người nhưng cũng biết bay!',
    displayData: {
      items: [
        item('i1', 'cat', '#D97724', 'Mèo'),
        item('i2', 'fish', '#3B66B0', 'Cá cảnh'),
        item('i3', 'butterfly', '#8B5CF6', 'Bướm'),
        item('i4', 'bee', '#F2B830', 'Ong rừng'),
      ],
      switchRules: [
        {
          round: 1,
          label: 'Vòng 1: Biết bay hay Không?',
          baskets: [
            { id: 'fly', label: 'Biết bay', color: '#3B66B0' },
            { id: 'nofly', label: 'Không bay', color: '#2B8A6E' },
          ],
        },
        {
          round: 2,
          label: 'Vòng 2: Thú cưng ở nhà / Ngoài thiên nhiên',
          baskets: [
            { id: 'pet', label: 'Nuôi trong nhà', color: '#D97724' },
            { id: 'wild', label: 'Ngoài tự nhiên', color: '#2B8A6E' },
          ],
        },
      ],
    },
    answer: {
      round1: { i1: 'nofly', i2: 'nofly', i3: 'fly', i4: 'fly' },
      round2: { i1: 'pet', i2: 'pet', i3: 'wild', i4: 'wild' },
    },
    acceptableAlternatives: [],
    explanation: 'Vòng 1 tách Bướm+Ong (bay) và Mèo+Cá (không bay). Vòng 2 nhóm Mèo+Cá (thú cưng) và Bướm+Ong (tự nhiên).',
    hints: [
      { level: 1, text: 'Ở vòng 1, ai có cánh để bay trên bầu trời?' },
      { level: 2, text: 'Ở vòng 2, nhà mình hay nuôi con nào trong phòng khách hoặc bể kính?' },
      { level: 3, text: 'Mèo và cá cảnh là thú cưng nuôi ở nhà đấy!' },
    ],
    parentGuide: {
      setup: 'Linh hoạt trao đổi nếu nhà có nuôi chim hoặc có góc vườn có bướm.',
      householdTip: 'Chơi khi đọc sách tranh về động vật trước giờ ngủ.',
      avoid: 'Đừng phán xét cứng nhắc về cách nhìn thế giới sinh vật của con.',
    },
    householdActivity: 'Kể tên 4 con vật yêu thích và đổi luật chia 2 lần: nơi sống và kích thước.',
    extensionQuestions: [
      'Con vẹt thì ở nhóm nào trong cả 2 vòng?',
      'Nếu chia theo số chân thì sẽ thành những nhóm nào?',
    ],
    observationCriteria: [
      'Trẻ thay đổi được tiêu chí mà không lẫn lộn giữa 2 vòng.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['doi-luat', 'dong-vat', 'suy-luan'],
    variants: [
      {
        id: 'CLS-SWT-004-V1',
        label: 'Biến thể Có cánh → To/Nhỏ',
        contextNote: 'Đổi sang so sánh kích cỡ thực tế.',
        displayData: {
          items: [
            item('i1', 'bird', '#3B66B0', 'Chim đại bàng'),
            item('i2', 'bee', '#F2B830', 'Con ong'),
            item('i3', 'dog', '#D97724', 'Con chó'),
            item('i4', 'fish', '#2B8A6E', 'Cá nhỏ'),
          ],
          switchRules: [
            {
              round: 1,
              label: 'Vòng 1: Có cánh hay không?',
              baskets: [
                { id: 'wing', label: 'Có cánh', color: '#3B66B0' },
                { id: 'nowing', label: 'Không cánh', color: '#2B8A6E' },
              ],
            },
            {
              round: 2,
              label: 'Vòng 2: To hay Nhỏ xíu?',
              baskets: [
                { id: 'big', label: 'To', color: '#D97724' },
                { id: 'tiny', label: 'Nhỏ xíu', color: '#8B5CF6' },
              ],
            },
          ],
        },
        answer: {
          round1: { i1: 'wing', i2: 'wing', i3: 'nowing', i4: 'nowing' },
          round2: { i1: 'big', i2: 'tiny', i3: 'big', i4: 'tiny' },
        },
      },
      {
        id: 'CLS-SWT-004-V2',
        label: 'Biến thể Đồ dùng: Nặng/Nhẹ → Căn phòng',
        contextNote: 'Áp dụng cho đồ gia dụng.',
        displayData: {
          items: [
            item('i1', 'fridge', '#3B66B0', 'Tủ lạnh'),
            item('i2', 'spoon', '#6B7280', 'Cái thìa'),
            item('i3', 'chair', '#D97724', 'Ghế gỗ lớn'),
            item('i4', 'pillow', '#8B5CF6', 'Cái gối'),
          ],
          switchRules: [
            {
              round: 1,
              label: 'Vòng 1: Nặng hay Nhẹ?',
              baskets: [
                { id: 'heavy', label: 'Nặng', color: '#6B7280' },
                { id: 'light', label: 'Nhẹ', color: '#2B8A6E' },
              ],
            },
            {
              round: 2,
              label: 'Vòng 2: Ở bếp hay Phòng khác?',
              baskets: [
                { id: 'kitchen', label: 'Nhà bếp', color: '#D97724' },
                { id: 'other', label: 'Phòng khách / ngủ', color: '#3B66B0' },
              ],
            },
          ],
        },
        answer: {
          round1: { i1: 'heavy', i2: 'light', i3: 'heavy', i4: 'light' },
          round2: { i1: 'kitchen', i2: 'kitchen', i3: 'other', i4: 'other' },
        },
      },
    ],
  },

  {
    id: 'CLS-SWT-005',
    competencyId: 'classification',
    gameTypeId: 'cls-switch',
    templateId: 'TPL-CLS-SWT-2',
    ageGroup: '6-8',
    title: 'Bẫy gây nhiễu: Cỡ + Hướng mũi tên',
    thinkingGoal: 'Kiểm soát sự chú ý khi hai thuộc tính thị giác mạnh dễ gây nhiễu nhau.',
    difficulty: 3,
    question: 'Vòng 1 chỉ nhìn HƯỚNG mũi tên (Lên / Xuống). Vòng 2 quên hướng đi — chỉ nhìn CỠ (To / Nhỏ)!',
    rephrasePrompt: 'Lần 1 che mắt không để ý to nhỏ nhé. Lần 2 quên luôn nó chỉ đi đâu!',
    whyPrompt: 'Làm cách nào để con không bị nhầm giữa vòng 1 và vòng 2?',
    challengePrompt: 'Tự làm thêm 1 bài "bẫy" tương tự bằng 4 cây bút dài/ngắn quay lên/xuống!',
    displayData: {
      items: [
        item('i1', 'arrow', '#3B66B0', 'Lên - To', { size: 'lg', rot: 0 }),
        item('i2', 'arrow', '#3B66B0', 'Lên - Nhỏ', { size: 'sm', rot: 0 }),
        item('i3', 'arrow', '#3B66B0', 'Xuống - To', { size: 'lg', rot: 180 }),
        item('i4', 'arrow', '#3B66B0', 'Xuống - Nhỏ', { size: 'sm', rot: 180 }),
      ],
      switchRules: [
        {
          round: 1,
          label: 'Vòng 1: Theo HƯỚNG mũi tên',
          baskets: [
            { id: 'up', label: 'Chỉ lên', color: '#2B8A6E' },
            { id: 'down', label: 'Chỉ xuống', color: '#E54D42' },
          ],
        },
        {
          round: 2,
          label: 'Vòng 2: Theo KÍCH CỠ!',
          baskets: [
            { id: 'big', label: 'To', color: '#3B66B0' },
            { id: 'small', label: 'Nhỏ', color: '#D97724' },
          ],
        },
      ],
    },
    answer: {
      round1: { i1: 'up', i2: 'up', i3: 'down', i4: 'down' },
      round2: { i1: 'big', i2: 'small', i3: 'big', i4: 'small' },
    },
    acceptableAlternatives: [],
    explanation: 'Tách biệt hoàn toàn hướng và kích cỡ giúp trẻ rèn khả năng kiểm soát sự chú ý có chủ đích.',
    hints: [
      { level: 1, text: 'Ở vòng 1 chỉ tay theo mũi tên xem nó chỉ lên trần nhà hay xuống sàn.' },
      { level: 2, text: 'Ở vòng 2 nhìn xem hình nào bự, hình nào tí hon.' },
      { level: 3, text: 'Mỗi giỏ ở vòng 2 có 1 mũi tên lên và 1 mũi tên xuống.' },
    ],
    parentGuide: {
      setup: 'Chơi chậm rãi và vui vẻ — nếu con lỡ bấm theo luật cũ thì bật cười cùng con rồi làm lại.',
      householdTip: 'Dùng 2 thìa to, 2 thìa nhỏ xoay đầu lên/xuống trên bàn.',
      avoid: 'Tránh tạo áp lực tốc độ.',
    },
    householdActivity: 'Thử thách dùng 4 cái muỗng (2 to, 2 nhỏ) đổi luật liên tiếp: hướng quay và kích cỡ.',
    extensionQuestions: [
      'Con có mẹo gì trong đầu để nhắc mình quên luật cũ không?',
      'Nếu thêm màu sắc đỏ/xanh vào nữa thì sẽ có mấy luật khác nhau để chơi?',
    ],
    observationCriteria: [
      'Trẻ giữ tập trung tốt và tự phát hiện khi lỡ quay lại luật cũ.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['chu-y', 'doi-luat', 'thu-thach'],
    variants: [
      {
        id: 'CLS-SWT-005-V1',
        label: 'Biến thể Hướng Trái/Phải + Màu',
        contextNote: 'Đổi sang trái/phải và màu sắc.',
        displayData: {
          items: [
            item('i1', 'arrow', '#E54D42', 'Phải đỏ', { rot: 90 }),
            item('i2', 'arrow', '#3B66B0', 'Phải xanh', { rot: 90 }),
            item('i3', 'arrow', '#E54D42', 'Trái đỏ', { rot: 270 }),
            item('i4', 'arrow', '#3B66B0', 'Trái xanh', { rot: 270 }),
          ],
          switchRules: [
            {
              round: 1,
              label: 'Vòng 1: Theo HƯỚNG',
              baskets: [
                { id: 'right', label: 'Sang phải', color: '#2B8A6E' },
                { id: 'left', label: 'Sang trái', color: '#D97724' },
              ],
            },
            {
              round: 2,
              label: 'Vòng 2: Theo MÀU!',
              baskets: [
                { id: 'red', label: 'Đỏ', color: '#E54D42' },
                { id: 'blue', label: 'Xanh', color: '#3B66B0' },
              ],
            },
          ],
        },
        answer: {
          round1: { i1: 'right', i2: 'right', i3: 'left', i4: 'left' },
          round2: { i1: 'red', i2: 'blue', i3: 'red', i4: 'blue' },
        },
      },
      {
        id: 'CLS-SWT-005-V2',
        label: 'Biến thể Tròn/Vuông + Cỡ',
        contextNote: 'Đổi sang hình tròn/vuông và cỡ to/nhỏ.',
        displayData: {
          items: [
            item('i1', 'circle', '#2B8A6E', 'Tròn to', { size: 'lg' }),
            item('i2', 'circle', '#2B8A6E', 'Tròn nhỏ', { size: 'sm' }),
            item('i3', 'square', '#2B8A6E', 'Vuông to', { size: 'lg' }),
            item('i4', 'square', '#2B8A6E', 'Vuông nhỏ', { size: 'sm' }),
          ],
          switchRules: [
            {
              round: 1,
              label: 'Vòng 1: Theo HÌNH',
              baskets: [
                { id: 'circle', label: 'Tròn', color: '#3B66B0' },
                { id: 'square', label: 'Vuông', color: '#D97724' },
              ],
            },
            {
              round: 2,
              label: 'Vòng 2: Theo CỠ!',
              baskets: [
                { id: 'big', label: 'To', color: '#2B8A6E' },
                { id: 'small', label: 'Nhỏ', color: '#8B5CF6' },
              ],
            },
          ],
        },
        answer: {
          round1: { i1: 'circle', i2: 'circle', i3: 'square', i4: 'square' },
          round2: { i1: 'big', i2: 'small', i3: 'big', i4: 'small' },
        },
      },
    ],
  },

  // =========================================================================
  // 11. cls-common — Tìm điểm chung bí mật (5 bài)
  // =========================================================================
  {
    id: 'CLS-COM-001',
    competencyId: 'classification',
    gameTypeId: 'cls-common',
    templateId: 'TPL-CLS-COM-1',
    ageGroup: '6-8',
    title: 'Quạt máy, chim và máy bay có gì giống nhau?',
    thinkingGoal: 'Bỏ qua vẻ ngoài khác nhau để phát hiện điểm chung về hoạt động.',
    difficulty: 1,
    question: 'Ba thứ này nhìn rất khác nhau nhưng lại có một ĐIỂM CHUNG BÍ MẬT. Điểm chung đó là gì?',
    rephrasePrompt: 'Con nghĩ xem cả 3 đều làm được gì liên quan đến gió hoặc không khí?',
    whyPrompt: 'Còn món đồ nào ở nhà cũng có điểm chung như vậy không?',
    challengePrompt: 'Thử chọn 2 đồ vật bất kỳ trong phòng rồi tìm 1 điểm giống nhau giữa chúng!',
    displayData: {
      examples: [
        item('e1', 'fan', '#3B66B0', 'Quạt máy'),
        item('e2', 'bird', '#2B8A6E', 'Con chim'),
        item('e3', 'plane', '#8B5CF6', 'Máy bay'),
      ],
      options: [
        { id: 'A', label: 'Đều có cánh' },
        { id: 'B', label: 'Đều ăn thóc' },
        { id: 'C', label: 'Đều chạy bằng điện' },
      ],
    },
    answer: { optionId: 'A' },
    acceptableAlternatives: [
      { answer: 'Đều tạo ra gió / đẩy không khí', reason: 'Suy luận vật lý rất thú vị và chuẩn xác!' },
    ],
    explanation: 'Quạt máy có cánh quạt, chim có cánh lông vũ, máy bay có cánh kim loại — cả ba đều có cánh!',
    hints: [
      { level: 1, text: 'Con chim và máy bay thì biết bay, nhưng quạt máy thì có bay không?' },
      { level: 2, text: 'Nhìn kỹ bộ phận xoay của quạt và hai bên thân chim, máy bay.' },
      { level: 3, text: 'Cả 3 đều có bộ phận gọi là "cánh"!' },
    ],
    parentGuide: {
      setup: 'Khuyến khích con nói ra điểm chung tự nghĩ trước khi nhìn 3 lựa chọn.',
      householdTip: 'Chỉ vào cánh quạt, cánh cửa và đố con xem chúng có cùng tên bộ phận không.',
      avoid: 'Đừng vội phủ định đáp án sáng tạo khác của con.',
    },
    householdActivity: 'Trò chơi "Tìm họ hàng xa": chỉ ngẫu nhiên 2 đồ vật bất kỳ trong nhà và cùng nghĩ điểm chung.',
    extensionQuestions: [
      'Cánh quạt giúp làm gì? Khác gì với cánh chim?',
      'Cánh diều có vào chung nhóm này được không?',
    ],
    observationCriteria: [
      'Trẻ loại bỏ được phương án chỉ đúng với 1–2 vật (ví dụ: chỉ quạt mới dùng điện).',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['diem-chung', 'loai-tru', 'quan-sat'],
    variants: [
      {
        id: 'CLS-COM-001-V1',
        label: 'Biến thể "Đều có kim"',
        contextNote: 'Đồng hồ, la bàn, chiếc kim khâu (hoặc cây xương rồng).',
        displayData: {
          examples: [
            item('e1', 'clock', '#3B66B0', 'Đồng hồ'),
            item('e2', 'pencil', '#D97724', 'Bút chì'),
            item('e3', 'umbrella', '#E54D42', 'Ô che mưa'),
          ],
          options: [
            { id: 'A', label: 'Đều có đầu nhọn / cán dài để cầm' },
            { id: 'B', label: 'Đều ăn được' },
            { id: 'C', label: 'Đều biết phát ra nhạc' },
          ],
        },
        answer: { optionId: 'A' },
      },
      {
        id: 'CLS-COM-001-V2',
        label: 'Biến thể "Đều dùng để đựng"',
        contextNote: 'Bát, cốc, túi xách.',
        displayData: {
          examples: [
            item('e1', 'cup', '#3B66B0', 'Cái cốc'),
            item('e2', 'bottle', '#2B8A6E', 'Chai nước'),
            item('e3', 'box', '#D97724', 'Hộp quà'),
          ],
          options: [
            { id: 'A', label: 'Đều dùng để đựng thứ gì đó bên trong' },
            { id: 'B', label: 'Đều làm bằng thủy tinh' },
            { id: 'C', label: 'Đều rất mềm' },
          ],
        },
        answer: { optionId: 'A' },
      },
    ],
  },

  {
    id: 'CLS-COM-002',
    competencyId: 'classification',
    gameTypeId: 'cls-common',
    templateId: 'TPL-CLS-COM-1',
    ageGroup: '6-8',
    title: 'Bánh xe, đồng hồ và quả cam',
    thinkingGoal: 'Tìm điểm chung về hình dạng xuyên qua 3 lĩnh vực khác nhau.',
    difficulty: 1,
    question: 'Bánh xe ô tô, mặt đồng hồ treo tường và quả cam giống nhau ở điểm bí mật nào?',
    rephrasePrompt: 'Nếu con vẽ nhanh cả 3 thứ này bằng 1 nét bút chì, nét đầu tiên con vẽ sẽ là hình gì?',
    whyPrompt: 'Còn món đồ nào ở nhà cũng có hình dạng đó?',
    challengePrompt: 'Trong 10 giây, tìm 3 thứ có hình dạng giống thế ở quanh phòng!',
    displayData: {
      examples: [
        item('e1', 'wheel', '#6B7280', 'Bánh xe'),
        item('e2', 'clock', '#3B66B0', 'Đồng hồ treo tường'),
        item('e3', 'orange', '#F08C2E', 'Quả cam'),
      ],
      options: [
        { id: 'A', label: 'Đều có dạng tròn' },
        { id: 'B', label: 'Đều ăn được' },
        { id: 'C', label: 'Đều chạy rất nhanh' },
      ],
    },
    answer: { optionId: 'A' },
    acceptableAlternatives: [],
    explanation: 'Dù khác hẳn về công dụng và chất liệu, cả ba đều có dạng tròn!',
    hints: [
      { level: 1, text: 'Thử kiểm tra xem quả cam có chạy bằng máy hay ăn được như đồng hồ không.' },
      { level: 2, text: 'Bây giờ nhìn viền bên ngoài của từng món nhé.' },
      { level: 3, text: 'Chúng đều không có góc nhọn!' },
    ],
    parentGuide: {
      setup: 'Giúp con phân biệt điểm chung áp dụng cho CẢ 3 (không chỉ 2 trong 3).',
      householdTip: 'Chơi săn tìm đồ vật hình tròn trong phòng khách.',
      avoid: 'Tránh mớm đáp án quá sớm.',
    },
    householdActivity: 'Thi tìm 5 đồ vật hình tròn trong nhà trong vòng 1 phút.',
    extensionQuestions: [
      'Còn món gì vừa tròn vừa dùng để chơi thể thao?',
      'Điểm khác nhau lớn nhất giữa quả cam và bánh xe là gì?',
    ],
    observationCriteria: [
      'Trẻ kiểm tra điểm chung trên đủ cả 3 vật.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['hinh-dang', 'diem-chung', 'co-ban'],
    variants: [
      {
        id: 'CLS-COM-002-V1',
        label: 'Biến thể Dạng chữ nhật',
        contextNote: 'Quyển sách, màn hình ti vi, viên gạch.',
        displayData: {
          examples: [
            item('e1', 'book', '#2B8A6E', 'Quyển sách'),
            item('e2', 'tv', '#8B5CF6', 'Màn hình ti vi'),
            item('e3', 'brick', '#D97724', 'Viên gạch'),
          ],
          options: [
            { id: 'A', label: 'Đều có 4 cạnh thẳng và 4 góc' },
            { id: 'B', label: 'Đều có nhiều trang giấy' },
            { id: 'C', label: 'Đều cần cắm điện' },
          ],
        },
        answer: { optionId: 'A' },
      },
      {
        id: 'CLS-COM-002-V2',
        label: 'Biến thể Màu vàng/nóng',
        contextNote: 'Mặt trời, quả chuối, ngôi sao vàng.',
        displayData: {
          examples: [
            item('e1', 'sun', '#F2B830', 'Mặt trời'),
            item('e2', 'banana', '#F4C542', 'Quả chuối'),
            item('e3', 'star', '#F2B830', 'Ngôi sao vàng'),
          ],
          options: [
            { id: 'A', label: 'Đều ở trên bầu trời' },
            { id: 'B', label: 'Đều có màu vàng' },
            { id: 'C', label: 'Đều ăn được' },
          ],
        },
        answer: { optionId: 'B' },
      },
    ],
  },

  {
    id: 'CLS-COM-003',
    competencyId: 'classification',
    gameTypeId: 'cls-common',
    templateId: 'TPL-CLS-COM-2',
    ageGroup: '6-8',
    title: 'Mặt trời, đèn bàn và ngọn nến',
    thinkingGoal: 'Phát hiện điểm chung ẩn về chức năng phát sáng / tỏa nhiệt.',
    difficulty: 2,
    question: 'Mặt trời ở rất xa, đèn bàn trên bàn học, còn ngọn nến rất nhỏ. Chúng giống nhau ở đâu?',
    rephrasePrompt: 'Khi căn phòng tối om, cả ba thứ này giúp mình làm được việc gì?',
    whyPrompt: 'Cái nào sáng do thiên nhiên, cái nào do con người làm ra?',
    challengePrompt: 'Con kể thêm 1 nguồn sáng nữa (tự nhiên hoặc nhân tạo)!',
    displayData: {
      examples: [
        item('e1', 'sun', '#F2B830', 'Mặt trời'),
        item('e2', 'lamp', '#F08C2E', 'Đèn bàn'),
        item('e3', 'star', '#8B5CF6', 'Đèn pin / Ngôi sao'),
      ],
      options: [
        { id: 'A', label: 'Đều tỏa ra ánh sáng' },
        { id: 'B', label: 'Đều cần cắm điện' },
        { id: 'C', label: 'Đều ở trên trần nhà' },
      ],
    },
    answer: { optionId: 'A' },
    acceptableAlternatives: [],
    explanation: 'Dù nguồn gốc khác nhau (tự nhiên vs điện/lửa), cả ba đều giúp chiếu sáng xung quanh.',
    hints: [
      { level: 1, text: 'Nếu mất điện ban đêm thì thứ nào trong 3 thứ giúp con nhìn thấy đường?' },
      { level: 2, text: 'Mặt trời có cần cắm ổ điện không? Không!' },
      { level: 3, text: 'Điểm chung là đều tạo ra ánh sáng.' },
    ],
    parentGuide: {
      setup: 'Khơi gợi trẻ liên hệ kiến thức tự nhiên và đời sống.',
      householdTip: 'Tắt đèn phòng 10 giây, bật đèn pin điện thoại để con cảm nhận vai trò nguồn sáng.',
      avoid: 'Tránh bắt con nhớ thuật ngữ "nguồn sáng nhân tạo".',
    },
    householdActivity: 'Thảo luận ngắn trước giờ ngủ: buổi tối nhà mình có mấy thứ phát ra ánh sáng?',
    extensionQuestions: [
      'Cái gương có tự phát sáng được không? Vì sao?',
      'Mặt trăng tự phát sáng hay nhờ mặt trời chiếu vào?',
    ],
    observationCriteria: [
      'Trẻ nhận ra chức năng chung vượt lên trên hình dáng và kích cỡ.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['anh-sang', 'diem-chung', 'khoa-hoc'],
    variants: [
      {
        id: 'CLS-COM-003-V1',
        label: 'Biến thể Đều cần nước để sống',
        contextNote: 'Cây xanh, con mèo, con cá.',
        displayData: {
          examples: [
            item('e1', 'leaf', '#2B8A6E', 'Cây xanh'),
            item('e2', 'cat', '#D97724', 'Con mèo'),
            item('e3', 'fish', '#3B66B0', 'Con cá'),
          ],
          options: [
            { id: 'A', label: 'Đều là sinh vật sống và cần nước' },
            { id: 'B', label: 'Đều biết kêu meo meo' },
            { id: 'C', label: 'Đều có lá màu xanh' },
          ],
        },
        answer: { optionId: 'A' },
      },
      {
        id: 'CLS-COM-003-V2',
        label: 'Biến thể Bảo vệ cơ thể',
        contextNote: 'Mũ, áo mưa, ô dù.',
        displayData: {
          examples: [
            item('e1', 'hat', '#F2B830', 'Mũ'),
            item('e2', 'umbrella', '#3B66B0', 'Ô dù'),
            item('e3', 'sunglasses', '#D97724', 'Kính râm'),
          ],
          options: [
            { id: 'A', label: 'Đều dùng che chở, bảo vệ khi ra ngoài' },
            { id: 'B', label: 'Đều để đội trên đầu' },
            { id: 'C', label: 'Đều làm bằng giấy' },
          ],
        },
        answer: { optionId: 'A' },
      },
    ],
  },

  {
    id: 'CLS-COM-004',
    competencyId: 'classification',
    gameTypeId: 'cls-common',
    templateId: 'TPL-CLS-COM-2',
    ageGroup: '6-8',
    title: 'Đồ nào cũng phải dùng theo đôi?',
    thinkingGoal: 'Phát hiện đặc điểm chung về cách sử dụng theo cặp (đôi).',
    difficulty: 2,
    question: 'Đôi giày, đôi tất và chiếc đũa có điểm chung gì thú vị?',
    rephrasePrompt: 'Nếu chỉ có đúng 1 chiếc thì con có dùng bình thường được không?',
    whyPrompt: 'Còn món đồ nào ở nhà cũng phải dùng thành đôi?',
    challengePrompt: 'Nhìn cơ thể mình xem có những bộ phận nào đi theo cặp đôi!',
    displayData: {
      examples: [
        item('e1', 'shoe', '#3B66B0', 'Giày'),
        item('e2', 'sock', '#E54D42', 'Tất'),
        item('e3', 'chopstick', '#D97724', 'Đũa'),
      ],
      options: [
        { id: 'A', label: 'Thường đi thành từng đôi (2 chiếc)' },
        { id: 'B', label: 'Đều dùng để ăn cơm' },
        { id: 'C', label: 'Đều làm bằng vải' },
      ],
    },
    answer: { optionId: 'A' },
    acceptableAlternatives: [],
    explanation: 'Giày, tất và đũa đều phải có đủ một đôi (2 chiếc) mới sử dụng thuận tiện.',
    hints: [
      { level: 1, text: 'Nếu mất một chiếc tất thì chiếc còn lại dùng khó hơn không?' },
      { level: 2, text: 'Con thường cần mấy chiếc đũa để gắp thức ăn?' },
      { level: 3, text: 'Cả 3 thứ này đều gắn với số 2 (một đôi)!' },
    ],
    parentGuide: {
      setup: 'Chơi ngay lúc con mang giày hoặc dọn bàn ăn.',
      householdTip: 'Mở tủ giày để con đếm theo đôi: 2, 4, 6, 8...',
      avoid: 'Đừng nhầm với găng tay hay kính (2 mắt) — có thể nêu thêm làm mở rộng!',
    },
    householdActivity: 'Trò chơi "Tìm đôi": đố con tìm 3 thứ khác nữa trong nhà thường dùng theo đôi.',
    extensionQuestions: [
      'Cái kéo có cần 2 lưỡi giống 1 đôi không?',
      'Nếu mất 1 chiếc đũa thì có thể làm gì sáng tạo với chiếc còn lại?',
    ],
    observationCriteria: [
      'Trẻ hiểu khái niệm "theo đôi" và liên hệ được sang ví dụ đời thường khác.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['doi', 'dem-2', 'diem-chung'],
    variants: [
      {
        id: 'CLS-COM-004-V1',
        label: 'Biến thể Đều có số lượng 4',
        contextNote: 'Ghế, bàn, con chó (đều thường có 4 chân).',
        displayData: {
          examples: [
            item('e1', 'chair', '#D97724', 'Cái ghế'),
            item('e2', 'cat', '#E54D42', 'Con mèo'),
            item('e3', 'car', '#3B66B0', 'Ô tô'),
          ],
          options: [
            { id: 'A', label: 'Thường có 4 chân hoặc 4 bánh đỡ' },
            { id: 'B', label: 'Đều biết chạy' },
            { id: 'C', label: 'Đều biết kêu' },
          ],
        },
        answer: { optionId: 'A' },
      },
      {
        id: 'CLS-COM-004-V2',
        label: 'Biến thể Đều mở ra – gấp lại được',
        contextNote: 'Quyển sách, chiếc ô, chiếc quạt giấy.',
        displayData: {
          examples: [
            item('e1', 'book', '#2B8A6E', 'Quyển sách'),
            item('e2', 'umbrella', '#3B66B0', 'Cái ô'),
            item('e3', 'fan', '#D97724', 'Quạt xếp / Hộp'),
          ],
          options: [
            { id: 'A', label: 'Đều mở ra và gập gọn lại được' },
            { id: 'B', label: 'Đều dùng khi mưa' },
            { id: 'C', label: 'Đều có chữ đọc' },
          ],
        },
        answer: { optionId: 'A' },
      },
    ],
  },

  {
    id: 'CLS-COM-005',
    competencyId: 'classification',
    gameTypeId: 'cls-common',
    templateId: 'TPL-CLS-COM-2',
    ageGroup: '6-8',
    title: 'Mối liên hệ bất ngờ: Sách, đồng hồ và biển báo',
    thinkingGoal: 'Tư duy trừu tượng nhẹ: nhận ra đều truyền đạt thông tin cho người xem.',
    difficulty: 3,
    question: 'Sách, đồng hồ và thước kẻ tưởng chẳng liên quan, nhưng cả 3 đều giúp mình làm gì?',
    rephrasePrompt: 'Khi con nhìn vào quyển sách, đồng hồ và thước kẻ, mỗi thứ đang "báo" cho con biết điều gì?',
    whyPrompt: 'Cái nào báo giờ, cái nào báo độ dài, cái nào kể chuyện/kiến thức?',
    challengePrompt: 'Con tìm 1 món khác trong nhà cũng "nói" thông tin bằng chữ hoặc số nhé!',
    displayData: {
      examples: [
        item('e1', 'book', '#2B8A6E', 'Quyển sách'),
        item('e2', 'clock', '#3B66B0', 'Đồng hồ'),
        item('e3', 'ruler', '#D97724', 'Thước kẻ'),
      ],
      options: [
        { id: 'A', label: 'Đều có ký hiệu/số/chữ để cho biết thông tin' },
        { id: 'B', label: 'Đều treo trên tường' },
        { id: 'C', label: 'Đều dùng để vẽ đường thẳng' },
      ],
    },
    answer: { optionId: 'A' },
    acceptableAlternatives: [],
    explanation: 'Sách chứa chữ cho biết câu chuyện/kiến thức; đồng hồ cho biết giờ; thước kẻ cho biết độ dài. Cả ba đều cung cấp thông tin để đọc!',
    hints: [
      { level: 1, text: 'Con dùng mắt nhìn vào đồng hồ để biết điều gì?' },
      { level: 2, text: 'Nhìn vào thước kẻ có các vạch số để biết điều gì?' },
      { level: 3, text: 'Cả 3 đều có chữ hoặc số để mình đọc thông tin!' },
    ],
    parentGuide: {
      setup: 'Khích lệ con khi trả lời đúng câu này — đây là tư duy khái quát khá sâu cho trẻ 6–8 tuổi.',
      householdTip: 'Chỉ vào nhãn trên hộp sữa hoặc tờ lịch treo tường để liên hệ thực tế.',
      avoid: 'Đừng dùng từ hàn lâm như "truyền thông tin" — cứ nói "báo cho mình biết điều gì đó".',
    },
    householdActivity: 'Khám phá 3 món đồ ở nhà có in số hoặc chữ giúp ta biết thông tin hữu ích.',
    extensionQuestions: [
      'Cái cân sức khỏe có vào nhóm này được không?',
      'Nếu không có số trên đồng hồ thì ta có khó biết giờ hơn không?',
    ],
    observationCriteria: [
      'Trẻ khái quát được ý "cả 3 đều có thứ để đọc/cho biết thông tin".',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['khai-quat', 'thong-tin', 'thu-thach'],
    variants: [
      {
        id: 'CLS-COM-005-V1',
        label: 'Biến thể Đều dùng đo đạc',
        contextNote: 'Thước kẻ, đồng hồ, cân.',
        displayData: {
          examples: [
            item('e1', 'ruler', '#D97724', 'Thước kẻ'),
            item('e2', 'clock', '#3B66B0', 'Đồng hồ'),
            item('e3', 'balance', '#2B8A6E', 'Cái cân'),
          ],
          options: [
            { id: 'A', label: 'Đều dùng để đo lường (dài, giờ, nặng)' },
            { id: 'B', label: 'Đều bỏ gọn vào hộp bút' },
            { id: 'C', label: 'Đều chạy bằng pin' },
          ],
        },
        answer: { optionId: 'A' },
      },
      {
        id: 'CLS-COM-005-V2',
        label: 'Biến thể Đều giúp làm sạch',
        contextNote: 'Chổi, khăn lau, nước rửa tay/bàn chải.',
        displayData: {
          examples: [
            item('e1', 'broom', '#D97724', 'Cái chổi'),
            item('e2', 'shirt', '#3B66B0', 'Khăn lau'),
            item('e3', 'bottle', '#2B8A6E', 'Chai xà phòng'),
          ],
          options: [
            { id: 'A', label: 'Đều dùng để dọn dẹp, làm sạch' },
            { id: 'B', label: 'Đều có cán gỗ dài' },
            { id: 'C', label: 'Đều dùng để giặt quần áo' },
          ],
        },
        answer: { optionId: 'A' },
      },
    ],
  },

  // =========================================================================
  // 12. cls-multi — Một đồ vật có nhiều cách phân loại (5 bài)
  // =========================================================================
  {
    id: 'CLS-MUL-001',
    competencyId: 'classification',
    gameTypeId: 'cls-multi',
    templateId: 'TPL-CLS-MUL-1',
    ageGroup: '6-8',
    title: 'Quả táo đỏ thuộc những nhóm nào?',
    thinkingGoal: 'Hiểu một đồ vật có thể mang cùng lúc nhiều nhãn phân loại hợp lý.',
    difficulty: 1,
    question: 'Chạm chọn TẤT CẢ các nhóm mà "Quả táo đỏ" có thể đứng vào!',
    rephrasePrompt: 'Con xét lần lượt từng thẻ nhóm xem "Quả táo đỏ" có đúng với thẻ đó không nhé.',
    whyPrompt: 'Vì sao một quả táo lại đứng được ở tận 3–4 nhóm khác nhau?',
    challengePrompt: 'Thử chọn 1 món đồ ở nhà và kể 3 nhóm khác nhau mà nó thuộc về!',
    displayData: {
      target: item('t1', 'apple', '#E54D42', 'Quả táo đỏ'),
      tags: [
        { id: 'fruit', label: 'Trái cây' },
        { id: 'red', label: 'Màu đỏ' },
        { id: 'food', label: 'Đồ ăn được' },
        { id: 'vehicle', label: 'Phương tiện đi lại' },
        { id: 'elec', label: 'Đồ dùng điện' },
      ],
    },
    answer: { tagIds: ['fruit', 'red', 'food'] },
    acceptableAlternatives: [],
    explanation: 'Quả táo đỏ vừa là trái cây, vừa có màu đỏ, vừa là đồ ăn được — một vật có thể thuộc nhiều nhóm cùng lúc!',
    hints: [
      { level: 1, text: 'Có nhiều hơn 1 đáp án đúng nhé — con kiểm tra từng thẻ từ trên xuống dưới.' },
      { level: 2, text: 'Quả táo có ăn được không? Nó màu gì? Nó thuộc loại gì?' },
      { level: 3, text: 'Chọn 3 thẻ đúng và bỏ qua 2 thẻ không liên quan.' },
    ],
    parentGuide: {
      setup: 'Giúp con phá bỏ thói quen "mỗi câu chỉ được chọn đúng 1 ô".',
      householdTip: 'Cầm 1 quả cà chua hoặc 1 cái cốc xanh, cùng con liệt kê thật nhiều nhóm mà nó thuộc về.',
      avoid: 'Đừng dừng lại sau khi con vừa chọn đúng 1 thẻ đầu tiên.',
    },
    householdActivity: 'Trò chơi "Dán nhãn": cầm 1 món đồ chơi và thi nghĩ ra 4 nhóm phân loại cho nó.',
    extensionQuestions: [
      'Nếu là quả táo xanh thì thẻ nào phải bỏ ra?',
      'Còn thẻ đúng nào khác mà trò chơi chưa ghi (ví dụ "vật tròn", "đến từ cây")?',
    ],
    observationCriteria: [
      'Trẻ kiểm tra đủ từng thẻ và chọn nhiều hơn 1 nhóm phù hợp.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['da-nhom', 'tao', 'co-ban'],
    variants: [
      {
        id: 'CLS-MUL-001-V1',
        label: 'Biến thể Quả chuối vàng',
        contextNote: 'Đổi vật mục tiêu sang quả chuối.',
        displayData: {
          target: item('t1', 'banana', '#F4C542', 'Quả chuối vàng'),
          tags: [
            { id: 'fruit', label: 'Trái cây' },
            { id: 'yellow', label: 'Màu vàng' },
            { id: 'long', label: 'Dạng dài' },
            { id: 'red', label: 'Màu đỏ' },
            { id: 'toy', label: 'Đồ chơi xếp hình' },
          ],
        },
        answer: { tagIds: ['fruit', 'yellow', 'long'] },
      },
      {
        id: 'CLS-MUL-001-V2',
        label: 'Biến thể Bông hoa đỏ',
        contextNote: 'Đổi sang bông hoa.',
        displayData: {
          target: item('t1', 'flower', '#E54D42', 'Bông hoa đỏ'),
          tags: [
            { id: 'plant', label: 'Thực vật / cây cối' },
            { id: 'red', label: 'Màu đỏ' },
            { id: 'pretty', label: 'Dùng trang trí' },
            { id: 'animal', label: 'Động vật' },
            { id: 'elec', label: 'Đồ dùng điện' },
          ],
        },
        answer: { tagIds: ['plant', 'red', 'pretty'] },
      },
    ],
  },

  {
    id: 'CLS-MUL-002',
    competencyId: 'classification',
    gameTypeId: 'cls-multi',
    templateId: 'TPL-CLS-MUL-1',
    ageGroup: '6-8',
    title: 'Chiếc xe đạp đa nhãn',
    thinkingGoal: 'Xem xét cùng lúc đặc điểm cấu tạo, môi trường sử dụng và cách vận hành.',
    difficulty: 1,
    question: 'Chọn TẤT CẢ các nhóm đúng với "Chiếc xe đạp"!',
    rephrasePrompt: 'Con xét xe đạp có bánh xe không, đi trên đường nào, và cần đổ xăng không nhé.',
    whyPrompt: 'Cái nào khiến xe đạp khác xe máy?',
    challengePrompt: 'Con thử nói 3 nhóm đúng cho "Chiếc máy bay"!',
    displayData: {
      target: item('t1', 'bike', '#2B8A6E', 'Chiếc xe đạp'),
      tags: [
        { id: 'vehicle', label: 'Phương tiện đi lại' },
        { id: 'wheel', label: 'Có bánh xe' },
        { id: 'human', label: 'Dùng sức người' },
        { id: 'fly', label: 'Biết bay trên trời' },
        { id: 'water', label: 'Chạy dưới biển' },
      ],
    },
    answer: { tagIds: ['vehicle', 'wheel', 'human'] },
    acceptableAlternatives: [],
    explanation: 'Xe đạp là phương tiện đi lại, có bánh xe và chạy bằng sức người đạp — không bay cũng không chạy dưới biển.',
    hints: [
      { level: 1, text: 'Xe đạp chạy ở đâu?' },
      { level: 2, text: 'Mình dùng chân đạp thì có gọi là "dùng sức người" không?' },
      { level: 3, text: 'Có đúng 3 thẻ mô tả xe đạp!' },
    ],
    parentGuide: {
      setup: 'Để con tự kiểm từng thẻ một thay vì chọn theo cảm giác.',
      householdTip: 'Hỏi nhanh khi đi ngang bãi xe: chiếc xe máy có điểm nào giống và khác xe đạp?',
      avoid: 'Đừng quên nhắc trẻ giải thích lý do loại bỏ thẻ sai.',
    },
    householdActivity: 'Chọn 1 món đồ bất kỳ trong nhà và đặt cho nó 3 "huy hiệu đặc điểm".',
    extensionQuestions: [
      'Nếu là "xe đạp điện" thì thẻ nào sẽ thay đổi?',
      'Con còn nghĩ ra thêm đặc điểm nào đúng của xe đạp nữa?',
    ],
    observationCriteria: [
      'Trẻ kiểm tra chính xác từng thuộc tính đúng và sai.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['da-nhom', 'phuong-tien', 'phan-tich'],
    variants: [
      {
        id: 'CLS-MUL-002-V1',
        label: 'Biến thể Ô tô đồ chơi / Ô tô thật',
        contextNote: 'Đổi sang ô tô.',
        displayData: {
          target: item('t1', 'car', '#E54D42', 'Ô tô'),
          tags: [
            { id: 'vehicle', label: 'Phương tiện đi lại' },
            { id: 'wheel', label: 'Có 4 bánh xe' },
            { id: 'land', label: 'Chạy trên đường bộ' },
            { id: 'fly', label: 'Có cánh bay' },
            { id: 'food', label: 'Đồ ăn được' },
          ],
        },
        answer: { tagIds: ['vehicle', 'wheel', 'land'] },
      },
      {
        id: 'CLS-MUL-002-V2',
        label: 'Biến thể Con thuyền',
        contextNote: 'Đổi sang thuyền buồm.',
        displayData: {
          target: item('t1', 'boat', '#3B66B0', 'Thuyền buồm'),
          tags: [
            { id: 'vehicle', label: 'Phương tiện đi lại' },
            { id: 'float', label: 'Nổi trên nước' },
            { id: 'wind', label: 'Dùng sức gió' },
            { id: 'wheel', label: 'Có bánh xe chạy đường' },
            { id: 'food', label: 'Ăn được' },
          ],
        },
        answer: { tagIds: ['vehicle', 'float', 'wind'] },
      },
    ],
  },

  {
    id: 'CLS-MUL-003',
    competencyId: 'classification',
    gameTypeId: 'cls-multi',
    templateId: 'TPL-CLS-MUL-2',
    ageGroup: '6-8',
    title: 'Vùng giao nhau: Vừa ĐỎ vừa TRÒN',
    thinkingGoal: 'Nhận biết giao thoa 2 tiêu chí cùng lúc (bước đầu hiểu sơ đồ Venn).',
    difficulty: 2,
    question: 'Chiếc giỏ ở GIỮA chỉ nhận món đồ VỪA MÀU ĐỎ VỪA HÌNH TRÒN. Món nào đứng được vào ô giao nhau?',
    rephrasePrompt: 'Con kiểm tra cả 2 điều kiện cho từng hình: 1) Có màu đỏ không? 2) Có hình tròn không?',
    whyPrompt: 'Vì sao hình Vuông đỏ chưa vào được ô giữa?',
    challengePrompt: 'Tìm 1 đồ vật trong nhà cũng thỏa cả 2 tiêu chí "vừa nhỏ vừa tròn"!',
    displayData: {
      overlapMode: true,
      ruleA: 'Màu đỏ',
      ruleB: 'Hình tròn',
      target: item('t1', 'circle', '#E54D42', 'Ô giao nhau: Đỏ + Tròn'),
      tags: [
        { id: 'r_circ', label: 'Hình tròn màu đỏ' },
        { id: 'r_sq', label: 'Hình vuông màu đỏ' },
        { id: 'b_circ', label: 'Hình tròn màu xanh' },
        { id: 'apple', label: 'Quả táo đỏ (gần tròn)' },
        { id: 'y_star', label: 'Ngôi sao vàng' },
      ],
    },
    answer: { tagIds: ['r_circ', 'apple'] },
    acceptableAlternatives: [
      { answer: 'Chỉ chọn Hình tròn màu đỏ', reason: 'Nếu con nghĩ quả táo không tròn hẳn như hình học thì lập luận đó rất chính xác!' },
    ],
    explanation: 'Ô giữa đòi hỏi thỏa CẢ HAI điều kiện: vừa Đỏ vừa Tròn. Hình tròn màu đỏ chắc chắn đúng (và quả táo đỏ cũng rất gần đúng!).',
    hints: [
      { level: 1, text: 'Nếu một món chỉ có màu đỏ nhưng lại vuông thì có đủ 2 điều kiện không?' },
      { level: 2, text: 'Thẻ nào ghi rõ cả 2 chữ "tròn" và "đỏ"?' },
      { level: 3, text: 'Kiểm tra thêm xem có món quả nào cũng vừa đỏ vừa tròn nữa không nhé!' },
    ],
    parentGuide: {
      setup: 'Vẽ nhanh 2 vòng tròn giao nhau trên giấy để con hình dung trực quan.',
      householdTip: 'Đặt 2 chiếc vòng/khăn chồng một phần lên nhau, xếp đồ thật vào vùng giữa.',
      avoid: 'Đừng ép con phải chọn "táo đỏ" nếu con kỹ tính bảo táo không tròn đều.',
    },
    householdActivity: 'Dùng 2 sợi dây/thắt lưng tạo 2 vòng tròn giao nhau trên sàn và xếp đồ chơi vào.',
    extensionQuestions: [
      'Cái đĩa hình tròn màu xanh thì đặt ở vùng nào trên 2 vòng tròn?',
      'Cái hộp vuông màu đỏ đặt ở vùng nào?',
    ],
    observationCriteria: [
      'Trẻ hiểu phải thỏa đồng thời cả 2 điều kiện ở vùng giao nhau.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['venn', 'giao-nhau', 'hai-tieu-chi'],
    variants: [
      {
        id: 'CLS-MUL-003-V1',
        label: 'Biến thể Vừa BIẾT BAY vừa LÀ ĐỘNG VẬT',
        contextNote: 'Tách máy bay (chỉ bay) và mèo (chỉ động vật) khỏi chim/ong.',
        displayData: {
          overlapMode: true,
          ruleA: 'Biết bay',
          ruleB: 'Là động vật',
          target: item('t1', 'bird', '#3B66B0', 'Vừa bay vừa là động vật'),
          tags: [
            { id: 'bird', label: 'Con chim' },
            { id: 'bee', label: 'Con ong' },
            { id: 'plane', label: 'Máy bay' },
            { id: 'cat', label: 'Con mèo' },
            { id: 'kite', label: 'Cánh diều' },
          ],
        },
        answer: { tagIds: ['bird', 'bee'] },
      },
      {
        id: 'CLS-MUL-003-V2',
        label: 'Biến thể Vừa CHẴN vừa LỚN HƠN 5',
        contextNote: 'Giao nhau của hai điều kiện số học.',
        displayData: {
          overlapMode: true,
          ruleA: 'Số chẵn',
          ruleB: 'Lớn hơn 5',
          target: item('t1', 'number', '#2B8A6E', 'Chẵn và > 5', { badge: '∩' }),
          tags: [
            { id: 'n6', label: 'Số 6' },
            { id: 'n8', label: 'Số 8' },
            { id: 'n4', label: 'Số 4' },
            { id: 'n7', label: 'Số 7' },
            { id: 'n3', label: 'Số 3' },
          ],
        },
        answer: { tagIds: ['n6', 'n8'] },
      },
    ],
  },

  {
    id: 'CLS-MUL-004',
    competencyId: 'classification',
    gameTypeId: 'cls-multi',
    templateId: 'TPL-CLS-MUL-1',
    ageGroup: '6-8',
    title: 'Đôi dép/cái ô có phải chỉ 1 nhóm?',
    thinkingGoal: 'Khám phá công dụng kép của đồ vật đời thường.',
    difficulty: 2,
    question: 'Chọn TẤT CẢ các nhóm đúng với "Chiếc ô (dù)"!',
    rephrasePrompt: 'Con nhớ xem khi nào người ta mang ô ra ngoài? Nó dùng được một hay nhiều dịp?',
    whyPrompt: 'Còn món đồ nào ở nhà cũng dùng được cho 2 hoàn cảnh khác nhau không?',
    challengePrompt: 'Tưởng tượng nếu đi dã ngoại, chiếc khăn lớn còn có thể làm thêm được việc gì?',
    displayData: {
      target: item('t1', 'umbrella', '#3B66B0', 'Chiếc ô (dù)'),
      tags: [
        { id: 'rain', label: 'Che mưa' },
        { id: 'sun', label: 'Che nắng' },
        { id: 'fold', label: 'Gấp gọn mang đi được' },
        { id: 'elec', label: 'Cần cắm điện' },
        { id: 'food', label: 'Ăn được' },
      ],
    },
    answer: { tagIds: ['rain', 'sun', 'fold'] },
    acceptableAlternatives: [],
    explanation: 'Chiếc ô che được cả mưa lẫn nắng, và còn gập gọn bỏ vào cặp hoặc góc nhà rất tiện.',
    hints: [
      { level: 1, text: 'Trời nắng gắt bà và mẹ có hay mang ô không?' },
      { level: 2, text: 'Đi xong về mình để nguyên to đùng hay gập gọn lại?' },
      { level: 3, text: 'Kiểm tra 3 thẻ đầu tiên xem có đúng hết không nhé!' },
    ],
    parentGuide: {
      setup: 'Giúp con nhận ra vật dụng trong nhà thường có nhiều tính chất cùng lúc.',
      householdTip: 'Hỏi con "Chiếc cốc ngoài uống nước còn dùng cắm bút hoặc trồng cây được không?".',
      avoid: 'Tránh nghĩ một vật chỉ gắn với một công dụng cứng nhắc.',
    },
    householdActivity: 'Cầm 1 chiếc khăn mặt hoặc cái hộp cũ, thi kể 3 công dụng khác nhau của nó.',
    extensionQuestions: [
      'Cái ô có thể trở thành chỗ trú mát cho thú nhồi bông khi chơi đồ hàng không?',
      'Điểm khác nhau giữa ô che mưa và áo mưa là gì?',
    ],
    observationCriteria: [
      'Trẻ nghĩ mở được nhiều công dụng/đặc điểm cho cùng một đồ vật.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['da-cong-dung', 'doi-song', 'sang-tao'],
    variants: [
      {
        id: 'CLS-MUL-004-V1',
        label: 'Biến thể Quyển sách',
        contextNote: 'Đổi sang quyển sách.',
        displayData: {
          target: item('t1', 'book', '#2B8A6E', 'Quyển sách'),
          tags: [
            { id: 'study', label: 'Đồ học tập' },
            { id: 'story', label: 'Đồ giải trí / kể chuyện' },
            { id: 'paper', label: 'Làm từ giấy' },
            { id: 'water', label: 'Dùng để đựng nước' },
            { id: 'fly', label: 'Biết tự bay' },
          ],
        },
        answer: { tagIds: ['study', 'story', 'paper'] },
      },
      {
        id: 'CLS-MUL-004-V2',
        label: 'Biến thể Bình nước',
        contextNote: 'Đổi sang bình nước mang đi học.',
        displayData: {
          target: item('t1', 'bottle', '#3B66B0', 'Bình nước đi học'),
          tags: [
            { id: 'hold', label: 'Đựng chất lỏng' },
            { id: 'school', label: 'Mang đi học được' },
            { id: 'light', label: 'Nhẹ, cầm vừa tay' },
            { id: 'sharp', label: 'Sắc nhọn nguy hiểm' },
            { id: 'elec', label: 'Cắm ổ điện' },
          ],
        },
        answer: { tagIds: ['hold', 'school', 'light'] },
      },
    ],
  },

  {
    id: 'CLS-MUL-005',
    competencyId: 'classification',
    gameTypeId: 'cls-multi',
    templateId: 'TPL-CLS-MUL-2',
    ageGroup: '6-8',
    title: 'Đồ vật nào vừa CỨNG vừa MỀM? (Thử thách đa góc nhìn)',
    thinkingGoal: 'Phát hiện rằng một vật có thể có nhiều bộ phận với tính chất khác nhau.',
    difficulty: 3,
    question: 'Chọn TẤT CẢ các nhóm đúng với "Con cá cảnh" đang bơi trong bể!',
    rephrasePrompt: 'Con xét đủ 3 câu hỏi: nó sống ở đâu, nó thở/di chuyển thế nào, nó có phải thú cưng không?',
    whyPrompt: 'Còn món nào vừa là động vật vừa cần nước giống cá?',
    challengePrompt: 'Con hãy tự đặt 1 câu hỏi giao thoa 2 đặc điểm để đố ba mẹ!',
    displayData: {
      overlapMode: true,
      ruleA: 'Sống dưới nước',
      ruleB: 'Sinh vật sống',
      target: item('t1', 'fish', '#3B66B0', 'Con cá cảnh'),
      tags: [
        { id: 'water', label: 'Sống dưới nước' },
        { id: 'alive', label: 'Sinh vật sống' },
        { id: 'pet', label: 'Có thể làm thú cưng' },
        { id: 'toy', label: 'Đồ chơi bằng nhựa' },
        { id: 'fly', label: 'Biết bay trên trời' },
      ],
    },
    answer: { tagIds: ['water', 'alive', 'pet'] },
    acceptableAlternatives: [],
    explanation: 'Con cá vừa là sinh vật sống, vừa sống dưới nước, vừa có thể nuôi làm thú cưng trong bể ở nhà.',
    hints: [
      { level: 1, text: 'Con cá thật có cần ăn để sống không?' },
      { level: 2, text: 'Nó sống ở trên cạn hay dưới nước?' },
      { level: 3, text: 'Người ta có hay nuôi cá trong bể kính ở nhà không?' },
    ],
    parentGuide: {
      setup: 'Giúp con phân biệt rõ cá thật và cá đồ chơi (nhựa).',
      householdTip: 'Hỏi thêm: "Cái thuyền cũng ở dưới nước nhưng có phải sinh vật sống không?".',
      avoid: 'Đừng quên hỏi ngược "Thế cái gì sống trên cạn mà cũng làm thú cưng?".',
    },
    householdActivity: 'Vẽ 2 vòng tròn trên giấy ("Sống dưới nước" và "Sinh vật sống"), viết hoặc vẽ tên 3 thứ vào đúng vùng.',
    extensionQuestions: [
      'Cái thuyền gỗ điền vào vòng nào trong 2 vòng trên?',
      'Con ếch sống cả dưới nước lẫn trên cạn thì đặc biệt thế nào?',
    ],
    observationCriteria: [
      'Trẻ phân loại đúng cả 3 đặc tính độc lập của sinh vật.',
    ],
    reviewStatus: 'approved',
    contentVersion: '1.0',
    tags: ['venn', 'sinh-vat', 'thu-thach'],
    variants: [
      {
        id: 'CLS-MUL-005-V1',
        label: 'Biến thể Vừa TRÒN vừa ĂN ĐƯỢC',
        contextNote: 'Chọn vật ở vùng giao nhau của Tròn và Đồ ăn.',
        displayData: {
          overlapMode: true,
          ruleA: 'Dạng tròn',
          ruleB: 'Ăn được',
          target: item('t1', 'orange', '#F08C2E', 'Vùng giao nhau: Tròn + Ăn được'),
          tags: [
            { id: 'orange', label: 'Quả cam' },
            { id: 'apple', label: 'Quả táo' },
            { id: 'ball', label: 'Quả bóng' },
            { id: 'banana', label: 'Quả chuối' },
            { id: 'wheel', label: 'Bánh xe' },
          ],
        },
        answer: { tagIds: ['orange', 'apple'] },
      },
      {
        id: 'CLS-MUL-005-V2',
        label: 'Biến thể Vừa DÙNG Ở TRƯỜNG vừa LÀM TỪ GIẤY',
        contextNote: 'Giao nhau của Đồ học tập và Giấy.',
        displayData: {
          overlapMode: true,
          ruleA: 'Dùng học tập',
          ruleB: 'Làm từ giấy',
          target: item('t1', 'book', '#2B8A6E', 'Vừa học tập vừa bằng giấy'),
          tags: [
            { id: 'book', label: 'Quyển sách' },
            { id: 'note', label: 'Vở ghi chép' },
            { id: 'ruler', label: 'Thước nhựa' },
            { id: 'box', label: 'Thùng giao hàng' },
            { id: 'pencil', label: 'Bút chì gỗ' },
          ],
        },
        answer: { tagIds: ['book', 'note'] },
      },
    ],
  },
];
