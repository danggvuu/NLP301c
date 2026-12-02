# BỘ ĐỀ THI THỰC HÀNH NLP301c (FPT UNIVERSITY)
**Mã đề:** NLP301_PE_12321 (Bộ đề thi Full Tutorial)  
**Thời gian:** 60 - 90 phút  
**Hình thức:** Viết code Python hoàn thiện các câu hỏi bên dưới.

---

## CÂU 0 (Q0): Tách dấu câu thành token riêng biệt (2.0 điểm)
- **Tên file:** `Q0_split_punctuation_tokens.py`
- **Video:** https://www.youtube.com/watch?v=QI58ZFgMSlg&t=74s (phút 01:14)
- **Đề bài:**  
  *Write a Python NLTK program to split all punctuation into separate tokens.*
- **Ví dụ:**
  - **Original string:** `"Reset your password if you just can't remember your old one."`
  - **Desired Output:** `['Reset', 'your', 'password', 'if', 'you', 'just', 'can', "'", 't', 'remember', 'your', 'old', 'one', '.']`
- **Yêu cầu kỹ thuật:**  
  Sử dụng `from nltk.tokenize import wordpunct_tokenize` (hoặc Regex `re.findall(r"\w+|[^\w\s]", text)`).

---

## CÂU 1 (Q1 - Biến thể A): Loại bỏ dấu câu & Tách từ (2.0 điểm)
- **Tên file:** `Q1_sentence_to_words.py`
- **Đề bài:**  
  Viết hàm `sentence_to_word_list(sentence)` nhận vào một câu chuỗi văn bản (`str`) và trả về danh sách (`list`) các từ đã được loại bỏ toàn bộ dấu câu ở hai đầu và khoảng trắng thừa.
- **Ví dụ:**
  - **Input:** `"Hello, world! This is NLP."`
  - **Desired Output:** `['Hello', 'world', 'This', 'is', 'NLP']`
- **Yêu cầu kỹ thuật:** Dùng `string.punctuation` và `strip()`.

---

## CÂU 2 (Q2): Đọc Ghi File & Lowercase (2.0 điểm)
- **Tên file:** `Q2_lowercase_file.py`
- **Đề bài:**  
  Viết hàm `convert_to_lowercase(input_file, output_file)` đọc file `upper.txt`, chuyển toàn bộ nội dung sang chữ thường và ghi vào file `lower.txt`.
- **Ví dụ:**
  - **File input (`upper.txt`):** `"THIS IS A SAMPLE TEXT FOR NLP COURSE."`
  - **File output (`lower.txt`):** `"this is a sample text for nlp course."`

---

## CÂU 3 (Q3): Tóm tắt văn bản (Text Summarization) (3.0 điểm)
- **Tên file:** `Q3_text_summarization.py`
- **Đề bài:**  
  Viết hàm `summarize_text(text, num_sentences=1)` nhận vào đoạn văn bản và trả về câu đại diện tóm tắt cho đoạn văn bản đó dựa trên trọng số TF-IDF hoặc kỹ thuật NLP.
- **Ví dụ:**
  - **Input:** `"This is a sample document. It is about summarization. We can use various techniques for summarization."`
  - **Desired Output:** `"We can use various techniques for summarization."`
- **Yêu cầu kỹ thuật:** Dùng `TfidfVectorizer` từ `sklearn` hoặc thư viện `sumy`.

---

## CÂU 4 (Q4): Sửa lỗi chính tả (Spelling Correction) (3.0 điểm)
- **Tên file:** `Q4_spelling_correction.py`
- **Đề bài:**  
  Viết hàm `correct_spelling(text)` nhận vào câu văn bản chứa lỗi chính tả hoặc dùng sai từ theo ngữ cảnh và sửa đúng hoàn chỉnh.
- **Ví dụ:**
  - **Input:** `"He is a gret person. He beleives in bod"`
  - **Desired Output:** `"He is a great person. He believes in god"`
- **Yêu cầu kỹ thuật:** Dùng `textblob` (`TextBlob(text).correct()`).

---

## CÂU PHỤ (BONUS): Trích xuất cụm động từ (Verb Phrases) (3.0 điểm)
- **Tên file:** `Q3_bonus_verb_phrases.py`
- **Đề bài:**  
  Viết hàm `extract_verb_phrases(text)` trích xuất danh sách các cụm động từ (modal verb + main verb).
- **Ví dụ:**
  - **Input:** `"I may bake a cake for my birthday. The talk will introduce reader about use of baking."`
  - **Desired Output:** `['may bake', 'will introduce']`
- **Yêu cầu kỹ thuật:** Dùng `spaCy` dependency parsing (`aux`).
