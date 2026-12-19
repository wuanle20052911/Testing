import React, { useEffect, useState } from 'react';
import { getLessonDisplayTitle } from '../../services/learningMaterials.js';
import { EditableQuestion, QUESTION_TYPE_LABELS, QUESTION_TYPE_OPTIONS, createBlankQuestion } from './AssignmentQuestionReview.jsx';

export default function TeacherQuestionBank({ api, onMessage }) {
  const [questions, setQuestions] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [busy, setBusy] = useState(true);
  const [saving, setSaving] = useState(false);
  const [filterLessonId, setFilterLessonId] = useState('');
  const [filterType, setFilterType] = useState('');
  const [draftLessonId, setDraftLessonId] = useState('');
  const [draft, setDraft] = useState(() => createBlankQuestion('multiple-choice'));

  const load = () => {
    setBusy(true);
    Promise.all([api('/api/questions'), api('/api/lessons/mine')])
      .then(([questionData, lessonData]) => {
        setQuestions(questionData.questions || []);
        setLessons(lessonData.lessons || []);
      })
      .catch((error) => onMessage(`Không thể tải ngân hàng câu hỏi: ${error.message}`))
      .finally(() => setBusy(false));
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    setSaving(true);
    try {
      const result = await api('/api/questions', {
        method: 'POST',
        body: JSON.stringify({
          ...draft,
          lesson_id: draftLessonId || null,
          points: 1
        })
      });
      setQuestions((items) => [result.question, ...items]);
      setDraft(createBlankQuestion(draft.type));
      onMessage('Đã thêm câu hỏi vào ngân hàng.');
    } catch (error) {
      onMessage(`Không thể thêm câu hỏi: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    try {
      await api(`/api/questions/${id}`, { method: 'DELETE' });
      setQuestions((items) => items.filter((item) => item.id !== id));
      onMessage('Đã xóa câu hỏi khỏi ngân hàng.');
    } catch (error) {
      onMessage(`Không thể xóa câu hỏi: ${error.message}`);
    }
  };

  const visibleQuestions = questions.filter((item) => {
    if (filterLessonId && item.lesson_id !== filterLessonId) return false;
    if (filterType && item.type !== filterType) return false;
    return true;
  });

  return <section className="teacher-card student-list-panel">
    <div className="student-list-head">
      <div>
        <span className="panel-kicker">TÁI SỬ DỤNG CÂU HỎI</span>
        <h2>Ngân hàng câu hỏi</h2>
        <p>Thêm câu hỏi thủ công theo 7 loại câu, lọc theo bài học và dùng lại cho nhiều bài tập.</p>
      </div>
      <button className="secondary-studio" type="button" onClick={load}>↻ Làm mới</button>
    </div>

    <div className="studio-assignment-fields" style={{ marginBottom: '16px' }}>
      <label>Loại câu hỏi
        <select value={draft.type} onChange={(event) => setDraft(createBlankQuestion(event.target.value))}>
          {QUESTION_TYPE_OPTIONS.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
        </select>
      </label>
      <label>Gắn với bài học
        <select value={draftLessonId} onChange={(event) => setDraftLessonId(event.target.value)}>
          <option value="">Chưa gắn bài học</option>
          {lessons.map((lesson) => <option value={lesson.id} key={lesson.id}>{getLessonDisplayTitle(lesson)}</option>)}
        </select>
      </label>
    </div>

    <EditableQuestion
      item={draft}
      index={0}
      isSaved={false}
      onUpdate={(key, value) => setDraft((current) => ({ ...current, [key]: value }))}
      onUpdateOption={(optionIndex, value) => setDraft((current) => ({
        ...current,
        options: (current.options || []).map((option, idx) => idx === optionIndex ? value : option)
      }))}
      onRemove={() => setDraft(createBlankQuestion(draft.type))}
    />
    <div className="studio-actions" style={{ marginBottom: '20px' }}>
      <button className="teacher-create" type="button" onClick={create} disabled={saving}>{saving ? 'Đang lưu...' : '＋ Lưu câu hỏi vào ngân hàng'}</button>
    </div>

    <div className="studio-assignment-fields" style={{ marginBottom: '12px' }}>
      <label>Lọc theo bài học
        <select value={filterLessonId} onChange={(event) => setFilterLessonId(event.target.value)}>
          <option value="">Tất cả bài học</option>
          {lessons.map((lesson) => <option value={lesson.id} key={lesson.id}>{getLessonDisplayTitle(lesson)}</option>)}
        </select>
      </label>
      <label>Lọc theo loại câu
        <select value={filterType} onChange={(event) => setFilterType(event.target.value)}>
          <option value="">Tất cả loại câu</option>
          {QUESTION_TYPE_OPTIONS.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
        </select>
      </label>
    </div>

    {busy ? <p className="student-list-empty">Đang tải...</p>
      : visibleQuestions.length ? <div className="submission-list">
        {visibleQuestions.map((item) => {
          const lesson = lessons.find((entry) => entry.id === item.lesson_id);
          return <article className="submission-row" key={item.id}>
            <span>
              <strong>{item.question}</strong>
              <small>{QUESTION_TYPE_LABELS[item.type] || item.type}{lesson ? ` · ${getLessonDisplayTitle(lesson)}` : item.lesson_id ? ` · Lesson ID: ${item.lesson_id}` : ''} · Lưu ngày {new Date(item.created_at).toLocaleDateString('vi-VN')}</small>
            </span>
            <button className="secondary-studio" type="button" onClick={() => remove(item.id)}>Xóa</button>
          </article>;
        })}
      </div>
        : <p className="student-list-empty">Chưa có câu hỏi nào. Hãy thêm câu hỏi thủ công ở khung phía trên.</p>}
  </section>;
}
