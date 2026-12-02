"""
CÂU PHỤ (BONUS): Trích Xuất Cụm Động Từ (Verb Phrases)
======================================================
ĐỀ BÀI:
Viết một hàm Python `extract_verb_phrases(text)` nhận vào một câu văn bản
và trích xuất danh sách tất cả các cụm động từ gồm trợ động từ khiếm khuyết (modal verb)
và động từ chính đi kèm.

Ví dụ:
    Input:  "I may bake a cake for my birthday. The talk will introduce reader about use of baking."
    Output: ['may bake', 'will introduce']
"""


def extract_verb_phrases(text: str) -> list[str]:
    """
    Trích xuất các cụm động từ (modal verb + main verb) từ văn bản.
    
    Tham số:
        text (str): Văn bản đầu vào.
        
    Trả về:
        list[str]: Danh sách các cụm động từ dạng ['may bake', 'will introduce']
    """
    # TODO: BẠN HÃY TỰ VIẾT CODE Ở ĐÂY
    # Gợi ý:
    # Cách 1 (Dùng spaCy):
    #   import spacy
    #   nlp = spacy.load("en_core_web_sm")
    #   doc = nlp(text)
    #   vps = []
    #   for token in doc:
    #       if token.dep_ in ("aux", "auxpass"):
    #           vps.append(f"{token.text} {token.head.text}")
    #   return vps
    import spacy
    nlp= spacy.load("en_core_web_sm")
    doc= nlp(text)
    vps=[]
    for i in doc:
        if i.dep_ in ('aux','auxpass'):
            vps.append(f"{i.text} {i.head.text}")
    return vps
    pass


# ==========================================
# KHU VỰC CHẠY THỬ ĐỂ KIỂM TRA CODE CỦA BẠN
# ==========================================
if __name__ == "__main__":
    sample_text = "I may bake a cake for my birthday. The talk will introduce reader about use of baking."
    print("Văn bản gốc:\n", sample_text)
    print("-" * 50)
    
    res = extract_verb_phrases(sample_text)
    print("Kết quả trích xuất cụm động từ:")
    print(res)
    print("-" * 50)
    print("Mong muốn: ['may bake', 'will introduce']")
