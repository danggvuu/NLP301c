import importlib.util
import sys
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def load(relative_path: str):
    path = ROOT / relative_path
    spec = importlib.util.spec_from_file_location(path.stem, path)
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


class LessonTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.l1 = load("lessons/01_foundations/solution.py")
        cls.l2 = load("lessons/02_regex_tokenization/solution.py")
        cls.l3 = load("lessons/03_frequency_rules/solution.py")
        cls.l4 = load("lessons/04_nltk_preprocessing/solution.py")
        cls.l5 = load("lessons/05_linguistics/solution.py")
        cls.l6 = load("lessons/06_vectors_metrics/solution.py")
        cls.l7 = load("lessons/07_applications/solution.py")
        cls.l8 = load("lessons/08_exam_strategy/solution.py")

    def test_foundations(self):
        self.assertEqual(self.l1.double_vowels("abc"), "alabc")
        self.assertEqual(
            self.l1.word_frequency("AI is fun, AI is useful."),
            {"ai": 2, "is": 2, "fun": 1, "useful": 1},
        )
        self.assertEqual(self.l1.reverse_words("This is a sample sentence"), "sentence sample a is This")
        self.assertEqual(self.l1.edge_letters(["programs", "and", "code"]), ["prms", "and", "code"])
        self.assertAlmostEqual(self.l1.percent("ai", "AI is AI"), 66.6666666666, places=5)

    def test_file_statistics(self):
        with tempfile.NamedTemporaryFile("w+", encoding="utf-8", delete=False) as file:
            file.write("One sentence.\nTwo sentences!")
            path = file.name
        self.assertEqual(
            self.l1.file_statistics(path),
            {"words": 4, "characters": 28, "sentences": 2},
        )
        Path(path).unlink()

    def test_regex(self):
        self.assertEqual(
            self.l2.split_punctuation_tokens("can't."),
            ["can", "'", "t", "."],
        )
        self.assertEqual(
            self.l2.extract_emails("a@x.com bad@x a.b+1@y.org"),
            ["a@x.com", "a.b+1@y.org"],
        )
        self.assertEqual(
            self.l2.mask_phone_numbers("0987654321 12345678901"),
            "098****321 12345678901",
        )
        self.assertEqual(self.l2.extract_hashtags("#AI #nlp #ai"), ["#ai", "#nlp"])
        self.assertEqual(self.l2.extract_integers("A 3, B 45"), [3, 45])

    def test_frequency_rules(self):
        self.assertEqual(self.l3.char_frequency("Hello!"), {"e": 1, "h": 1, "l": 2, "o": 1})
        self.assertEqual(
            self.l3.word_frequency_sorted("AI is here, AI!"),
            {"ai": 2, "here": 1, "is": 1},
        )
        self.assertEqual(self.l3.top_k_words("a b a c a b", 2), [("a", 3), ("b", 2)])
        self.assertEqual(
            self.l3.extract_palindromes("Madam, racecar kayak."),
            ["Madam", "racecar", "kayak"],
        )
        self.assertTrue(self.l3.is_anagram("Dormitory", "dirty room!"))
        self.assertEqual(self.l3.extract_mentions("@alice @bob @alice"), ["alice", "bob"])
        self.assertEqual(self.l3.extract_keywords("AI is changing the world"), ["ai", "changing", "world"])

    def test_preprocessing(self):
        self.assertEqual(self.l4.wordpunct_tokens("can't."), ["can", "'", "t", "."])
        self.assertEqual(self.l4.remove_stopwords(["This", "is", "NLP"], {"is"}), ["This", "NLP"])
        self.assertEqual(self.l4.make_ngrams(["a", "b", "c"], 2), [("a", "b"), ("b", "c")])
        self.assertEqual(self.l4.clean_tweet("Hi #NLP @AI!"), ["Hi", "NLP", "AI"])

    def test_linguistics(self):
        self.assertEqual(
            self.l5.extract_modal_phrases("I may bake. They will introduce."),
            ["may bake", "will introduce"],
        )
        self.assertEqual(self.l5.extract_pronouns("He told her that they won."), ["He", "her", "that", "they"])
        self.assertEqual(self.l5.simple_named_entities("John visited London."), [("John", "PROPN"), ("London", "PROPN")])

    def test_vectors_and_metrics(self):
        self.assertAlmostEqual(
            self.l6.cosine_similarity({"a": 1, "b": 1}, {"a": 1, "b": 1}),
            1.0,
        )
        vector = self.l6.tfidf_vector(["a", "a", "b"], [["a", "a", "b"], ["b", "c"]])
        self.assertIn("a", vector)
        self.assertGreater(self.l6.laplace_bigram_probability("a", "c", ["a", "b", "a"]), 0)
        self.assertAlmostEqual(self.l6.perplexity([0.25, 0.25]), 4.0)
        actual = self.l6.precision_recall_f1(2, 1, 2)
        for value, expected in zip(actual, (2 / 3, 0.5, 4 / 7)):
            self.assertAlmostEqual(value, expected)

    def test_applications(self):
        text = (
            "This is a sample document. It is about summarization. "
            "We can use various techniques for summarization."
        )
        self.assertEqual(
            self.l7.summarize_text(text),
            "We can use various techniques for summarization.",
        )
        self.assertEqual(
            self.l7.correct_spelling("He is a gret person. He beleives in bod"),
            "He is a great person. He believes in god",
        )

    def test_exam_strategy_solution(self):
        self.assertEqual(self.l8.extract_unique_hashtags("#AI #nlp #AI"), ["#ai", "#nlp"])
        self.assertEqual(self.l8.extract_palindromes("Madam, did see racecar, kayak!"), ["Madam", "did", "racecar", "kayak"])
        self.assertEqual(self.l8.generate_acronym("natural Language Processing"), "LP")
        self.assertEqual(
            self.l8.words_frequency_at_least_k("Apple banana apple orange banana", 2),
            {"apple": 2, "banana": 2},
        )


