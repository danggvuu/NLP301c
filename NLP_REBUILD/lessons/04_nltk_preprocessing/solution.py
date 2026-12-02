"""Đáp án tham khảo Bài 04; NLTK là optional."""

import re


def wordpunct_tokens(text: str) -> list[str]:
    try:
        from nltk.tokenize import wordpunct_tokenize

        return wordpunct_tokenize(text)
    except Exception:
        return re.findall(r"\w+|[^\w\s]", text)


def remove_stopwords(tokens: list[str], stopwords: set[str]) -> list[str]:
    normalized = {word.casefold() for word in stopwords}
    return [token for token in tokens if token.casefold() not in normalized]


def stem_words(tokens: list[str]) -> list[str]:
    try:
        from nltk.stem import PorterStemmer

        stemmer = PorterStemmer()
        return [stemmer.stem(token) for token in tokens]
    except Exception:
        # Fallback nhỏ để bài vẫn chạy offline; không giả vờ là stemmer đầy đủ.
        result = []
        for token in tokens:
            word = token.lower()
            for suffix in ("ing", "ed", "es", "s"):
                if len(word) > len(suffix) + 2 and word.endswith(suffix):
                    word = word[: -len(suffix)]
                    break
            result.append(word)
        return result


def make_ngrams(tokens: list[str], n: int) -> list[tuple[str, ...]]:
    if n <= 0:
        raise ValueError("n must be positive")
    return [tuple(tokens[index : index + n]) for index in range(len(tokens) - n + 1)]


def clean_tweet(text: str) -> list[str]:
    text = re.sub(r"[^\w\s]", " ", text)
    return text.split()
