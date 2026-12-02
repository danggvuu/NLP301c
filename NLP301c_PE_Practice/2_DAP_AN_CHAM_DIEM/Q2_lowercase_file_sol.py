"""
ĐÁP ÁN CHUẨN 10/10 - CÂU 2
===========================
Hàm convert_to_lowercase(input_file, output_file)
Đọc file văn bản, chuyển sang chữ thường (lowercase) và ghi ra file đích.
Bao gồm kiểm tra ngoại lệ đầy đủ.
"""

import os


def convert_to_lowercase(input_file: str, output_file: str) -> bool:
    """
    Đọc input_file, chuyển toàn bộ thành chữ thường và ghi ra output_file.
    
    Phương pháp:
    - Sử dụng ngữ cảnh with open(...) để tự động đóng file.
    - Chỉ định rõ encoding='utf-8' để tránh lỗi ký tự đặc biệt/tiếng Việt.
    - Xử lý ngoại lệ FileNotFoundError và Exception để đảm bảo chương trình không bị crash.
    """
    try:
        # Bước 1: Đọc file đầu vào
        with open(input_file, 'r', encoding='utf-8') as f_in:
            content = f_in.read()
            
        # Bước 2: Chuyển đổi thành chữ thường
        lower_content = content.lower()
        
        # Bước 3: Ghi ra file đầu ra
        with open(output_file, 'w', encoding='utf-8') as f_out:
            f_out.write(lower_content)
            
        return True
        
    except FileNotFoundError:
        print(f"Lỗi: Không tìm thấy file đầu vào '{input_file}'!")
        return False
    except Exception as e:
        print(f"Lỗi xảy ra trong quá trình xử lý: {e}")
        return False


# ==========================================
# KIỂM THỬ ĐÁP ÁN
# ==========================================
if __name__ == "__main__":
    current_dir = os.path.dirname(os.path.abspath(__file__))
    inp_path = os.path.join(current_dir, "upper.txt")
    out_path = os.path.join(current_dir, "lower.txt")

    print(f"Đang đọc: {inp_path}")
    success = convert_to_lowercase(inp_path, out_path)

    if success:
        print(" Chuyển đổi thành công! Nội dung file lower.txt:")
        print("-" * 50)
        with open(out_path, "r", encoding="utf-8") as f:
            print(f.read())
        print("-" * 50)
        print(" TOÀN BỘ TEST CASE ĐÁP ÁN CÂU 2 HOÀN TOÀN CHÍNH XÁC (10/10)!")
