# Trang lý thuyết 01 — Python nền cho NLP

## 1. Mô hình xử lý

Hầu hết câu PE đi theo chuỗi:

```text
text -> normalize -> tokenize -> filter/transform -> count/sort -> return
```

`text` là `str`; từ sau khi tách thường là `list[str]`; bảng tần suất là
`dict[str, int]` hoặc `Counter`.

## 2. Cú pháp phải thuộc

| Mục tiêu | Mẫu nhớ |
|---|---|
| tách từ | `text.split()` |
| nối từ | `" ".join(words)` |
| chữ thường | `word.lower()` |
| bỏ khoảng trắng | `text.strip()` |
| đảo list | `words[::-1]` |
| lấy đầu/cuối | `word[:2]`, `word[-2:]` |
| đếm | `Counter(words)` |
| sắp xếp dict | `dict(sorted(freq.items()))` |
| đọc file an toàn | `with open(path, encoding="utf-8") as f:` |

`split()` không truyền đối số sẽ gom mọi khoảng trắng liên tiếp. `split(" ")`
chỉ tách đúng dấu cách và dễ tạo phần tử rỗng.

## 3. Bẫy PE

- Đừng đếm `"word,"` khác `"word"`: cần làm sạch trước khi đếm.
- Nếu đề nói giữ thứ tự, dùng `result + seen`, không dùng `set` để trả kết quả.
- `Counter.most_common(k)` sắp theo tần suất; `dict(sorted(...))` sắp theo A–Z.
- File nên có `encoding="utf-8"` và `try/except FileNotFoundError`.
- Đọc đề kỹ: “đổi đầu/cuối” và “đảo toàn bộ” là hai yêu cầu khác nhau.

## 4. Công thức nhớ nhanh

```python
tokens = text.lower().split()
freq = Counter(tokens)
unique_in_order = list(dict.fromkeys(tokens))
```

Độ phức tạp thường là `O(n)` cho một lượt duyệt; sắp xếp là `O(v log v)`
với `v` là số từ khác nhau.
