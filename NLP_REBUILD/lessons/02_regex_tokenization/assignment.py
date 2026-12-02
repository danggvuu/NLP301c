"""Bài 02 — Regex & Tokenization.

Đề bài song ngữ Anh - Việt để bạn vừa luyện code NLP vừa tập đọc hiểu đề thi PE/FE.
"""

from __future__ import annotations

import re


def split_punctuation_tokens(text: str) -> list[str]:
    """[Q1] Split punctuation marks into separate tokens.

    [English]:
    Write a Python function using regular expressions to split a given string 
    into words and punctuation marks as individual tokens. Whitespaces should be excluded.

    [Tiếng Việt]:
    Viết hàm Python sử dụng biểu thức chính quy (Regex) để tách chuỗi cho trước
    thành các từ và dấu câu riêng biệt. Khoảng trắng (whitespace) bị loại bỏ,
    mỗi dấu câu là một token độc lập.

    Examples:
        >>> split_punctuation_tokens("can't.")
        ['can', "'", 't', '.']
        >>> split_punctuation_tokens("Hello, world!")
        ['Hello', ',', 'world', '!']
    """
    return re.findall(r'\w+|[^\w\s]',text)


def sentence_tokenize(text: str) -> list[str]:
    """[Q2] Segment text into sentences.

    [English]:
    Write a function using regular expressions to segment a text into individual sentences 
    based on sentence-ending punctuation (., !, ?) followed by whitespace.
    Each returned sentence should be stripped of leading and trailing whitespace.

    [Tiếng Việt]:
    Viết hàm sử dụng Regex để tách một đoạn văn thành danh sách các câu đơn lẻ
    dựa vào các dấu kết thúc câu (dấu chấm '.', '!', '?') có khoảng trắng theo sau.
    Mỗi câu trả về cần loại bỏ khoảng trắng thừa ở hai đầu.

    Examples:
        >>> sentence_tokenize("Hi. Bye?")
        ['Hi.', 'Bye?']
        >>> sentence_tokenize("NLP is great! How are you? Fine.")
        ['NLP is great!', 'How are you?', 'Fine.']
    """
    text = text.strip()
    


def extract_emails(text: str) -> list[str]:
    """[Q3] Extract valid email addresses from text.

    [English]:
    Write a function to search and extract all valid email addresses from a given text.
    A standard email consists of a username part (letters, digits, ._%+-), an '@' symbol, 
    a domain name, and a domain extension with at least 2 letters (e.g., .com, .org, .edu.vn).

    [Tiếng Việt]:
    Viết hàm tìm và trích xuất tất cả các địa chỉ email hợp lệ từ văn bản cho trước.
    Một email chuẩn gồm phần tên người dùng (chữ cái, chữ số, ._%+-), ký tự '@',
    tên miền và phần mở rộng tên miền có ít nhất 2 chữ cái (ví dụ: .com, .org).

    Examples:
        >>> extract_emails("a@x.com bad@x b@y.org")
        ['a@x.com', 'b@y.org']
        >>> extract_emails("Contact us at info@example.com or support@nlp.edu.vn.")
        ['info@example.com', 'support@nlp.edu.vn']
    """
    raise NotImplementedError


def mask_phone_numbers(text: str) -> str:
    """[Q4] Mask 10-digit phone numbers for privacy.

    [English]:
    Write a function using regular expressions to find 10-digit phone numbers starting with '0'
    in a text and mask their middle 4 digits with '****' (keep the first 3 digits and 
    the last 3 digits intact). Only mask standalone 10-digit numbers (do not match if the number is part 
    of a longer sequence of digits).

    [Tiếng Việt]:
    Viết hàm dùng Regex tìm các số điện thoại có 10 chữ số bắt đầu bằng '0'
    trong văn bản và che 4 chữ số ở giữa bằng '****' (giữ nguyên 3 số đầu và 3 số cuối).
    Chỉ che số điện thoại 10 số đứng độc lập (không match nếu nằm trong chuỗi số dài hơn).

    Examples:
        >>> mask_phone_numbers("Call 0987654321")
        'Call 098****321'
        >>> mask_phone_numbers("0987654321 12345678901")
        '098****321 12345678901'
    """
    raise NotImplementedError


def extract_hashtags(text: str) -> list[str]:
    """[Q5] Extract unique hashtags in order.

    [English]:
    Write a function to extract all unique hashtags from a given text.
    A hashtag starts with '#' followed by alphanumeric characters (letters, digits, underscore).
    The returned list must contain hashtags in lowercase, preserving their first occurrence order 
    without duplicates.

    [Tiếng Việt]:
    Viết hàm trích xuất tất cả các hashtag duy nhất từ chuỗi văn bản.
    Hashtag bắt đầu bằng '#' theo sau bởi các ký tự chữ hoặc số.
    Kết quả trả về danh sách các hashtag ở dạng chữ thường (lowercase), giữ nguyên
    thứ tự xuất hiện đầu tiên và không chứa phần tử trùng lặp.

    Examples:
        >>> extract_hashtags("#AI #nlp #AI")
        ['#ai', '#nlp']
        >>> extract_hashtags("Loving #Python and #python for #AI and #data!")
        ['#python', '#ai', '#data']
    """
    raise NotImplementedError


def extract_integers(text: str) -> list[int]:
    """[Q6] Extract integers from text.

    [English]:
    Write a function to extract all integers from a string and return them as a list of integers.
    Only extract whole numbers separated by word boundaries.

    [Tiếng Việt]:
    Viết hàm trích xuất tất cả các số nguyên từ chuỗi văn bản và trả về dưới dạng
    danh sách số nguyên (`list[int]`). Chỉ lấy các số nguyên đứng độc lập (ranh giới từ).

    Examples:
        >>> extract_integers("A 3, B 45")
        [3, 45]
        >>> extract_integers("There are 12 apples and 500 oranges.")
        [12, 500]
    """
    raise NotImplementedError
