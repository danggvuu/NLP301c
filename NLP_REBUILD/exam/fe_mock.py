"""FE mock 60 câu, chia 6 nhóm x 10 câu như các cụm đề tổng hợp."""

from __future__ import annotations

import argparse
from dataclasses import dataclass
import random
import secrets


@dataclass(frozen=True)
class Question:
    topic: str
    prompt: str
    options: tuple[str, str, str, str]
    answer: int
    explanation: str


def _q(topic, prompt, options, answer, explanation):
    return Question(topic, prompt, tuple(options), answer, explanation)


QUESTIONS = [
    # 1. Preprocessing, morphology, linguistics
    _q("Preprocessing", "Token là gì?", ["Một lần xuất hiện của đơn vị", "Từ duy nhất", "Một nhãn POS", "Một câu"], 0, "Token tính cả lặp lại."),
    _q("Preprocessing", "Type thường biểu diễn điều gì?", ["Số câu", "Từ vựng duy nhất", "Số ký tự", "Số nhãn"], 1, "Type là phần tử duy nhất."),
    _q("Preprocessing", "Với 'to be or not to be', số token là?", ["4", "5", "6", "7"], 2, "Có 6 lần xuất hiện."),
    _q("Preprocessing", "Stemming thường làm gì?", ["Tra từ điển hoàn chỉnh", "Cắt đuôi heuristic", "Dịch câu", "Gán NER"], 1, "Porter là bộ cắt đuôi."),
    _q("Preprocessing", "Lemmatization thường trả về gì?", ["Dạng từ điển", "Một vector", "Một xác suất", "Một cây CKY"], 0, "Nó dùng từ điển/POS."),
    _q("Preprocessing", "Zipf nói tần suất f và hạng r có quan hệ?", ["f+r hằng số", "f/r hằng số", "f*r xấp xỉ hằng số", "f^r hằng số"], 2, "Tần suất tỉ lệ nghịch với hạng."),
    _q("Morphology", "Inflectional morphology thường...", ["Đổi từ loại", "Không đổi từ loại", "Tạo topic", "Tạo embedding"], 1, "walk -> walked vẫn là verb."),
    _q("Morphology", "Derivational morphology có thể...", ["Tạo từ mới/đổi từ loại", "Chỉ bỏ dấu câu", "Chỉ đổi số nhiều", "Tính perplexity"], 0, "teach -> teacher."),
    _q("Preprocessing", "Stopword là...", ["Từ chức năng thường lọc trong một số bài", "Mọi danh từ", "Mọi từ hiếm", "Một nhãn IOB"], 0, "Danh sách phụ thuộc bài toán."),
    _q("Preprocessing", "Word tokenization khác sentence segmentation ở chỗ...", ["Tách từ vs tách câu", "Đếm type vs token", "POS vs NER", "TF vs IDF"], 0, "Hai cấp đơn vị khác nhau."),
    # 2. N-gram, smoothing, perplexity
    _q("N-gram", "MLE bigram P(w_i|w_{i-1}) bằng...", ["C(w_i)/C(w_{i-1})", "C(w_{i-1},w_i)/C(w_{i-1})", "C(w_{i-1})/C(w_i)", "1/|V|"], 1, "Đếm bigram chia đếm context."),
    _q("N-gram", "Trigram dùng context dài bao nhiêu từ?", ["0", "1", "2", "3"], 2, "Hai từ trước dự đoán từ hiện tại."),
    _q("N-gram", "Vấn đề của MLE không smoothing là gì?", ["Mọi xác suất bằng 1", "Unseen n-gram có xác suất 0", "Không cần corpus", "Không có vocabulary"], 1, "Một zero làm PP vô hạn."),
    _q("Smoothing", "Laplace smoothing còn gọi là...", ["Add-0", "Add-1", "Subtract-1", "Backoff-only"], 1, "Cộng 1 vào count."),
    _q("Smoothing", "Trong Laplace bigram mẫu số cộng thêm gì?", ["1", "|V|", "N", "log N"], 1, "Mẫu số là C(context)+|V|."),
    _q("Perplexity", "Mô hình tốt thường có perplexity...", ["Cao hơn", "Thấp hơn", "Bằng 0", "Không liên quan"], 1, "PP thấp nghĩa là ít bất ngờ hơn."),
    _q("Perplexity", "Perplexity đo chủ yếu...", ["Độ khó dự đoán chuỗi", "Số entity", "Độ dài từ", "Số topic"], 0, "Nó dựa trên xác suất chuỗi."),
    _q("N-gram", "Bigram là n-gram với n bằng...", ["1", "2", "3", "4"], 1, "Hai token liên tiếp."),
    _q("Smoothing", "Kneser-Ney đặc biệt quan tâm...", ["Continuation probability", "Số ký tự", "Cây NER", "Brevity penalty"], 0, "Đó là điểm nổi bật của Kneser-Ney."),
    _q("Perplexity", "Nếu một xác suất thành phần bằng 0, PP không smoothing thường...", ["Bằng 0", "Bằng 1", "Vô hạn/không xác định", "Âm"], 2, "Tích xác suất bằng 0."),
    # 3. POS and HMM
    _q("HMM", "Trong HMM POS, hidden states là...", ["Các từ", "Các nhãn POS", "Các document", "Các topic"], 1, "Nhãn không quan sát trực tiếp."),
    _q("HMM", "Observation trong POS HMM là...", ["Từ trong câu", "Ma trận A", "Nhãn IOB", "Định nghĩa WordNet"], 0, "Từ là quan sát."),
    _q("HMM", "Ma trận A mô tả...", ["Emission", "Transition", "TF-IDF", "Cosine"], 1, "A chứa P(tag_i|tag_{i-1})."),
    _q("HMM", "Ma trận B mô tả...", ["Emission", "Transition", "Brevity", "Backoff"], 0, "B chứa P(word|tag)."),
    _q("Viterbi", "Viterbi dùng để...", ["Tìm chuỗi state tốt nhất", "Tính IDF", "Tách HTML", "Sửa chính tả"], 0, "Đây là dynamic programming."),
    _q("Viterbi", "Độ phức tạp chuẩn của Viterbi là...", ["O(T)", "O(|S|T)", "O(|S|^2 T)", "O(T^3)"], 2, "Thử mọi state trước đó."),
    _q("HMM", "Forward-backward thường dùng để...", ["Tính xác suất/huấn luyện HMM", "Tạo regex", "Tính BLEU", "Tạo sentence"], 0, "Baum-Welch dùng EM."),
    _q("POS", "NOUN là nhãn của...", ["Danh từ", "Động từ", "Tính từ", "Đại từ"], 0, "NOUN = noun."),
    _q("POS", "AUX trong spaCy là...", ["Trợ động từ", "Mạo từ", "Giới từ", "Dấu câu"], 0, "Auxiliary verb."),
    _q("POS", "Lemmatization có thể cần POS vì...", ["Một từ có lemma khác theo từ loại", "Regex cần POS", "TF-IDF cần POS", "BLEU cần POS"], 0, "Ví dụ saw có thể là see hoặc saw."),
    # 4. Classification, vectors, embeddings
    _q("TF-IDF", "TF đo...", ["Tần suất term trong document", "Số document", "Độ dài câu chuẩn", "Độ chính xác"], 0, "Term frequency."),
    _q("TF-IDF", "IDF cao khi term...", ["Có ở mọi document", "Hiếm giữa các document", "Là stopword chắc chắn", "Có độ dài 1"], 1, "Hiếm thì đặc trưng hơn."),
    _q("Cosine", "Cosine similarity đo...", ["Góc giữa hai vector", "Khoảng cách edit", "Số topic", "Số câu"], 0, "Dùng tích vô hướng và norm."),
    _q("Naive Bayes", "Giả định chính của Naive Bayes là...", ["Các feature độc lập có điều kiện theo class", "Mọi class bằng nhau", "Không cần dữ liệu", "Vector luôn chuẩn hóa"], 0, "Đó là giả định naive."),
    _q("Word2Vec", "CBOW dự đoán...", ["Context từ center", "Center từ context", "Nhãn NER", "Câu từ document"], 1, "CBOW: context -> center."),
    _q("Word2Vec", "Skip-gram dự đoán...", ["Context từ center", "Center từ context", "POS từ lemma", "Document từ topic"], 0, "Skip-gram: center -> context."),
    _q("LDA", "Trong LDA, alpha điều khiển phân phối nào?", ["Document-topic", "Topic-word", "Transition", "Emission"], 0, "Alpha là prior cho theta, phân phối topic của document."),
    _q("LDA", "Trong LDA, beta/eta điều khiển phân phối nào?", ["Document-topic", "Topic-word", "POS transition", "Sentence length"], 1, "Beta/eta là prior cho phi, phân phối từ của topic."),
    _q("Classification", "Bag-of-words thường...", ["Bỏ qua thứ tự từ", "Luôn hiểu ngữ nghĩa", "Là cây cú pháp", "Là HMM"], 0, "Nó biểu diễn đếm từ, không giữ thứ tự."),
    _q("Embedding", "Word embedding biểu diễn từ bằng...", ["Vector liên tục", "Một dấu câu", "Một file", "Một nhãn IOB"], 0, "Embedding ánh xạ từ sang vector."),
    # 5. Syntax, MT, RNN, attention
    _q("CFG", "Luật CNF hợp lệ có dạng...", ["A->BCD", "A->BC hoặc A->a", "A->B+C+D", "A->word word word"], 1, "CNF giới hạn hai dạng."),
    _q("CKY", "CKY là parser...", ["Bottom-up dynamic programming", "Top-down greedy", "Regex", "Neural-only"], 0, "Dùng bảng tam giác."),
    _q("CKY", "Độ phức tạp CKY thường là...", ["O(n)", "O(n^2)", "O(n^3|G|)", "O(2^n)"], 2, "Thử các split và grammar rule."),
    _q("Dependency", "nsubj biểu diễn...", ["Chủ ngữ", "Tân ngữ", "Tính từ", "Mệnh đề phụ"], 0, "Nominal subject."),
    _q("BLEU", "BLEU chủ yếu dùng cho...", ["Machine translation", "POS tagging", "Spell checking", "NER"], 0, "BLEU so candidate translation với reference."),
    _q("ROUGE", "ROUGE thường dùng cho...", ["Text summarization", "Speech recognition", "Word2Vec", "CKY"], 0, "ROUGE thiên về recall."),
    _q("BLEU", "Brevity penalty phạt candidate...", ["Quá dài", "Quá ngắn", "Có nhiều noun", "Có ít punctuation"], 1, "Câu ngắn dễ đạt precision giả."),
    _q("RNN", "RNN truyền thống gặp vấn đề...", ["Vanishing/exploding gradient", "Không có hidden state", "Không xử lý chuỗi", "Không có tham số"], 0, "Phụ thuộc xa khó học."),
    _q("LSTM", "Forget gate quyết định...", ["Giữ/quên cell state cũ", "Tính IDF", "Tách câu", "Đổi token"], 0, "Tên gate mô tả đúng chức năng."),
    _q("Attention", "Scaled dot-product attention là...", ["softmax(QK^T/sqrt(d_k))V", "Q+K+V", "QK/V", "softmax(Q+K)"], 0, "Công thức Transformer chuẩn."),
    # 6. Semantics, NER, LDA, discourse, evaluation
    _q("WordNet", "Synset là...", ["Tập các từ đồng nghĩa theo một nghĩa", "Một token", "Một topic", "Một câu"], 0, "Synonym set trong WordNet."),
    _q("WordNet", "Hypernym là quan hệ...", ["Thượng vị", "Hạ vị", "Bộ phận", "Trái nghĩa"], 0, "dog là hyponym của animal."),
    _q("WordNet", "Hyponym là quan hệ...", ["Thượng vị", "Hạ vị", "Phát âm", "Chuyển trạng thái"], 1, "dog là một loại animal."),
    _q("WSD", "Lesk dựa vào...", ["Overlap định nghĩa và context", "Độ dài câu", "Số ký tự", "BLEU"], 0, "Chọn sense có overlap lớn."),
    _q("NER", "IOB labels B-PER, I-PER, O có nghĩa là...", ["Bắt đầu PERSON, bên trong PERSON, ngoài entity", "Bên trong, bắt đầu, organization", "Ba loại entity khác nhau", "Begin, input, output"], 0, "B=beginning, I=inside, O=outside."),
    _q("Evaluation", "TP=8, FP=2, FN=2. Precision và recall lần lượt là...", ["0.8 và 0.8", "0.8 và 0.5", "0.5 và 0.8", "0.5 và 0.5"], 0, "P=8/(8+2)=0.8; R=8/(8+2)=0.8."),
    _q("Evaluation", "F1-score là...", ["Trung bình số học P và R", "Trung bình điều hòa của precision và recall", "TP/(TP+FP+FN)", "Accuracy trừ error"], 1, "F1 = 2PR/(P+R)."),
    _q("Discourse", "Cohesion chủ yếu nói về...", ["Liên kết hình thức/từ vựng", "Tính đúng ngữ nghĩa tổng thể", "Độ dài token", "Xác suất n-gram"], 0, "Coherence là mạch lạc ngữ nghĩa; cohesion là liên kết biểu hiện."),
    _q("LDA", "Trong LDA, mỗi document thường là...", ["Phân phối trên topics", "Một topic duy nhất luôn", "Một vector one-hot luôn", "Một cây dependency"], 0, "Theta là document-topic distribution."),
    _q("Discourse", "Anaphora resolution tìm...", ["Antecedent của đại từ", "Từ hiếm", "IDF", "Câu dịch"], 0, "He/she/it trỏ về thực thể trước đó."),
]

