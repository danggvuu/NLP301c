# Trang lý thuyết 07 — ứng dụng NLP

## 1. Extractive summarization

Tóm tắt trích xuất không “viết câu mới”; nó chấm điểm rồi lấy các câu gốc.
Pipeline phòng thi:

```text
split sentences -> TF-IDF từng câu -> tổng điểm -> lấy top K -> giữ thứ tự gốc
```

Giữ thứ tự gốc giúp summary đọc tự nhiên hơn việc trả theo thứ tự điểm.

## 2. Spelling correction

`TextBlob(text).correct()` tiện nhưng phụ thuộc thư viện/dữ liệu và có thể sửa
khác kỳ vọng. Trong đề mẫu, mapping `gret -> great`, `beleives -> believes`,
`bod -> god` là cách fallback deterministic an toàn.

## 3. Topic modeling

- LSA: TF-IDF + SVD; topic là các term có trọng số lớn trong mỗi component.
- LDA: mô hình sinh xác suất; mỗi document là phân phối trên topic, mỗi topic
  là phân phối trên vocabulary.
- `alpha` thấp: document tập trung ít topic; `beta/eta` thấp: topic tập trung
  ít từ đặc trưng.

## 4. FE nâng cao

- BLEU: machine translation, modified n-gram precision + brevity penalty.
- ROUGE: summarization, thiên về recall.
- CNF: `A -> BC` hoặc `A -> a`; CKY là bottom-up dynamic programming `O(n^3|G|)`.
- LSTM có forget/input/output gate.
- Attention: `softmax(QK^T / sqrt(d_k))V`.
- Morphology: inflection không đổi từ loại; derivation tạo từ mới/có thể đổi
  từ loại. Coreference tìm antecedent của đại từ.
