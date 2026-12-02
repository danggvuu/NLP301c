"""Bài 01 — tự làm, chưa xem solution.py."""

from __future__ import annotations

from pathlib import Path
from collections import Counter
import re


def double_vowels(text: str) -> str:
    """Mỗi nguyên âm thành nguyên âm + 'l' + nguyên âm."""
    text=re.sub(r"([aeiouyAEIOU])", r"\1l\1", text)
    return text

def word_frequency(text: str) -> dict[str, int]:
    """Đếm từ, không phân biệt hoa thường, bỏ dấu câu."""
    words=re.findall(r'\b[a-zA-Z0-9]+\b',text.lower())
    return dict(Counter(words))



def file_statistics(path: str | Path) -> dict[str, int]:
    """Trả về words, characters, sentences của file."""
    


def convert_to_lowercase(input_file: str | Path, output_file: str | Path) -> bool:
    """Đọc file UTF-8, lowercase, ghi file đích; False nếu file nguồn thiếu."""

def reverse_words(sentence: str) -> str:
    """Đảo toàn bộ thứ tự từ trong câu."""


def edge_letters(words: str | list[str]) -> list[str]:
    """Từ dài >= 4 -> hai ký tự đầu + hai ký tự cuối; từ ngắn giữ nguyên."""
def percent(word: str, text: str) -> float:
    """Tỷ lệ phần trăm số token bằng word trên tổng số token."""