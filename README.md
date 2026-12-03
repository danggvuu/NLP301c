# Ôn thi NLP301c FE trên điện thoại
https://fuexam.me/

**FE = Final Exam (thi cuối kỳ).** Trang học tập trung vào lý thuyết NLP301c, kèm tài liệu PE để tra cứu. Repository mang tên `NLP302c`, nên địa chỉ GitHub Pages vẫn có đuôi `/NLP302c/`.

Website dùng HTML/CSS/JavaScript tĩnh, không cần framework, bước build hay backend. Python chỉ dùng để xem thử trên máy và chạy bài luyện trong Terminal; người mở website đã triển khai không cần cài Python.

## Bắt đầu học

| Nội dung | Mở trang |
| --- | --- |
| Trang chủ, 24 chủ đề lý thuyết FE và 56 câu tự kiểm tra | [index.html](index.html) · [Đến lý thuyết FE](index.html#ly-thuyet-fe) |
| Trắc nghiệm tương tác, chọn đáp án để xem lời giải | [Luyện 195 câu](luyen-trac-nghiem.html) |
| Lộ trình học, checklist và hướng dẫn luyện tập | [Hướng dẫn A-Z](HUONG_DAN_HOC_VA_LUYEN_THI_A_TO_Z.html) |
| Tổng hợp tài liệu đề thi và kiến thức | [Cẩm nang PE/FE](De_Thi_NLP301c_PE_FE.html) |
| Vào thẳng từng phần của cẩm nang | [FE](De_Thi_NLP301c_PE_FE.html#group-fe) · [PE](De_Thi_NLP301c_PE_FE.html#group-pe) · [Cheat sheet](De_Thi_NLP301c_PE_FE.html#group-cheatsheet) |
| Mục lục tài liệu và nguồn đọc thêm | [Tài liệu](index.html#tai-lieu) · [Học mở rộng](index.html#hoc-mo-rong) |

Các link HTML trong README trỏ tới file của repo. Để xem đúng giao diện, dùng bản xem thử bên dưới hoặc website sau khi triển khai; GitHub có thể chỉ hiện mã nguồn HTML.

Gợi ý mỗi buổi 20-30 phút: đọc một chủ đề trên trang chủ, tự trả lời trước khi mở phần giải thích, đọc bài liên quan trong bảng dưới rồi ghi lại điều còn nhầm. Có thể làm trắc nghiệm ngay trên web bằng link ở trên. Bộ mock Python độc lập trong `NLP_REBUILD/exam/fe_mock.py` chạy ở Terminal, hiện có **60 câu**. Lý thuyết mới ánh xạ đủ Q01–Q60 theo thứ tự gốc trong `QUESTIONS`; số câu của một lượt mock đã xáo có thể khác. Phần “180 câu” trong tài liệu tổng hợp là các nhóm kiến thức theo nhãn đề, không cung cấp nguyên văn 180 câu hỏi riêng biệt để kiểm chứng.

Chủ đề 17–24 bổ sung kiến thức từ bản sao bộ thẻ NLP301c có nhãn “195 thuật ngữ” do người học cung cấp: approaches và NLU/NLG, corpus/pipeline, hình thái, regex/FSA/FST, ambiguity/pragmatics, các tác vụ ngôn ngữ, xác suất/đếm N-gram, và biểu diễn/SVD/K-means. Bản sao có câu lặp và lỗi chép nên không coi 195 là số câu độc lập đã xác minh. [Mục đính chính](index.html#dinh-chinh-the) giải thích 16 trường hợp đáp án sai, mơ hồ hoặc cần thêm điều kiện, kèm nguồn kiểm tra ở từng chủ đề. 56 câu tự kiểm tra nằm trong các bài học, không cộng 16 ghi chú đính chính thành câu mock mới.

## Luyện Trắc Nghiệm Trên Web

- [Mở bài luyện](luyen-trac-nghiem.html). Bộ câu hỏi giữ đủ **195 mục theo thứ tự bản sao người học gửi**, gồm cả câu lặp; không phải 195 câu độc lập hoặc đề thi chính thức đã xác minh.
- Câu chọn một đáp án: bấm lựa chọn để hiện đúng/sai và lời giải ngay. Câu chọn nhiều: chọn các ô rồi bấm **Kiểm tra**. Có thể **Xem lời giải** trước, nhưng không cộng điểm cho lượt xem đó.
- Những câu thiếu dữ kiện hoặc có nhiều cách hiểu được đánh dấu và giải thích, không ép chấm đúng/sai theo key đáng ngờ. Key trong bản gốc vẫn hiện để đối chiếu.
- Có tìm kiếm, lọc chủ đề, danh sách chuyển câu và xáo câu. Lựa chọn và tiến độ được lưu trên trình duyệt. **Làm lại toàn bộ** chỉ xóa tiến độ quiz, không xóa checklist lộ trình.
- Nút **Trang chủ** nằm ngay đầu trang và trên thanh điều khiển, kể cả khi đang đọc lời giải. Điện thoại dùng bảng lời giải có nút **Tiếp** cố định; máy tính từ 1024 px hiển thị đề bài và lời giải cạnh nhau. **Tùy chọn** chứa tìm kiếm, bộ lọc và danh sách chuyển câu.
- Câu hỏi/lựa chọn giữ tiếng Anh; giao diện và lời giải chuyển VI/EN. `quiz/` chứa dữ liệu, `quiz.js` điều khiển tương tác, `quiz.css` bổ sung giao diện; không cần backend hoặc cài Python để làm bài.

## Chuyển Tiếng Việt / English

- Bấm **EN** ở góc dưới bên trái để đọc tiếng Anh; bấm **VI** để quay lại tiếng Việt.
- Cả bốn trang HTML có giao diện VI/EN dựng sẵn, không cần tài khoản, API key hoặc dịch vụ Google Translate. Riêng trang trắc nghiệm giữ đề/lựa chọn tiếng Anh để luyện thi, còn lời giải có cả VI và EN.
- Lựa chọn được lưu trong trình duyệt và áp dụng khi mở trang khác hoặc tải lại. Không tự đồng bộ giữa điện thoại và máy tính.
- Đổi ngôn ngữ giữ nguyên checkbox tiến độ, mục đang mở và nội dung code. Tên biến, lệnh Python, công thức và đường dẫn không bị dịch.
- `language.js` điều khiển nút và lưu lựa chọn; `translations/` chứa bản tiếng Anh. Khi sửa nội dung tiếng Việt, cần cập nhật bản dịch tương ứng và kiểm tra cả VI lẫn EN.

## Tài liệu trong repo

Các link “Đọc” dưới đây mở **Markdown đã được GitHub trình bày**, thuận tiện cho điện thoại. Website có `.nojekyll`, nên file `.md` trên Pages được phục vụ nguyên bản, không tự chuyển thành trang HTML.

| Buổi | Đọc trên GitHub | File nguồn trong repo |
| --- | --- | --- |
| 1. Python nền cho NLP | [Đọc](https://github.com/danggvuu/NLP302c/blob/main/NLP_REBUILD/lessons/01_foundations/theory.md) | [theory.md](NLP_REBUILD/lessons/01_foundations/theory.md) |
| 2. Regex và tokenization | [Đọc](https://github.com/danggvuu/NLP302c/blob/main/NLP_REBUILD/lessons/02_regex_tokenization/theory.md) | [theory.md](NLP_REBUILD/lessons/02_regex_tokenization/theory.md) |
| 3. Frequency và rule-based NLP | [Đọc](https://github.com/danggvuu/NLP302c/blob/main/NLP_REBUILD/lessons/03_frequency_rules/theory.md) | [theory.md](NLP_REBUILD/lessons/03_frequency_rules/theory.md) |
| 4. NLTK preprocessing | [Đọc](https://github.com/danggvuu/NLP302c/blob/main/NLP_REBUILD/lessons/04_nltk_preprocessing/theory.md) | [theory.md](NLP_REBUILD/lessons/04_nltk_preprocessing/theory.md) |
| 5. POS, NER và dependency | [Đọc](https://github.com/danggvuu/NLP302c/blob/main/NLP_REBUILD/lessons/05_linguistics/theory.md) | [theory.md](NLP_REBUILD/lessons/05_linguistics/theory.md) |
| 6. Vector, xác suất và metric | [Đọc](https://github.com/danggvuu/NLP302c/blob/main/NLP_REBUILD/lessons/06_vectors_metrics/theory.md) | [theory.md](NLP_REBUILD/lessons/06_vectors_metrics/theory.md) |
| 7. Ứng dụng NLP | [Đọc](https://github.com/danggvuu/NLP302c/blob/main/NLP_REBUILD/lessons/07_applications/theory.md) | [theory.md](NLP_REBUILD/lessons/07_applications/theory.md) |
| 8. Chiến thuật PE/FE | [Đọc](https://github.com/danggvuu/NLP302c/blob/main/NLP_REBUILD/lessons/08_exam_strategy/theory.md) | [theory.md](NLP_REBUILD/lessons/08_exam_strategy/theory.md) |

Các tài liệu và bài thực hành khác:

- Bộ học: [README](https://github.com/danggvuu/NLP302c/blob/main/NLP_REBUILD/README.md) ([file gốc](NLP_REBUILD/README.md)), [bắt đầu học](https://github.com/danggvuu/NLP302c/blob/main/NLP_REBUILD/START_HERE.md) ([file gốc](NLP_REBUILD/START_HERE.md)), [ghi tiến độ](https://github.com/danggvuu/NLP302c/blob/main/NLP_REBUILD/PROGRESS.md) ([file gốc](NLP_REBUILD/PROGRESS.md)).
- Tổng hợp đề: [đọc Markdown](https://github.com/danggvuu/NLP302c/blob/main/De_Thi_NLP301c_PE_FE_Tong_Hop.md) ([file gốc](De_Thi_NLP301c_PE_FE_Tong_Hop.md)), [PDF](De_Thi_NLP301c_PE_FE.pdf), [đề mẫu DOCX](NLP301c_%C4%91%E1%BB%81%20m%E1%BA%ABu.docx).
- Bài luyện: [hướng dẫn mock PE/FE](https://github.com/danggvuu/NLP302c/blob/main/NLP_REBUILD/exam/README.md) ([file gốc](NLP_REBUILD/exam/README.md)), [mã FE 60 câu](NLP_REBUILD/exam/fe_mock.py), [chạy PE mock](NLP_REBUILD/run_pe_mock.py), [8 buổi bài tập và lời giải](NLP_REBUILD/lessons/), [đề PE gốc](NLP301c_PE_Practice/1_DE_BAI_VA_LUYEN_TAP/), [đáp án PE gốc](NLP301c_PE_Practice/2_DAP_AN_CHAM_DIEM/).
- Notebook: [ghi chú NLP](note.ipynb), [NLTK/spaCy](note_nltk_spacy.ipynb), [thử nghiệm](test.ipynb), [chatbot](AI_pythoncode/chatbot.ipynb), [5 chương NLTK](Sample/NLP%20with%20Python%20and%20NLTK/), [Regex](Sample/NLP%20Exercises/Regex/Regex%20Code.ipynb), [bài tập Raw](Sample/NLP%20Exercises/Raw/), [bài tập Refined](Sample/NLP%20Exercises/Refined/).
- Mã và thiết lập tham khảo: [NLP302c.py](NLP302c.py), [NLP_Coursera.py](NLP_Coursera.py), [Gemini](gemini.py), [requirements.txt](requirements.txt), [tài nguyên NLTK](nltk_download.txt).

Trên điện thoại, xem notebook và thư mục mã qua [repository GitHub](https://github.com/danggvuu/NLP302c); Pages không có giao diện duyệt thư mục hay chạy notebook. Các bài Python PE/FE chạy trên máy riêng, không được GitHub Pages thực thi. Ví dụ luyện FE trên Mac:

```bash
cd /Users/dangvu/Downloads/NLP/NLP_REBUILD
python3 exam/fe_mock.py
python3 exam/fe_mock.py --topic HMM --count 5
```

## Xem thử trước khi đưa lên mạng

Mở Terminal trên Mac và chạy:

```bash
cd /Users/dangvu/Downloads/NLP
python3 -m http.server 8000
```

Trên Mac, mở [http://localhost:8000/](http://localhost:8000/). Giữ Terminal đang chạy; nhấn `Ctrl+C` khi muốn dừng.

Để xem bằng điện thoại trước khi triển khai:

1. Cho điện thoại và Mac kết nối cùng Wi-Fi.
2. Mở một cửa sổ Terminal khác trên Mac, chạy `ipconfig getifaddr en0` để lấy IP mạng nội bộ. Wi-Fi có thể dùng giao diện khác `en0`; nếu không có kết quả, xem địa chỉ IP trong cài đặt Wi-Fi của macOS.
3. Trên điện thoại, mở `http://LAN-IP:8000/`, thay `LAN-IP` bằng IP vừa lấy, ví dụ `http://192.168.1.10:8000/`. `localhost` trên điện thoại chỉ chính điện thoại, không phải Mac.
4. Giữ Mac bật, không ngủ và server đang chạy. Nếu không vào được, kiểm tra cùng Wi-Fi, quyền firewall cho Python và mạng có chặn thiết bị truy cập nhau hay không.

## Đưa lên GitHub Pages

**Đây là các bước để bạn tự chạy. Tài liệu này chưa xác nhận việc đăng nhập, push hoặc xuất bản Pages thành công.** Repo dùng sẵn là [danggvuu/NLP302c](https://github.com/danggvuu/NLP302c); không cần đổi tên thành `danggvuu.github.io`.

### 1. Đưa các file lên nhánh main

Chạy từng dòng trong Terminal, kiểm tra kết quả trước khi sang dòng tiếp theo. `git status` giúp xem đúng nhánh và các file sắp đưa lên; kiểm tra danh sách staged trước khi commit.

```bash
cd /Users/dangvu/Downloads/NLP
git status
git add README.md index.html study.css language.js translations/ .nojekyll luyen-trac-nghiem.html quiz.js quiz.css quiz/ De_Thi_NLP301c_PE_FE.html HUONG_DAN_HOC_VA_LUYEN_THI_A_TO_Z.html De_Thi_NLP301c_PE_FE_Tong_Hop.md
git diff --cached --stat
git commit -m "Add mobile NLP study portal and Pages guide"
git push origin main
```

`index.html` là trang vào, `study.css` là giao diện dùng chung, `.nojekyll` bỏ qua bước Jekyll. Không cần chạy `npm install` hay build. Nếu bước nào báo lỗi, xử lý lỗi đó trước khi tiếp tục.

### 2. Chọn nguồn xuất bản

Bạn cần quyền quản lý cấu hình Pages của repo. GitHub Free hỗ trợ Pages cho repo public; repo private cần gói trả phí phù hợp. Kiểm tra gói/quyền đang có nếu không thấy tùy chọn, không tự đổi chế độ hiển thị repo.

1. Mở [Settings > Pages của NLP302c](https://github.com/danggvuu/NLP302c/settings/pages).
2. Trong **Build and deployment**, chọn **Source: Deploy from a branch**.
3. Chọn nhánh **main**, thư mục **/(root)** rồi bấm **Save**.
4. Mở tab **Actions**, theo dõi workflow **pages build and deployment** và xem log nếu có bước thất bại.
5. Khi triển khai thành công, quay lại **Settings > Pages**, bấm **Visit site**. Thay đổi có thể mất đến **10 phút** để xuất hiện.
6. Bật **Enforce HTTPS** khi tùy chọn này khả dụng.

**Địa chỉ dự kiến sau khi triển khai thành công:** [https://danggvuu.github.io/NLP302c/](https://danggvuu.github.io/NLP302c/). Đây chưa phải xác nhận website đang hoạt động. Khi đã triển khai, bạn mở địa chỉ này bằng điện thoại ở bất kỳ đâu có mạng; Mac không cần bật.

## Mở nhanh trên điện thoại

- iPhone/iPad: mở URL đã triển khai trong Safari, vào menu **Chia sẻ (Share)** rồi chọn **Thêm vào Màn hình chính (Add to Home Screen)**.
- Android: mở trong Chrome, vào menu ba chấm rồi chọn **Thêm vào màn hình chính**; tên và vị trí menu có thể khác theo thiết bị/phiên bản.
- Đây là lối tắt/bookmark; không bảo đảm cài thành PWA hoặc dùng được khi mất mạng. Một số tài nguyên như font, công thức và link đọc thêm cũng cần mạng.
- Checklist của trang A-Z dùng `localStorage`, chỉ lưu trong cùng trình duyệt và cùng origin (giao thức, tên miền, cổng). Tiến độ không tự đồng bộ giữa Mac và điện thoại; bản localhost, IP nội bộ và Pages cũng có dữ liệu riêng. Xóa dữ liệu trình duyệt có thể làm mất tiến độ.

## Cập nhật nội dung

Sửa file cần thiết, xem thử lại, rồi tự chạy `git status`, `git add <các-file-vừa-sửa>`, `git diff --cached --stat`, `git commit -m "Update NLP study content"` và `git push origin main`. Thay phần `<các-file-vừa-sửa>` bằng tên file thật. Pages sẽ triển khai lại từ `main` và `/(root)`; kiểm tra **Actions** rồi tải lại trang trên điện thoại.

## Xử lý lỗi thường gặp

| Hiện tượng | Cách kiểm tra |
| --- | --- |
| Website báo 404 | URL cần đúng `/NLP302c/`; kiểm tra `index.html` nằm ở gốc nhánh `main`, Pages chọn `main` + `/(root)`, push và workflow triển khai đã thành công. |
| Mất CSS hoặc link sang trang khác bị lỗi | Kiểm tra đã push `study.css`, tên file đúng cả chữ hoa/thường, đường dẫn tương đối như `study.css` và `De_Thi_NLP301c_PE_FE.html`. Đường dẫn `/study.css` bỏ qua đuôi dự án `/NLP302c/`. |
| Vẫn thấy nội dung cũ | Xác nhận commit mới đã lên GitHub và workflow đã xong; chờ tối đa 10 phút, tải lại hoặc thử tab riêng tư trước khi xóa dữ liệu trình duyệt. |
| Markdown hiện ký hiệu `#`, bảng thô hoặc bị tải xuống | Dùng link “Đọc” trên GitHub ở bảng tài liệu; `.nojekyll` không chuyển `.md` thành HTML. |
| Push báo lỗi đăng nhập | Dùng đăng nhập GitHub qua VS Code, GitHub Desktop hoặc PAT (Personal Access Token) cho Git HTTPS. Mật khẩu tài khoản GitHub không dùng để xác thực Git HTTPS; không ghi token vào repo. |
| Bấm file Python nhưng không làm được bài | Pages chỉ phục vụ file tĩnh. Chạy lệnh Python trên máy riêng theo hướng dẫn bộ học. |

## Hướng dẫn chính thức

- [Chọn nhánh và thư mục xuất bản](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
- [Tạo website Pages, kiểm tra triển khai và thời gian cập nhật](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).
- [GitHub Pages là gì, gói hỗ trợ và URL của project site](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages).
