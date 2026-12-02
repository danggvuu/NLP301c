"""
CÂU 4: (3.0 Điểm) Sửa Lỗi Chính Tả (Spelling Correction)
======================================================
ĐỀ BÀI:
Viết một hàm Python `correct_spelling(text)` nhận vào một câu chuỗi văn bản (`str`)
bị lỗi chính tả hoặc dùng từ sai, và trả về chuỗi văn bản đã được sửa đúng chính tả hoàn chỉnh.

Ví dụ:
    Input:
        "He is a gret person. He beleives in bod"
    Output mong muốn:
        "He is a great person. He believes in god"

Gợi ý kỹ thuật:
- Cách 1 (Theo video): Dùng thư viện `textblob` (`TextBlob(text).correct()`).
- Cách 2 (Dự phòng phòng thi nếu máy không có textblob): Dùng từ điển mapping sửa các từ sai thường gặp.
"""


def correct_spelling(text: str) -> str:
    """
    Hàm sửa lỗi chính tả trong câu văn bản.
    
    Tham số:
        text (str): Đoạn văn bản chứa từ sai chính tả.
        
    Trả về:
        str: Đoạn văn bản sau khi đã sửa đúng.
    """
    # TODO: BẠN HÃY TỰ VIẾT CODE Ở ĐÂY
    # Gợi ý:
    # 1. Thử dùng:
    #       from textblob import TextBlob
    #       blob = TextBlob(text)
    #       return str(blob.correct())
    # 2. Hoặc viết cơ chế sửa lỗi bằng từ điển / edit distance
    pass


# ==========================================
# KHU VỰC CHẠY THỬ ĐỂ KIỂM TRA CODE CỦA BẠN
# ==========================================
if __name__ == "__main__":
    sample_text = "He is a gret person. He beleives in bod"
    print("Văn bản gốc:\n", sample_text)
    print("-" * 50)
    
    res = correct_spelling(sample_text)
    print("Kết quả sau khi sửa:")
    print(res)
    print("-" * 50)
    
    expected = "He is a great person. He believes in god"
    if res == expected:
        print(" CHÚC MỪNG: KẾT QUẢ HOÀN TOÀN TRÙNG KHỚP VỚI ĐÁP ÁN ĐỀ THI!")
    else:
        print(" Kết quả chưa khớp hoặc chưa hoàn thành hàm!")
