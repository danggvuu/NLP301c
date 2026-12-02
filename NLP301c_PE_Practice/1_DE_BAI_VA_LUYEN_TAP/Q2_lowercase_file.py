"""
CÂU 2: (2.0 Điểm) Đọc Ghi File & Lowercase
===========================================
ĐỀ BÀI:
Viết một hàm Python `convert_to_lowercase(input_file, output_file)`
đọc nội dung từ file văn bản `input_file`, chuyển toàn bộ nội dung thành chữ thường (lowercase),
và ghi vào file `output_file`.

Ví dụ:
    File input (upper.txt):
        THIS IS A SAMPLE TEXT FOR NLP COURSE.
    File output (lower.txt):
        this is a sample text for nlp course.
"""

import os


def convert_to_lowercase(input_file: str, output_file: str) -> bool:
    """
    Hàm đọc file input_file, chuyển thành chữ thường và ghi ra output_file.
    
    Tham số:
        input_file (str): Đường dẫn file đầu vào.
        output_file (str): Đường dẫn file đầu ra.
        
    Trả về:
        bool: True nếu thành công, False nếu xảy ra lỗi (ví dụ file không tồn tại).
    """
    # TODO: BẠN HÃY TỰ VIẾT CODE Ở ĐÂY
    # Gợi ý:
    # 1. Dùng try ... except để bắt ngoại lệ FileNotFoundError
    # 2. Mở file input_file bằng: with open(input_file, 'r', encoding='utf-8') as f:
    # 3. Đọc nội dung bằng f.read() rồi chuyển thành chữ thường bằng .lower()
    # 4. Mở file output_file bằng: with open(output_file, 'w', encoding='utf-8') as f:
    # 5. Ghi nội dung bằng f.write(...)
    try:
        with open(input_file,'r',encoding='utf-8') as f:
            word=f.read().lower()
        with open (output_file,'w',encoding='utf-8') as f:
            f.write(word)
        return word
    except FileNotFoundError:
        return False
    pass


# ==========================================
# KHU VỰC CHẠY THỬ ĐỂ KIỂM TRA CODE CỦA BẠN
# ==========================================
if __name__ == "__main__":
    current_dir = os.path.dirname(os.path.abspath(__file__))
    inp_path = os.path.join(current_dir, "upper.txt")
    out_path = os.path.join(current_dir, "lower.txt")

    print(f"Đang đọc từ file: {inp_path}")
    success = convert_to_lowercase(inp_path, out_path)

    if success and os.path.exists(out_path):
        print("Chuyển đổi thành công! Nội dung file lower.txt:")
        with open(out_path, "r", encoding="utf-8") as f:
            print(f.read())
    else:
        print("Chưa chạy thành công hoặc chưa hoàn thành hàm!")
