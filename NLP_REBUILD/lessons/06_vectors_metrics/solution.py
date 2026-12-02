"""Đáp án tham khảo Bài 06."""

from collections import Counter
from math import log, sqrt, exp


def cosine_similarity(first: dict[str, float], second: dict[str, float]) -> float:
    keys = set(first) | set(second)
    dot = sum(first.get(key, 0.0) * second.get(key, 0.0) for key in keys)
    norm_first = sqrt(sum(value * value for value in first.values()))
    norm_second = sqrt(sum(value * value for value in second.values()))
    if norm_first == 0 or norm_second == 0:
        return 0.0
    return dot / (norm_first * norm_second)


def tfidf_vector(document: list[str], corpus: list[list[str]]) -> dict[str, float]:
    document = [token.lower() for token in document]
    normalized_corpus = [{token.lower() for token in item} for item in corpus]
    counts = Counter(document)
    total = len(document) or 1
    result = {}
    for term, count in counts.items():
        document_frequency = sum(term in item for item in normalized_corpus)
        idf = log(len(corpus) / document_frequency) if document_frequency else 0.0
        result[term] = count / total * idf
    return result


def bigram_probability(previous: str, current: str, tokens: list[str]) -> float:
    bigrams = list(zip(tokens, tokens[1:]))
    denominator = sum(first == previous for first, _ in bigrams)
    numerator = sum(first == previous and second == current for first, second in bigrams)
    return numerator / denominator if denominator else 0.0


def laplace_bigram_probability(previous: str, current: str, tokens: list[str]) -> float:
    bigrams = list(zip(tokens, tokens[1:]))
    vocabulary = set(tokens)
    denominator = sum(first == previous for first, _ in bigrams)
    numerator = sum(first == previous and second == current for first, second in bigrams)
    return (numerator + 1) / (denominator + len(vocabulary))


def perplexity(probabilities: list[float]) -> float:
    if not probabilities or any(value <= 0 for value in probabilities):
        raise ValueError("probabilities must be positive and non-empty")
    return exp(-sum(log(value) for value in probabilities) / len(probabilities))


def precision_recall_f1(tp: int, fp: int, fn: int) -> tuple[float, float, float]:
    precision = tp / (tp + fp) if tp + fp else 0.0
    recall = tp / (tp + fn) if tp + fn else 0.0
    f1 = 2 * precision * recall / (precision + recall) if precision + recall else 0.0
    return precision, recall, f1
