# NLP301c — Bộ học lại theo hướng code

Bộ này được làm lại từ toàn bộ thư mục NLP gốc: đề PE/FE, DOCX, HTML/PDF,
practice có đáp án, notebook NLTK/spaCy/Gensim, các bài regex và notebook test.
**Bản gốc được giữ nguyên**, bộ mới nằm riêng trong `NLP_REBUILD/`.

## Cách học mỗi buổi

1. Đọc đúng **một trang lý thuyết** trong `lessons/*/theory.md`.
2. Mở `lessons/01_foundations/assignment.py`, tự viết phần `TODO`.
3. Chạy test đúng buổi; ví dụ buổi 1:

   ```bash
   cd /Users/dangvu/Downloads/NLP/NLP_REBUILD
   python3 check_assignment.py 1
   ```

4. Khi test pass, mở `lessons/01_foundations/solution.py` so cách giải.
5. Cuối mỗi 2–3 buổi, làm form PE chưa gặp bằng đồng hồ; luyện FE theo chủ đề
   trước rồi mới làm full 60 câu.

## Lộ trình

| Buổi | Lý thuyết | Code trọng tâm | Liên hệ đề |
|---|---|---|---|
| 1 | Python cho NLP | chuỗi, list, dict, file, `Counter` | DOCX Q1–Q11 |
| 2 | Regex và tokenization | `findall`, `sub`, email, phone, hashtag | PE Q0, PE 3–5 |
| 3 | Frequency và rule-based NLP | đếm, lọc, palindrome, anagram, spam, câu lặp | 6 đề PE |
| 4 | NLTK preprocessing | token, sentence, stopword, stemming, n-gram | notebook/sample |
| 5 | Linguistic analysis | POS, NER, dependency, verb phrase | FE + DOCX phần NLP |
| 6 | Vector và metric | TF-IDF, cosine, n-gram, perplexity, F1 | FE 1–2 |
| 7 | NLP application | summary, keyword, spelling, topic modeling | PE Q3/Q4 + FE 3 |
| 8 | Chiến thuật thi | đọc spec, chia điểm/thời gian, hidden tests | PE + FE |

Bài PE hoàn chỉnh để tự làm nằm trong
`lessons/08_exam_strategy/assignment.py`; sáu dạng đề PE khác nhau được chấm
từ các assignment trong từng buổi bằng `python3 run_pe_mock.py`.

## Lệnh chạy

```bash
# Kiểm tra đáp án mẫu để xác nhận bộ tài liệu hoạt động
python3 run_tests.py

# Chấm bài tự làm theo buổi 1-8 (đổi số buổi tương ứng)
python3 check_assignment.py 1

# Chọn form PE ngẫu nhiên (1 trong 6); thêm --form 3 để cố định form 3
python3 run_pe_mock.py
python3 run_pe_mock.py --form 3
python3 run_pe_mock.py --list

# FE: xáo câu và lựa chọn mỗi lượt; có thể lặp bằng --seed
python3 exam/fe_mock.py
python3 exam/fe_mock.py --seed 2026

# FE drill theo chủ đề, lấy ngẫu nhiên 5 câu
python3 exam/fe_mock.py --topic HMM --count 5
python3 exam/fe_mock.py --list-topics
```

Buổi tương ứng với số cuối lệnh `check_assignment.py`: `1` = Python cơ bản,
`2` = regex, `3` = frequency, `4` = NLTK, `5` = POS/NER, `6` = vector/metric,
`7` = ứng dụng, `8` = chiến thuật thi.

Các bài PE core và toàn bộ test đều dùng thư viện chuẩn để chạy được khi máy
thi không có mạng. NLTK, spaCy, scikit-learn và TextBlob chỉ là phần mở rộng;
không nên phụ thuộc chúng trong các câu PE đơn giản.

## Học để ứng phó đề đổi

- Không học thuộc output mẫu; học chuỗi thao tác: **đọc điều kiện → normalize →
  tokenize → xử lý → kiểm tra order/duplicate → đúng kiểu return**.
- Với mỗi hàm, tự thêm 3 test mới: input rỗng, chữ hoa/thường, sát ngưỡng hoặc
  dữ liệu có trùng.
- PE có 6 form, mỗi form 4 câu theo điểm `2+2+3+3`; đổi form sau mỗi lượt.
- FE đổi thứ tự câu và lựa chọn mỗi lần chạy; dùng `--seed` chỉ để làm lại cùng
  một form, không dùng để học vị trí đáp án.
- Chỉ xem đáp án sau khi tự code/chọn xong. Ghi **lý do sai** vào `PROGRESS.md`.

## Quy ước đã sửa các chỗ mâu thuẫn trong tài liệu cũ

- `wordpunct_tokenize`/regex được dùng cho Q0 vì tách dấu câu kể cả dấu `'`.
- Đếm ký tự của file là **mọi ký tự đọc được**, gồm cả newline; vì vậy file
  `input.txt` hiện tại có 105 ký tự, không phải con số 90 bị ghi nhầm trong DOCX.
- Ví dụ “đổi từ đầu/cuối” trong DOCX thực tế là **đảo toàn bộ danh sách từ**;
  bộ mới đặt tên rõ là `reverse_words`.
- Quy tắc “first two + last two” được giữ nguyên; một số output cũ của DOCX bị
  gõ sai (`ensure`, `activities`, `full`, `potential`).
- Các đoạn notebook phụ thuộc `punkt_tab`, model spaCy lớn, Word2Vec Google News
  hoặc neuralcoref được đánh dấu optional, không dùng làm điều kiện để pass PE.
