"""
CÂU 0 (Q0): (2.0 Điểm) Tách Dấu Câu Thành Token Riêng Biệt (WordPunctTokenizer)
=============================================================================
(Xuất hiện tại phút 01:14 trong video Full Tutorial: https://www.youtube.com/watch?v=QI58ZFgMSlg&t=74s)

ĐỀ BÀI:
Write a Python NLTK program to split all punctuation into separate tokens.

Sample Output:
Original string:
    Reset your password if you just can't remember your old one.
Split all punctuation into separate tokens:
    ['Reset', 'your', 'password', 'if', 'you', 'just', 'can', "'", 't', 'remember', 'your', 'old', 'one', '.']

Chú ý:
- Dấu nháy đơn (') trong "can't" và dấu chấm (.) ở cuối câu phải được tách thành token riêng biệt!
"""


def split_punctuation_tokens(text: str) -> list[str]:
    """
    Hàm tách chuỗi thành các token trong đó toàn bộ dấu câu được tách riêng.
    
    Tham số:
        text (str): Chuỗi ban đầu.
        
    Trả về:
        list[str]: Danh sách các từ và dấu câu đã tách.
    """
    # TODO: BẠN HÃY TỰ VIẾT CODE Ở ĐÂY
    import re 
    return re.findall(r'\w+|[^\w\s]',text)
    # Gợi ý:
    # Cách 1 (Dùng NLTK chuẩn theo đề):
    #   from nltk.tokenize import wordpunct_tokenize
    #   return wordpunct_tokenize(text)
    #
    # Cách 2 (Dùng Regex thuần không cần NLTK, chạy offline an toàn):
    #   import re
    #   return re.findall(r"\w+|[^\w\s]", text)
    pass


# ==========================================
# KHU VỰC CHẠY THỬ ĐỂ KIỂM TRA CODE CỦA BẠN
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
    if res == expected:
        print(" CHÚC MỪNG: KẾT QUẢ HOÀN TOÀN TRÙNG KHỚP VỚI ĐỀ THI!")
    else:
        print(" Kết quả chưa khớp hoặc chưa hoàn thành hàm!")
