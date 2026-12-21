import React, { useState } from 'react';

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
  questionCount,
  materialName,
  material,
  bankQuestions = [],
  bankLoading = false,
  filterType = '',
  busy,
  personalizedMode,
  getLessonTitle,
  onSelectLesson,
  onQuestionCountChange,
  onFileChange,
  onMaterialChange,
  onGenerate,
  onFilterTypeChange,
  onAddFromBank,
  onRefreshBank
}) {
  const [sourceTab, setSourceTab] = useState('ai');
  const filtered = bankQuestions.filter((item) => {
    if (selectedLessonId && item.lesson_id !== selectedLessonId) return false;
    if (filterType && item.type !== filterType) return false;
    return true;
  });

  return <section className="teacher-card studio-source">
    <h3>1. Chọn nguồn câu hỏi</h3>
    <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
      <button
        type="button"
        className={sourceTab === 'ai' ? 'teacher-create' : 'secondary-studio'}
        onClick={() => setSourceTab('ai')}
      >✦ Tạo bằng AI local</button>
      <button
        type="button"
        className={sourceTab === 'bank' ? 'teacher-create' : 'secondary-studio'}
        onClick={() => setSourceTab('bank')}
      >Ngân hàng câu hỏi ({bankQuestions.length})</button>
    </div>

    <label className="lesson-question-source">Bài học
      <select value={selectedLessonId} onChange={(event) => onSelectLesson(event.target.value)} disabled={busy}>
        <option value="">{sourceTab === 'bank' ? 'Tất cả bài học' : 'Chọn bài học'}</option>
        {lessons.map((lesson) => <option value={lesson.id} key={lesson.id}>{lesson.subject} · {lesson.grade} · {getLessonTitle(lesson)}</option>)}
      </select>
    </label>

    {sourceTab === 'ai' ? <>
      <div className="lesson-question-source"><span>Dạng câu hỏi AI</span><strong>Trắc nghiệm · 4 lựa chọn</strong></div>
      <label className="lesson-question-source question-count-control">
        <span className="question-count-heading"><span>Số câu hỏi</span><output>{questionCount} câu</output></span>
        <input type="range" min="1" max="10" step="1" value={questionCount} onChange={(event) => onQuestionCountChange(Number(event.target.value))} disabled={busy} aria-label="Số câu hỏi muốn tạo" />
        <span className="question-count-range" aria-hidden="true"><span>1</span><span>10</span></span>
      </label>
      <label className="material-upload">
        <span>📄</span>
        <b>{materialName || 'Hoặc chọn tài liệu PDF, Word, TXT, MD, CSV, JSON'}</b>
        <small>Hỗ trợ .pdf, .docx, .txt, .md, .csv, .json</small>
        <input type="file" accept=".pdf,.docx,.txt,.md,.csv,.json,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,text/markdown,text/csv,application/json" onChange={onFileChange} />
      </label>
      <textarea value={material} onChange={(event) => onMaterialChange(event.target.value)} rows="9" placeholder="Nội dung lesson sẽ được nạp tại đây. Cũng có thể dán nội dung bài học." />
      <button className="teacher-create" type="button" onClick={onGenerate} disabled={busy || personalizedMode}>{personalizedMode ? 'Dùng câu hỏi từ ngân hàng bên phải' : busy ? 'Đang tạo và kiểm tra đáp án...' : '✦ Tạo câu hỏi bằng AI local'}</button>
      <section className="studio-source-note">{personalizedMode ? 'Bài ôn cá nhân sẽ lấy câu hỏi có sẵn từ các bài học học sinh còn yếu.' : 'Chọn câu ưng ý để đưa vào hàng chờ; câu đã chọn vẫn được giữ khi tạo thêm câu khác. Giáo viên kiểm tra rồi mới xuất bản cho lớp.'}</section>
    </> : <>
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
    </>}
  </section>;
}