assert len(QUESTIONS) == 60


def score(answer_indexes: list[int], questions=None) -> int:
    questions = QUESTIONS if questions is None else questions
    return sum(
        int(answer == question.answer)
        for answer, question in zip(answer_indexes, questions)
    )


def make_form(seed: int, topic: str | None = None, count: int | None = None) -> list[Question]:
    """Xáo câu và lựa chọn nhưng giữ nguyên key; seed cho phép làm lại form."""
    rng = random.Random(seed)
    questions = [question for question in QUESTIONS if topic is None or question.topic == topic]
    if count is not None:
        if count < 1:
            raise ValueError("count must be positive")
        questions = rng.sample(questions, min(count, len(questions)))
    else:
        rng.shuffle(questions)

    randomized = []
    for question in questions:
        indexed_options = list(enumerate(question.options))
        rng.shuffle(indexed_options)
        new_answer = next(index for index, (old_index, _) in enumerate(indexed_options) if old_index == question.answer)
        randomized.append(
            Question(
                topic=question.topic,
                prompt=question.prompt,
                options=tuple(option for _, option in indexed_options),
                answer=new_answer,
                explanation=question.explanation,
            )
        )
    return randomized


def run_interactive(questions: list[Question], seed: int) -> None:
    print(f"FE MOCK — {len(questions)} câu — 60 phút nếu full — seed {seed}")
    print("Không tra tài liệu; đáp án và giải thích chỉ hiện sau khi nộp.")
    answers = []
    for index, question in enumerate(questions, start=1):
        print(f"\n{index:02d}. [{question.topic}] {question.prompt}")
        for option_index, option in enumerate(question.options):
            print(f"  {option_index + 1}. {option}")
        while True:
            raw = input("Chọn 1-4: ").strip()
            if raw in {"1", "2", "3", "4"}:
                answers.append(int(raw) - 1)
                break
    total = score(answers, questions)
    grade = total / len(questions) * 10 if questions else 0
    print(f"\nKết quả: {total}/{len(questions)} ({grade:.2f}/10)")

    topic_totals = {}
    topic_correct = {}
    for answer, question in zip(answers, questions):
        topic_totals[question.topic] = topic_totals.get(question.topic, 0) + 1
        topic_correct[question.topic] = topic_correct.get(question.topic, 0) + int(answer == question.answer)
    print("\nTheo chủ đề:")
    for name in sorted(topic_totals):
        print(f"{name}: {topic_correct[name]}/{topic_totals[name]}")

    missed = [
        (index, question)
        for index, (answer, question) in enumerate(zip(answers, questions), start=1)
        if answer != question.answer
    ]
    if missed:
        print("\nÔn lại các câu sai:")
        for index, question in missed:
            correct_option = question.options[question.answer]
            print(f"{index:02d}. Đáp án: {correct_option}. {question.explanation}")
    else:
        print("\nQuá tốt — đúng hết 60 câu.")


def main() -> None:
    topics = sorted({question.topic for question in QUESTIONS})
    parser = argparse.ArgumentParser(description="FE NLP301c mock: 60 câu, form xáo mỗi lượt")
    parser.add_argument("--seed", type=int, help="Lặp đúng form để kiểm tra lại")
    parser.add_argument("--topic", choices=topics, help="Luyện một chủ đề cụ thể")
    parser.add_argument("--count", type=int, help="Số câu lấy ngẫu nhiên từ chủ đề đã chọn")
    parser.add_argument("--list-topics", action="store_true", help="Liệt kê các chủ đề")
    args = parser.parse_args()

    if args.list_topics:
        print("\n".join(topics))
        return
    seed = args.seed if args.seed is not None else secrets.randbits(32)
    questions = make_form(seed, topic=args.topic, count=args.count)
    run_interactive(questions, seed)


if __name__ == "__main__":
    main()
