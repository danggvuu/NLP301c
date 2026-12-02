"""Chấm assignment của người học theo buổi: python3 check_assignment.py 1"""

from __future__ import annotations

import importlib.util
import sys
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parent
LESSONS = {
    "1": ("01_foundations", [
        ("double vowels", lambda m: m.double_vowels("easy"), "elealasyly"),
        ("word frequency", lambda m: m.word_frequency("AI, fun! AI"), {"ai": 2, "fun": 1}),
        ("file statistics", lambda m: _test_file_statistics(m), {"words": 4, "characters": 28, "sentences": 2}),
        ("reverse words", lambda m: m.reverse_words("NLP is fun"), "fun is NLP"),
        ("edge letters", lambda m: m.edge_letters("Our programs and activities"), ["Our", "prms", "and", "aces"]),
        ("percent", lambda m: m.percent("nlp", "NLP is fun NLP"), 50.0),
        ("file lowercase", lambda m: _test_lowercase_file(m), True),
    ]),
    "2": ("02_regex_tokenization", [
        ("punctuation tokens", lambda m: m.split_punctuation_tokens("can't."), ["can", "'", "t", "."]),
        ("sentence tokenize", lambda m: m.sentence_tokenize("Hi. Bye?"), ["Hi.", "Bye?"]),
        ("emails", lambda m: m.extract_emails("a@x.com bad@x b@y.org"), ["a@x.com", "b@y.org"]),
        ("phone mask", lambda m: m.mask_phone_numbers("Call 0987654321"), "Call 098****321"),
        ("unique hashtags", lambda m: m.extract_hashtags("#AI #nlp #AI"), ["#ai", "#nlp"]),
        ("integers", lambda m: m.extract_integers("A 3, B 45"), [3, 45]),
    ]),
    "3": ("03_frequency_rules", [
        ("character frequency", lambda m: m.char_frequency("Hello!"), {"e": 1, "h": 1, "l": 2, "o": 1}),
        ("sorted word frequency", lambda m: m.word_frequency_sorted("AI is here, AI!"), {"ai": 2, "here": 1, "is": 1}),
        ("top k", lambda m: m.top_k_words("a b a c a b", 2), [("a", 3), ("b", 2)]),
        ("length filter", lambda m: m.filter_words_by_length("The quick THE fox", 3, 5), ["the", "quick", "fox"]),
        ("palindromes", lambda m: m.extract_palindromes("Madam, racecar kayak!"), ["Madam", "racecar", "kayak"]),
        ("anagram", lambda m: m.is_anagram("Dormitory", "dirty room!"), True),
        ("mentions", lambda m: m.extract_mentions("@alice @bob @alice"), ["alice", "bob"]),
        ("keywords", lambda m: m.extract_keywords("AI is changing the world"), ["ai", "changing", "world"]),
        ("vowels per word", lambda m: m.count_vowels_per_word("Natural language"), {"Natural": 3, "language": 4}),
        ("alphanumeric characters", lambda m: m.alphanumeric_frequency("A1! a"), {"1": 1, "a": 2}),
        ("longest word", lambda m: m.find_longest_word("NLP is fascinating!"), "fascinating"),
        ("question ending", lambda m: m.is_question("What time is it?  "), True),
        ("unique capitalized", lambda m: m.extract_unique_capitalized_words("John met John in Paris"), ["John", "Paris"]),
        ("positive words", lambda m: m.extract_positive_words("Great! Amazing, great."), ["great", "amazing"]),
        ("repeated question", lambda m: m.has_repeated_question("Where now? where now?"), True),
        ("spam threshold", lambda m: m.is_spam_tweet("Buy now buy now buy now buy now"), True),
        ("syllable estimate", lambda m: m.count_syllables("programming"), 3),
    ]),
    "4": ("04_nltk_preprocessing", [
        ("wordpunct tokens", lambda m: m.wordpunct_tokens("can't."), ["can", "'", "t", "."]),
        ("remove stopwords", lambda m: m.remove_stopwords(["This", "is", "NLP"], {"is"}), ["This", "NLP"]),
        ("ngrams", lambda m: m.make_ngrams(["a", "b", "c"], 2), [("a", "b"), ("b", "c")]),
        ("tweet", lambda m: m.clean_tweet("Hi #NLP @AI!"), ["Hi", "NLP", "AI"]),
        ("stemming shape", lambda m: len(m.stem_words(["running", "runs"])), 2),
    ]),
    "5": ("05_linguistics", [
        ("capitalized words", lambda m: m.extract_capitalized_words("John visited Paris."), ["John", "Paris"]),
        ("unique capitalized", lambda m: m.extract_unique_capitalized_words("John met John in Paris"), ["John", "Paris"]),
        ("modal phrases", lambda m: m.extract_modal_phrases("I may bake. They will introduce."), ["may bake", "will introduce"]),
        ("pronouns", lambda m: m.extract_pronouns("He told her that they won."), ["He", "her", "that", "they"]),
        ("simple entities", lambda m: m.simple_named_entities("John visited London."), [("John", "PROPN"), ("London", "PROPN")]),
    ]),
    "6": ("06_vectors_metrics", [
        ("cosine", lambda m: round(m.cosine_similarity({"a": 1, "b": 1}, {"a": 1, "b": 1}), 6), 1.0),
        ("TF-IDF type", lambda m: isinstance(m.tfidf_vector(["a", "a"], [["a"], ["b"]]), dict), True),
        ("bigram MLE", lambda m: m.bigram_probability("a", "b", ["a", "b", "a", "c"]), 0.5),
        ("Laplace positive", lambda m: m.laplace_bigram_probability("a", "z", ["a", "b"] ) > 0, True),
        ("perplexity", lambda m: m.perplexity([0.25, 0.25]), 4.0),
        ("F1", lambda m: tuple(round(x, 6) for x in m.precision_recall_f1(2, 1, 2)), (round(2/3, 6), 0.5, round(4/7, 6))),
    ]),
    "7": ("07_applications", [
        ("extractive summary", lambda m: m.summarize_text("This is a sample document. It is about summarization. We can use various techniques for summarization."), "We can use various techniques for summarization."),
        ("keywords", lambda m: m.extract_keywords("AI is changing the world", 3), ["ai", "changing", "world"]),
        ("spelling", lambda m: m.correct_spelling("He is a gret person. He beleives in bod"), "He is a great person. He believes in god"),
    ]),
    "8": ("08_exam_strategy", [
        ("hashtag unique", lambda m: m.extract_unique_hashtags("#AI #nlp #AI"), ["#ai", "#nlp"]),
        ("palindromes", lambda m: m.extract_palindromes("Madam, racecar, kayak!"), ["Madam", "racecar", "kayak"]),
        ("acronym", lambda m: m.generate_acronym("Central Processing Unit"), "CPU"),
        ("frequency >= k", lambda m: m.words_frequency_at_least_k("Apple banana apple orange banana", 2), {"apple": 2, "banana": 2}),
    ]),
}


