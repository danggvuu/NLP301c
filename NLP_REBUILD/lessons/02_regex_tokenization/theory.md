# Trang lý thuyết 02 — Regex và tokenization

## 1. Regex cần nhớ

| Pattern | Nghĩa |
|---|---|
| `\w+` | một chuỗi chữ/số/`_` |
| `[^\w\s]` | một ký tự không phải chữ/số và không phải whitespace |
| `\d+` | một hoặc nhiều chữ số |
| `\b` | biên từ |
| `+`, `*`, `?` | 1+, 0+, 0/1 lần |
| `(...)` | nhóm bắt |
| `^`, `$` | đầu/cuối chuỗi |

## 2. Ba hàm hay gặp

```python
re.findall(pattern, text)       # lấy tất cả match
re.search(pattern, text)        # tìm match đầu tiên
re.sub(pattern, replacement, text)
```

Raw string `r"\d+"` giúp không phải escape dấu `\` hai lần.

## 3. Công thức tokenization PE

```python
re.findall(r"\w+|[^\w\s]", text)
```

Với `"can't."` kết quả là `["can", "'", "t", "."]`.

Tách từ không lấy dấu câu:

```python
re.findall(r"\b[A-Za-z0-9]+\b", text)
```

Che số điện thoại 10 số bắt đầu bằng `0`:

```python
r"(?<!\d)(0\d{2})\d{4}(\d{3})(?!\d)"
r"\1****\2"
```

## 4. Bẫy

- `.` trong regex là “mọi ký tự”; muốn dấu chấm thật phải dùng `\.`.
- `\w` có thể nhận Unicode; nếu đề chỉ nói `a-z`, dùng `[A-Za-z]`.
- `re.findall` trả về tuple nếu pattern có capturing group; dùng `(?:...)`
  khi không cần lấy nhóm.
- Có boundary để tránh match một phần của số dài hơn.
