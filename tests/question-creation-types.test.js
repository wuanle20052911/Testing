const test = require('node:test');
const assert = require('node:assert/strict');
const { normalize: normalizeAssignment } = require('../controllers/assignmentController');
const { normalize: normalizeBankQuestion } = require('../controllers/questionBankController');

const samples = [
  {
    type: 'multiple-choice',
    question: '2 + 3 bằng bao nhiêu?',
    options: ['4', '5', '6', '7'],
    answer: 1
  },
  {
    type: 'true-false',
    question: '10 là số chẵn.',
    options: ['Đúng', 'Sai'],
    answer: 0
  },
  {
    type: 'fill-blank',
    question: '1 tấn = ___ kg',
    answer: '1000'
  },
  {
    type: 'short-answer',
    question: 'Chu vi hình vuông cạnh 5 cm là bao nhiêu cm?',
    answer: '20'
  },
  {
    type: 'matching',
    question: 'Nối phép tính với kết quả',
    options: [
      { left: '2 × 3', right: '6' },
      { left: '4 × 5', right: '20' }
    ],
    answer: [0, 1]
  },
  {
    type: 'ordering',
    question: 'Xếp các số từ bé đến lớn',
    options: ['12', '25', '40']
  },
  {
    type: 'cloze',
    question: '3 tạ 5 kg = ___ kg và 2 giờ = ___ phút',
    answer: ['305', '120']
  }
];

test('new assignments accept all 7 SRS v2.2 question types', () => {
  const payload = normalizeAssignment({ title: 'Ôn tập tổng hợp', questions: samples });
  assert.deepEqual(
    payload.questions.map((item) => item.type),
    ['multiple-choice', 'true-false', 'fill-blank', 'short-answer', 'matching', 'ordering', 'cloze']
  );
  assert.throws(() => normalizeAssignment({
    title: 'Ôn tập',
    questions: [{ type: 'unknown-type', question: 'Test', answer: '1' }]
  }), /Loại câu hỏi không hợp lệ/);
});

test('question bank creation accepts all 7 SRS v2.2 question types and rejects invalid payloads', () => {
  for (const sample of samples) {
    const normalized = normalizeBankQuestion(sample);
    assert.equal(normalized.type, sample.type);
    assert.ok(normalized.content);
  }
  assert.throws(() => normalizeBankQuestion({ ...samples[0], answer: 4 }), /Đáp án đúng của câu trắc nghiệm không hợp lệ/);
  assert.throws(() => normalizeBankQuestion({ type: 'cloze', question: 'Không có chỗ trống', answer: ['1'] }), /chỗ trống/);
  assert.throws(() => normalizeBankQuestion({ type: 'matching', question: 'Thiếu cặp', options: [{ left: 'A', right: '1' }] }), /từ 2 đến 8 cặp/);
});
