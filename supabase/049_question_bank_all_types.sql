-- Mở rộng loại câu hỏi trong ngân hàng câu hỏi (public.questions) khớp với SRS v2.2 (FR-14, 7.2):
-- multiple-choice, true-false, fill-blank, matching, short-answer, ordering, cloze.
alter table public.questions
  drop constraint if exists questions_type_check;

alter table public.questions
  add constraint questions_type_check
  check (type in ('multiple-choice', 'true-false', 'fill-blank', 'matching', 'short-answer', 'ordering', 'cloze'));
