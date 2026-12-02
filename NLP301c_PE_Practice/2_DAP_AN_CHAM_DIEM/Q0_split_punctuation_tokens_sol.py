"""
ĐÁP ÁN CHUẨN 10/10 - CÂU 0 (Q0)
================================
Hàm split_punctuation_tokens(text)
Tách toàn bộ từ và dấu câu thành token riêng biệt.
"""

import re


def split_punctuation_tokens(text: str) -> list[str]:
    r"""
    Tách toàn bộ từ và dấu câu thành token riêng biệt.
    
    Phương pháp:
    - Cách 1 (NLTK): Dùng `from nltk.tokenize import wordpunct_tokenize` (hoặc `WordPunctTokenizer`).
    - Cách 2 (Regex thuần): Dùng `re.findall(r"\w+|[^\w\s]", text)`.
      Giải thích pattern regex:
        - `\w+`: Bắt chuỗi ký tự chữ hoặc số liên tiếp (từ).
        - `|`: Hoặc.
        - `[^\w\s]`: Bắt từng ký tự không phải chữ/số và không phải khoảng trắng (tức là dấu câu).
      Cách 2 hoàn toàn tương đương với NLTK WordPunctTokenizer nhưng chạy được offline 100% không cần cài thêm thư viện!
    """
    try:
        from nltk.tokenize import wordpunct_tokenize
        return wordpunct_tokenize(text)
    except Exception:
        # Fallback regex thuần
        return re.findall(r"\w+|[^\w\s]", text)


# ==========================================
# KIỂM THỬ ĐÁP ÁN
# ==========================================
if __name__ == "__main__":
    sample_text = "Reset your password if you just can't remember your old one."
    print("Original string:\n", sample_text)
    print("-" * 50)
    
    res = split_punctuation_tokens(sample_text)
    print("Split all punctuation into separate tokens:")
    print(res)
    print("-" * 50)
    
    expected = ['Reset', 'your', 'password', 'if', 'you', 'just', 'can', "'", 't', 'remember', 'your', 'old', 'one', '.']
    assert res == expected, f"Expected {expected}, got {res}"
    print(" TOÀN BỘ TEST CASE ĐÁP ÁN CÂU 0 HOÀN TOÀN CHÍNH XÁC (10/10)!")
