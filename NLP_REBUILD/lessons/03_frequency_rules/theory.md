# Trang lý thuyết 03 — Frequency và rule-based NLP

## 1. Mẫu xử lý chung

```python
words = re.findall(r"\b[A-Za-z0-9]+\b", text.lower())
counts = Counter(words)
```

- Lọc theo ngưỡng: `if count >= k`.
- Top K: `counts.most_common(k)`.
- Sắp A–Z: `dict(sorted(counts.items()))`.
- Loại trùng nhưng giữ thứ tự: `seen = set()` + `result.append(...)`.

## 2. Các dạng đề

| Dạng | Ý tưởng |
|---|---|
| palindrome | `word.lower() == word.lower()[::-1]` |
| anagram | `Counter(clean(a)) == Counter(clean(b))` |
| top K | `Counter(...).most_common(k)` |
| stopword | giữ `w` nếu `w not in stopwords` |
| mention | regex `@([A-Za-z0-9_]+)` |
| nguyên âm | `sum(ch in "aeiou" for ch in word.lower())` |
| từ dài nhất | `max(words, key=len, default="")`; max giữ phần tử đầu khi hòa |
| câu hỏi | `sentence.strip().endswith("?")` nếu đề nói kết thúc bằng `?` |
| spam do lặp | `any(n > 3 for n in Counter(words).values())` |
| câu hỏi lặp | tách ở `?`, chuẩn hóa whitespace/case rồi đếm |

## 3. Phân biệt output

- `extract_capitalized_words`: giữ nguyên chữ gốc.
- `extract_keywords`: thường lowercase.
- `count_vowels_per_word`: key có thể phải giữ nguyên từ gốc.
- Đề nói “unique” thì dùng `seen`; đề chỉ nói “all” thì không tự ý
  deduplicate.
- Đề “contains `?`” khác “ends with `?`”; thực hiện đúng wording.

## 4. Cách tự kiểm

Luôn test 4 biên:

1. chuỗi rỗng;
2. chỉ có dấu câu;
3. chữ hoa/thường trộn;
4. nhiều phần tử trùng hoặc không có phần tử đạt điều kiện.
