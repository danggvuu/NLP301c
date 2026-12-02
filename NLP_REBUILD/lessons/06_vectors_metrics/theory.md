# Trang lý thuyết 06 — vector, xác suất và metric

## 1. TF-IDF

Với term `t`, document `d`, corpus `D`:

```text
TF(t,d)  = số lần t trong d / tổng số term trong d
IDF(t,D) = log(|D| / số document chứa t)
TF-IDF    = TF * IDF
```

Từ xuất hiện ở mọi document có IDF thấp; từ đặc trưng có IDF cao.

## 2. Cosine similarity

```text
cos(u,v) = (u·v) / (||u|| ||v||)
```

Gần 1: cùng hướng; gần 0: ít giống. Bài sample dùng `CountVectorizer` rồi
`cosine_similarity`.

## 3. N-gram và perplexity

```text
P(w_i | w_{i-1}) = C(w_{i-1}, w_i) / C(w_{i-1})
P_Laplace = (C(bigram)+1) / (C(context)+|V|)
PP = (1 / tích các xác suất) ** (1/N)
```

**Mô hình tốt có perplexity thấp.** Laplace giúp xác suất n-gram chưa từng
thấy khác 0.

## 4. Đánh giá phân loại

```text
precision = TP / (TP + FP)
recall    = TP / (TP + FN)
F1        = 2PR / (P + R)
```

Nhớ: precision hỏi “những gì dự đoán dương tính đúng bao nhiêu”; recall hỏi
“những mẫu dương tính thật bắt được bao nhiêu”.

## 5. Embedding

CBOW: context -> center word. Skip-gram: center word -> context; thường tốt
hơn cho từ hiếm/tập nhỏ. Word2Vec/Gensim trong notebook cần model tải ngoài,
không dùng làm điều kiện của test offline.