class ExamTests(unittest.TestCase):
    def test_six_pe_forms_follow_exam_structure(self):
        pe = load("exam/pe_variants.py")
        self.assertEqual(sorted(pe.VARIANTS), [1, 2, 3, 4, 5, 6])
        for questions in pe.VARIANTS.values():
            self.assertEqual(len(questions), 4)
            self.assertEqual(sum(question.points for question in questions), 10)

    def test_generated_pe_cases_match_reference_implementations(self):
        pe = load("exam/pe_variants.py")
        for namespace, relative in (
            (pe.FOUNDATIONS, "lessons/01_foundations/solution.py"),
            (pe.REGEX, "lessons/02_regex_tokenization/solution.py"),
            (pe.RULES, "lessons/03_frequency_rules/solution.py"),
            (pe.PE_CORE, "lessons/08_exam_strategy/solution.py"),
        ):
            reference = load(relative)
            for name in dir(reference):
                if not name.startswith("_") and hasattr(namespace, name):
                    setattr(namespace, name, getattr(reference, name))

        for seed in (1, 7, 42, 2026):
            for variant in pe.VARIANTS:
                score, report = pe.grade(variant, seed=seed)
                self.assertEqual(score, 10, f"form={variant}, seed={seed}: {report}")

    def test_fe_randomized_forms_keep_answer_key(self):
        fe = load("exam/fe_mock.py")
        self.assertEqual(len(fe.QUESTIONS), 60)
        self.assertTrue(all(len(question.options) == 4 for question in fe.QUESTIONS))
        self.assertTrue(all(0 <= question.answer < 4 for question in fe.QUESTIONS))
        self.assertEqual(fe.score([question.answer for question in fe.QUESTIONS]), 60)
        form_a = fe.make_form(seed=301)
        form_b = fe.make_form(seed=301)
        self.assertEqual(form_a, form_b)
        self.assertEqual(fe.score([question.answer for question in form_a], form_a), 60)
        focused = fe.make_form(seed=7, topic="HMM", count=3)
        self.assertEqual(len(focused), 3)
        self.assertTrue(all(question.topic == "HMM" for question in focused))
        self.assertEqual(fe.score([question.answer for question in focused], focused), 3)
