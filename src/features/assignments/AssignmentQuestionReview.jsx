import React from 'react';

export const QUESTION_TYPE_OPTIONS = [
  ['multiple-choice', 'Trắc nghiệm'],
  ['true-false', 'Đúng / Sai'],
  ['fill-blank', 'Điền khuyết'],
  ['matching', 'Nối cặp'],
  ['short-answer', 'Trả lời ngắn'],
  ['ordering', 'Sắp xếp'],
  ['cloze', 'Cloze (nhiều chỗ trống)']
];

export const QUESTION_TYPE_LABELS = Object.fromEntries(QUESTION_TYPE_OPTIONS);

export function createBlankQuestion(type = 'multiple-choice') {
  switch (type) {
    case 'true-false':
      return { type, question: '', options: ['Đúng', 'Sai'], answer: 0, explanation: '' };
    case 'fill-blank':
      return { type, question: '', options: [], answer: '', explanation: '' };
    case 'short-answer':
      return { type, question: '', options: [], answer: '', explanation: '' };
    case 'matching':
      return {
        type,
        question: 'Nối các cặp tương ứng',
        options: [{ left: '', right: '' }, { left: '', right: '' }],
        answer: [0, 1],
        explanation: ''
      };
    case 'ordering':
      return {
        type,
        question: 'Sắp xếp các mục theo thứ tự đúng',
        options: ['', '', ''],
        answer: [0, 1, 2],
        explanation: ''
      };
    case 'cloze':
      return {
        type,
        question: 'Điền vào chỗ trống: ___ và ___',
        options: [],
        answer: ['', ''],
        explanation: ''
      };
    default:
      return { type: 'multiple-choice', question: '', options: ['', '', '', ''], answer: 0, explanation: '' };
  }
}

export function EditableQuestion({
  item,
  index,
  isSaved,
  onUpdate,
  onUpdateOption,
  onRemove,
  onSave
}) {
  const type = item.type || 'multiple-choice';
  const blankCount = type === 'cloze' ? Math.max(1, String(item.question || '').split('___').length - 1) : 0;

  return <article className="editable-question">
    <div className="editable-question-head">
      <b>Câu {index + 1} · {QUESTION_TYPE_LABELS[type] || type}</b>
      <button type="button" onClick={onRemove}>Xóa</button>
    </div>
    <textarea
      value={item.question}
      onChange={(event) => {
        const nextQuestion = event.target.value;
        onUpdate('question', nextQuestion);
        if (type === 'cloze') {
          const count = Math.max(1, nextQuestion.split('___').length - 1);
          const currentAnswers = Array.isArray(item.answer) ? item.answer : [];
          onUpdate('answer', Array.from({ length: count }, (_, idx) => currentAnswers[idx] || ''));
        }
      }}
      rows="2"
      placeholder={type === 'cloze' ? 'Nhập câu có chỗ trống dạng ___ (ví dụ: 3 tạ 5 kg = ___ kg)' : 'Nhập nội dung câu hỏi...'}
    />

    {(type === 'multiple-choice' || type === 'true-false') && (item.options || []).map((option, optionIndex) => <label key={optionIndex}>
      <span>{String.fromCharCode(65 + optionIndex)}</span>
      <input
        value={option}
        readOnly={type === 'true-false'}
        onChange={(event) => onUpdateOption(optionIndex, event.target.value)}
        placeholder={`Lựa chọn ${String.fromCharCode(65 + optionIndex)}`}
      />
      <input className="answer-radio" type="radio" checked={Number(item.answer) === optionIndex} onChange={() => onUpdate('answer', optionIndex)} />
    </label>)}

    {(type === 'fill-blank' || type === 'short-answer') && <label>
      <span>Đáp án</span>
      <input
        value={Array.isArray(item.answer) ? item.answer.join(' | ') : item.answer ?? ''}
        onChange={(event) => onUpdate('answer', event.target.value)}
        placeholder="Nhập đáp án đúng"
      />
    </label>}

    {type === 'matching' && <>
      {(item.options || []).map((pair, pairIndex) => <div key={pairIndex} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <input
          value={pair?.left || ''}
          onChange={(event) => {
            const next = (item.options || []).map((entry, idx) => idx === pairIndex ? { ...entry, left: event.target.value } : entry);
            onUpdate('options', next);
            onUpdate('answer', next.map((_, idx) => idx));
          }}
          placeholder={`Vế trái ${pairIndex + 1}`}
        />
        <span>→</span>
        <input
          value={pair?.right || ''}
          onChange={(event) => {
            const next = (item.options || []).map((entry, idx) => idx === pairIndex ? { ...entry, right: event.target.value } : entry);
            onUpdate('options', next);
            onUpdate('answer', next.map((_, idx) => idx));
          }}
          placeholder={`Vế phải ${pairIndex + 1}`}
        />
      </div>)}
      <button
        type="button"
        className="secondary-studio"
        onClick={() => {
          const next = [...(item.options || []), { left: '', right: '' }];
          onUpdate('options', next);
          onUpdate('answer', next.map((_, idx) => idx));
        }}
      >＋ Thêm cặp</button>
    </>}

    {type === 'ordering' && <>
      <small>Nhập các mục theo đúng thứ tự chuẩn (từ đầu đến cuối):</small>
      {(item.options || []).map((entry, entryIndex) => <label key={entryIndex}>
        <span>{entryIndex + 1}</span>
        <input
          value={entry}
          onChange={(event) => {
            const next = (item.options || []).map((val, idx) => idx === entryIndex ? event.target.value : val);
            onUpdate('options', next);
            onUpdate('answer', next.map((_, idx) => idx));
          }}
          placeholder={`Mục thứ ${entryIndex + 1}`}
        />
      </label>)}
      <button
        type="button"
        className="secondary-studio"
        onClick={() => {
          const next = [...(item.options || []), ''];
          onUpdate('options', next);
          onUpdate('answer', next.map((_, idx) => idx));
        }}
      >＋ Thêm mục</button>
    </>}

    {type === 'cloze' && <>
      <small>Đáp án cho từng chỗ trống (___):</small>
      {Array.from({ length: blankCount }, (_, blankIndex) => <label key={blankIndex}>
        <span>Ô {blankIndex + 1}</span>
        <input
          value={(Array.isArray(item.answer) ? item.answer[blankIndex] : '') || ''}
          onChange={(event) => {
            const next = Array.from({ length: blankCount }, (_, idx) => (Array.isArray(item.answer) ? item.answer[idx] : '') || '');
            next[blankIndex] = event.target.value;
            onUpdate('answer', next);
          }}
          placeholder={`Đáp án chỗ trống ${blankIndex + 1}`}
        />
      </label>)}
    </>}

    <input value={item.explanation || ''} onChange={(event) => onUpdate('explanation', event.target.value)} placeholder="Giải thích đáp án (không bắt buộc)" />
    {onSave && <button className="secondary-studio" type="button" onClick={onSave} disabled={isSaved}>{isSaved ? '✓ Đã lưu ngân hàng' : '＋ Lưu vào ngân hàng câu hỏi'}</button>}
  </article>;
}

