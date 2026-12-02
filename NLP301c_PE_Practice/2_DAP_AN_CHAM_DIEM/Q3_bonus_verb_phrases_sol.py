"""
ĐÁP ÁN CHUẨN 10/10 - CÂU PHỤ (BONUS)
=====================================
Hàm extract_verb_phrases(text)
Trích xuất các cụm động từ (modal verb + main verb) bằng spaCy hoặc NLTK.
"""


def extract_verb_phrases(text: str) -> list[str]:
    """
    Trích xuất cụm động từ bằng spaCy dependency parsing.
    """
    try:
        import spacy
        nlp = spacy.load("en_core_web_sm")
        doc = nlp(text)
        vps = []
        for token in doc:
            if token.dep_ in ("aux", "auxpass"):
                vps.append(f"{token.text} {token.head.text}")
        return vps
    except Exception:
        # Fallback bằng NLTK nếu không có spacy
        try:
            import nltk
            tokens = nltk.word_tokenize(text)
            tagged = nltk.pos_tag(tokens)
            vps = []
            for i in range(len(tagged) - 1):
                w1, t1 = tagged[i]
                w2, t2 = tagged[i+1]
                if t1 == "MD" and t2.startswith("VB"):
                    vps.append(f"{w1} {w2}")
            return vps
        except Exception as e:
            print("Lỗi thiếu mô hình/thư viện:", e)
            return []


# ==========================================
# KIỂM THỬ ĐÁP ÁN
# ==========================================
if __name__ == "__main__":
    sample_text = "I may bake a cake for my birthday. The talk will introduce reader about use of baking."
    print("Văn bản gốc:\n", sample_text)
    print("-" * 50)
    
    res = extract_verb_phrases(sample_text)
    print("Kết quả trích xuất cụm động từ:")
    print(res)
    print("Mong muốn: ['may bake', 'will introduce']")
