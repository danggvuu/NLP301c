"""Sáu form PE, lấy các họ câu hỏi từ bộ đề được gom trong thư mục gốc."""

from dataclasses import dataclass
import importlib.util
from pathlib import Path
import random
import re
from collections import Counter


ROOT = Path(__file__).resolve().parents[1]


def _load(relative_path: str):
    path = ROOT / relative_path
    spec = importlib.util.spec_from_file_location(path.stem, path)
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


FOUNDATIONS = _load("lessons/01_foundations/assignment.py")
REGEX = _load("lessons/02_regex_tokenization/assignment.py")
RULES = _load("lessons/03_frequency_rules/assignment.py")
PE_CORE = _load("lessons/08_exam_strategy/assignment.py")


@dataclass(frozen=True)
class PEQuestion:
    title: str
    instruction: str
    points: int
    run: object
    expected: object


VARIANTS = {
    1: [
        PEQuestion("Hashtag unique", "Lowercase, bỏ trùng, giữ thứ tự.", 2, lambda: PE_CORE.extract_unique_hashtags("#AI and #nlp are future of #AI!"), ["#ai", "#nlp"]),
        PEQuestion("Palindrome", "Bỏ punctuation, không phân biệt hoa/thường, giữ dạng gốc.", 2, lambda: PE_CORE.extract_palindromes("Madam, did you see the racecar and kayak?"), ["Madam", "did", "racecar", "kayak"]),
        PEQuestion("Acronym", "Lấy chữ đầu của từ bắt đầu bằng chữ hoa.", 3, lambda: PE_CORE.generate_acronym("Central Processing Unit"), "CPU"),
        PEQuestion("Frequency >= K", "Đếm từ lowercase, bỏ punctuation, lọc >= K, sort A-Z.", 3, lambda: PE_CORE.words_frequency_at_least_k("apple banana apple orange apple banana", 2), {"apple": 3, "banana": 2}),
    ],
    2: [
        PEQuestion("Character frequency", "Đếm ký tự a-z, lowercase, sort A-Z.", 2, lambda: RULES.char_frequency("Hello World!"), {"d": 1, "e": 1, "h": 1, "l": 3, "o": 2, "r": 1, "w": 1}),
        PEQuestion("Phone mask", "Che 4 chữ số giữa của số 10 chữ số bắt đầu bằng 0.", 2, lambda: REGEX.mask_phone_numbers("Call 0987654321 or 0123456789."), "Call 098****321 or 012****789."),
        PEQuestion("Length range", "Unique lowercase words có độ dài trong [4, 5], giữ thứ tự.", 3, lambda: RULES.filter_words_by_length("The quick brown fox jumps over the lazy dog", 4, 5), ["quick", "brown", "jumps", "over", "lazy"]),
        PEQuestion("Vowels per word", "Đếm a/e/i/o/u cho từng từ; key giữ dạng gốc.", 3, lambda: RULES.count_vowels_per_word("Natural language processing"), {"Natural": 3, "language": 4, "processing": 3}),
    ],
    3: [
        PEQuestion("Word frequency", "Lowercase, bỏ dấu câu, trả dict sort A-Z.", 2, lambda: RULES.word_frequency_sorted("AI is the future, and AI is here."), {"ai": 2, "and": 1, "future": 1, "here": 1, "is": 2, "the": 1}),
        PEQuestion("Capitalized words", "Trích từ bắt đầu bằng chữ hoa, unique, giữ thứ tự.", 2, lambda: RULES.extract_unique_capitalized_words("John and Mary visited London and Paris last May."), ["John", "Mary", "London", "Paris", "May"]),
        PEQuestion("Question check", "True nếu câu kết thúc bằng dấu hỏi sau khi strip.", 3, lambda: RULES.is_question("What time is it?  "), True),
        PEQuestion("Minimum word length", "Unique lowercase words dài ít nhất 4, giữ thứ tự.", 3, lambda: RULES.filter_words_by_length("Big data and machine learning are important", 4, 100), ["data", "machine", "learning", "important"]),
    ],
    4: [
        PEQuestion("Extract integers", "Trích số nguyên theo thứ tự xuất hiện.", 2, lambda: REGEX.extract_integers("Order 3 items for 45 dollars and 12 cents."), [3, 45, 12]),
        PEQuestion("Longest word", "Bỏ punctuation; nếu hòa thì lấy từ xuất hiện đầu.", 2, lambda: RULES.find_longest_word("Natural Language Processing is fascinating."), "fascinating"),
        PEQuestion("Anagram", "Bỏ whitespace/punctuation và không phân biệt hoa thường.", 3, lambda: RULES.is_anagram("Listen!", "Silent"), True),
        PEQuestion("Alphanumeric frequency", "Đếm ký tự chữ/số lowercase, sort A-Z.", 3, lambda: RULES.alphanumeric_frequency("Data Science 101!"), {"0": 1, "1": 2, "a": 2, "c": 2, "d": 1, "e": 2, "i": 1, "n": 1, "s": 1, "t": 1}),
    ],
    5: [
        PEQuestion("Email extraction", "Trích email hợp lệ theo thứ tự xuất hiện.", 2, lambda: REGEX.extract_emails("Contact support@fpt.com or admin@khoahoc.org."), ["support@fpt.com", "admin@khoahoc.org"]),
        PEQuestion("Positive words", "Lọc positive lexicon, lowercase, unique, giữ thứ tự.", 2, lambda: RULES.extract_positive_words("Amazing movie, excellent acting. Amazing!"), ["amazing", "excellent"]),
        PEQuestion("Title words", "Trích từ viết hoa, giữ nguyên chính tả.", 3, lambda: RULES.extract_unique_capitalized_words("Apple announces new AI System in California"), ["Apple", "AI", "System", "California"]),
        PEQuestion("Repeated question", "Câu hỏi không phân biệt hoa thường; true nếu lặp >= 2.", 3, lambda: RULES.has_repeated_question("Where is the library? What time? where IS the library?"), True),
    ],
    6: [
        PEQuestion("Review frequency", "Đếm từ lowercase, bỏ punctuation, sort A-Z.", 2, lambda: RULES.word_frequency_sorted("This phone is great! This phone is fast."), {"fast": 1, "great": 1, "is": 2, "phone": 2, "this": 2}),
        PEQuestion("Mentions", "Trích username sau @, bỏ @, unique, giữ thứ tự.", 2, lambda: RULES.extract_mentions("Thanks @alice. Ask @bob and @alice."), ["alice", "bob"]),
        PEQuestion("Spam tweet", "Spam nếu từ nào đó xuất hiện > 3 lần.", 3, lambda: RULES.is_spam_tweet("Buy now buy now buy now buy now"), True),
        PEQuestion("Keywords", "Lowercase, bỏ stopwords đã cho, giữ thứ tự.", 3, lambda: RULES.extract_keywords("AI is transforming the world and creating opportunities in technology"), ["ai", "transforming", "world", "creating", "opportunities", "technology"]),
    ],
}


