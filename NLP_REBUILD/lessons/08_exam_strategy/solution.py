"""Đáp án tham khảo Bài 08."""

from collections import Counter
import re


def extract_unique_hashtags(text: str) -> list[str]:
    result, seen = [], set()
    for tag in re.findall(r"#\w+", text):
        tag = tag.lower()
        if tag not in seen:
            seen.add(tag)
            result.append(tag)
    return result


def extract_palindromes(text: str) -> list[str]:
    words = re.findall(r"\b[A-Za-z]+\b", text)
    return [
        word for word in words
        if len(word) >= 2 and word.lower() == word.lower()[::-1]
    ]


def generate_acronym(phrase: str) -> str:
    return "".join(word[0].upper() for word in phrase.split() if word[0].isupper())


def words_frequency_at_least_k(text: str, k: int) -> dict[str, int]:
    words = re.findall(r"\b[A-Za-z0-9]+\b", text.lower())
    counts = Counter(words)
    return dict(sorted((word, count) for word, count in counts.items() if count >= k))
