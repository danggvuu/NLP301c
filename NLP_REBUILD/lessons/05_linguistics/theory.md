# Trang lý thuyết 05 — POS, NER, dependency và verb phrase

## 1. spaCy làm gì?

```python
import spacy
nlp = spacy.load("en_core_web_sm")
doc = nlp(text)
```

Mỗi `token` có:

| Thuộc tính | Ý nghĩa |
|---|---|
| `token.text` | token gốc |
| `token.pos_` | từ loại: `NOUN`, `VERB`, `ADJ`, `PRON`, ... |
| `token.lemma_` | dạng nguyên thể |
| `token.dep_` | quan hệ phụ thuộc |
| `token.head` | từ head |
| `token.is_stop`, `token.is_punct` | cờ lọc |

`doc.ents` chứa thực thể như `PERSON`, `ORG`, `GPE`, `DATE`.

## 2. Nhãn cần nhớ cho FE

- `nsubj`: subject;
- `dobj`: direct object;
- `amod`: adjective modifier;
- `aux`: auxiliary;
- `ROOT`: động từ trung tâm.

Verb phrase trong đề thường là modal + main verb:
`may bake`, `will introduce`. Có thể bắt nhanh bằng regex; dùng dependency
parsing khi đề yêu cầu spaCy.

## 3. Bẫy

- `en_core_web_sm` và `en_core_web_lg` là model riêng, cài spaCy chưa đủ.
- Model nhỏ không có word vectors nên `similarity` có thể cảnh báo.
- `neuralcoref` trong notebook cũ phụ thuộc spaCy 2 và không nên dùng cho môi
  trường hiện đại.
- Fallback regex chỉ là giải pháp thi PE, không thay thế phân tích ngôn ngữ.
