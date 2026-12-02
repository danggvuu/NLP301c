"""Đáp án tham khảo Bài 01."""

from __future__ import annotations

from collections import Counter
from pathlib import Path
import re


def double_vowels(text: str) -> str:
    return re.sub(r"([aeiouyAEIOU])", r"\1l\1", text)


def word_frequency(text: str) -> dict[str, int]:
    words = re.findall(r"\b[A-Za-z0-9]+\b", text.lower())
    return dict(Counter(words))


def file_statistics(path: str | Path) -> dict[str, int]:
    with open(path, encoding="utf-8") as file:
        text = file.read()
    return {
        "words": len(text.split()),
        "characters": len(text),
        "sentences": len(re.findall(r"[.!?]+", text)),
    }


def convert_to_lowercase(input_file: str | Path, output_file: str | Path) -> bool:
    try:
        with open(input_file, encoding="utf-8") as source:
            content = source.read()
        with open(output_file, "w", encoding="utf-8") as target:
            target.write(content.lower())
        return True
    except FileNotFoundError:
        return False


def reverse_words(sentence: str) -> str:
    return " ".join(sentence.split()[::-1])


def edge_letters(words: str | list[str]) -> list[str]:
    tokens = words.split() if isinstance(words, str) else words
    return [word[:2] + word[-2:] if len(word) >= 4 else word for word in tokens]


def percent(word: str, text: str) -> float:
    tokens = re.findall(r"\b[A-Za-z0-9]+\b", text.casefold())
    if not tokens:
        return 0.0
    return tokens.count(word.casefold()) / len(tokens) * 100