def generated_cases(variant: int, seed: int) -> dict[int, list[tuple[str, object, object]]]:
    """Sinh input mới theo skill PE để không học thuộc một output mẫu."""
    rng = random.Random(seed + variant * 1009)
    generated = {}

    if variant == 1:
        tags = ["#AI", "#Nlp", "#ai", "#CODE", "#code"]
        rng.shuffle(tags)
        tag_text = "! ".join(tags)
        expected_tags = list(dict.fromkeys(tag.lower() for tag in tags))
        generated[0] = [("biến thể hashtag", lambda: PE_CORE.extract_unique_hashtags(tag_text), expected_tags)]

        words = [rng.choice(["Level", "RADAR", "civic", "python", "Madam"]) for _ in range(8)]
        palindrome_text = " ".join(words)
        expected_palindromes = [word for word in words if len(word) >= 2 and word.lower() == word.lower()[::-1]]
        generated[1] = [("biến thể palindrome", lambda: PE_CORE.extract_palindromes(palindrome_text), expected_palindromes)]

        phrase = "Central processing Unit natural Language"
        expected_acronym = "".join(word[0].upper() for word in phrase.split() if word[0].isupper())
        generated[2] = [("biến thể acronym", lambda: PE_CORE.generate_acronym(phrase), expected_acronym)]

        tokens = [rng.choice(["apple", "banana", "orange", "pear"]).capitalize() for _ in range(20)]
        threshold = rng.choice([2, 3, 4])
        counts = Counter(token.lower() for token in tokens)
        expected_counts = dict(sorted((word, count) for word, count in counts.items() if count >= threshold))
        generated[3] = [("biến thể frequency threshold", lambda: PE_CORE.words_frequency_at_least_k(" ".join(tokens), threshold), expected_counts)]

    elif variant == 2:
        raw = "".join(rng.choice("NLP2026! abcXYZ") for _ in range(30))
        expected_chars = dict(sorted(Counter(char.lower() for char in raw if char.isascii() and char.isalpha()).items()))
        generated[0] = [("ký tự input mới", lambda: RULES.char_frequency(raw), expected_chars)]

        first = "0" + "".join(str(rng.randrange(10)) for _ in range(9))
        second = "0" + "".join(str(rng.randrange(10)) for _ in range(9))
        phone_text = f"A {first}, B {second}!"
        expected_phone = f"A {first[:3]}****{first[-3:]}, B {second[:3]}****{second[-3:]}!"
        generated[1] = [("số điện thoại khác", lambda: REGEX.mask_phone_numbers(phone_text), expected_phone)]

        pool = ["AI", "data", "nlp", "model", "code", "exam", "theory"]
        tokens = [rng.choice(pool) for _ in range(18)]
        lo, hi = 3, 5
        expected_words = list(dict.fromkeys(token.lower() for token in tokens if lo <= len(token) <= hi))
        generated[2] = [("length range mới", lambda: RULES.filter_words_by_length(" ".join(tokens), lo, hi), expected_words)]

        generated[3] = [("vowels input khác", lambda: RULES.count_vowels_per_word("Education NLP algorithm"), {"Education": 5, "NLP": 0, "algorithm": 3})]

    elif variant == 3:
        tokens = [rng.choice(["AI", "is", "NLP", "fun", "data", "FUN"]) for _ in range(24)]
        expected_freq = dict(sorted(Counter(token.lower() for token in tokens).items()))
        generated[0] = [("word frequency input mới", lambda: RULES.word_frequency_sorted(" ".join(tokens)), expected_freq)]
        generated[1] = [("capitalized duplicates", lambda: RULES.extract_unique_capitalized_words("Alice met Bob. Alice visited Paris."), ["Alice", "Bob", "Paris"])]
        generated[2] = [("question boundary", lambda: [RULES.is_question("Really?  "), RULES.is_question("Really? no")], [True, False])]
        generated[3] = [("minimum length boundary", lambda: RULES.filter_words_by_length("cat cats data DATA", 4, 20), ["cats", "data"])]

    elif variant == 4:
        numbers = [rng.randrange(0, 1000) for _ in range(8)]
        number_text = "; ".join(f"order {number}" for number in numbers)
        generated[0] = [("integers input mới", lambda: REGEX.extract_integers(number_text), numbers)]
        generated[1] = [("longest tie keeps first", lambda: RULES.find_longest_word("alpha bravo!"), "alpha")]
        generated[2] = [("anagram punctuation", lambda: RULES.is_anagram("A decimal point", "I'm a dot in place"), True)]
        raw = "".join(rng.choice("ABcd019 !") for _ in range(25))
        expected_alnum = dict(sorted(Counter(char.lower() for char in raw if char.isascii() and char.isalnum()).items()))
        generated[3] = [("alphanumeric input mới", lambda: RULES.alphanumeric_frequency(raw), expected_alnum)]

    elif variant == 5:
        local = [f"student{rng.randrange(100)}", f"team{rng.randrange(100)}"]
        email_text = f"{local[0]}@fpt.edu.vn, invalid@x, {local[1]}@example.org"
        expected_emails = [f"{local[0]}@fpt.edu.vn", f"{local[1]}@example.org"]
        generated[0] = [("email input mới", lambda: REGEX.extract_emails(email_text), expected_emails)]
        generated[1] = [("positive duplicate", lambda: RULES.extract_positive_words("Good good, fantastic! Good"), ["good", "fantastic"])]
        generated[2] = [("title capitalization", lambda: RULES.extract_unique_capitalized_words("NASA launched a New Mission"), ["NASA", "New", "Mission"])]
        generated[3] = [("question normalization", lambda: RULES.has_repeated_question("How ARE you? how are YOU?"), True)]

    elif variant == 6:
        tokens = [rng.choice(["Phone", "is", "fast", "great", "reliable"]) for _ in range(20)]
        expected_freq = dict(sorted(Counter(token.lower() for token in tokens).items()))
        generated[0] = [("review frequency input mới", lambda: RULES.word_frequency_sorted(" ".join(tokens)), expected_freq)]
        generated[1] = [("mention duplicates", lambda: RULES.extract_mentions("@one @two @one @three"), ["one", "two", "three"])]
        generated[2] = [("spam strict threshold", lambda: [RULES.is_spam_tweet("buy buy buy"), RULES.is_spam_tweet("buy buy buy buy")], [False, True])]
        generated[3] = [("stopword boundary", lambda: RULES.extract_keywords("AI is in NLP and data"), ["ai", "nlp", "data"])]

    return generated


def grade(variant: int, seed: int = 301) -> tuple[int, list[str]]:
    score = 0
    report = []
    extras = generated_cases(variant, seed)
    for index, question in enumerate(VARIANTS[variant]):
        checks = [(question.title, question.run, question.expected)] + extras.get(index, [])
        all_passed = True
        for label, run, expected in checks:
            try:
                actual = run()
                if actual == expected:
                    report.append(f"PASS {label}")
                else:
                    all_passed = False
                    report.append(f"FAIL {label}: expected={expected!r}, actual={actual!r}")
            except NotImplementedError:
                all_passed = False
                report.append(f"TODO {label}: chưa code hàm")
            except Exception as error:
                all_passed = False
                report.append(f"ERROR {label}: {type(error).__name__}: {error}")
        if all_passed:
            score += question.points
            report.append(f"  Đạt {question.points}/{question.points} điểm")
        else:
            report.append(f"  Đạt 0/{question.points} điểm — xem từng test phía trên")
    return score, report
