# Cách làm đề mock

## PE

- Đặt timer 60 phút.
- Chỉ dùng Python chuẩn trước; không mở đáp án.
- Chọn form khác sau mỗi lượt; có 6 form dựa trên các dạng PE trong thư mục gốc.
- Mỗi form có 4 câu: `2 + 2 + 3 + 3`.
- Sau khi chấm, ghi lỗi vào bảng: regex / normalize / order / duplicate /
  return type.

Tự làm Q1–Q4 trong `lessons/08_exam_strategy/assignment.py`, sau đó chấm bài
của m. Driver lấy hàm từ các assignment trong từng buổi; mặc định form và dữ
liệu thử được chọn mới:

```bash
python3 run_pe_mock.py
python3 run_pe_mock.py --form 2
python3 run_pe_mock.py --list
```

## FE

- Đặt timer 60 phút cho 60 câu; thứ tự câu và lựa chọn được xáo mỗi lượt.
- Không học thuộc đáp án; sau mỗi câu sai phải viết lại “vì sao 3 lựa chọn kia
  sai”.
- Sáu nhóm trong mock mỗi nhóm 10 câu, bao phủ preprocessing, n-gram, HMM,
  vector/classification, syntax/MT/RNN và semantics/NER/LDA/discourse.

```bash
python3 exam/fe_mock.py
python3 exam/fe_mock.py --topic HMM --count 5
python3 exam/fe_mock.py --list-topics
```

Thêm `--seed 2026` để làm lại đúng cùng form. Mock được viết theo các chủ đề
trong tài liệu hiện có, không đảm bảo giống câu chữ đề thi thật.