function GeneratedCandidate({ item, busy, onKeep, onRegenerate, onDiscard }) {
  return <article className="generated-candidate">
    <div className="generated-candidate-head">
      <b>Câu trắc nghiệm mới</b>
    </div>
    <p className="generated-candidate-question">{item.question}</p>
    <ul className="generated-candidate-answers">
      {(item.options || []).map((option, optionIndex) => <li className={item.answer === optionIndex ? 'correct' : ''} key={optionIndex}>
        {String.fromCharCode(65 + optionIndex)}. {option}{item.answer === optionIndex ? ' ✓' : ''}
      </li>)}
    </ul>
    {item.explanation && <p className="generated-candidate-explanation">{item.explanation}</p>}
    <div className="generated-candidate-actions">
      <button type="button" className="teacher-create" onClick={onKeep} disabled={busy}>＋ Đưa vào hàng chờ</button>
      <button type="button" className="secondary-studio" onClick={onRegenerate} disabled={busy}>↻ Tạo câu khác</button>
      <button type="button" className="candidate-discard" onClick={onDiscard} disabled={busy}>Bỏ câu</button>
    </div>
  </article>;
}

export default function AssignmentQuestionReview({
  title,
  classId,
  classes,
  targetStudentId,
  classStudents,
  studentsLoading,
  learningGoal,
  personalizedLessons,
  generationDifficulty,
  personalizedBusy,
  dueAt,
  questions,
  generatedCandidates = [],
  newQuestionType,
  savedQuestionIndexes,
  busy,
  published,
  onTitleChange,
  onClassChange,
  onTargetStudentChange,
  onBuildPersonalizedDraft,
  onDifficultyChange,
  onDueAtChange,
  onNewQuestionTypeChange,
  onUpdateQuestion,
  onUpdateOption,
  onRemoveQuestion,
  onKeepCandidate,
  onRegenerateCandidate,
  onDiscardCandidate,
  onSaveQuestion,
  onAddQuestion,
  onExport,
  onPublish
}) {
  return <section className="teacher-card studio-review">
    <div className="studio-review-head">
      <div className="studio-review-title"><h3>2. Kiểm tra và chỉnh sửa</h3><small>{questions.length ? `${questions.length} câu trong bài tập` : 'Chưa có câu hỏi'}</small></div>
      <div className="studio-assignment-fields">
        <label>Tên bài tập<input value={title} onChange={(event) => onTitleChange(event.target.value)} placeholder="Nhập tên bài tập" /></label>
        <label>Lớp được giao<select value={classId} onChange={(event) => onClassChange(event.target.value)}><option value="">Chọn lớp</option>{classes.map((item) => <option value={item.id} key={item.id}>{item.name} · {item.grade}</option>)}</select></label>
        <label>Người nhận<select value={targetStudentId} onChange={(event) => onTargetStudentChange(event.target.value)} disabled={!classId || studentsLoading}><option value="">{classId ? 'Cả lớp' : 'Chọn lớp trước'}</option>{classStudents.map((student) => <option value={student.id || student.student_id} key={student.id || student.student_id}>{student.full_name || student.email}</option>)}</select></label>
        {targetStudentId && <section className="personalized-draft-controls">
          <p>Hệ thống tìm các bài có độ chính xác dưới 70%, rồi chọn tối đa 10 câu tương ứng từ ngân hàng câu hỏi.</p>
          <button type="button" className="teacher-create" onClick={onBuildPersonalizedDraft} disabled={personalizedBusy}>{personalizedBusy ? 'Đang phân tích kết quả...' : '✦ Phân tích & lấy câu từ ngân hàng'}</button>
          {personalizedLessons.length > 0 && <ul>{personalizedLessons.map((lesson) => <li key={lesson.lesson_id}>{lesson.lesson_title} · đúng {lesson.accuracy}% · {lesson.bankQuestionCount} câu trong ngân hàng</li>)}</ul>}
          {learningGoal && <small>Bài tập chỉ hiển thị với học sinh được chọn.</small>}
        </section>}
        {!targetStudentId && <label>Mức độ<select value={generationDifficulty} onChange={(event) => onDifficultyChange(event.target.value)}><option value="basic">Cơ bản</option><option value="balanced">Vừa sức</option><option value="application">Vận dụng</option></select></label>}
        <label className="assignment-deadline">Hạn nộp<input type="datetime-local" value={dueAt} onChange={(event) => onDueAtChange(event.target.value)} /><small>Để trống nếu không đặt hạn.</small></label>
      </div>
    </div>
    {generatedCandidates.length > 0 && <section className="generated-candidate-section">
      <div className="generated-candidate-section-head">
        <h4>Câu hỏi mới tạo</h4>
        <small>{generatedCandidates.length} câu đang chờ chọn</small>
      </div>
      <p>Giữ câu bạn ưng vào hàng chờ, hoặc tạo câu khác thay cho câu chưa phù hợp.</p>
      {generatedCandidates.map((item, index) => <GeneratedCandidate
        key={`${item.question}-${index}`}
        item={item}
        busy={busy}
        onKeep={() => onKeepCandidate?.(index)}
        onRegenerate={() => onRegenerateCandidate?.(index)}
        onDiscard={() => onDiscardCandidate?.(index)}
      />)}
    </section>}
    <div className="queue-section-head">
      <h4>Danh sách câu hỏi của bài tập</h4>
      <small>{questions.length} câu đã chọn</small>
    </div>
    {questions.length ? questions.map((item, index) => <EditableQuestion
      key={index}
      item={item}
      index={index}
      isSaved={savedQuestionIndexes.includes(index)}
      onUpdate={(key, value) => onUpdateQuestion(index, key, value)}
      onUpdateOption={(optionIndex, value) => onUpdateOption(index, optionIndex, value)}
      onRemove={() => onRemoveQuestion(index)}
      onSave={() => onSaveQuestion(item, index)}
    />) : <div className="studio-empty">Chọn câu hỏi từ ngân hàng ở cột bên trái hoặc bấm “+ Thêm câu hỏi” bên dưới để bắt đầu.</div>}
    <div className="studio-actions">
      <select aria-label="Loại câu hỏi mới" value={newQuestionType} onChange={(event) => onNewQuestionTypeChange(event.target.value)}>
        {QUESTION_TYPE_OPTIONS.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
      </select>
      <button className="secondary-studio" type="button" onClick={onAddQuestion}>+ Thêm câu hỏi</button>
      {onExport && questions.length > 0 && <>
        <button className="secondary-studio" type="button" onClick={() => onExport('html')} disabled={busy}>Xuất HTML</button>
        <button className="secondary-studio" type="button" onClick={() => onExport('txt')} disabled={busy}>Xuất TXT</button>
      </>}
      <button className="teacher-create" type="button" onClick={onPublish} disabled={busy || published}>{published ? '✓ Đã xuất bản' : targetStudentId ? 'Xuất bản bài tập cá nhân' : 'Xuất bản cho cả lớp'}</button>
    </div>
  </section>;
}
