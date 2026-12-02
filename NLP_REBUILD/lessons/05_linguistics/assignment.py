"""Bài 05 — linguistic features, có thể làm trước bằng regex."""


def extract_capitalized_words(text: str) -> list[str]:
    raise NotImplementedError


def extract_unique_capitalized_words(text: str) -> list[str]:
    """Trích từ viết hoa, bỏ trùng nhưng giữ thứ tự."""
    raise NotImplementedError


def extract_modal_phrases(text: str) -> list[str]:
    raise NotImplementedError


def extract_pronouns(text: str) -> list[str]:
    raise NotImplementedError


def simple_named_entities(text: str) -> list[tuple[str, str]]:
    raise NotImplementedError
