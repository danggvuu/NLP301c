"""Bài 03 — đếm, lọc và kiểm tra chuỗi."""


def char_frequency(text: str) -> dict[str, int]:
    raise NotImplementedError


def word_frequency_sorted(text: str) -> dict[str, int]:
    raise NotImplementedError


def top_k_words(text: str, k: int) -> list[tuple[str, int]]:
    raise NotImplementedError


def filter_words_by_length(text: str, minimum: int, maximum: int) -> list[str]:
    raise NotImplementedError


def extract_palindromes(text: str) -> list[str]:
    raise NotImplementedError


def is_anagram(first: str, second: str) -> bool:
    raise NotImplementedError


def extract_mentions(text: str) -> list[str]:
    raise NotImplementedError


def extract_keywords(text: str) -> list[str]:
    raise NotImplementedError


def count_vowels_per_word(text: str) -> dict[str, int]:
    """Đếm a/e/i/o/u cho từng từ, giữ cách viết từ gốc."""
    raise NotImplementedError


def alphanumeric_frequency(text: str) -> dict[str, int]:
    """Đếm ký tự chữ/số lowercase, sắp key tăng dần."""
    raise NotImplementedError


def find_longest_word(text: str) -> str:
    """Bỏ punctuation; nếu hòa độ dài, lấy từ xuất hiện trước."""
    raise NotImplementedError


def is_question(sentence: str) -> bool:
    """True nếu câu kết thúc bằng dấu hỏi sau khi bỏ whitespace cuối."""
    raise NotImplementedError


def extract_unique_capitalized_words(text: str) -> list[str]:
    """Từ bắt đầu bằng chữ hoa, unique và giữ thứ tự."""
    raise NotImplementedError


def extract_positive_words(text: str) -> list[str]:
    """Lọc good/great/excellent/amazing/fantastic, unique, giữ thứ tự."""
    raise NotImplementedError


def has_repeated_question(text: str) -> bool:
    """True khi cùng một câu hỏi xuất hiện ít nhất hai lần."""
    raise NotImplementedError


def is_spam_tweet(text: str) -> bool:
    """True nếu từ nào đó lặp nhiều hơn 3 lần."""
    raise NotImplementedError


def count_syllables(word: str) -> int:
    """Ước lượng âm tiết theo nhóm nguyên âm a/e/i/o/u/y và e câm cuối."""
    raise NotImplementedError
