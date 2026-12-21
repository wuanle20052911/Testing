-- Seed 30 câu hỏi trắc nghiệm cho Bài 1, Bài 2, Bài 3 (Chương 1 - Toán lớp 4)
-- Dán toàn bộ vào Supabase Dashboard -> SQL Editor -> Run.

INSERT INTO public.questions (question_key, created_by, lesson_id, type, content, options, answer, explanation, points)
VALUES
    -- ==================== BÀI 1: ÔN TẬP CÁC SỐ ĐẾN 100 000 ====================
    ('C1B1-Q01', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '87eb109d-91be-4112-bd19-5a92074e9ef6'::uuid, 'multiple-choice',
      'Số 45 607 đọc là:',
      '["Bốn mươi lăm nghìn sáu trăm linh bảy", "Bốn mươi lăm nghìn sáu trăm bảy mươi", "Bốn mươi năm nghìn sáu trăm linh bảy", "Bốn nghìn năm trăm sáu mươi bảy"]'::jsonb,
      '0'::jsonb,
      'Đọc phần nghìn trước (45 nghìn), sau đó đọc phần trăm, chục, đơn vị (sáu trăm linh bảy).', 1),

    ('C1B1-Q02', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '87eb109d-91be-4112-bd19-5a92074e9ef6'::uuid, 'multiple-choice',
      'Số 80 320 đọc là:',
      '["Tám mươi nghìn ba trăm linh hai", "Tám mươi nghìn ba trăm hai mươi", "Tám nghìn ba trăm hai mươi", "Tám mươi ba nghìn hai trăm"]'::jsonb,
      '1'::jsonb,
      '80 320 gồm 80 nghìn và 320 đơn vị nên đọc là Tám mươi nghìn ba trăm hai mươi.', 1),

    ('C1B1-Q03', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '87eb109d-91be-4112-bd19-5a92074e9ef6'::uuid, 'multiple-choice',
      'Số "Bảy mươi nghìn linh năm" được viết là:',
      '["70 050", "70 500", "70 005", "7 005"]'::jsonb,
      '2'::jsonb,
      'Gồm 7 chục nghìn, 0 nghìn, 0 trăm, 0 chục, 5 đơn vị nên viết là 70 005.', 1),

    ('C1B1-Q04', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '87eb109d-91be-4112-bd19-5a92074e9ef6'::uuid, 'multiple-choice',
      'Số "Chín mươi tám nghìn bốn trăm mười hai" được viết là:',
      '["98 421", "98 402", "94 812", "98 412"]'::jsonb,
      '3'::jsonb,
      'Phần nghìn là 98, phần trăm chục đơn vị là 412 nên viết là 98 412.', 1),

    ('C1B1-Q05', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '87eb109d-91be-4112-bd19-5a92074e9ef6'::uuid, 'multiple-choice',
      'Trong số 45 326, chữ số 5 thuộc hàng nào?',
      '["Hàng chục nghìn", "Hàng nghìn", "Hàng trăm", "Hàng chục"]'::jsonb,
      '1'::jsonb,
      'Số 45 326 gồm 4 chục nghìn, 5 nghìn, 3 trăm, 2 chục, 6 đơn vị.', 1),

    ('C1B1-Q06', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '87eb109d-91be-4112-bd19-5a92074e9ef6'::uuid, 'multiple-choice',
      'Phân tích số 25 408 thành tổng theo các hàng là:',
      '["20 000 + 5 000 + 400 + 8", "20 000 + 5 000 + 40 + 8", "2 000 + 500 + 40 + 8", "20 000 + 500 + 40 + 8"]'::jsonb,
      '0'::jsonb,
      '25 408 = 20 000 + 5 000 + 400 + 8 (hàng chục bằng 0).', 1),

    ('C1B1-Q07', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '87eb109d-91be-4112-bd19-5a92074e9ef6'::uuid, 'multiple-choice',
      'Điền dấu thích hợp: 45 600 ___ 45 060',
      '[">", "<", "=", "Không so sánh được"]'::jsonb,
      '0'::jsonb,
      'Hai số cùng có 5 chữ số, hàng chục nghìn và hàng nghìn bằng nhau; hàng trăm có 6 > 0 nên 45 600 > 45 060.', 1),

    ('C1B1-Q08', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '87eb109d-91be-4112-bd19-5a92074e9ef6'::uuid, 'multiple-choice',
      'Điền dấu thích hợp: 99 999 ___ 100 000',
      '[">", "<", "=", "Không so sánh được"]'::jsonb,
      '1'::jsonb,
      '99 999 có 5 chữ số còn 100 000 có 6 chữ số nên 99 999 < 100 000.', 1),

    ('C1B1-Q09', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '87eb109d-91be-4112-bd19-5a92074e9ef6'::uuid, 'multiple-choice',
      'Dãy số nào được sắp xếp theo thứ tự tăng dần?',
      '["54 200; 45 200; 24 500; 5 420", "5 420; 45 200; 24 500; 54 200", "5 420; 24 500; 45 200; 54 200", "24 500; 5 420; 45 200; 54 200"]'::jsonb,
      '2'::jsonb,
      'So sánh từ số ít chữ số nhất rồi đến từng hàng: 5 420 < 24 500 < 45 200 < 54 200.', 1),

    ('C1B1-Q10', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '87eb109d-91be-4112-bd19-5a92074e9ef6'::uuid, 'multiple-choice',
      'Số lớn nhất có năm chữ số là số nào?',
      '["10 000", "99 990", "99 999", "100 000"]'::jsonb,
      '2'::jsonb,
      'Số lớn nhất có 5 chữ số là 99 999 (số nhỏ nhất có 5 chữ số là 10 000).', 1),

    -- ==================== BÀI 2: ÔN TẬP CÁC PHÉP TÍNH TRONG PHẠM VI 100 000 ====================
    ('C1B2-Q01', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, 'd4dd5a83-0104-4a62-8f60-895e90ee9513'::uuid, 'multiple-choice',
      'Tính: 34 560 + 21 345 = ?',
      '["55 805", "55 905", "56 905", "54 905"]'::jsonb,
      '1'::jsonb,
      'Đặt tính thẳng cột và cộng từ phải sang trái: 34 560 + 21 345 = 55 905.', 1),

    ('C1B2-Q02', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, 'd4dd5a83-0104-4a62-8f60-895e90ee9513'::uuid, 'multiple-choice',
      'Tính: 82 400 - 16 250 = ?',
      '["66 150", "66 250", "65 150", "76 150"]'::jsonb,
      '0'::jsonb,
      'Đặt tính thẳng cột và trừ từ phải sang trái: 82 400 - 16 250 = 66 150.', 1),

    ('C1B2-Q03', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, 'd4dd5a83-0104-4a62-8f60-895e90ee9513'::uuid, 'multiple-choice',
      'Tính: 49 999 + 1 = ?',
      '["49 990", "50 001", "50 000", "59 999"]'::jsonb,
      '2'::jsonb,
      'Số liền sau của 49 999 là 50 000.', 1),

    ('C1B2-Q04', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, 'd4dd5a83-0104-4a62-8f60-895e90ee9513'::uuid, 'multiple-choice',
      'Tính: 325 × 2 = ?',
      '["640", "650", "625", "750"]'::jsonb,
      '1'::jsonb,
      '325 × 2 = 650.', 1),

    ('C1B2-Q05', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, 'd4dd5a83-0104-4a62-8f60-895e90ee9513'::uuid, 'multiple-choice',
      'Tính: 412 × 5 = ?',
      '["2 050", "2 160", "2 060", "2 600"]'::jsonb,
      '2'::jsonb,
      '400 × 5 = 2 000 và 12 × 5 = 60, cộng lại được 2 060.', 1),

    ('C1B2-Q06', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, 'd4dd5a83-0104-4a62-8f60-895e90ee9513'::uuid, 'multiple-choice',
      'Tính: 936 : 6 = ?',
      '["156", "146", "166", "154"]'::jsonb,
      '0'::jsonb,
      '936 : 6 = 156 (thử lại: 156 × 6 = 936).', 1),

    ('C1B2-Q07', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, 'd4dd5a83-0104-4a62-8f60-895e90ee9513'::uuid, 'multiple-choice',
      'Tính: 720 : 8 = ?',
      '["80", "85", "95", "90"]'::jsonb,
      '3'::jsonb,
      '72 : 8 = 9 nên 720 : 8 = 90.', 1),

    ('C1B2-Q08', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, 'd4dd5a83-0104-4a62-8f60-895e90ee9513'::uuid, 'multiple-choice',
      'Tính: 25 600 + 14 800 = ?',
      '["39 400", "40 400", "40 600", "41 400"]'::jsonb,
      '1'::jsonb,
      '25 600 + 14 800 = 40 400.', 1),

    ('C1B2-Q09', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, 'd4dd5a83-0104-4a62-8f60-895e90ee9513'::uuid, 'multiple-choice',
      'Tính: 70 000 - 29 875 = ?',
      '["40 125", "40 225", "41 125", "39 125"]'::jsonb,
      '0'::jsonb,
      '70 000 - 29 875 = 40 125 (thử lại: 40 125 + 29 875 = 70 000).', 1),

    ('C1B2-Q10', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, 'd4dd5a83-0104-4a62-8f60-895e90ee9513'::uuid, 'multiple-choice',
      'Một cửa hàng có 25 450 quyển sách, nhập thêm 14 550 quyển. Hỏi cửa hàng có tất cả bao nhiêu quyển sách?',
      '["39 000 quyển", "40 000 quyển", "40 100 quyển", "41 000 quyển"]'::jsonb,
      '1'::jsonb,
      'Tổng số sách là 25 450 + 14 550 = 40 000 (quyển).', 1),

    -- ==================== BÀI 3: SỐ CHẴN, SỐ LẺ ====================
    ('C1B3-Q01', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '106b01ac-1be2-4ba2-ae60-d14c667a5a02'::uuid, 'multiple-choice',
      'Số chẵn là số có chữ số tận cùng là những chữ số nào?',
      '["0, 2, 4, 6, 8", "1, 3, 5, 7, 9", "0, 1, 2, 3, 4", "2, 4, 6, 8, 9"]'::jsonb,
      '0'::jsonb,
      'Các số có chữ số tận cùng là 0, 2, 4, 6, 8 đều chia hết cho 2 nên là số chẵn.', 1),

    ('C1B3-Q02', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '106b01ac-1be2-4ba2-ae60-d14c667a5a02'::uuid, 'multiple-choice',
      'Trong các số 26; 37; 99; 61 307, số nào là số chẵn?',
      '["37", "99", "26", "61 307"]'::jsonb,
      '2'::jsonb,
      'Số 26 có chữ số tận cùng là 6 nên là số chẵn.', 1),

    ('C1B3-Q03', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '106b01ac-1be2-4ba2-ae60-d14c667a5a02'::uuid, 'multiple-choice',
      'Trong các số 12; 80; 97; 100, số nào là số lẻ?',
      '["12", "80", "100", "97"]'::jsonb,
      '3'::jsonb,
      'Số 97 có chữ số tận cùng là 7 nên là số lẻ.', 1),

    ('C1B3-Q04', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '106b01ac-1be2-4ba2-ae60-d14c667a5a02'::uuid, 'multiple-choice',
      'Số 48 502 là số chẵn hay số lẻ?',
      '["Số chẵn vì chữ số tận cùng là 2", "Số lẻ vì chữ số tận cùng là 2", "Số lẻ vì có chữ số 5", "Không xác định được"]'::jsonb,
      '0'::jsonb,
      'Chỉ cần nhìn chữ số tận cùng: 48 502 có tận cùng là 2 nên là số chẵn.', 1),

    ('C1B3-Q05', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '106b01ac-1be2-4ba2-ae60-d14c667a5a02'::uuid, 'multiple-choice',
      'Số chẵn lớn hơn 56 và nhỏ hơn 60 là số nào?',
      '["57", "58", "59", "60"]'::jsonb,
      '1'::jsonb,
      'Các số giữa 56 và 60 là 57, 58, 59; trong đó số chẵn là 58.', 1),

    ('C1B3-Q06', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '106b01ac-1be2-4ba2-ae60-d14c667a5a02'::uuid, 'multiple-choice',
      'Kết quả của phép tính 46 + 18 là bao nhiêu và là số chẵn hay số lẻ?',
      '["64 (số chẵn)", "64 (số lẻ)", "54 (số chẵn)", "63 (số lẻ)"]'::jsonb,
      '0'::jsonb,
      '46 + 18 = 64. Số chẵn cộng số chẵn cho kết quả là số chẵn.', 1),

    ('C1B3-Q07', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '106b01ac-1be2-4ba2-ae60-d14c667a5a02'::uuid, 'multiple-choice',
      'Kết quả của phép tính 84 + 13 là bao nhiêu và là số chẵn hay số lẻ?',
      '["96 (số chẵn)", "97 (số chẵn)", "97 (số lẻ)", "98 (số chẵn)"]'::jsonb,
      '2'::jsonb,
      '84 + 13 = 97. Số chẵn cộng số lẻ cho kết quả là số lẻ.', 1),

    ('C1B3-Q08', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '106b01ac-1be2-4ba2-ae60-d14c667a5a02'::uuid, 'multiple-choice',
      'Điền số thích hợp vào chỗ trống: 246 + ___ = 250',
      '["3", "4", "5", "6"]'::jsonb,
      '1'::jsonb,
      '250 - 246 = 4 (là số chẵn).', 1),

    ('C1B3-Q09', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '106b01ac-1be2-4ba2-ae60-d14c667a5a02'::uuid, 'multiple-choice',
      'Ba số chẵn liên tiếp lớn hơn 120 là:',
      '["121; 123; 125", "120; 122; 124", "122; 124; 126", "122; 123; 124"]'::jsonb,
      '2'::jsonb,
      'Ba số chẵn liên tiếp ngay sau 120 là 122; 124; 126.', 1),

    ('C1B3-Q10', 'fa6ab296-2a1d-4bf9-bb6b-f3527e471c21'::uuid, '106b01ac-1be2-4ba2-ae60-d14c667a5a02'::uuid, 'multiple-choice',
      'Một lớp có 38 học sinh. Giáo viên chia đều thành 2 nhóm. Hỏi mỗi nhóm có bao nhiêu học sinh?',
      '["18 học sinh", "19 học sinh", "20 học sinh", "17 học sinh"]'::jsonb,
      '1'::jsonb,
      'Số học sinh mỗi nhóm là 38 : 2 = 19 (học sinh).', 1)
ON CONFLICT (question_key) DO UPDATE SET
  created_by = EXCLUDED.created_by,
  lesson_id = EXCLUDED.lesson_id,
  content = EXCLUDED.content,
  options = EXCLUDED.options,
  answer = EXCLUDED.answer,
  explanation = EXCLUDED.explanation,
  updated_at = timezone('utc', now());
