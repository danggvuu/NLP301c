"""Đáp án tham khảo Bài 02."""

from __future__ import annotations

import re


def split_punctuation_tokens(text: str) -> list[str]:
    return re.findall(r"\w+|[^\w\s]", text)


def sentence_tokenize(text: str) -> list[str]:
    return [part.strip() for part in re.split(r"(?<=[.!?])\s+", text.strip()) if part.strip()]


def extract_emails(text: str) -> list[str]:
    pattern = r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}"
    return re.findall(pattern, text)


def mask_phone_numbers(text: str) -> str:
    pattern = r"(?<!\d)(0\d{2})\d{4}(\d{3})(?!\d)"
    return re.sub(pattern, r"\1****\2", text)


def extract_hashtags(text: str) -> list[str]:
    result = []
    seen = set()
    for tag in re.findall(r"#\w+", text):
        tag = tag.lower()
        if tag not in seen:
            seen.add(tag)
            result.append(tag)
    return result


def extract_integers(text: str) -> list[int]:
    return [int(value) for value in re.findall(r"\b\d+\b", text)]
