"""
CÂU 3: (3.0 Điểm) Tóm Tắt Văn Bản (Text Summarization)
======================================================
ĐỀ BÀI:
Viết một hàm Python `summarize_text(text, num_sentences=1)` nhận vào một đoạn văn bản (`text`)
và trả về câu đại diện tóm tắt cho đoạn văn bản đó dựa trên trọng số TF-IDF hoặc kỹ thuật NLP.

Ví dụ:
    Input:
        "This is a sample document. It is about summarization. We can use various techniques for summarization."
    Output:
        "We can use various techniques for summarization."

Gợi ý kỹ thuật (Technique TF-IDF):
1. Tách chuỗi text thành danh sách các câu.
2. Dùng TfidfVectorizer từ sklearn để tính ma trận TF-IDF cho từng câu.
3. Tính tổng điểm trọng số cho mỗi câu bằng cách cộng tổng hàng (axis=1) của ma trận TF-IDF.
4. Sắp xếp giảm dần theo điểm và chọn ra top `num_sentences` câu có điểm cao nhất.
"""

import numpy as np
import re
from sklearn.feature_extraction.text import TfidfVectorizer


def summarize_text(text: str, num_sentences: int = 1) -> str:
    """
    Hàm tóm tắt văn bản bằng kỹ thuật trích xuất câu quan trọng nhất (TF-IDF).
    
    Tham số:
        text (str): Đoạn văn bản đầu vào.
        num_sentences (int): Số câu tóm tắt mong muốn trả về (mặc định là 1).
        
    Trả về:
        str: Chuỗi văn bản tóm tắt gồm các câu có trọng số cao nhất nối lại với nhau.
    """
    # TODO: BẠN HÃY TỰ VIẾT CODE Ở ĐÂY
    # Gợi ý:
    # Bước 1: Tách các câu. Bạn có thể dùng regex:
    #         sentences = [s.strip() for s in re.split(r'(?<=[.!?])\s+', text) if s.strip()]
    # Bước 2: Khởi tạo vectorizer = TfidfVectorizer()
    #         tfidf_matrix = vectorizer.fit_transform(sentences)
    # Bước 3: Tính tổng trọng số mỗi câu:
    #         sentences_score = np.sum(tfidf_matrix.toarray(), axis=1)
    # Bước 4: Sắp xếp lấy index điểm cao nhất:
    #         ranked_indices = sentences_score.argsort()[::-1]
    # Bước 5: Lấy top câu và ghép lại bằng ' '.join(...)
    pass


# ==========================================
# KHU VỰC CHẠY THỬ ĐỂ KIỂM TRA CODE CỦA BẠN
# ==========================================
if __name__ == "__main__":
    sample_doc = "This is a sample document. It is about summarization. We can use various techniques for summarization."
    
    print("Văn bản gốc:\n", sample_doc)
    print("-" * 50)
    
    res = summarize_text(sample_doc, num_sentences=1)
    print("Kết quả tóm tắt (1 câu đại diện):")
    print(res)
    print("-" * 50)
    
    expected = "We can use various techniques for summarization."
    if res == expected:
        print(" CHÚC MỪNG: KẾT QUẢ HOÀN TOÀN TRÙNG KHỚP VỚI ĐÁP ÁN ĐỀ THI!")
    else:
        print(" Kết quả chưa khớp hoặc chưa hoàn thành hàm!")
