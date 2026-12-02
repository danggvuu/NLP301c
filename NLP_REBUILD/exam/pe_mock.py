"""PE mock theo đúng khung 2 + 2 + 3 + 3 = 10 điểm."""

from pathlib import Path
import importlib.util


ROOT = Path(__file__).resolve().parents[1]


def _load(relative_path: str):
    path = ROOT / relative_path
    spec = importlib.util.spec_from_file_location(path.stem, path)
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


regex = _load("lessons/02_regex_tokenization/solution.py")
rules = _load("lessons/03_frequency_rules/solution.py")


def question_1(text: str) -> list[str]:
    """2 điểm — email hợp lệ, giữ thứ tự."""
    return regex.extract_emails(text)


def question_2(text: str) -> str:
    """2 điểm — che số điện thoại 10 số."""
    return regex.mask_phone_numbers(text)


def question_3(text: str, k: int) -> dict[str, int]:
    """3 điểm — tần suất từ >= k, sắp A–Z."""
    counts = rules.word_frequency_sorted(text)
    return {word: count for word, count in counts.items() if count >= k}


def question_4(text: str) -> list[str]:
    """3 điểm — keyword, bỏ stopword, giữ thứ tự."""
    return rules.extract_keywords(text)


PUBLIC_TESTS = [
    (
        "Q1 (2đ)",
        question_1("Mail a@fpt.com, bad@x, b@example.org."),
        ["a@fpt.com", "b@example.org"],
    ),
    (
        "Q2 (2đ)",
        question_2("Call 0987654321 or 0123456789."),
        "Call 098****321 or 012****789.",
    ),
    (
        "Q3 (3đ)",
        question_3("Apple banana apple orange apple BANANA", 2),
        {"apple": 3, "banana": 2},
    ),
    (
        "Q4 (3đ)",
        question_4("AI is transforming the world and creating technology"),
        ["ai", "transforming", "world", "creating", "technology"],
    ),
]


def grade() -> tuple[int, list[str]]:
    """Chấm public tests; dùng để kiểm tra bộ đề chứ không thay chấm hidden test."""
    passed = 0
    report = []
    for label, actual, expected in PUBLIC_TESTS:
        if actual == expected:
            passed += 1
            report.append(f"{label}: PASS")
        else:
            report.append(f"{label}: FAIL | expected={expected!r}, got={actual!r}")
    return passed, report


if __name__ == "__main__":
    passed, report = grade()
    print("PE MOCK — 60 phút — 10 điểm")
    print("Cấu trúc: Q1 2đ + Q2 2đ + Q3 3đ + Q4 3đ")
    print("\n".join(report))
    print(f"Public score: {passed}/4 checks")
