import React from 'react';

const QUESTION_TYPE_LABELS = {
  'multiple-choice': 'Trắc nghiệm',
  'true-false': 'Đúng / Sai',
  'fill-blank': 'Điền khuyết',
  matching: 'Nối cặp',
  'short-answer': 'Trả lời ngắn',
  ordering: 'Sắp xếp',
  cloze: 'Cloze (điền nhiều chỗ trống)'
};

export default function AssignmentSourcePanel({
  lessons,
  selectedLessonId,
  bankQuestions,
  bankLoading,
  filterType,
  busy,
  personalizedMode,
  getLessonTitle,
  onSelectLesson,
  onFilterTypeChange,
  onAddFromBank,
  onRefreshBank
}) {
  const filtered = bankQuestions.filter((item) => {
    if (selectedLessonId && item.lesson_id !== selectedLessonId) return false;
    if (filterType && item.type !== filterType) return false;
    return true;
  });

  return <section className="teacher-card studio-source">
    <h3>1. Chọn bài học & ngân hàng câu hỏi</h3>
    <label className="lesson-question-source">Bài học liên kết
      <select value={selectedLessonId} onChange={(event) => onSelectLesson(event.target.value)} disabled={busy}>
        <option value="">Tất cả bài học</option>
        {lessons.map((lesson) => <option value={lesson.id} key={lesson.id}>{lesson.subject} · {lesson.grade} · {getLessonTitle(lesson)}</option>)}
      </select>
    </label>
    <label className="lesson-question-source">Lọc theo loại câu hỏi
      <select value={filterType} onChange={(event) => onFilterTypeChange(event.target.value)} disabled={busy}>
        <option value="">Tất cả 7 loại câu</option>
        {Object.entries(QUESTION_TYPE_LABELS).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
      </select>
    </label>
    <div className="generated-candidate-section-head">
      <h4>Ngân hàng câu hỏi</h4>
      <button className="secondary-studio" type="button" onClick={onRefreshBank} disabled={bankLoading}>↻ Làm mới</button>
    </div>
    {bankLoading ? <p className="student-list-empty">Đang tải ngân hàng câu hỏi...</p>
      : filtered.length ? <div className="submission-list">
        {filtered.map((item) => <article className="generated-candidate" key={item.id}>
          <div className="generated-candidate-head">
            <b>{QUESTION_TYPE_LABELS[item.type] || item.type}</b>
            <button type="button" className="teacher-create" onClick={() => onAddFromBank(item)} disabled={busy}>＋ Đưa vào bài tập</button>
          </div>
          <p className="generated-candidate-question">{item.question}</p>
        </article>)}
      </div>
        : <p className="student-list-empty">Chưa có câu hỏi phù hợp trong ngân hàng. Thầy/cô có thể chọn bài học khác hoặc thêm câu hỏi thủ công ở cột bên phải.</p>}
    <section className="studio-source-note">{personalizedMode ? 'Bài ôn cá nhân sẽ lấy câu hỏi có sẵn từ các bài học học sinh còn yếu.' : 'Chọn câu hỏi từ ngân hàng hoặc bấm "+ Thêm câu hỏi" ở bên phải để soạn thủ công, sau đó kiểm tra rồi xuất bản.'}</section>
  </section>;
}