def _test_file_statistics(module) -> dict[str, int]:
    with tempfile.TemporaryDirectory() as directory:
        sample = Path(directory) / "sample.txt"
        sample.write_text("One sentence.\nTwo sentences!", encoding="utf-8")
        return module.file_statistics(sample)


def _test_lowercase_file(module) -> bool:
    with tempfile.TemporaryDirectory() as directory:
        source = Path(directory) / "upper.txt"
        target = Path(directory) / "lower.txt"
        source.write_text("HELLO NLP", encoding="utf-8")
        success = module.convert_to_lowercase(source, target)
        return success and target.read_text(encoding="utf-8") == "hello nlp"


def main() -> int:
    if len(sys.argv) != 2 or sys.argv[1] not in LESSONS:
        print("Dùng: python3 check_assignment.py <1-8>")
        print("Ví dụ: python3 check_assignment.py 2")
        return 2

    lesson_id = sys.argv[1]
    folder, cases = LESSONS[lesson_id]
    path = ROOT / "lessons" / folder / "assignment.py"
    spec = importlib.util.spec_from_file_location(f"assignment_{lesson_id}", path)
    module = importlib.util.module_from_spec(spec)
    try:
        assert spec.loader is not None
        sys.modules[spec.name] = module
        spec.loader.exec_module(module)
    except Exception as error:
        print(f"Không load được assignment: {type(error).__name__}: {error}")
        return 1

    failures = 0
    print(f"Buổi {lesson_id}: {folder}")
    for name, run, expected in cases:
        try:
            actual = run(module)
            if actual == expected:
                print(f"  PASS  {name}")
            else:
                failures += 1
                print(f"  FAIL  {name}\n        expected: {expected!r}\n        actual:   {actual!r}")
        except NotImplementedError:
            failures += 1
            print(f"  TODO  {name}: chưa viết hàm")
        except Exception as error:
            failures += 1
            print(f"  ERROR {name}: {type(error).__name__}: {error}")

    passed = len(cases) - failures
    print(f"\nKết quả: {passed}/{len(cases)} checks")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
