# Bắt đầu ở đây — hướng dẫn dùng bộ NLP

## Chuẩn bị

Không cần cài thêm thư viện cho 8 buổi đầu. Mở Terminal và chạy:

```bash
cd /Users/dangvu/Downloads/NLP/NLP_REBUILD
```

Nếu dùng VS Code:

```bash
code .
```

Nếu `code .` chưa chạy, mở VS Code bình thường rồi chọn thư mục
`Downloads/NLP/NLP_REBUILD`.

## Học buổi đầu ngay

1. Đọc `lessons/01_foundations/theory.md` (một trang).
2. Mở `lessons/01_foundations/assignment.py`.
3. Thay từng `raise NotImplementedError` bằng code của m.
4. Mở Terminal tại thư mục `NLP_REBUILD`, chạy:

   ```bash
   python3 check_assignment.py 1
   ```

5. Nếu có `FAIL`, đọc input/output để tìm lỗi. Nếu có `TODO`, hàm đó còn
   `NotImplementedError`; lúc mới bắt đầu thấy TODO là bình thường.
6. Khi pass, mở `lessons/01_foundations/solution.py`, so cách giải và ghi lại
   một điều m học được.
7. Sang buổi 2 bằng cách đổi `1` thành `2` và mở thư mục
   `lessons/02_regex_tokenization/`.

**Học pattern, đừng học thuộc output.** Sau khi pass, đổi input tự nghĩ ra:
thử chuỗi rỗng, hoa/thường, dấu câu, từ trùng và đúng sát ngưỡng. Đề PE có
nhiều form; FE mock cũng xáo câu và lựa chọn.

## Quy tắc file — đừng nhầm

- `theory.md`: đọc trước khi code.
- `assignment.py`: **file m sửa**.
- `solution.py`: đáp án tham khảo, đừng xem trước.
- `check_assignment.py N`: chấm assignment buổi N (1–8).
- `run_tests.py`: kiểm tra các đáp án mẫu đi kèm bộ tài liệu; không phải chấm
  assignment của m.
- `run_pe_mock.py`: chấm ngẫu nhiên 1 trong 6 form PE trên code m viết.
- `exam/fe_mock.py`: FE mock xáo câu/lựa chọn; hỗ trợ luyện theo chủ đề.

## Lộ trình dùng trong 8 buổi

| Buổi | Đọc | Tự code | Chấm |
|---|---|---|---|
| 1 | `01_foundations/theory.md` | `01_foundations/assignment.py` | `python3 check_assignment.py 1` |
| 2 | `02_regex_tokenization/theory.md` | `02_regex_tokenization/assignment.py` | `python3 check_assignment.py 2` |
| 3 | `03_frequency_rules/theory.md` | `03_frequency_rules/assignment.py` | `python3 check_assignment.py 3` |
| 4 | `04_nltk_preprocessing/theory.md` | `04_nltk_preprocessing/assignment.py` | `python3 check_assignment.py 4` |
| 5 | `05_linguistics/theory.md` | `05_linguistics/assignment.py` | `python3 check_assignment.py 5` |
| 6 | `06_vectors_metrics/theory.md` | `06_vectors_metrics/assignment.py` | `python3 check_assignment.py 6` |
| 7 | `07_applications/theory.md` | `07_applications/assignment.py` | `python3 check_assignment.py 7` |
| 8 | `08_exam_strategy/theory.md` | `08_exam_strategy/assignment.py` | `python3 check_assignment.py 8` |

## Sau khi học xong phần cơ bản

Chạy PE mock như thi thật, 60 phút. Mặc định rút một form trong sáu form; có
thể khóa form để chữa lại sau:

```bash
python3 run_pe_mock.py
python3 run_pe_mock.py --form 4
python3 run_pe_mock.py --list
```

FE đổi thứ tự câu/đáp án mỗi lượt. Full mock đặt timer 60 phút; drill một nhóm
kiến thức trước khi làm full đề:

```bash
python3 exam/fe_mock.py
python3 exam/fe_mock.py --topic HMM --count 5
python3 exam/fe_mock.py --list-topics
```

Thêm `--seed 2026` để chạy lại đúng cùng form khi chữa. Khi xong, xem điểm theo
chủ đề và các câu sai; giải thích đáp án bằng lời của m, đừng chỉ nhớ chữ cái.

## Cách xử lý lỗi thường gặp

- `python3: command not found`: thử `python --version`; máy cần Python 3.
- `TODO`: chưa thay `raise NotImplementedError`.
- Sai dict nhưng số đếm đúng: kiểm tra đề đòi A–Z hay thứ tự xuất hiện.
- Sai list nhưng các từ đúng: kiểm tra yêu cầu unique và giữ thứ tự.
- Có output nhưng test fail: kiểm tra kiểu trả về, ví dụ `list` khác `str`.
- Lỗi do thư viện ở bài mở rộng: bài core có fallback chuẩn Python; không tải
  model lớn trong lúc luyện PE.
