"""Đáp án tham khảo Bài 05; spaCy được dùng nếu có model."""

import re


def extract_capitalized_words(text: str) -> list[str]:
    return re.findall(r"\b[A-Z][a-zA-Z]*\b", text)


def extract_unique_capitalized_words(text: str) -> list[str]:
    return list(dict.fromkeys(extract_capitalized_words(text)))


def extract_modal_phrases(text: str) -> list[str]:
    pattern = r"\b(?:can|could|may|might|must|shall|should|will|would)\s+[A-Za-z]+\b"
    return re.findall(pattern, text, flags=re.IGNORECASE)


def extract_pronouns(text: str) -> list[str]:
    pronouns = {
        "i", "me", "my", "mine", "you", "your", "he", "him", "his",
        "she", "her", "hers", "it", "we", "us", "our", "they", "them",
        "their", "this", "that", "these", "those",
    }
    words = re.findall(r"\b[A-Za-z]+\b", text)
    return [word for word in words if word.lower() in pronouns]


def simple_named_entities(text: str) -> list[tuple[str, str]]:
    """Fallback deterministic: từ viết hoa được xem như tên riêng."""
    return [(word, "PROPN") for word in extract_capitalized_words(text)]


def spacy_entities(text: str) -> list[tuple[str, str]]:
    try:
        import spacy

        nlp = spacy.load("en_core_web_sm")
        doc = nlp(text)
        return [(entity.text, entity.label_) for entity in doc.ents]
    except Exception:
        return simple_named_entities(text)
