"""Đáp án tham khảo Bài 03."""

from collections import Counter
import re


def char_frequency(text: str) -> dict[str, int]:
    chars = re.findall(r"[A-Za-z]", text.lower())
    return dict(sorted(Counter(chars).items()))


def word_frequency_sorted(text: str) -> dict[str, int]:
    words = re.findall(r"\b[A-Za-z0-9]+\b", text.lower())
    return dict(sorted(Counter(words).items()))


def top_k_words(text: str, k: int) -> list[tuple[str, int]]:
    words = re.findall(r"\b[A-Za-z0-9]+\b", text.lower())
    return Counter(words).most_common(k)


def filter_words_by_length(text: str, minimum: int, maximum: int) -> list[str]:
    words = re.findall(r"\b[A-Za-z0-9]+\b", text)
    result = []
    seen = set()
    for word in words:
        normalized = word.lower()
        if minimum <= len(word) <= maximum and normalized not in seen:
            seen.add(normalized)
            result.append(normalized)
    return result


def extract_palindromes(text: str) -> list[str]:
    words = re.findall(r"\b[A-Za-z]+\b", text)
    return [word for word in words if len(word) >= 2 and word.casefold() == word.casefold()[::-1]]


def is_anagram(first: str, second: str) -> bool:
    clean = lambda value: re.findall(r"[A-Za-z0-9]", value.lower())
    return Counter(clean(first)) == Counter(clean(second))


def extract_mentions(text: str) -> list[str]:
    result = []
    seen = set()
    for username in re.findall(r"@([A-Za-z0-9_]+)", text):
        if username not in seen:
            seen.add(username)
            result.append(username)
    return result


def extract_keywords(text: str) -> list[str]:
    stopwords = {"the", "is", "and", "in", "on", "at", "to", "a", "an"}
    words = re.findall(r"\b[A-Za-z0-9]+\b", text.lower())
    return [word for word in words if word not in stopwords]


def count_vowels_per_word(text: str) -> dict[str, int]:
    words = re.findall(r"\b[A-Za-z]+\b", text)
    return {word: sum(char.lower() in "aeiou" for char in word) for word in words}


def alphanumeric_frequency(text: str) -> dict[str, int]:
    chars = re.findall(r"[A-Za-z0-9]", text.lower())
    return dict(sorted(Counter(chars).items()))


def find_longest_word(text: str) -> str:
    words = re.findall(r"\b[A-Za-z0-9]+\b", text)
    return max(words, key=len, default="")


def is_question(sentence: str) -> bool:
    return sentence.strip().endswith("?")


def extract_unique_capitalized_words(text: str) -> list[str]:
    words = re.findall(r"\b[A-Z][a-zA-Z]*\b", text)
    return list(dict.fromkeys(words))


def extract_positive_words(text: str) -> list[str]:
    positive = {"good", "great", "excellent", "amazing", "fantastic"}
    words = re.findall(r"\b[A-Za-z]+\b", text.lower())
    return list(dict.fromkeys(word for word in words if word in positive))


def has_repeated_question(text: str) -> bool:
    questions = re.findall(r"([^?]+\?)", text)
    normalized = [" ".join(question.lower().split()) for question in questions]
    return any(count > 1 for count in Counter(normalized).values())


def is_spam_tweet(text: str) -> bool:
    words = re.findall(r"\b[A-Za-z0-9]+\b", text.lower())
    return any(count > 3 for count in Counter(words).values())


def count_syllables(word: str) -> int:
    value = re.sub(r"[^a-z]", "", word.lower())
    if not value:
        return 0
    if value.endswith("e") and not value.endswith("le") and len(value) > 2:
        value = value[:-1]
    groups = re.findall(r"[aeiouy]+", value)
    return max(1, len(groups))
