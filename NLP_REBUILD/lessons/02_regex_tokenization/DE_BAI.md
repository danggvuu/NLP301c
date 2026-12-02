# 📝 ĐỀ BÀI BUỔI 02 — REGEX & TOKENIZATION (SONG NGỮ ANH - VIỆT)

> **Mục tiêu:** Nắm vững Regex cơ bản và nâng cao trong xử lý ngôn ngữ tự nhiên (NLP), làm quen với câu hỏi thực hành dạng đề thi PE/FE.

Chạy kiểm tra kết quả bài làm:
```bash
python3 check_assignment.py 2
```

---

## Câu 1: Tách dấu câu thành token riêng (`split_punctuation_tokens`)

- **English Prompt:**  
  *Write a Python function using regular expressions to split a given string into words and punctuation marks as individual tokens. Whitespaces should be excluded.*
- **Dịch nghĩa:**  
  Viết hàm Python sử dụng biểu thức chính quy (Regex) để tách chuỗi cho trước thành các từ và dấu câu riêng biệt. Khoảng trắng bị loại bỏ, mỗi dấu câu là một token độc lập.
- **Ví dụ:**
  - Input: `"can't."`
  - Output: `['can', "'", 't', '.']`
- **Gợi ý Regex:**  
  `\w+` (từ) hoặc `[^\w\s]` (ký tự không phải từ và không phải khoảng trắng).  
  Kết hợp: `r"\w+|[^\w\s]"` với `re.findall`.

---

## Câu 2: Tách câu (`sentence_tokenize`)

- **English Prompt:**  
  *Write a function using regular expressions to segment a text into individual sentences based on sentence-ending punctuation (`.`, `!`, `?`) followed by whitespace. Each returned sentence should be stripped of leading and trailing whitespace.*
- **Dịch nghĩa:**  
  Viết hàm dùng Regex để tách đoạn văn thành danh sách các câu đơn lẻ dựa vào dấu kết thúc câu (`.`, `!`, `?`) theo sau bởi khoảng trắng. Mỗi câu trả về cần loại bỏ khoảng trắng thừa ở hai đầu.
- **Ví dụ:**
  - Input: `"Hi. Bye?"`
  - Output: `['Hi.', 'Bye?']`
- **Gợi ý Regex:**  
  Dùng lookbehind `(?<=[.!?])\s+` để cắt theo khoảng trắng đứng sau dấu chấm câu mà không làm mất dấu chấm câu.

---

## Câu 3: Trích xuất địa chỉ Email (`extract_emails`)

- **English Prompt:**  
  *Write a function to search and extract all valid email addresses from a given text. A standard email consists of a username part (alphanumeric and characters `._%+-`), an `@` symbol, a domain name, and a domain extension with at least 2 letters.*
- **Dịch nghĩa:**  
  Viết hàm tìm và trích xuất tất cả các địa chỉ email hợp lệ từ văn bản. Email gồm phần tên (`A-Za-z0-9._%+-`), ký tự `@`, tên miền và đuôi tên miền có ít nhất 2 chữ cái (ví dụ: `.com`, `.org`, `.edu.vn`).
- **Ví dụ:**
  - Input: `"a@x.com bad@x b@y.org"`
  - Output: `['a@x.com', 'b@y.org']`
- **Gợi ý Regex:**  
  `r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}"`

---

## Câu 4: Che số điện thoại (`mask_phone_numbers`)

- **English Prompt:**  
  *Write a function using regular expressions to find 10-digit phone numbers starting with '0' in a text and mask their middle 4 digits with '****' (keep the first 3 digits and last 3 digits intact). Only mask standalone 10-digit numbers (do not match if the number is part of a longer sequence of digits).*
- **Dịch nghĩa:**  
  Viết hàm dùng Regex tìm các số điện thoại 10 số bắt đầu bằng `0` và che 4 số ở giữa bằng `****` (giữ nguyên 3 số đầu và 3 số cuối). Chỉ che các số 10 chữ số đứng độc lập (không che nếu nằm trong dãy số dài hơn).
- **Ví dụ:**
  - Input: `"Call 0987654321"` -> Output: `"Call 098****321"`
  - Input: `"0987654321 12345678901"` -> Output: `"098****321 12345678901"`
- **Gợi ý Regex:**  
  Dùng negative lookaround: `r"(?<!\d)(0\d{2})\d{4}(\d{3})(?!\d)"` và thay bằng `r"\1****\2"`.

---

## Câu 5: Trích xuất Hashtag duy nhất (`extract_hashtags`)

- **English Prompt:**  
  *Write a function to extract all unique hashtags from a given text. A hashtag starts with '#' followed by alphanumeric characters. The returned list must contain hashtags in lowercase, preserving their first occurrence order without duplicates.*
- **Dịch nghĩa:**  
  Viết hàm trích xuất tất cả các hashtag duy nhất từ chuỗi văn bản. Hashtag bắt đầu bằng `#` theo sau bởi chữ/số (`\w+`). Kết quả trả về danh sách hashtag chữ thường (`lowercase`), giữ nguyên thứ tự xuất hiện đầu tiên và không trùng lặp.
- **Ví dụ:**
  - Input: `"#AI #nlp #AI"`
  - Output: `['#ai', '#nlp']`
- **Gợi ý:**  
  Tìm `r"#\w+"`, duyệt qua và lowercase, dùng `set` để lọc trùng lặp giữ nguyên thứ tự (`seen`).

---

## Câu 6: Trích xuất số nguyên (`extract_integers`)

- **English Prompt:**  
  *Write a function to extract all integers from a string and return them as a list of integers. Only extract whole numbers separated by word boundaries.*
- **Dịch nghĩa:**  
  Viết hàm trích xuất tất cả các số nguyên từ chuỗi văn bản và trả về danh sách số nguyên (`list[int]`).
- **Ví dụ:**
  - Input: `"A 3, B 45"`
  - Output: `[3, 45]`
- **Gợi ý Regex:**  
  `r"\b\d+\b"` kết hợp chuyển đổi sang `int()`.
