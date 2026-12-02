# Trang lý thuyết 04 — NLTK preprocessing

## 1. Pipeline

```text
raw text -> sentence tokenize -> word tokenize -> remove punctuation
          -> remove stopwords -> stemming/lemmatization -> n-grams
```

NLTK là thư viện học thuật: dễ dùng cho tokenization, corpus, `FreqDist`,
stemming, lemmatization, POS tagging và WordNet.

## 2. Hàm quan trọng

```python
from nltk.tokenize import wordpunct_tokenize, sent_tokenize
from nltk.stem import PorterStemmer, WordNetLemmatizer
from nltk.util import ngrams
```

- `wordpunct_tokenize`: chạy offline, tách punctuation rõ.
- `sent_tokenize`: cần dữ liệu Punkt; phiên bản mới có thể cần `punkt_tab`.
- `PorterStemmer`: cắt đuôi heuristic, có thể ra dạng không phải từ.
- `WordNetLemmatizer`: dựa từ điển; cho POS sẽ tốt hơn.

## 3. Stemming vs lemmatization

`studies -> studi` có thể là stemming; `studies -> study` là lemmatization.
Stemming nhanh hơn nhưng thô. Lemmatization đúng nghĩa hơn nhưng cần từ điển
và POS.

## 4. Bẫy môi trường

- `nltk.download("stop")` là tên sai; phải là `stopwords`.
- Không gọi `nltk.download()` trong bài thi nếu không cần.
- Luôn có fallback regex cho sentence/word tokenization.
- Stopword là dữ liệu phụ thuộc ngôn ngữ và bài toán; không xóa mù quáng
  trong sentiment hoặc negation (`not`).
