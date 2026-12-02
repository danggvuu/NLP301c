"""Chạy và chấm 1 trong 6 form PE trên bài code của người học."""

import argparse
import random
import secrets

from exam.pe_variants import VARIANTS, grade


def main() -> int:
    parser = argparse.ArgumentParser(description="PE NLP301c mock — 4 câu, 10 điểm")
    parser.add_argument("--form", type=int, choices=sorted(VARIANTS), help="Chọn form 1-6; bỏ trống để rút form ngẫu nhiên")
    parser.add_argument("--seed", type=int, help="Seed để lặp lại lựa chọn form ngẫu nhiên")
    parser.add_argument("--list", action="store_true", help="In chủ đề 6 form")
    args = parser.parse_args()

    if args.list:
        for form, questions in VARIANTS.items():
            print(f"Form {form}: " + " | ".join(question.title for question in questions))
        return 0

    seed = args.seed if args.seed is not None else secrets.randbits(32)
    rng = random.Random(seed)
    form = args.form if args.form is not None else rng.choice(list(VARIANTS))
    print(f"Seed: {seed}")

    print(f"PE MOCK — Form {form} — 60 phút — 10 điểm")
    print("Form được chấm từ bài làm trong lessons/; không mở exam/pe_variants.py khi thi thử.")
    score, report = grade(form, seed=seed)
    print("\n".join(report))
    print(f"\nĐiểm: {score}/10")
    if score < 8:
        print("Ôn pattern câu sai rồi thử form khác; đừng chỉ làm lại đúng input cũ.")
    return 0 if score == 10 else 1


if __name__ == "__main__":
    raise SystemExit(main())
