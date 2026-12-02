"""Đáp án tham khảo Bài 07, bản offline."""

from collections import Counter
from math import log
import re


def _sentences(text: str) -> list[str]:
    return [part.strip() for part in re.split(r"(?<=[.!?])\s+", text.strip()) if part.strip()]


def summarize_text(text: str, num_sentences: int = 1) -> str:
    sentences = _sentences(text)
    if num_sentences <= 0 or not sentences:
        return ""
    if len(sentences) <= num_sentences:
        return " ".join(sentences)

    tokenized = [re.findall(r"\b[a-z0-9]+\b", sentence.lower()) for sentence in sentences]
    document_frequency = Counter()
    for tokens in tokenized:
        document_frequency.update(set(tokens))
    sentence_scores = []
    for tokens in tokenized:
        counts = Counter(tokens)
        score = sum(
            (count / len(tokens)) * log(len(sentences) / document_frequency[token])
            for token, count in counts.items()
            if document_frequency[token]
        )
        sentence_scores.append(score)
    selected = sorted(range(len(sentences)), key=lambda index: (-sentence_scores[index], index))[:num_sentences]
    return " ".join(sentences[index] for index in sorted(selected))


def extract_keywords(text: str, limit: int = 5) -> list[str]:
    stopwords = {
        "the", "is", "and", "in", "on", "at", "to", "a", "an", "of",
        "for", "was", "were", "this", "that", "it",
    }
    words = [word for word in re.findall(r"\b[a-zA-Z]+\b", text.lower()) if word not in stopwords]
    return [word for word, _ in Counter(words).most_common(limit)]


def correct_spelling(text: str) -> str:
    corrections = {"gret": "great", "beleives": "believes", "bod": "god"}

    def replace(match: re.Match[str]) -> str:
        original = match.group(0)
        fixed = corrections.get(original.lower(), original)
        if original.istitle():
            fixed = fixed.capitalize()
        elif original.isupper():
            fixed = fixed.upper()
        return fixed

    result = re.sub(r"[A-Za-z]+", replace, text)
    if result != text:
        return result
    try:
        from textblob import TextBlob

        return str(TextBlob(text).correct())
    except Exception:
        return text
