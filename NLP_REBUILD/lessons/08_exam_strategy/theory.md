# Trang lý thuyết 08 — chiến thuật làm PE/FE

## PE: đọc spec trước khi code

Trước khi viết hàm, gạch chân 5 điều:

1. **Input/return type**: `str`, `list`, `dict`, `bool`, hay ghi file?
2. **Normalization**: lowercase hay giữ chữ gốc?
3. **Punctuation**: xóa, giữ hay tách thành token?
4. **Order/duplicates**: cần sort, giữ thứ tự, hay unique?
5. **Boundary**: độ dài min/max, `>=` hay `>`, đúng số chữ số?

Viết function trước; đừng `print` thay `return`. Với duplicate nhưng cần giữ
thứ tự:

```python
result, seen = [], set()
for item in items:
    if item not in seen:
        seen.add(item)
        result.append(item)
```

## Test nhanh trước khi nộp

- input rỗng;
- chỉ có punctuation;
- chữ hoa/thường;
- trùng lặp;
- đúng sát ngưỡng và lệch một đơn vị;
- số dài hơn mẫu;
- từ bằng độ dài nhau;
- file thiếu hoặc file có Unicode.

## Quản lý thời gian PE 60 phút

- 5 phút: đọc toàn đề, ghi rõ output mỗi câu.
- 8 phút: câu 1 (2 điểm), test mẫu.
- 8 phút: câu 2 (2 điểm), test biên.
- 15 phút: câu 3 (3 điểm).
- 15 phút: câu 4 (3 điểm).
- 9 phút: chạy lại, sửa kiểu trả về, thứ tự, duplicate.

Nếu kẹt thư viện, dùng giải pháp Python chuẩn cho câu regex/counting. Câu
spaCy/NLTK mới cần model/dataset; kiểm tra dependency trước, đừng để lỗi tải
model làm mất thời gian cho câu khác.

## FE: cách loại đáp án

- Nhận dạng từ khóa: **Viterbi = chuỗi state tốt nhất**, **Forward-backward =
  tổng xác suất/EM**, **BLEU = dịch máy**, **ROUGE = tóm tắt**.
- So công thức với đơn vị: precision dùng `TP+FP`; recall dùng `TP+FN`.
- LDA: `alpha` document-topic; `beta/eta` topic-word.
- Attention chia `sqrt(d_k)` để scale dot product.
- Khi còn 2 đáp án, kiểm tra định nghĩa chính xác và chiều dự đoán.
