import React, { useEffect, useState } from 'react';
import { getLessonDisplayTitle } from '../../services/learningMaterials.js';
import AssignmentSourcePanel from './AssignmentSourcePanel.jsx';
import AssignmentQuestionReview, { createBlankQuestion } from './AssignmentQuestionReview.jsx';

export function AssignmentStudio({ onMessage, api }) {
  const [title, setTitle] = useState('Ôn tập Toán - Phiếu 1');
  const [dueAt, setDueAt] = useState('');
  const [questions, setQuestions] = useState([]);
  const [bankQuestions, setBankQuestions] = useState([]);
  const [bankLoading, setBankLoading] = useState(true);
  const [filterType, setFilterType] = useState('');
  const [newQuestionType, setNewQuestionType] = useState('multiple-choice');
  const [classes, setClasses] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [selectedLessonId, setSelectedLessonId] = useState('');
  const [classId, setClassId] = useState('');
  const [targetStudentId, setTargetStudentId] = useState('');
  const [classStudents, setClassStudents] = useState([]);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [learningGoal, setLearningGoal] = useState('');
  const [personalizedLessons, setPersonalizedLessons] = useState([]);
  const [generationDifficulty, setGenerationDifficulty] = useState('balanced');
  const [busy, setBusy] = useState(false);
  const [published, setPublished] = useState(false);
  const [savedQuestionIndexes, setSavedQuestionIndexes] = useState([]);

  const loadBank = () => {
    setBankLoading(true);
    api('/api/questions')
      .then((data) => setBankQuestions(data.questions || []))
      .catch((error) => onMessage(`Không thể tải ngân hàng câu hỏi: ${error.message}`))
      .finally(() => setBankLoading(false));
  };

  useEffect(() => {
    Promise.all([api('/api/catalog/classes'), api('/api/lessons/mine'), api('/api/questions')])
      .then(([classData, lessonData, questionData]) => {
        setClasses(classData.classes || []);
        setLessons(lessonData.lessons || []);
        setBankQuestions(questionData.questions || []);
      })
      .catch((error) => onMessage(`Không thể tải dữ liệu tạo bài tập: ${error.message}`))
      .finally(() => setBankLoading(false));
  }, []);

  useEffect(() => {
    setTargetStudentId('');
    setLearningGoal('');
    setClassStudents([]);
    if (!classId) return undefined;
    let active = true;
    setStudentsLoading(true);
    api(`/api/catalog/classes/${classId}/students`)
      .then((data) => { if (active) setClassStudents(data.students || []); })
      .catch((error) => { if (active) onMessage(`Không thể tải danh sách học sinh: ${error.message}`); })
      .finally(() => { if (active) setStudentsLoading(false); });
    return () => { active = false; };
  }, [classId]);

  const updateQuestion = (index, key, value) => setQuestions((items) => items.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item));
  const updateOption = (qIndex, optionIndex, value) => setQuestions((items) => items.map((item, index) => index === qIndex ? { ...item, options: item.options.map((option, current) => current === optionIndex ? value : option) } : item));

  const clearDraftQuestions = () => {
    setQuestions([]);
    setSavedQuestionIndexes([]);
    setPersonalizedLessons([]);
    setLearningGoal('');
    setPublished(false);
  };

  const changeClass = (nextClassId) => {
    clearDraftQuestions();
    setTargetStudentId('');
    setClassId(nextClassId);
  };

  const changeTargetStudent = (studentId) => {
    clearDraftQuestions();
    setTargetStudentId(studentId);
  };

  const addQuestion = () => {
    setQuestions((items) => [...items, createBlankQuestion(newQuestionType)]);
    setPublished(false);
  };

  const addFromBank = (bankItem) => {
    setQuestions((items) => [...items, {
      type: bankItem.type || 'multiple-choice',
      question: bankItem.question,
      options: Array.isArray(bankItem.options) ? bankItem.options : [],
      answer: bankItem.answer,
      explanation: bankItem.explanation || '',
      points: bankItem.points || 1,
      skill_id: bankItem.skill_id || null,
      lesson_id: bankItem.lesson_id || selectedLessonId || null
    }]);
    setPublished(false);
    onMessage('Đã thêm câu hỏi từ ngân hàng vào bài tập.');
  };

  const selectLesson = (lessonId) => {
    setSelectedLessonId(lessonId);
    if (!lessonId) return;
    const lesson = lessons.find((item) => item.id === lessonId);
    if (lesson) setTitle(`Bài tập - ${getLessonDisplayTitle(lesson)}`);
  };

  const buildPersonalizedDraft = async () => {
    if (!classId || !targetStudentId) {
      onMessage('Hãy chọn lớp và học sinh trước khi phân tích.');
      return;
    }
    setBusy(true);
    try {
      const result = await api('/api/assignments/personalized-draft', {
        method: 'POST',
        body: JSON.stringify({ class_id: classId, student_id: targetStudentId })
      });
      setPersonalizedLessons(result.lessons || []);
      if (!result.questions?.length) {
        setQuestions([]);
        setSavedQuestionIndexes([]);
        setLearningGoal('');
        setPublished(false);
        const messages = {
          'no-attempts': 'Học sinh chưa có kết quả làm bài theo các bài học của giáo viên để xác định phần cần ôn.',
          'no-weak-lessons': 'Chưa tìm thấy bài học có kết quả dưới 70%; chưa cần tạo bài ôn yếu.',
          'no-bank-questions': 'Đã tìm thấy bài cần ôn nhưng ngân hàng chưa có câu hỏi gắn với các bài đó.'
        };
        onMessage(messages[result.reason] || 'Chưa tìm được câu hỏi phù hợp trong ngân hàng.');
        return;
      }
      const lessonNames = result.lessons.map((lesson) => lesson.lesson_title);
      setQuestions(result.questions.map((question) => ({
        type: question.type || 'multiple-choice',
        question: question.question,
        options: question.options || [],
        answer: question.answer,
        explanation: question.explanation || '',
        points: question.points || 1,
        skill_id: question.skill_id || null,
        lesson_id: question.lesson_id
      })));
      setSavedQuestionIndexes([]);
      setSelectedLessonId(result.lessons.length === 1 ? result.lessons[0].lesson_id : '');
      setLearningGoal(`Ôn tập ${lessonNames.join(', ')}`.slice(0, 500));
      setTitle(`Bài ôn cá nhân - ${lessonNames.slice(0, 2).join(', ')}`.slice(0, 160));
      setGenerationDifficulty(result.lessons[0].accuracy < 50 ? 'basic' : 'balanced');
      setPublished(false);
      onMessage(`Đã tìm ${result.lessons.length} bài còn yếu và lấy ${result.questions.length} câu từ ngân hàng. Thầy/cô có thể kiểm tra, chỉnh sửa trước khi giao.`);
    } catch (error) {
      onMessage(`Không thể tạo bài ôn từ ngân hàng: ${error.message}`);
    } finally {
      setBusy(false);
    }
  };

  const publish = async () => {
    if (!questions.length) { onMessage('Hãy thêm câu hỏi trước khi xuất bản.'); return; }
    if (!title.trim()) { onMessage('Hãy nhập tên bài tập trước khi xuất bản.'); return; }
    if (!classId) { onMessage('Hãy chọn lớp được giao bài tập trước khi xuất bản.'); return; }
    setBusy(true);
    try {
      const lesson = lessons.find((item) => item.id === selectedLessonId);
      if (targetStudentId && !learningGoal.trim()) {
        onMessage('Hãy phân tích kết quả và lấy câu hỏi từ ngân hàng trước khi giao bài cá nhân.');
        return;
      }
      const sourceDescription = targetStudentId
        ? `Bài ôn cá nhân từ ngân hàng câu hỏi. Trọng tâm: ${learningGoal}.`
        : lesson
          ? `Bài tập từ bài học “${getLessonDisplayTitle(lesson)}”, đã được giáo viên kiểm tra.`
          : 'Bài tập được giáo viên soạn và kiểm tra trước khi giao.';
      if (dueAt && new Date(dueAt).getTime() <= Date.now()) {
        onMessage('Hạn nộp phải ở thời điểm trong tương lai.');
        return;
      }
      await api('/api/assignments', {
        method: 'POST',
        body: JSON.stringify({
          title,
          description: sourceDescription,
          lesson_id: selectedLessonId || null,
          difficulty: { basic: 'easy', balanced: 'medium', application: 'hard' }[generationDifficulty],
          due_at: dueAt ? new Date(dueAt).toISOString() : null,
          published: true,
          class_id: classId || null,
          target_student_id: targetStudentId || null,
          learning_goal: learningGoal.trim(),
          questions: questions.map((item) => ({
            type: item.type || 'multiple-choice',
            lesson_id: item.lesson_id || selectedLessonId || null,
            skill_id: item.skill_id || null,
            question: item.question,
            options: item.options || [],
            answer: item.answer,
            explanation: item.explanation || '',
            points: item.points || 1
          }))
        })
      });
      setPublished(true);
      onMessage(targetStudentId ? 'Đã xuất bản bài tập cá nhân hóa cho học sinh.' : 'Đã xuất bản bài tập cho cả lớp.');
    } catch (error) { onMessage(`Không thể xuất bản bài tập: ${error.message}`); }
    finally { setBusy(false); }
  };

  const saveToQuestionBank = async (question, index) => {
    try {
      await api('/api/questions', {
        method: 'POST',
        body: JSON.stringify({
          type: question.type || 'multiple-choice',
          lesson_id: selectedLessonId || null,
          question: question.question,
          options: question.options || [],
          answer: question.answer,
          explanation: question.explanation || '',
          points: 1
        })
      });
      setSavedQuestionIndexes((items) => [...new Set([...items, index])]);
      loadBank();
      onMessage(`Đã lưu câu ${index + 1} vào ngân hàng câu hỏi.`);
    } catch (error) {
      onMessage(`Không thể lưu câu hỏi: ${error.message}`);
    }
  };

  return <section className="assignment-studio">
    <div className="studio-intro">
      <div>
        <span className="panel-kicker">SOẠN VÀ GIAO BÀI TẬP</span>
        <h2>Từ ngân hàng câu hỏi đến bài tập cho lớp</h2>
        <p>Chọn câu hỏi từ ngân hàng hoặc soạn thủ công theo 7 dạng câu, kiểm tra kỹ rồi giao cho cả lớp hoặc từng học sinh.</p>
      </div>
      <span className="studio-steps">1 Chọn bài học　→　2 Chọn / soạn câu　→　3 Kiểm tra　→　4 Xuất bản</span>
    </div>
    <div className="studio-grid">
      <AssignmentSourcePanel
        lessons={lessons}
        selectedLessonId={selectedLessonId}
        bankQuestions={bankQuestions}
        bankLoading={bankLoading}
        filterType={filterType}
        busy={busy}
        getLessonTitle={getLessonDisplayTitle}
        personalizedMode={Boolean(targetStudentId)}
        onSelectLesson={selectLesson}
        onFilterTypeChange={setFilterType}
        onAddFromBank={addFromBank}
        onRefreshBank={loadBank}
      />
      <AssignmentQuestionReview
        title={title}
        classId={classId}
        classes={classes}
        targetStudentId={targetStudentId}
        classStudents={classStudents}
        studentsLoading={studentsLoading}
        learningGoal={learningGoal}
        personalizedLessons={personalizedLessons}
        generationDifficulty={generationDifficulty}
        personalizedBusy={busy}
        dueAt={dueAt}
        questions={questions}
        newQuestionType={newQuestionType}
        savedQuestionIndexes={savedQuestionIndexes}
        busy={busy}
        published={published}
        onTitleChange={setTitle}
        onClassChange={changeClass}
        onTargetStudentChange={changeTargetStudent}
        onBuildPersonalizedDraft={buildPersonalizedDraft}
        onDifficultyChange={setGenerationDifficulty}
        onDueAtChange={setDueAt}
        onNewQuestionTypeChange={setNewQuestionType}
        onUpdateQuestion={updateQuestion}
        onUpdateOption={updateOption}
        onRemoveQuestion={(index) => setQuestions((items) => items.filter((_, current) => current !== index))}
        onSaveQuestion={saveToQuestionBank}
        onAddQuestion={addQuestion}
        onPublish={publish}
      />
    </div>
  </section>;
}
