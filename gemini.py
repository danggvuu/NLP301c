import google.generativeai as genai

# Đặt API Key Gemini
genai.configure(api_key="YOUR_GEMINI_API_KEY")

# Chọn model Gemini Flash
model = genai.GenerativeModel('gemini-1.5-flash') # Hoặc 'gemini-2.0-flash'

# Nội dung yêu cầu
content = """
Write a python program that takes a sentence as input 
and outputs the longest word in the sentence
"""

# Tạo completion
response = model.generate_content(
    content,
    generation_config=genai.types.GenerationConfig(
        temperature=0.5  # Điều chỉnh độ sáng tạo nếu muốn
    )
)

# In kết quả
print(response.text)
