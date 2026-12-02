# 📝 ĐỀ BÀI BUỔI 01 — FOUNDATIONS (SONG NGỮ ANH - VIỆT)

> **Mục tiêu:** Ôn tập xử lý chuỗi cơ bản, đọc ghi file, regex đơn giản và các kỹ năng nền tảng trong Python cho NLP.

Chạy kiểm tra kết quả bài làm:
```bash
python3 check_assignment.py 1
```

---

## Câu 1: Nhân đôi nguyên âm (`double_vowels`)

- **English Prompt:**  
  *Write a function that duplicates every vowel in a string by inserting the letter 'l' between the original vowel and its duplicate (e.g., 'a' -> 'ala', 'e' -> 'ele'). Note: English vowels here include 'a', 'e', 'i', 'o', 'u', 'y' (both lowercase and uppercase).*
- **Dịch nghĩa:**  
  Viết hàm nhân đôi mọi nguyên âm trong chuỗi bằng cách chèn chữ 'l' vào giữa (ví dụ: 'a' thành 'ala', 'e' thành 'ele'). Lưu ý: tập nguyên âm bao gồm 'a', 'e', 'i', 'o', 'u', 'y' (cả chữ thường và chữ hoa).
- **Ví dụ:**
  - Input: `"easy"`
  - Output: `"elealasyly"`

---

## Câu 2: Đếm tần suất từ (`word_frequency`)

- **English Prompt:**  
  *Write a function to count word frequencies in a text, ignoring case and stripping punctuation. Only words consisting of alphanumeric characters (`A-Za-z0-9`) should be counted.*
- **Dịch nghĩa:**  
  Viết hàm đếm tần suất xuất hiện của các từ trong đoạn văn bản, không phân biệt chữ hoa chữ thường, loại bỏ toàn bộ dấu câu. Chỉ đếm các từ gồm chữ cái và chữ số (`A-Za-z0-9`).
- **Ví dụ:**
  - Input: `"AI, fun! AI"`
  - Output: `{'ai': 2, 'fun': 1}`

---

## Câu 3: Thống kê file (`file_statistics`)

- **English Prompt:**  
  *Write a function that reads a UTF-8 text file and returns a dictionary with the count of words, characters, and sentences.*
- **Dịch nghĩa:**  
  Viết hàm đọc một file văn bản UTF-8 và trả về một dictionary gồm số lượng từ (`words`), ký tự (`characters`) và số câu (`sentences`).
- **Ví dụ:**
  - File content: `"One sentence.\nTwo sentences!"`
  - Output: `{"words": 4, "characters": 28, "sentences": 2}`

---

## Câu 4: Đọc file, chuyển chữ thường và ghi file (`convert_to_lowercase`)

- **English Prompt:**  
  *Write a function to read a UTF-8 source file, convert all text to lowercase, and write it to a destination file. Return True on success, or False if the source file does not exist.*
- **Dịch nghĩa:**  
  Viết hàm đọc file nguồn định dạng UTF-8, chuyển toàn bộ văn bản sang chữ thường và ghi vào file đích. Trả về True nếu thành công, False nếu không tìm thấy file nguồn.
- **Ví dụ:**
  - Input file: `"HELLO NLP"`
  - Output file: `"hello nlp"`
  - Return: `True`

---

## Câu 5: Đảo ngược thứ tự từ (`reverse_words`)

- **English Prompt:**  
  *Write a function that reverses the order of words in a sentence.*
- **Dịch nghĩa:**  
  Viết hàm đảo ngược toàn bộ thứ tự các từ trong câu.
- **Ví dụ:**
  - Input: `"NLP is fun"`
  - Output: `"fun is NLP"`

---

## Câu 6: Lấy ký tự đầu và cuối (`edge_letters`)

- **English Prompt:**  
  *Write a function that takes a string of words or a list of words. For any word with length >= 4, retain only its first two characters and last two characters. Words with length < 4 remain unchanged.*
- **Dịch nghĩa:**  
  Viết hàm nhận vào chuỗi các từ hoặc danh sách từ. Với các từ có độ dài >= 4, chỉ giữ lại 2 ký tự đầu và 2 ký tự cuối ghép lại với nhau. Các từ ngắn hơn 4 ký tự thì giữ nguyên.
- **Ví dụ:**
  - Input: `"Our programs and activities"`
  - Output: `['Our', 'prms', 'and', 'aces']`

---

## Câu 7: Tỷ lệ phần trăm xuất hiện của từ (`percent`)

- **English Prompt:**  
  *Write a function to calculate the percentage of a specific word's occurrences out of total word tokens in a text (case-insensitive).*
- **Dịch nghĩa:**  
  Viết hàm tính tỷ lệ phần trăm số lần xuất hiện của một từ cụ thể trên tổng số token từ trong văn bản (không phân biệt hoa thường).
- **Ví dụ:**
  - Input: `word="nlp"`, `text="NLP is fun NLP"`
  - Output: `50.0` (vì "nlp" xuất hiện 2 lần trên tổng số 4 từ: 2/4 * 100 = 50.0%)
