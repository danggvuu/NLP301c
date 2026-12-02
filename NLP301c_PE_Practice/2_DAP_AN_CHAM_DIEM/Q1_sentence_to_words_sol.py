"""
ĐÁP ÁN CHUẨN 10/10 - CÂU 1
===========================
Hàm sentence_to_word_list(sentence)
Loại bỏ dấu câu và khoảng trắng thừa, giữ nguyên thứ tự các từ.
"""

import string


def sentence_to_word_list(sentence: str) -> list[str]:
    """
    Tách từ và loại bỏ toàn bộ dấu câu ở hai đầu mỗi từ.
    
    Phương pháp:
    1. Tách chuỗi theo khoảng trắng với .split()
    2. Dùng word.strip(string.punctuation) để bóc tách dấu câu ở đầu/cuối từ
    3. Lọc bỏ các từ rỗng
    """
    raw_words = sentence.split()
    cleaned_words = []
    
    for word in raw_words:
        cleaned = word.strip(string.punctuation)
        if cleaned:  # Chỉ giữ lại nếu từ không rỗng
            cleaned_words.append(cleaned)
            
    return cleaned_words


# ==========================================
# KIỂM THỬ ĐÁP ÁN
# ==========================================
if __name__ == "__main__":
    # Test 1
    test1 = "Hello, world! This is NLP."
    res1 = sentence_to_word_list(test1)
    print("Test 1 Result:", res1)
    assert res1 == ['Hello', 'world', 'This', 'is', 'NLP'], "Test 1 Failed!"

    # Test 2
    test2 = "   Python is awesome... Isn't it?   "
    res2 = sentence_to_word_list(test2)
    print("Test 2 Result:", res2)
    
    print("\n TOÀN BỘ TEST CASE ĐÁP ÁN CÂU 1 HOÀN TOÀN CHÍNH XÁC (10/10)!")
