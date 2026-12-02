"""Bài 04 — viết preprocessing có fallback offline."""


def wordpunct_tokens(text: str) -> list[str]:
    raise NotImplementedError


def remove_stopwords(tokens: list[str], stopwords: set[str]) -> list[str]:
    raise NotImplementedError


def stem_words(tokens: list[str]) -> list[str]:
    raise NotImplementedError


def make_ngrams(tokens: list[str], n: int) -> list[tuple[str, ...]]:
    raise NotImplementedError


def clean_tweet(text: str) -> list[str]:
    raise NotImplementedError
