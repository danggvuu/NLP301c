"""Bài 06 — vector và metric, không cần sklearn."""


def cosine_similarity(first: dict[str, float], second: dict[str, float]) -> float:
    raise NotImplementedError


def tfidf_vector(document: list[str], corpus: list[list[str]]) -> dict[str, float]:
    raise NotImplementedError


def bigram_probability(previous: str, current: str, tokens: list[str]) -> float:
    raise NotImplementedError


def laplace_bigram_probability(previous: str, current: str, tokens: list[str]) -> float:
    raise NotImplementedError


def perplexity(probabilities: list[float]) -> float:
    raise NotImplementedError


def precision_recall_f1(tp: int, fp: int, fn: int) -> tuple[float, float, float]:
    raise NotImplementedError
