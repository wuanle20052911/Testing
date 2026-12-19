const QUESTION_TYPES = [
  'multiple-choice',
  'true-false',
  'fill-blank',
  'matching',
  'short-answer',
  'ordering',
  'cloze'
];

const CLOZE_BLANK = '___';

function trimText(value, max = 2000) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function hasDistinctTexts(values) {
  return new Set(values.map((value) => value.toLocaleLowerCase('vi-VN'))).size === values.length;
}

function normalizeQuestionPayload(raw = {}, prefix = '') {
  const fail = (message) => {
    throw new Error(prefix ? `${prefix}: ${message}` : message);
  };
  const type = raw.type;
  if (!QUESTION_TYPES.includes(type)) {
    fail(`Loại câu hỏi không hợp lệ. Hỗ trợ: ${QUESTION_TYPES.join(', ')}.`);
  }
  const question = trimText(raw.question ?? raw.content, 2000);
  if (!question) {
    fail('Nội dung câu hỏi không được để trống.');
  }

  let options = [];
  let answer = raw.answer;

  if (type === 'multiple-choice') {
    const rawOptions = Array.isArray(raw.options) ? raw.options.map((item) => trimText(item, 300)) : [];
    if (rawOptions.length < 2 || rawOptions.length > 4 || rawOptions.some((item) => !item)) {
      fail('Câu trắc nghiệm cần từ 2 đến 4 lựa chọn không để trống.');
    }
    if (!hasDistinctTexts(rawOptions)) {
      fail('Các lựa chọn của câu trắc nghiệm không được trùng nhau.');
    }
    const answerIndex = Number(raw.answer);
    if (!Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex >= rawOptions.length) {
      fail('Đáp án đúng của câu trắc nghiệm không hợp lệ.');
    }
    options = rawOptions;
    answer = answerIndex;
  } else if (type === 'true-false') {
    const rawOptions = Array.isArray(raw.options) && raw.options.length === 2
      ? raw.options.map((item) => trimText(item, 120))
      : ['Đúng', 'Sai'];
    if (rawOptions.some((item) => !item) || !hasDistinctTexts(rawOptions)) {
      fail('Câu đúng/sai cần hai lựa chọn khác nhau.');
    }
    const answerIndex = Number(raw.answer);
    if (!Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex > 1) {
      fail('Đáp án câu đúng/sai phải là 0 (Đúng) hoặc 1 (Sai).');
    }
    options = rawOptions;
    answer = answerIndex;
  } else if (type === 'fill-blank' || type === 'short-answer') {
    if (Array.isArray(raw.answer)) {
      const accepted = raw.answer.map((item) => trimText(item, 300)).filter(Boolean);
      if (!accepted.length) fail('Cần nhập ít nhất một đáp án hợp lệ.');
      answer = accepted.length === 1 ? accepted[0] : accepted;
    } else {
      const textAnswer = trimText(raw.answer, 300);
      if (!textAnswer) fail('Cần nhập đáp án hợp lệ.');
      answer = textAnswer;
    }
    options = [];
  } else if (type === 'matching') {
    const rawPairs = Array.isArray(raw.options) ? raw.options : [];
    const pairs = rawPairs.map((pair) => ({
      left: trimText(pair?.left, 200),
      right: trimText(pair?.right, 200)
    }));
    if (pairs.length < 2 || pairs.length > 8 || pairs.some((pair) => !pair.left || !pair.right)) {
      fail('Câu nối cặp cần từ 2 đến 8 cặp đầy đủ vế trái và vế phải.');
    }
    const expectedAnswer = Array.isArray(raw.answer) && raw.answer.length === pairs.length
      ? raw.answer.map(Number)
      : pairs.map((_, index) => index);
    if (expectedAnswer.some((index) => !Number.isInteger(index) || index < 0 || index >= pairs.length)) {
      fail('Đáp án câu nối cặp không hợp lệ.');
    }
    options = pairs;
    answer = expectedAnswer;
  } else if (type === 'ordering') {
    const rawItems = Array.isArray(raw.options) ? raw.options.map((item) => trimText(item, 200)) : [];
    if (rawItems.length < 2 || rawItems.length > 8 || rawItems.some((item) => !item)) {
      fail('Câu sắp xếp cần từ 2 đến 8 mục không để trống.');
    }
    if (!hasDistinctTexts(rawItems)) {
      fail('Các mục trong câu sắp xếp không được trùng nhau.');
    }
    options = rawItems;
    answer = rawItems.map((_, index) => index);
  } else if (type === 'cloze') {
    const blanks = question.split(CLOZE_BLANK).length - 1;
    if (blanks < 1 || blanks > 6) {
      fail(`Câu cloze cần từ 1 đến 6 chỗ trống (${CLOZE_BLANK}).`);
    }
    const rawAnswers = Array.isArray(raw.answer)
      ? raw.answer.map((item) => trimText(item, 120))
      : typeof raw.answer === 'string' && raw.answer.trim()
        ? raw.answer.split('|').map((item) => trimText(item, 120))
        : [];
    if (rawAnswers.length !== blanks || rawAnswers.some((item) => !item)) {
      fail('Mỗi chỗ trống trong câu cloze cần một đáp án không để trống.');
    }
    options = (Array.isArray(raw.options) ? raw.options : [])
      .map((item) => trimText(item, 120))
      .filter(Boolean)
      .slice(0, 6);
    answer = rawAnswers;
  }

  return {
    type,
    question,
    options,
    answer,
    explanation: trimText(raw.explanation, 2000),
    points: Number.isInteger(raw.points) && raw.points > 0 ? raw.points : 1,
    skill_id: raw.skill_id || null
  };
}

module.exports = { QUESTION_TYPES, CLOZE_BLANK, normalizeQuestionPayload };
