"""
CÂU 1: (2.0 Điểm) Xử lý chuỗi & Tách từ
=======================================
ĐỀ BÀI:
Viết một hàm Python `sentence_to_word_list(sentence)` nhận vào một câu chuỗi văn bản (`str`)
và trả về một danh sách (`list`) các từ đã được loại bỏ toàn bộ dấu câu ở hai đầu và khoảng trắng thừa.

Ví dụ:
    Input:  "Hello, world! This is NLP."
    Output: ['Hello', 'world', 'This', 'is', 'NLP']
"""

import string


def sentence_to_word_list(sentence: str) -> list[str]:
    """
    Hàm nhận vào một câu và trả về danh sách các từ đã làm sạch dấu câu.
    
    Tham số:
        sentence (str): Câu đầu vào cần tách từ.
        
    Trả về:
        list[str]: Danh sách các từ đã làm sạch.
    """
    # TODO: BẠN HÃY TỰ VIẾT CODE Ở ĐÂY
    # Gợi ý:
    # 1. Tách chuỗi sentence thành các từ bằng hàm .split()
    # 2. Với mỗi từ, dùng .strip(string.punctuation) để bỏ dấu câu thừa ở 2 đầu
    # 3. Lọc bỏ các từ rỗng (nếu có)
    text=sentence.split()
    result=[]
    for i in text:
        i = i.strip(string.punctuation)
        result.append(i)
    return result
    pass


# ==========================================
# KHU VỰC CHẠY THỬ ĐỂ KIỂM TRA CODE CỦA BẠN
# ==========================================
if __name__ == "__main__":
    # Test case 1:
    test1 = "Hello, world! This is NLP."
    res1 = sentence_to_word_list(test1)
    print("Test 1 Result:", res1)
    print("Test 1 Passed?", res1 == ['Hello', 'world', 'This', 'is', 'NLP'])
    print("-" * 50)

    # Test case 2:
    test2 = "   Python is awesome... Isn't it?   "
    res2 = sentence_to_word_list(test2)
    print("Test 2 Result:", res2)
    print("-" * 50)
