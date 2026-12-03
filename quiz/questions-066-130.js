window.NLP_QUIZ_PARTS = window.NLP_QUIZ_PARTS || [];
window.NLP_QUIZ_PARTS.push({
  start: 66,
  end: 130,
  questions: [
    {
      id: 66,
      prompt: "Which Among The Following Is Important Component Of Natural Language Processig?",
      options: ["Representation", "Description", "Exposion", "Narration"],
      sourceKey: "A",
      topic: "foundations",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Biểu diễn chuyển ngôn ngữ thành dạng máy tính có thể xử lý, chẳng hạn token, cây cú pháp hoặc vector. Vì vậy A là thành phần nền tảng phù hợp nhất trong các lựa chọn. Ví dụ, câu ‘Lan mua cà phê’ có thể được tách thành token rồi biểu diễn bằng vector để mô hình dự đoán ý định mua hàng.",
        en: "Representation puts language into forms a computer can process, such as tokens, parse trees, or vectors. This makes A the most appropriate foundational component among the choices. For example, ‘Lan bought coffee’ can be split into tokens and represented as vectors so a model can predict a purchase intent."
      },
      optionExplanations: {
        vi: [
          "Đúng: representation là cách mã hóa ngôn ngữ thành token, cấu trúc hoặc vector để thuật toán xử lý.",
          "Description chỉ là sự mô tả nói chung, không phải tên thành phần kỹ thuật chuẩn của NLP trong câu hỏi này.",
          "Exposion (có lẽ là exposition) không phải thành phần NLP chuẩn và không chỉ ra cách máy biểu diễn ngôn ngữ.",
          "Narration là việc kể chuyện hoặc trình bày diễn tiến, không phải bước biểu diễn dữ liệu ngôn ngữ cho mô hình."
        ],
        en: [
          "Correct: representation encodes language as tokens, structures, or vectors that algorithms can process.",
          "Description is a general act of describing, not the standard technical component intended here.",
          "Exposion, apparently a misspelling of exposition, is not a standard NLP component and does not specify a machine representation.",
          "Narration means telling or presenting a story, not representing linguistic data for a model."
        ]
      },
      theory: "index.html#bieu-dien-hoc-may"
    },
    {
      id: 67,
      prompt: "The word bank can be (river bank or financial institution) it denotes",
      options: ["Antonymy", "Polysemy", "Homonyms", "Synonymy"],
      sourceKey: "B",
      topic: "semantics",
      type: "single",
      answers: [2],
      status: "conditional",
      explanation: {
        vi: "Câu này được chấm theo phân biệt hẹp: hai nghĩa bank ‘bờ sông’ và ‘tổ chức tài chính’ không liên hệ nên là homonymy, chọn C. Một số tài liệu dùng polysemy theo nghĩa rộng hơn, nhưng không áp dụng quy ước đó cho khóa chấm của câu này. Ví dụ, trong ‘ngồi bên bờ sông’ và ‘gửi tiền vào ngân hàng’, ngữ cảnh xác định nghĩa của bank.",
        en: "This item uses the narrow distinction: the unrelated river-edge and financial-institution senses of bank are homonyms, so select C. Some sources use polysemy more broadly, but that convention is not used for this item's grading key. For example, context identifies the intended sense of bank in ‘sit by the bank of the river’ versus ‘put money in the bank.’"
      },
      optionExplanations: {
        vi: [
          "Antonymy nói về các nghĩa đối lập như hot và cold, không trực tiếp mô tả hai nghĩa của bank.",
          "Theo phân biệt hẹp được dùng để chấm câu này, polysemy chỉ các nghĩa có liên hệ; hai nghĩa bank đang xét không liên hệ nên không chọn B. Một số tài liệu dùng thuật ngữ rộng hơn.",
          "Homonymy phù hợp theo quy ước hẹp vì bank ‘bờ sông’ và bank ‘tổ chức tài chính’ không liên hệ về nghĩa.",
          "Synonymy nói về các từ hoặc nghĩa gần tương đương như big và large, không phải các nghĩa khác nhau của bank."
        ],
        en: [
          "Antonymy concerns contrasting meanings such as hot and cold, not the two senses of bank here.",
          "Under the narrow distinction used for grading here, polysemy covers related senses; the two bank senses at issue are unrelated, so do not select B. Some sources use the term more broadly.",
          "Homonymy fits the narrow convention because bank meaning ‘river edge’ and bank meaning ‘financial institution’ are unrelated.",
          "Synonymy concerns near-equivalent words or senses such as big and large, not distinct senses of bank."
        ]
      },
      note: {
        vi: "Khóa chấm chọn C theo cách phân biệt hẹp giữa homonymy và polysemy; một số tài liệu, gồm phụ lục SLP 2025 được dẫn, dùng polysemy rộng và xếp bank vào đó. Đây là quy ước học thuật của câu hỏi, không phải khẳng định rằng mọi tài liệu đều phân loại giống nhau.",
        en: "The grading key selects C using the narrow homonymy/polysemy distinction; some sources, including the cited 2025 SLP appendix, use broad polysemy and include bank. This is the item's stated taxonomy, not a claim that all sources classify it the same way."
      },
      theory: "index.html#ngu-nghia",
      references: ["https://web.stanford.edu/~jurafsky/slp3/old_oct19/C.pdf", "https://web.stanford.edu/~jurafsky/slp3/old_aug25/I.pdf"]
    },
    {
      id: 68,
      prompt: "Which of the following includes major tasks of NLP?",
      options: ["Automatic Summarization", "Discourse Analysis", "Machine Translation", "All of the others"],
      sourceKey: "D",
      topic: "applications",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "Tóm tắt, phân tích diễn ngôn và dịch máy đều thuộc các tác vụ xử lý ngôn ngữ tự nhiên. D bao gồm đầy đủ ba ví dụ này. Ví dụ, một trợ lý có thể rút gọn email, theo dõi mạch hội thoại và dịch email đó sang tiếng Việt.",
        en: "Summarization, discourse analysis, and machine translation are all natural language processing tasks. D includes all three examples. For example, an assistant can shorten an email, track its conversational structure, and translate it into Vietnamese."
      },
      optionExplanations: {
        vi: [
          "Automatic Summarization tạo bản ngắn hơn nhưng vẫn giữ ý chính của tài liệu.",
          "Discourse Analysis xem xét quan hệ giữa các câu, lượt lời và mục đích trong văn bản hoặc hội thoại.",
          "Machine Translation chuyển nội dung giữa hai ngôn ngữ tự nhiên.",
          "Đúng: All of the others bao gồm cả ba tác vụ NLP được nêu ở A, B và C."
        ],
        en: [
          "Automatic summarization creates a shorter version while preserving a document’s main ideas.",
          "Discourse analysis examines relations among sentences, turns, and communicative purposes in text or dialogue.",
          "Machine translation transfers content between two natural languages.",
          "Correct: All of the others includes all three NLP tasks listed in A, B, and C."
        ]
      },
      theory: "index.html#tac-vu-ngon-ngu"
    },
    {
      id: 69,
      prompt: "Dissimilarity between words expressed using cosine similarity will have values significantly higher than 0.5",
      options: ["True", "False"],
      sourceKey: "A",
      topic: "representations",
      type: "single",
      answers: [1],
      status: "corrected",
      explanation: {
        vi: "Cosine similarity cao biểu thị các vector có hướng gần nhau, không phải độ khác biệt cao. Cosine distance thường bằng 1 trừ cosine similarity, và 0.5 không phải ngưỡng phân biệt phổ quát nên đáp án là False. Ví dụ, vector của ‘mèo’ và ‘chó’ có similarity cao thì chúng được xem là gần nhau, không phải khác biệt lớn.",
        en: "High cosine similarity means vectors point in similar directions, rather than indicating high dissimilarity. Cosine distance is commonly one minus cosine similarity, and 0.5 is not a universal decision threshold, so the answer is False. For example, a high similarity between the vectors for ‘cat’ and ‘dog’ indicates relatedness, not large dissimilarity."
      },
      optionExplanations: {
        vi: [
          "True không phù hợp: similarity cao thường biểu thị tương đồng, nên không thể tự nó biểu thị bất tương đồng cao.",
          "False đúng: cosine similarity và dissimilarity không cùng tăng; còn ngưỡng 0.5 cũng không phổ quát."
        ],
        en: [
          "True is not appropriate: high similarity normally indicates related vectors, not high dissimilarity.",
          "False is correct: cosine similarity and dissimilarity do not rise together, and 0.5 is not a universal threshold."
        ]
      },
      theory: "index.html#vector",
      references: ["https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html", "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_distances.html"]
    },
    {
      id: 70,
      prompt: "What is Natural Language Processing good for?",
      options: ["Summarize blocks of text", "Automatically generate keyword tags", "Identify the type of entity extracted", "All of the others"],
      sourceKey: "D",
      topic: "applications",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "NLP có thể tóm tắt văn bản, tạo nhãn từ khóa và xác định loại thực thể. Vì cả ba ứng dụng đều hợp lệ, D là đáp án đầy đủ. Ví dụ, với bài báo, hệ thống có thể tạo phần tóm tắt, gắn thẻ ‘bóng đá’ và đánh dấu Hà Nội là địa điểm.",
        en: "NLP can summarize text, generate keyword tags, and identify entity types. Since all three applications are valid, D is the complete answer. For a news article, for example, a system can write a summary, assign a ‘football’ tag, and mark Hanoi as a location."
      },
      optionExplanations: {
        vi: [
          "Summarize blocks of text là ứng dụng tóm tắt tự động, rút gọn nhiều câu thành ý chính.",
          "Automatically generate keyword tags là ứng dụng phát hiện từ hoặc cụm đại diện chủ đề để gắn nhãn tài liệu.",
          "Identify the type of entity extracted là nhận dạng thực thể và phân loại người, tổ chức, địa điểm hoặc loại khác.",
          "Đúng: All of the others bao quát cả ba khả năng hợp lệ ở A, B và C."
        ],
        en: [
          "Summarize blocks of text is automatic summarization, reducing many sentences to their main points.",
          "Automatically generate keyword tags identifies representative words or phrases for labeling a document.",
          "Identify the type of entity extracted is named-entity recognition and classification into people, organizations, places, or other types.",
          "Correct: All of the others covers all three valid capabilities in A, B, and C."
        ]
      },
      theory: "index.html#tac-vu-ngon-ngu"
    },
    {
      id: 71,
      prompt: "The more hidden layers a neural network has, the better it can predict desired outputs for new inputs that it was not trained with.",
      options: ["True", "False"],
      sourceKey: "B",
      topic: "models",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Thêm tầng có thể tăng khả năng biểu diễn nhưng không bảo đảm dự đoán tốt hơn trên dữ liệu mới. Khả năng khái quát còn phụ thuộc dữ liệu, tối ưu hóa và kiểm soát quá khớp nên phát biểu là sai. Ví dụ, mạng quá sâu có thể ghi nhớ mọi câu trong bộ huấn luyện nhưng dự đoán kém một câu đánh giá mới.",
        en: "Adding layers can increase representational capacity but does not guarantee better predictions on unseen inputs. Generalization also depends on data, optimization, and overfitting control, so the statement is false. For example, an overly deep network may memorize every training review yet perform poorly on a new review."
      },
      optionExplanations: {
        vi: [
          "True bỏ qua quá khớp và chất lượng dữ liệu: nhiều tầng chỉ tăng năng lực mô hình, không tự bảo đảm tổng quát hóa.",
          "False đúng: hiệu năng trên dữ liệu mới cần được kiểm tra và phụ thuộc nhiều yếu tố ngoài số tầng ẩn."
        ],
        en: [
          "True overlooks overfitting and data quality: more layers add capacity but do not guarantee generalization.",
          "False is correct: performance on new data must be evaluated and depends on more than the number of hidden layers."
        ]
      },
      theory: "index.html#bieu-dien-hoc-may"
    },
    {
      id: 72,
      prompt: "In the English language inflectional morphemes can be",
      options: ["Prefixes, Suffixes and Infixes", "Suffixes only", "Infixes Only"],
      sourceKey: "B",
      topic: "morphology",
      type: "single",
      answers: [1],
      status: "conditional",
      explanation: {
        vi: "Trong cách phân loại phụ tố biến tố tiếng Anh thông thường, các phụ tố như -s, -ed và -ing đều là hậu tố nên chọn B. Điều này không có nghĩa mọi biến tố đều là thêm hậu tố, vì các dạng bất quy tắc như sang hoặc went dùng cơ chế khác. Ví dụ, cat đổi thành cats bằng hậu tố, còn go đổi thành went mà không gắn một hậu tố đều đặn.",
        en: "In the usual classification of English inflectional affixes, endings such as -s, -ed, and -ing are suffixes, making B the intended answer. This does not mean all inflection consists of suffix addition, since irregular forms such as sang or went use other mechanisms. For example, cat becomes cats with a suffix, whereas go becomes went without a regular suffix."
      },
      optionExplanations: {
        vi: [
          "Phương án này mở rộng thành tiền tố, hậu tố và trung tố, nhưng tiếng Anh chuẩn chủ yếu dùng hậu tố cho biến tố; nó không phải đáp án dự kiến của phân loại này.",
          "Đúng theo cách dạy thông thường: số nhiều, thì quá khứ và tiếp diễn thường được đánh dấu bằng hậu tố.",
          "Infixes Only không phù hợp vì tiếng Anh không đánh dấu biến tố chủ yếu bằng hình vị chèn giữa thân từ."
        ],
        en: [
          "This option includes prefixes, suffixes, and infixes, but standard English mainly uses suffixes for inflection and this is not the intended classification.",
          "Correct under the usual teaching convention: plural, past, and progressive forms are commonly marked with suffixes.",
          "Infixes Only does not fit because English does not mainly mark inflection with morphemes inserted inside stems."
        ]
      },
      theory: "index.html#hinh-thai-mo-rong"
    },
    {
      id: 73,
      prompt: "Which of the following models can be used for the purpose of document similarity?",
      options: ["Training a word 2 vector model on the corpus that learns context present in the document", "Training a bag of words model that learns occurrence of words in the document", "Creating a document-term matrix and using cosine similarity for each document", "All of the others"],
      sourceKey: "D",
      topic: "representations",
      type: "single",
      answers: [3],
      status: "conditional",
      explanation: {
        vi: "Vector từ có thể được tổng hợp thành vector tài liệu, còn bag-of-words và ma trận tài liệu-từ cũng cho phép so sánh tài liệu. D đúng với điều kiện chọn thêm cách tổng hợp và độ đo phù hợp, vì word2vec riêng lẻ chỉ tạo vector cho từ. Ví dụ, hai bài viết có thể được so sánh bằng cosine trên vector trung bình của từ hoặc trên hàng tương ứng trong ma trận tài liệu-từ.",
        en: "Word vectors can be aggregated into document vectors, while bag-of-words and document-term matrices also support document comparison. D is valid when suitable aggregation and similarity measures are supplied, because word2vec alone produces word vectors. For example, two articles can be compared with cosine similarity on averaged word vectors or on rows of a document-term matrix."
      },
      optionExplanations: {
        vi: [
          "Có thể dùng word2vec nếu tổng hợp các vector từ thành vector tài liệu; mô hình riêng lẻ chưa phải vector tài liệu hoàn chỉnh.",
          "Bag-of-words ghi nhận sự xuất hiện hoặc tần suất từ, tạo biểu diễn để tính độ tương đồng giữa tài liệu.",
          "Ma trận tài liệu-từ cho phép lấy hai hàng tài liệu và dùng cosine hoặc độ đo khác để so sánh.",
          "Đúng theo điều kiện trên: cả ba cách đều có thể phục vụ độ tương đồng khi được dùng với bước xử lý phù hợp."
        ],
        en: [
          "Word2vec can be used if its word vectors are aggregated into a document vector; the model alone is not a complete document representation.",
          "Bag of words records word occurrence or frequency and provides a representation from which document similarity can be computed.",
          "A document-term matrix lets us compare document rows with cosine similarity or another distance measure.",
          "Correct with the stated qualification: all three approaches can support similarity when used with the necessary processing."
        ]
      },
      theory: "index.html#vector"
    },
    {
      id: 74,
      prompt: "What is Machine Translation?",
      options: ["Converts one human language to another", "Converts human language to machine language", "Converts any human language to English", "Converts Machine language to human language"],
      sourceKey: "A",
      topic: "applications",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Dịch máy tự động chuyển nội dung từ một ngôn ngữ tự nhiên sang ngôn ngữ tự nhiên khác. Ngôn ngữ đích không bắt buộc là tiếng Anh, và tác vụ này không phải biên dịch sang mã máy. Ví dụ, ứng dụng có thể dịch ‘Chào buổi sáng’ từ tiếng Việt sang tiếng Nhật khi người dùng đi du lịch.",
        en: "Machine translation automatically renders content from one natural language into another. The target need not be English, and the task is not compilation into machine code. For example, an app can translate ‘Chào buổi sáng’ from Vietnamese into Japanese for a traveler."
      },
      optionExplanations: {
        vi: [
          "Đúng: machine translation chuyển một ngôn ngữ tự nhiên của con người sang một ngôn ngữ tự nhiên khác.",
          "Chuyển ngôn ngữ người sang ngôn ngữ máy là biên dịch hoặc lập trình, không phải dịch giữa hai ngôn ngữ tự nhiên.",
          "Tiếng Anh chỉ là một ngôn ngữ đích có thể có; dịch máy cũng dịch giữa nhiều cặp ngôn ngữ khác.",
          "Đây là chiều chuyển từ mã máy sang ngôn ngữ người, không phải bài toán dịch ngôn ngữ tự nhiên được hỏi."
        ],
        en: [
          "Correct: machine translation converts one human natural language into another human natural language.",
          "Converting human language to machine language is compilation or programming, not translation between natural languages.",
          "English is only one possible target; machine translation also handles many other language pairs.",
          "This describes converting machine code to human language, not the natural-language translation task asked about."
        ]
      },
      theory: "index.html#tac-vu-ngon-ngu"
    },
    {
      id: 75,
      prompt: "Words may have multiple meanings. This leads to what type of ambiguity in NLP?",
      options: ["Syntactic ambiguity", "Anaphoric ambiguity", "Semantic ambiguity", "Lexical ambiguity"],
      sourceKey: "D",
      topic: "semantics",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "Một từ có nhiều nghĩa tạo ra mơ hồ từ vựng vì cần chọn nghĩa phù hợp trong ngữ cảnh. D là nhãn cụ thể nhất, dù hiện tượng này cũng liên quan đến mơ hồ ngữ nghĩa theo nghĩa rộng. Ví dụ, trong ‘I deposited cash at the bank’ và ‘we sat on the river bank’, ngữ cảnh chọn nghĩa tài chính hoặc bờ sông.",
        en: "A word with multiple meanings creates lexical ambiguity because its intended sense must be selected from context. D is the most specific label, although this also concerns semantic ambiguity in a broader sense. For example, context selects the financial or river-edge sense in ‘I deposited cash at the bank’ and ‘we sat on the river bank.’"
      },
      optionExplanations: {
        vi: [
          "Syntactic ambiguity là nhiều cách phân tích cấu trúc câu, không phải nhiều nghĩa của riêng một từ.",
          "Anaphoric ambiguity xảy ra khi chưa rõ một biểu thức như it hoặc she quy chiếu đến thực thể nào.",
          "Semantic ambiguity là nhãn rộng cho nhiều cách hiểu nghĩa, nhưng chưa cụ thể bằng lexical ambiguity trong câu hỏi này.",
          "Đúng: lexical ambiguity là sự mơ hồ do một từ hoặc mục từ có nhiều nghĩa khả dĩ."
        ],
        en: [
          "Syntactic ambiguity is caused by multiple sentence-structure analyses, not by multiple senses of one word alone.",
          "Anaphoric ambiguity occurs when it is unclear which entity an expression such as it or she refers to.",
          "Semantic ambiguity is a broad label for multiple interpretations, but it is less specific here than lexical ambiguity.",
          "Correct: lexical ambiguity is uncertainty caused by a word or lexeme having multiple possible senses."
        ]
      },
      theory: "index.html#mo-ho-ngu-canh"
    },
    {
      id: 76,
      prompt: "You created a document term matrix on the input data of 20K documents for a Machine learning model. Which of the following can be used to reduce the dimensions of data? 1. Keyword Normalization 2. Latent Semantic Indexing 3. Latent Dirichlet Allocation",
      options: ["only 1", "2,3", "1, 3", "1, 2, 3"],
      sourceKey: "D",
      topic: "representations",
      type: "single",
      answers: [3],
      status: "conditional",
      explanation: {
        vi: "Chuẩn hóa có thể gộp các biến thể từ, LSI chiếu xuống không gian hạng thấp và LDA biểu diễn tài liệu bằng phân bố chủ đề. Chọn D khi chuẩn hóa thực sự giảm vốn từ và số chiều ẩn hoặc số chủ đề được đặt nhỏ hơn số đặc trưng ban đầu. Ví dụ, gộp ‘connect’, ‘connected’ và ‘connecting’ rồi dùng LSI 100 chiều thay cho hàng chục nghìn cột giúp mô hình học nhẹ hơn.",
        en: "Normalization can merge word variants, LSI projects into a lower-rank space, and LDA represents documents through topic distributions. Choose D when normalization actually reduces the vocabulary and the latent dimension or topic count is smaller than the original feature count. For example, merging ‘connect,’ ‘connected,’ and ‘connecting’ and using 100 LSI dimensions instead of tens of thousands of columns makes learning lighter."
      },
      optionExplanations: {
        vi: [
          "Keyword normalization có thể giảm số cột bằng cách gộp chữ hoa, biến thể chính tả hoặc các dạng từ, nếu quy tắc được chọn phù hợp.",
          "LSI phân rã ma trận và chiếu dữ liệu vào không gian hạng thấp, nên thường là kỹ thuật giảm chiều trực tiếp.",
          "LDA biểu diễn tài liệu bằng số chủ đề ít hơn số từ, vì vậy cũng có thể tạo đặc trưng chiều thấp.",
          "Đúng theo điều kiện của đề: cả ba bước đều có thể góp phần giảm số chiều khi tham số và quy tắc được đặt để thật sự nén dữ liệu."
        ],
        en: [
          "Keyword normalization can reduce columns by merging case, spelling, or word-form variants when appropriate rules are used.",
          "LSI factorizes the matrix and projects data into a lower-rank space, making it a direct dimensionality-reduction technique.",
          "LDA represents documents with a smaller set of topic proportions than the vocabulary, so it can create lower-dimensional features.",
          "Correct under the question’s conditions: all three can reduce dimensionality when their rules and dimensions are configured to compress the data."
        ]
      },
      theory: "index.html#bieu-dien-hoc-may"
    },
    {
      id: 77,
      prompt: "What does 'discourse' refer to in the study of language?",
      options: ["the vocabulary of a text", "the structure, organisation and layout of a text", "the meaning behind the vocabulary of a text", "the mode of a text"],
      sourceKey: "B",
      topic: "discourse",
      type: "single",
      answers: [1],
      status: "conditional",
      explanation: {
        vi: "Diễn ngôn xét ngôn ngữ liên kết trong văn bản hoặc hội thoại, bao gồm tổ chức và quan hệ giữa các phát ngôn. B gần nhất nếu hiểu structure và organisation theo nghĩa đó, nhưng bố cục trình bày đơn thuần không định nghĩa đầy đủ diễn ngôn. Ví dụ, trong một email xin nghỉ, diễn ngôn bao gồm thứ tự nêu lý do, lời đề nghị và lời cảm ơn chứ không chỉ danh sách từ.",
        en: "Discourse concerns connected language in texts or conversations, including organization and relations between utterances. B is closest when structure and organization have that meaning, but visual layout alone does not fully define discourse. For example, in a leave-request email, discourse includes the order of the reason, request, and thanks, not just the word list."
      },
      optionExplanations: {
        vi: [
          "Vocabulary là tập từ được dùng, nhưng chỉ liệt kê từ không cho biết chúng liên kết thành văn bản như thế nào.",
          "Đúng gần nhất: discourse quan tâm đến cấu trúc và tổ chức của văn bản hoặc hội thoại trong ngữ cảnh.",
          "Meaning behind vocabulary nghiêng về ngữ nghĩa; diễn ngôn còn xét quan hệ giữa câu, người nói và tình huống.",
          "Mode of a text chỉ là thể loại hoặc phương thức trình bày, không bao quát toàn bộ tổ chức và liên kết diễn ngôn."
        ],
        en: [
          "Vocabulary is the set of words used, but a word list does not show how they form a connected text.",
          "Closest and intended: discourse concerns the structure and organization of text or conversation in context.",
          "Meaning behind vocabulary points toward semantics; discourse also considers relations among sentences, speakers, and situations.",
          "The mode of a text is its genre or presentation style and does not cover discourse organization and cohesion."
        ]
      },
      theory: "index.html#dien-ngon"
    },
    {
      id: 78,
      prompt: "Morphemes that cannot stand alone and are typically attached to another to become a meaningful word is called,",
      options: ["Free morphemes", "Bound morphemes", "Derived morphemes", "Lexical morphemes"],
      sourceKey: "B",
      topic: "morphology",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Hình vị bị ràng buộc không thể xuất hiện độc lập như một từ và phải kết hợp với hình vị khác. Chẳng hạn un- và -ness là hình vị bị ràng buộc, khác với hình vị tự do như kind. Ví dụ, trong ‘unkindness’, un- và -ness chỉ có nghĩa đầy đủ khi gắn quanh kind.",
        en: "A bound morpheme cannot occur independently as a word and must combine with another morpheme. For example, un- and -ness are bound morphemes, unlike the free morpheme kind. In ‘unkindness,’ for example, un- and -ness get their full role by attaching around kind."
      },
      optionExplanations: {
        vi: [
          "Free morphemes có thể đứng một mình như kind hoặc book, nên trái với đặc điểm không thể đứng độc lập trong đề.",
          "Đúng: bound morphemes phải gắn với hình vị khác, như un- trong unkind hoặc -ness trong kindness.",
          "Derived morpheme nói về hình vị hoặc từ được tạo qua phái sinh, không phải tiêu chí đứng độc lập hay bị ràng buộc.",
          "Lexical morphemes thường mang nghĩa nội dung như cat hoặc run; chúng có thể là hình vị tự do và không phải tên phân loại cần tìm."
        ],
        en: [
          "Free morphemes can stand alone as words such as kind or book, contrary to the property described in the question.",
          "Correct: bound morphemes must attach to another morpheme, as un- in unkind or -ness in kindness.",
          "Derived morpheme refers to formation through derivation, not to whether a morpheme can stand independently.",
          "Lexical morphemes usually carry content meaning such as cat or run; they can be free and are not the requested category."
        ]
      },
      theory: "index.html#hinh-thai-mo-rong"
    },
    {
      id: 79,
      prompt: "Which of the following is not an error correction and detection code?",
      options: ["Block code", "Convolutional codes", "Passive codes", "Turbo codes"],
      sourceKey: "C",
      topic: "other",
      type: "single",
      answers: [2],
      status: "outside",
      explanation: {
        vi: "Mã khối, mã tích chập và mã turbo là các họ mã kiểm soát lỗi được dùng trong truyền tin. Passive codes không phải tên một họ mã kiểm soát lỗi tiêu chuẩn trong danh sách này nên chọn C. Ví dụ, mã turbo có thể giúp khôi phục tin nhắn bị nhiễu khi điện thoại nhận tín hiệu yếu.",
        en: "Block, convolutional, and turbo codes are established families of error-control codes used in communication. Passive codes is not a standard error-control code family in this list, making C the answer. For example, a turbo code can help recover a corrupted message when a phone receives a weak signal."
      },
      optionExplanations: {
        vi: [
          "Block code chia dữ liệu thành khối và thêm bit dư để phát hiện hoặc sửa lỗi.",
          "Convolutional codes mã hóa chuỗi liên tục bằng trạng thái và các bit dư, là một họ mã kiểm soát lỗi.",
          "Passive codes không phải tên họ mã kiểm soát lỗi chuẩn trong ngữ cảnh câu hỏi, nên là lựa chọn cần tìm.",
          "Turbo codes là họ mã sửa lỗi có hiệu năng cao, thường dùng trong các hệ thống thông tin liên lạc."
        ],
        en: [
          "A block code divides data into blocks and adds redundancy for detecting or correcting errors.",
          "Convolutional codes encode a continuous sequence through states and redundancy and are an error-control family.",
          "Passive codes is not a standard error-control code family in this context, so it is the requested choice.",
          "Turbo codes are high-performance error-correcting codes used in communication systems."
        ]
      },
      note: {
        vi: "Câu này thuộc lý thuyết mã và truyền thông, ngoài phạm vi NLP tính toán. Liên kết lý thuyết dẫn về phần tổng quan để phân biệt phạm vi.",
        en: "This question belongs to coding and communication theory, outside computational NLP. The theory link leads to the overview for scope clarification."
      },
      theory: "index.html#nlp-tong-quan"
    },
    {
      id: 80,
      prompt: "The most widely used stemmer algorithm is",
      options: ["Viterbi Algorithm", "Porter Algorithm", "Decision Algorithm", "Stemmer Algorithm"],
      sourceKey: "B",
      topic: "preprocessing",
      type: "single",
      answers: [1],
      status: "conditional",
      explanation: {
        vi: "Porter là thuật toán stemming tiếng Anh nổi tiếng, dùng các quy tắc cắt hậu tố nên B là đáp án dự kiến. Cụm most widely used không phải thứ hạng được bảo đảm cho mọi ngôn ngữ, thời điểm và ứng dụng. Ví dụ, Porter có thể rút ‘connected’ và ‘connecting’ về một stem gần nhau để tìm kiếm tài liệu, dù stem đó không nhất thiết là từ điển.",
        en: "Porter is a well-known English stemming algorithm based on suffix-removal rules, so B is the intended answer. The phrase most widely used is not a guaranteed ranking across all languages, periods, and applications. For example, Porter may reduce ‘connected’ and ‘connecting’ to related stems for search, even when the stem is not a dictionary word."
      },
      optionExplanations: {
        vi: [
          "Viterbi tìm chuỗi trạng thái có xác suất cao nhất trong các mô hình như HMM, không phải thuật toán stemming phổ biến.",
          "Đúng theo quy ước nhập môn: Porter là thuật toán stemming tiếng Anh kinh điển dựa trên cắt hậu tố.",
          "Decision Algorithm là tên chung, không xác định một thuật toán stemming chuẩn trong các lựa chọn.",
          "Stemmer Algorithm chỉ là mô tả loại công cụ, không phải tên riêng của thuật toán được hỏi."
        ],
        en: [
          "Viterbi finds the most likely state sequence in models such as HMMs; it is not a common stemming algorithm.",
          "Correct under the introductory convention: Porter is a classic English stemmer based on suffix removal.",
          "Decision Algorithm is a generic phrase, not a specified standard stemming algorithm here.",
          "Stemmer Algorithm merely describes a type of tool and is not the proper name of the intended algorithm."
        ]
      },
      theory: "index.html#hinh-thai"
    },
    {
      id: 81,
      prompt: "Which of the following is not a primitive operation of a regular expression?",
      options: ["Concatenation", "Closure", "Union", "Projection"],
      sourceKey: "D",
      topic: "foundations",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "Biểu thức chính quy hình thức được xây dựng bằng hợp, nối và phép lặp Kleene trên các biểu thức cơ sở. Phép chiếu không nằm trong ba phép tạo biểu thức nguyên thủy này nên chọn D. Ví dụ, biểu thức `(ab|cd)*` dùng hợp để chọn ab hoặc cd, nối các ký tự và closure để lặp cả nhóm.",
        en: "Formal regular expressions are built using union, concatenation, and Kleene closure over basic expressions. Projection is not one of these three primitive construction operations, so D is correct. For example, `(ab|cd)*` uses union to choose ab or cd, concatenation within each pair, and closure to repeat the group."
      },
      optionExplanations: {
        vi: [
          "Concatenation nối các biểu thức theo thứ tự, như a rồi b để tạo chuỗi ab.",
          "Closure, thường là Kleene star, cho phép lặp biểu thức từ không lần đến nhiều lần.",
          "Union cho phép chọn một trong các biểu thức, như a|b để khớp a hoặc b.",
          "Projection là phép biến đổi trong các lĩnh vực khác, không phải phép tạo nguyên thủy của biểu thức chính quy."
        ],
        en: [
          "Concatenation places expressions in sequence, such as a followed by b to form ab.",
          "Closure, commonly Kleene star, permits an expression to repeat zero or more times.",
          "Union selects among expressions, such as a|b to match either a or b.",
          "Projection is an operation used in other areas and is not a primitive regular-expression constructor."
        ]
      },
      theory: "index.html#regex-automata"
    },
    {
      id: 82,
      prompt: "____transfers linear sequences of words into structures",
      options: ["Semantic Analysis", "Tokens", "Lexical Analysis", "Discourse"],
      sourceKey: "A",
      topic: "syntax",
      type: "single",
      answers: [0],
      status: "outside",
      explanation: {
        vi: "Chuyển chuỗi từ thành cấu trúc ngữ pháp là phân tích cú pháp, hay parsing. Lựa chọn đó bị thiếu nên không thể dùng A, vốn là phân tích ngữ nghĩa, làm đáp án đúng thay thế. Ví dụ, parser biến ‘The child sleeps’ thành cấu trúc có chủ ngữ The child và vị ngữ sleeps; không lựa chọn nào nêu đúng thao tác này.",
        en: "Turning a word sequence into grammatical structure is syntactic analysis, or parsing. That option is missing, so A, semantic analysis, cannot serve as a correct substitute. For example, a parser turns ‘The child sleeps’ into a structure with subject The child and predicate sleeps; none of the choices names that operation."
      },
      optionExplanations: {
        vi: [
          "Semantic Analysis diễn giải nghĩa của cấu trúc đã có, chẳng hạn hiểu child là người, chứ không phải dựng cây cú pháp.",
          "Tokens chỉ là các đơn vị được tách ra như The, child và sleeps; bản thân token chưa phải cấu trúc ngữ pháp.",
          "Lexical Analysis xử lý từ hoặc mục từ, như nhận diện dạng từ và từ loại, trước khi dựng quan hệ cú pháp.",
          "Discourse xét quan hệ ở cấp văn bản hoặc hội thoại; nó không phải tên của bước biến chuỗi từ thành cấu trúc câu."
        ],
        en: [
          "Semantic analysis interprets the meaning of an existing structure, such as understanding child as a person, rather than building a parse tree.",
          "Tokens are units split from the input, such as The, child, and sleeps; tokens alone are not grammatical structure.",
          "Lexical analysis handles words or lexemes, such as identifying word forms and parts of speech, before syntactic relations are built.",
          "Discourse concerns relations across a text or conversation; it is not the step that turns a word sequence into a sentence structure."
        ]
      },
      note: {
        vi: "Giữ nguyên các phương án gốc và bỏ chấm điểm vì thiếu đáp án phù hợp.",
        en: "The original choices are preserved and grading is disabled because the appropriate answer is absent."
      },
      theory: "index.html#regex-automata",
      references: ["https://www.nltk.org/book/ch08.html"]
    },
    {
      id: 83,
      prompt: "Which data is used to use supervised approach for Machine translation",
      options: ["Plain text", "Labelled text", "Dictionary", "Vectors"],
      sourceKey: "C",
      topic: "applications",
      type: "single",
      answers: [1],
      status: "corrected",
      explanation: {
        vi: "Dịch máy có giám sát học từ các cặp câu nguồn và bản dịch đích được căn chỉnh, nên Labelled text là lựa chọn gần nhất. Từ điển có thể hỗ trợ hệ thống nhưng không thay thế dữ liệu song song cung cấp đầu ra đích để huấn luyện. Ví dụ, hàng ‘How are you?’–‘Bạn khỏe không?’ cho mô hình biết bản dịch đích cần học.",
        en: "Supervised machine translation learns from aligned source sentences and target translations, making Labelled text the closest choice. A dictionary can assist the system but does not replace parallel examples that supply training targets. For example, the pair ‘How are you?’–‘Bạn khỏe không?’ tells the model which target translation to learn."
      },
      optionExplanations: {
        vi: [
          "Plain text không có bản dịch đích hoặc nhãn tương ứng, nên chỉ là dữ liệu chưa giám sát nếu đứng một mình.",
          "Đúng gần nhất: labelled text, cụ thể là các cặp câu nguồn-đích, cung cấp mục tiêu để học có giám sát.",
          "Dictionary cho ánh xạ hoặc nghĩa từ nhưng không chứa đủ ví dụ câu và trật tự ngữ cảnh để làm dữ liệu huấn luyện chính.",
          "Vectors là biểu diễn đầu vào có thể được tạo sau tiền xử lý, không phải nhãn dịch gốc cho học có giám sát."
        ],
        en: [
          "Plain text has no target translations or aligned labels, so by itself it is unlabelled data.",
          "Closest and intended: labelled text, specifically source-target sentence pairs, supplies supervised training targets.",
          "A dictionary supplies word mappings or senses but not enough sentence-level contextual examples to be the main training data.",
          "Vectors are representations that may be created during preprocessing, not the original translation labels."
        ]
      },
      theory: "index.html#tac-vu-ngon-ngu",
      references: ["https://arxiv.org/abs/1409.3215"]
    },
    {
      id: 84,
      prompt: "What scope ambiguity involves?",
      options: ["Operators and quantifiers", "Parameters and arguments", "Tokens", "None of Above"],
      sourceKey: "A",
      topic: "semantics",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Mơ hồ phạm vi xuất hiện khi toán tử hoặc lượng từ có thể bao phủ các phần khác nhau của biểu thức. Thứ tự phạm vi của every và a có thể làm thay đổi cách hiểu, nên A phù hợp. Ví dụ, ‘Every student read a book’ có thể nói về một cuốn sách chung hoặc mỗi sinh viên đọc một cuốn khác nhau.",
        en: "Scope ambiguity arises when operators or quantifiers can take scope over different parts of an expression. Different scope orders for every and a can change the interpretation, making A appropriate. For example, ‘Every student read a book’ can mean one shared book or a potentially different book for each student."
      },
      optionExplanations: {
        vi: [
          "Đúng: toán tử và lượng từ như every, a, not có thể thay đổi phần biểu thức nằm trong phạm vi tác động.",
          "Parameters và arguments là khái niệm của hàm hoặc mô hình, không phải nguồn điển hình của mơ hồ phạm vi trong câu.",
          "Tokens là đơn vị từ vựng được tách ra; bản thân việc tách token không tạo ra nhiều phạm vi diễn giải.",
          "None of Above không phù hợp vì A mô tả trực tiếp nguồn của scope ambiguity."
        ],
        en: [
          "Correct: operators and quantifiers such as every, a, and not can change which part of an expression they govern.",
          "Parameters and arguments describe functions or models and are not the usual source of scope ambiguity in a sentence.",
          "Tokens are lexical units produced by tokenization; token boundaries themselves do not create alternate scopes.",
          "None of Above does not fit because A directly identifies the source of scope ambiguity."
        ]
      },
      theory: "index.html#mo-ho-ngu-canh",
      references: ["https://www.nltk.org/book/ch10.html"]
    },
    {
      id: 85,
      prompt: "Given a sound clip of a person or people speaking, determine the textual representation of the speech.",
      options: ["Text-to-speech", "Speech-to-text", "All of the mentioned", "None of the others"],
      sourceKey: "B",
      topic: "applications",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Chuyển âm thanh lời nói thành bản chép văn bản là speech-to-text, còn gọi là nhận dạng tiếng nói tự động. Text-to-speech thực hiện chiều ngược lại, từ văn bản thành âm thanh. Ví dụ, ứng dụng ghi chú nghe câu ‘Gọi cho Mai lúc ba giờ’ rồi hiện đúng câu đó trên màn hình.",
        en: "Converting spoken audio into a written transcript is speech-to-text, also called automatic speech recognition. Text-to-speech performs the reverse conversion, from text to audio. For example, a notes app hears ‘Call Mai at three’ and displays that sentence on screen."
      },
      optionExplanations: {
        vi: [
          "Text-to-speech nhận văn bản và tổng hợp giọng nói, tức đi theo chiều ngược với âm thanh đầu vào của đề.",
          "Đúng: Speech-to-text nhận tiếng nói và tạo ra chuỗi chữ tương ứng.",
          "All of the mentioned không đúng vì hai chiều chuyển đổi là các tác vụ khác nhau và đề chỉ mô tả âm thanh sang chữ.",
          "None of the others không phù hợp vì speech-to-text là tên chuẩn của tác vụ được mô tả."
        ],
        en: [
          "Text-to-speech takes text and synthesizes audio, the reverse direction from the input described here.",
          "Correct: speech-to-text takes spoken audio and produces the corresponding text sequence.",
          "All of the mentioned is not appropriate because the two conversion directions are distinct and the prompt describes audio to text.",
          "None of the others does not fit because speech-to-text is the standard name for the described task."
        ]
      },
      theory: "index.html#tac-vu-ngon-ngu"
    },
    {
      id: 86,
      prompt: "There are 7 boys in the class and 3 play in the band. Thereare 8 girls in the class and 2 play in the band. What is theprobability of selecting a boy band member?",
      options: ["1/5", "2/5", "3/5", "4/5"],
      sourceKey: "A",
      topic: "probability",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Nếu chọn đều một học sinh trong cả lớp, có 3 nam thuộc ban nhạc trên tổng 15 người nên P(nam và thuộc ban nhạc) = 3/15 = 1/5. Xác suất có điều kiện khác hẳn: P(thuộc ban nhạc | nam) = 3/7 và P(nam | thuộc ban nhạc) = 3/5. Ví dụ, khi rút ngẫu nhiên một thẻ tên từ 15 học sinh, chỉ 3 thẻ vừa ghi nam vừa ghi thành viên ban nhạc.",
        en: "If one student is selected uniformly from the whole class, 3 of the 15 students are boys in the band, so P(boy and band) = 3/15 = 1/5. The conditional probabilities differ: P(band | boy) = 3/7 and P(boy | band) = 3/5. For example, when drawing one name card from all 15 students, only 3 cards are both a boy and a band member."
      },
      optionExplanations: {
        vi: [
          "Đúng: 3 học sinh nam trong ban nhạc chia cho 15 học sinh cả lớp bằng 1/5.",
          "2/5 không phải xác suất giao của hai điều kiện; nó không khớp số 3 trên tổng 15 người.",
          "3/5 là P(nam | thuộc ban nhạc), vì có 3 nam trên 5 thành viên ban nhạc, không phải xác suất chọn từ cả lớp.",
          "4/5 không khớp tử số 3 và mẫu số 15 của phép chọn một học sinh trong cả lớp."
        ],
        en: [
          "Correct: 3 boys in the band divided by all 15 students gives 1/5.",
          "2/5 is not the joint probability and does not match the count of 3 among 15 students.",
          "3/5 is P(boy | band), because 3 of the 5 band members are boys, not the probability from the whole class.",
          "4/5 does not match the numerator 3 and denominator 15 for selecting from the whole class."
        ]
      },
      theory: "index.html#xac-suat-dem"
    },
    {
      id: 87,
      prompt: "Which one of the following is not a pre-processing technique in NLP?",
      options: ["Stemming and Lemmatization", "converting to lowercase", "removing punctuations", "removal of stop words", "Sentiment analysis"],
      sourceKey: "E",
      topic: "preprocessing",
      type: "single",
      answers: [4],
      status: "standard",
      explanation: {
        vi: "Phân tích cảm xúc là tác vụ suy ra thái độ hoặc sắc thái tình cảm từ văn bản, không phải bước chuẩn hóa văn bản thông thường. Các lựa chọn còn lại là những bước tiền xử lý có thể dùng tùy tác vụ, chứ không bắt buộc cho mọi mô hình. Ví dụ, pipeline đánh giá sản phẩm có thể hạ chữ thường và bỏ stop word trước khi dự đoán ‘hài lòng’, còn dự đoán đó mới là sentiment analysis.",
        en: "Sentiment analysis infers attitudes or emotional polarity from text rather than serving as a routine normalization step. The other choices are possible preprocessing operations whose usefulness depends on the task, rather than universal requirements. For example, a product-review pipeline may lowercase text and remove stop words before predicting ‘positive’; that prediction is sentiment analysis."
      },
      optionExplanations: {
        vi: [
          "Stemming và lemmatization rút các dạng từ về stem hoặc lemma để giảm biến thể trước khi học.",
          "Chuyển về chữ thường giúp ‘Good’ và ‘good’ được xử lý như nhau khi phân biệt hoa thường không quan trọng.",
          "Bỏ dấu câu có thể làm sạch token, dù một số tác vụ vẫn cần giữ dấu câu để hiểu nghĩa.",
          "Bỏ stop words có thể giảm từ chức năng ít thông tin trong một số mô hình, nhưng không bắt buộc mọi pipeline.",
          "Sentiment analysis suy ra cực tính hoặc thái độ của văn bản; đó là tác vụ phân tích, không phải bước tiền xử lý."
        ],
        en: [
          "Stemming and lemmatization reduce word forms to stems or lemmas to limit variation before modeling.",
          "Lowercasing makes ‘Good’ and ‘good’ equivalent when capitalization is not meaningful for the task.",
          "Removing punctuation can clean tokens, although some tasks need punctuation for interpretation.",
          "Removing stop words can reduce low-information function words in some models, but it is not universal.",
          "Sentiment analysis predicts textual polarity or attitude; it is an analysis task, not a preprocessing step."
        ]
      },
      theory: "index.html#corpus-pipeline"
    },
    {
      id: 88,
      prompt: "Which is NOT a conjunction?",
      options: ["but", "and", "or", "that"],
      sourceKey: "D",
      topic: "syntax",
      type: "single",
      answers: [3],
      status: "outside",
      explanation: {
        vi: "But, and và or là liên từ đẳng lập, còn that có thể là liên từ phụ thuộc hoặc từ bổ ngữ trong câu như I know that she left. D chỉ phù hợp nếu đề hỏi riêng liên từ đẳng lập, nên thiếu ngữ cảnh và định nghĩa để chấm câu hiện tại. Ví dụ, and nối ‘tea and coffee’, còn that nối mệnh đề ‘I think that it will rain’; cách phân loại phụ thuộc khung ngữ pháp được dùng.",
        en: "But, and, and or are coordinating conjunctions, while that can be a subordinating conjunction or complementizer in I know that she left. D would fit a question specifically about coordinating conjunctions, so the current wording lacks the context and definition needed for grading. For example, and joins ‘tea and coffee,’ while that introduces the clause ‘I think that it will rain’; the classification depends on the grammatical framework."
      },
      optionExplanations: {
        vi: [
          "But là liên từ đẳng lập biểu thị tương phản, như ‘trời mưa nhưng chúng tôi vẫn đi’.",
          "And là liên từ đẳng lập nối các thành phần hoặc mệnh đề có quan hệ thêm vào.",
          "Or là liên từ đẳng lập biểu thị lựa chọn giữa các khả năng.",
          "That thường là liên từ phụ thuộc hoặc complementizer, nhưng một số ngữ pháp vẫn gọi nó là conjunction; vì vậy lựa chọn này phụ thuộc định nghĩa của đề."
        ],
        en: [
          "But is a coordinating conjunction expressing contrast, as in ‘it rained but we went.’",
          "And is a coordinating conjunction joining added elements or clauses.",
          "Or is a coordinating conjunction expressing a choice between possibilities.",
          "That is often a subordinating conjunction or complementizer, but some grammars call it a conjunction; the answer depends on the question’s definition."
        ]
      },
      theory: "index.html#pos-ner",
      references: ["https://web.stanford.edu/~jurafsky/slp3/old_aug24/17.pdf#page=3"]
    },
    {
      id: 89,
      prompt: "Given a stream of text, Named Entity Recognition determines which pronoun maps to which noun.",
      options: ["TRUE", "FALSE"],
      sourceKey: "B",
      topic: "discourse",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "NER tìm và phân loại các đoạn chỉ thực thể như người, tổ chức hoặc địa điểm. Xác định đại từ đang nói đến thực thể nào thuộc giải quyết hồi chỉ hoặc đồng tham chiếu, nên phát biểu là sai. Ví dụ, NER gắn nhãn ‘Mai’ là PERSON, còn việc nối ‘cô ấy’ với Mai cần coreference resolution.",
        en: "NER identifies and classifies entity spans such as people, organizations, or locations. Determining which entity a pronoun refers to belongs to anaphora or coreference resolution, so the statement is false. For example, NER labels ‘Mai’ as PERSON, while linking ‘she’ to Mai requires coreference resolution."
      },
      optionExplanations: {
        vi: [
          "TRUE không đúng: NER nhận dạng và phân loại span thực thể, không tự giải quyết đại từ quy chiếu đến danh từ nào.",
          "FALSE đúng: ánh xạ đại từ với danh từ là hồi chỉ hoặc đồng tham chiếu, không phải nhiệm vụ cốt lõi của NER."
        ],
        en: [
          "TRUE is not correct: NER detects and classifies entity spans and does not by itself resolve which noun a pronoun refers to.",
          "FALSE is correct: linking a pronoun to a noun is anaphora or coreference resolution, not core NER."
        ]
      },
      theory: "index.html#dien-ngon",
      references: ["https://www.nltk.org/book/ch07.html"]
    },
    {
      id: 90,
      prompt: "How many uni-grams phrases can be generated from the following sentence, after performing following text cleaning steps: Stop word Removal and Replacing punctuations by a single space i. \"Delhi is the capital of but Mumbai is the financial capital of India.\"",
      options: ["8", "7", "6", "5"],
      sourceKey: "C",
      topic: "preprocessing",
      type: "single",
      answers: [2],
      status: "conditional",
      explanation: {
        vi: "Với stoplist {is, the, of, but} và tách theo khoảng trắng sau khi bỏ dấu câu, còn Delhi capital Mumbai financial capital India. Đây là 6 token unigram nhưng chỉ 5 type do capital lặp lại; thay stoplist có thể đổi kết quả. Ví dụ, khi đếm từng lần xuất hiện trong câu, hai lần xuất hiện của capital đều được tính, nên kết quả là 6 chứ không phải số từ duy nhất 5.",
        en: "Using the stoplist {is, the, of, but} and whitespace tokenization after punctuation replacement leaves Delhi capital Mumbai financial capital India. This yields 6 unigram tokens but only 5 types because capital repeats; changing the stoplist can change the result. For example, both occurrences of capital count when counting token occurrences, giving 6 rather than the 5 unique word types."
      },
      optionExplanations: {
        vi: [
          "8 sẽ đếm thêm các stop word hoặc không áp dụng đầy đủ bước loại bỏ được nêu trong đề.",
          "7 vẫn cao hơn số token còn lại sau khi loại is, the, of và but theo quy ước stoplist đang dùng.",
          "Đúng: sáu unigram còn lại là Delhi, capital, Mumbai, financial, capital và India.",
          "5 là số type khác nhau vì capital lặp lại, nhưng không phải số token/unigram xuất hiện trong câu."
        ],
        en: [
          "8 would retain extra stop words or fail to apply all of the removal steps specified in the question.",
          "7 is still higher than the remaining token count after removing is, the, of, and but under the stated stoplist.",
          "Correct: the six remaining unigram tokens are Delhi, capital, Mumbai, financial, capital, and India.",
          "5 is the number of distinct types because capital repeats, not the number of unigram token occurrences."
        ]
      },
      theory: "index.html#corpus-pipeline"
    },
    {
      id: 91,
      prompt: "In a corpus of N documents, one randomly chosen document contains a total of T terms and the term \"hello\" appears K times. What is the correct value for the product of TF (term frequency) and IDF (inverse-document-frequency), if the term \"hello\" appears in approximately one-third of the total documents?",
      options: ["KT * Log(3)", "T * Log(3) / K", "K * Log(3) / T", "Log(3) / KT"],
      sourceKey: "C",
      topic: "representations",
      type: "single",
      answers: [2],
      status: "conditional",
      explanation: {
        vi: "Dùng TF = K/T và IDF = log(N/df), với df xấp xỉ N/3 thì IDF xấp xỉ log(3). Tích là (K/T) * log(3), ứng với C theo quy ước này; TF đếm thô hoặc IDF làm trơn sẽ cho công thức khác. Ví dụ, trong tài liệu 100 từ có 4 lần hello và hello xuất hiện ở khoảng 33 tài liệu, trọng số là (4/100)log(3).",
        en: "With TF = K/T and IDF = log(N/df), a document frequency of approximately N/3 gives IDF approximately log(3). Their product is (K/T) * log(3), matching C under this convention; raw-count TF or smoothed IDF gives a different formula. For example, in a 100-term document with hello appearing four times and in about 33 documents, its weight is (4/100)log(3)."
      },
      optionExplanations: {
        vi: [
          "KT log(3) nhân số lần xuất hiện với độ dài tài liệu, trái với TF chuẩn hóa K/T.",
          "T log(3)/K đảo ngược vai trò của K và T, nên không phải tích của TF = K/T với IDF.",
          "Đúng theo quy ước đề: K/T nhân log(3) cho K log(3)/T.",
          "log(3)/KT chia thêm cho cả K và T, không khớp công thức TF chuẩn hóa."
        ],
        en: [
          "KT log(3) multiplies occurrence count by document length, contrary to normalized TF K/T.",
          "T log(3)/K reverses the roles of K and T and is not TF K/T multiplied by IDF.",
          "Correct under the stated convention: K/T multiplied by log(3) equals K log(3)/T.",
          "log(3)/KT divides by both K and T and does not match the normalized TF formula."
        ]
      },
      theory: "index.html#vector"
    },
    {
      id: 92,
      prompt: "Operators and Quantifiers are mostly responsible for",
      options: ["Scope Ambiguity", "Pragmatic Ambiguity", "Semantic Ambiguity", "None of These"],
      sourceKey: "A",
      topic: "semantics",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Toán tử và lượng từ có thể có nhiều cách sắp xếp phạm vi tác động, tạo ra các cách hiểu khác nhau. A gọi đúng hiện tượng cụ thể này, còn mơ hồ ngữ nghĩa là một nhãn rộng hơn. Ví dụ, ‘Every customer didn’t receive a coupon’ có thể phủ định toàn bộ nhóm hoặc chỉ phủ định việc mỗi người nhận phiếu, tùy phạm vi của every và not.",
        en: "Operators and quantifiers can have different scope orderings, producing different interpretations. A names this specific phenomenon, while semantic ambiguity is a broader label. For example, ‘Every customer didn’t receive a coupon’ can negate the whole group or the receiving event for each person, depending on the scopes of every and not."
      },
      optionExplanations: {
        vi: [
          "Đúng: scope ambiguity là hệ quả điển hình khi toán tử hoặc lượng từ như every, not có phạm vi khác nhau.",
          "Pragmatic ambiguity liên quan đến ý định và bối cảnh giao tiếp, không phải cơ chế phạm vi hình thức được nêu.",
          "Semantic ambiguity là nhãn rộng hơn; A cụ thể hóa nguồn gây mơ hồ là phạm vi của toán tử và lượng từ.",
          "None of These không phù hợp vì scope ambiguity được mô tả trực tiếp ở A."
        ],
        en: [
          "Correct: scope ambiguity is the typical result when operators or quantifiers such as every and not take different scopes.",
          "Pragmatic ambiguity concerns communicative intent and context, not the formal scope mechanism described here.",
          "Semantic ambiguity is broader; A identifies the specific source as operator and quantifier scope.",
          "None of These does not fit because A directly describes scope ambiguity."
        ]
      },
      theory: "index.html#mo-ho-ngu-canh",
      references: ["https://www.nltk.org/book/ch10.html"]
    },
    {
      id: 93,
      prompt: "___extracts all the documents containing the key words",
      options: ["Information Extraction", "Information Retrieval", "Inflection", "Inflation"],
      sourceKey: "B",
      topic: "applications",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Truy hồi thông tin tìm tài liệu đáp ứng truy vấn, chẳng hạn các tài liệu chứa từ khóa trong mô hình khớp từ khóa. Trích xuất thông tin lấy các sự kiện hoặc trường dữ liệu bên trong tài liệu, nên B phù hợp hơn A. Ví dụ, công cụ tìm kiếm trả về các bài có ‘vaccine’, còn hệ trích xuất lấy ngày tiêm và tên bệnh viện từ một bài cụ thể.",
        en: "Information retrieval finds documents satisfying a query, such as documents containing keywords in a keyword-matching model. Information extraction instead obtains facts or fields from within documents, making B more appropriate than A. For example, a search engine returns articles containing ‘vaccine,’ while extraction pulls the vaccination date and hospital name from one article."
      },
      optionExplanations: {
        vi: [
          "Information Extraction lấy thực thể, quan hệ hoặc sự kiện bên trong tài liệu, không chỉ lấy cả tài liệu theo truy vấn.",
          "Đúng: Information Retrieval truy tìm các tài liệu phù hợp với từ khóa hoặc truy vấn của người dùng.",
          "Inflection là biến đổi hình thái như walk thành walked, không phải truy tìm tài liệu.",
          "Inflation là thuật ngữ kinh tế về tăng giá hoặc một cách viết gần âm, không phải tác vụ NLP này."
        ],
        en: [
          "Information extraction obtains entities, relations, or events inside documents rather than retrieving whole documents for a query.",
          "Correct: information retrieval finds documents that match a user’s keywords or query.",
          "Inflection is a morphological change such as walk to walked, not document retrieval.",
          "Inflation is an economic term about rising prices, or a near-spelling distractor, not this NLP task."
        ]
      },
      theory: "index.html#tac-vu-ngon-ngu"
    },
    {
      id: 94,
      prompt: "Connectionist Approach is based on",
      options: ["The interconnection of networks having simple processing units with knowledge stored in weights to identify connections between units.", "It performs extensive analysis of linguistic phenomena through explicit representation of facts about language and well-understood knowledge representation schemas and associated algorithms.", "It harnesses various mathematical techniques and often uses large text corpora to deveiop approximately generalized models of linguistic phenomena based on actual examples.", "None of Above"],
      sourceKey: "A",
      topic: "models",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Cách tiếp cận kết nối dùng mạng các đơn vị xử lý và lưu thông tin đã học trong trọng số liên kết. A mô tả đặc điểm đó, còn B nhấn mạnh biểu diễn quy tắc và C mô tả cách tiếp cận thống kê tổng quát. Ví dụ, mạng phân loại email học trọng số liên kết để nhận diện spam thay vì lưu một danh sách quy tắc ‘nếu-thì’ tách biệt.",
        en: "The connectionist approach uses networks of processing units and stores learned information in connection weights. A describes this feature, while B emphasizes explicit symbolic knowledge and C describes statistical modeling more generally. For example, a mail classifier can learn connection weights to recognize spam instead of storing a separate list of if-then rules."
      },
      optionExplanations: {
        vi: [
          "Đúng: connectionism nối các đơn vị xử lý đơn giản thành mạng và mã hóa kiến thức trong trọng số liên kết.",
          "Mô tả này phù hợp với cách tiếp cận biểu tượng, nơi sự kiện và quy tắc ngôn ngữ được biểu diễn tường minh.",
          "C mô tả mô hình thống kê dựa trên ngữ liệu nói chung, nhưng không nêu đặc trưng mạng liên kết của connectionism.",
          "None of Above không phù hợp vì A mô tả đúng cơ chế của cách tiếp cận kết nối."
        ],
        en: [
          "Correct: connectionism links simple processing units into networks and encodes learned knowledge in connection weights.",
          "This describes a symbolic approach, where linguistic facts and rules are represented explicitly.",
          "C describes corpus-based statistical modeling generally but does not identify the weighted network mechanism.",
          "None of Above does not fit because A correctly describes the connectionist mechanism."
        ]
      },
      theory: "index.html#bieu-dien-hoc-may"
    },
    {
      id: 95,
      prompt: "Markov chains can have more than one invariant distribution.",
      options: ["True", "False"],
      sourceKey: "A",
      topic: "probability",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Chuỗi Markov có thể có nhiều phân bố bất biến, chẳng hạn khi hai trạng thái đều hấp thụ và mọi hỗn hợp xác suất của chúng đều bất biến. Điều này không mâu thuẫn với định lý chuỗi hữu hạn bất khả quy có phân bố bất biến duy nhất. Ví dụ, một máy có thể bị kẹt vĩnh viễn ở trạng thái ‘bật’ hoặc ‘tắt’; phân bố tập trung ở một trạng thái hay pha trộn hai trạng thái đều không đổi.",
        en: "A Markov chain can have multiple invariant distributions, for example when both of two states are absorbing and every mixture over them is invariant. This does not contradict the uniqueness of the invariant distribution for a finite irreducible chain. For example, a machine may remain forever in either ‘on’ or ‘off’; a distribution concentrated on one state or mixed across both stays unchanged."
      },
      optionExplanations: {
        vi: [
          "True đúng: khi chuỗi có nhiều lớp đóng hoặc trạng thái hấp thụ, có thể tồn tại nhiều phân bố bất biến khác nhau.",
          "False bỏ qua trường hợp chuỗi không liên thông; tính duy nhất chỉ có dưới các điều kiện như hữu hạn và bất khả quy."
        ],
        en: [
          "True is correct: multiple closed classes or absorbing states can produce multiple distinct invariant distributions.",
          "False overlooks non-irreducible chains; uniqueness holds only under conditions such as finiteness and irreducibility."
        ]
      },
      theory: "index.html#hmm"
    },
    {
      id: 96,
      prompt: "What is morphology?",
      options: ["The study of the rules governing the sounds that form words", "The study of the rules governing sentence formation", "The study of the rules governing word formation", "The study of the rules governing sounds"],
      sourceKey: "C",
      topic: "morphology",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "Hình thái học nghiên cứu cấu trúc bên trong và cách hình thành từ từ các hình vị. C phù hợp, còn cấu tạo câu thuộc cú pháp và các quy luật âm thuộc âm vị học. Ví dụ, morphology phân tích ‘un-happi-ness’ thành các phần có chức năng, trong khi syntax phân tích cách các từ ghép thành câu.",
        en: "Morphology studies the internal structure of words and how words are formed from morphemes. C fits, whereas sentence formation belongs to syntax and sound patterns to phonology. For example, morphology analyzes ‘un-happi-ness’ into functional parts, while syntax analyzes how words combine into a sentence."
      },
      optionExplanations: {
        vi: [
          "Âm thanh tạo từ và quy tắc của chúng thuộc âm vị học; nếu nói về cách phát âm vật lý thì gần với ngữ âm học hơn.",
          "Quy tắc hình thành câu thuộc syntax, không phải hình thái học.",
          "Đúng: morphology nghiên cứu quy tắc cấu tạo từ và tổ chức hình vị.",
          "Các quy luật âm nói chung thuộc phonology, không mô tả cấu trúc bên trong của từ."
        ],
        en: [
          "Sound patterns and their rules belong to phonology; physical production is more specifically phonetics.",
          "Rules for forming sentences belong to syntax, not morphology.",
          "Correct: morphology studies word formation rules and the organization of morphemes.",
          "Sound rules generally belong to phonology and do not describe a word’s internal structure."
        ]
      },
      theory: "index.html#hinh-thai-mo-rong"
    },
    {
      id: 97,
      prompt: "Natural language processing is divided into the two subfields of",
      options: ["symbolic and numeric", "algorithmic and heuristic", "time and motion", "understanding and generation"],
      sourceKey: "D",
      topic: "foundations",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "Một cách chia phổ biến của NLP là hiểu ngôn ngữ tự nhiên và sinh ngôn ngữ tự nhiên. D nêu hai hướng chức năng đó, dù thực tế chúng có thể kết hợp trong cùng hệ thống. Ví dụ, trợ lý ảo hiểu câu hỏi ‘thời tiết hôm nay?’ rồi sinh câu trả lời bằng ngôn ngữ tự nhiên.",
        en: "A common functional division of NLP is natural language understanding and natural language generation. D names these two directions, although practical systems can combine them. For example, a voice assistant understands ‘what is today’s weather?’ and then generates a natural-language reply."
      },
      optionExplanations: {
        vi: [
          "Symbolic và numeric là các kiểu biểu diễn hoặc tính toán rộng, không phải cặp phân chia chức năng chuẩn của NLP.",
          "Algorithmic và heuristic là cách mô tả phương pháp giải, không chia NLP thành hiểu và sinh ngôn ngữ.",
          "Time and motion không phải hai phân ngành của xử lý ngôn ngữ tự nhiên.",
          "Đúng: understanding xử lý ý nghĩa đầu vào, còn generation tạo ra văn bản hoặc lời nói đầu ra."
        ],
        en: [
          "Symbolic and numeric describe broad representation or computation styles, not the standard functional split of NLP.",
          "Algorithmic and heuristic describe solution methods, not NLP’s division into understanding and generation.",
          "Time and motion are not the two subfields of natural language processing.",
          "Correct: understanding processes input meaning, while generation produces natural-language text or speech."
        ]
      },
      theory: "index.html#nlp-tong-quan"
    },
    {
      id: 98,
      prompt: "What is 'indefinite noun phrases' in reference phonomena?",
      options: ["Introduces entities that are new to the hearer into the discourse context", "Introduces entities that are previous or old to the hearer into the discourse context", "Entities that accept the irregular pharses", "Entities that accept the regular pharses"],
      sourceKey: "A",
      topic: "discourse",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Trong mô hình diễn ngôn nhập môn, cụm danh từ bất định như a student thường giới thiệu một thực thể mới vào ngữ cảnh. A mô tả cách dùng điển hình này, nhưng thực thể mới trong diễn ngôn không nhất thiết hoàn toàn xa lạ với người nghe. Ví dụ, ‘I saw a dog’ đưa một con chó vào câu chuyện lần đầu, dù người nghe có thể đã biết người nói nuôi chó.",
        en: "In an introductory discourse model, an indefinite noun phrase such as a student typically introduces a new discourse entity. A describes this typical use, but being new to the discourse does not necessarily mean being entirely unknown to the hearer. For example, ‘I saw a dog’ introduces a dog into the conversation even if the listener already knows the speaker has a dog."
      },
      optionExplanations: {
        vi: [
          "Đúng theo cách dùng điển hình: cụm bất định như a student đưa một thực thể mới vào mô hình diễn ngôn.",
          "Cụm xác định như the student thường gợi một thực thể đã có trong ngữ cảnh; đây là đối lập điển hình, không phải mô tả của indefinite.",
          "Irregular phrases không phải khái niệm dùng để định nghĩa cụm danh từ bất định.",
          "Regular phrases cũng không phải thuật ngữ phân loại tham chiếu cho indefinite noun phrases."
        ],
        en: [
          "Correct in the typical use: an indefinite phrase such as a student introduces a new discourse entity.",
          "A definite phrase such as the student typically evokes an entity already available in context; that is the usual contrast, not the definition of indefinite.",
          "Irregular phrases is not the reference-theoretic notion used to define indefinite noun phrases.",
          "Regular phrases is likewise not the reference classification for indefinite noun phrases."
        ]
      },
      theory: "index.html#dien-ngon"
    },
    {
      id: 99,
      prompt: "It focuses about the proper ordering of words which can affect its meaning.",
      options: ["Syntax Analysis", "Semantic Analysis", "Lexical Analysis", "Pragmatic Analysis"],
      sourceKey: "A",
      topic: "syntax",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Phân tích cú pháp xét trật tự từ và quan hệ ngữ pháp trong câu. Đổi vị trí chủ ngữ và tân ngữ có thể đổi nghĩa, nhưng cấp độ phân tích được mô tả vẫn là cú pháp nên chọn A. Ví dụ, parser phân biệt ‘The dog chased the cat’ với ‘The cat chased the dog’ nhờ vị trí và vai trò cú pháp.",
        en: "Syntactic analysis examines word order and grammatical relations within sentences. Swapping a subject and object can change meaning, but the level of analysis described is still syntax, so A is correct. For example, a parser distinguishes ‘The dog chased the cat’ from ‘The cat chased the dog’ through word order and syntactic roles."
      },
      optionExplanations: {
        vi: [
          "Đúng: Syntax Analysis kiểm tra trật tự từ, thành phần câu và quan hệ ngữ pháp giữa chúng.",
          "Semantic Analysis giải thích nghĩa của cấu trúc, không tập trung trước hết vào việc sắp xếp từ.",
          "Lexical Analysis xử lý từ và thuộc tính của từng mục từ, chưa mô tả quan hệ toàn câu.",
          "Pragmatic Analysis xét ý định, ngữ cảnh xã hội và cách dùng, vượt ra ngoài trật tự ngữ pháp thuần túy."
        ],
        en: [
          "Correct: syntax analysis checks word order, sentence constituents, and grammatical relations among them.",
          "Semantic analysis interprets the structure’s meaning rather than primarily examining word arrangement.",
          "Lexical analysis handles words and their properties and does not by itself represent whole-sentence relations.",
          "Pragmatic analysis examines intent, social context, and use beyond purely grammatical order."
        ]
      },
      theory: "index.html#regex-automata",
      references: ["https://www.nltk.org/book/ch08.html"]
    },
    {
      id: 100,
      prompt: "Which of the following NLP tasks use sequential labeling technique?",
      options: ["POS tagging", "Named Entity Recognition", "Speech recognition", "All of the others"],
      sourceKey: "D",
      topic: "models",
      type: "single",
      answers: [3],
      status: "conditional",
      explanation: {
        vi: "POS và NER thường gán nhãn theo chuỗi token, còn nhận dạng tiếng nói cũng có các mô hình gán nhãn chuỗi với căn chỉnh âm thanh. D đúng theo nghĩa rộng này, không có nghĩa mọi hệ nhận dạng tiếng nói đều gán đúng một nhãn cho mỗi đơn vị đầu vào. Ví dụ, một câu có thể nhận chuỗi nhãn NNP-VBZ-NN, trong khi tín hiệu nói được căn chỉnh với chuỗi âm vị hoặc từ.",
        en: "POS tagging and NER commonly label token sequences, while speech recognition also has sequence-labeling models with acoustic alignment. D is valid in this broad sense, without implying that every speech recognizer assigns exactly one label to each input unit. For example, a sentence may receive an NNP-VBZ-NN tag sequence, while speech audio is aligned with phoneme or word sequences."
      },
      optionExplanations: {
        vi: [
          "POS tagging gán nhãn từ loại cho từng token theo ngữ cảnh của chuỗi.",
          "NER gán nhãn các đoạn token là người, tổ chức, địa điểm hoặc thực thể khác theo vị trí trong chuỗi.",
          "Speech recognition xử lý chuỗi tín hiệu theo thời gian và thường căn chỉnh đầu vào với chuỗi từ hoặc âm vị.",
          "Đúng theo nghĩa rộng: cả ba tác vụ đều có thể được mô hình hóa như bài toán dự đoán nhãn tuần tự."
        ],
        en: [
          "POS tagging assigns a part-of-speech label to each token using its sequence context.",
          "NER labels token spans as people, organizations, locations, or other entity types in sequence context.",
          "Speech recognition processes a time sequence and often aligns the input with word or phoneme sequences.",
          "Correct in the broad sense: all three tasks can be modeled as predicting labels over an ordered sequence."
        ]
      },
      theory: "index.html#pos-ner"
    },
    {
      id: 101,
      prompt: "Connectionist Approach is widely known as___",
      options: ["Statistical", "Symbolical", "Neural Network", "All of the others"],
      sourceKey: "C",
      topic: "models",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "Connectionism mô hình hóa tính toán bằng mạng các đơn vị xử lý có trọng số liên kết. Vì vậy C là tên gọi phù hợp, dù mạng nơ-ron cũng có thể được huấn luyện bằng phương pháp thống kê. Ví dụ, mạng phân loại câu tích cực hay tiêu cực điều chỉnh trọng số sau mỗi ví dụ gắn nhãn.",
        en: "Connectionism models computation through networks of processing units with weighted connections. C is therefore the appropriate name, even though neural networks can also be trained using statistical methods. For example, a network classifying reviews as positive or negative adjusts its weights after each labeled example."
      },
      optionExplanations: {
        vi: [
          "Statistical là mô tả cách ước lượng hoặc học từ dữ liệu, nhưng không phải tên gọi trực tiếp của connectionism.",
          "Symbolical gắn với biểu diễn quy tắc và ký hiệu tường minh, đối lập với trọng số phân tán của mạng kết nối.",
          "Đúng: connectionism thường được biết đến qua các mạng nơ-ron gồm các đơn vị và liên kết có trọng số.",
          "All of the others không phù hợp vì Statistical và Symbolical không đồng thời là tên tương đương của connectionism."
        ],
        en: [
          "Statistical describes estimation or learning from data but is not the direct name of connectionism.",
          "Symbolical is associated with explicit rules and symbols, unlike distributed weighted connections.",
          "Correct: connectionism is commonly known through neural networks of units and weighted links.",
          "All of the others does not fit because Statistical and Symbolical are not both equivalent names for connectionism."
        ]
      },
      theory: "index.html#bieu-dien-hoc-may"
    },
    {
      id: 102,
      prompt: "Which of the following is not true input for the NLP?",
      options: ["Image", "Text", "Types input cent", "Speech"],
      sourceKey: "A",
      topic: "foundations",
      type: "single",
      answers: [0],
      status: "outside",
      explanation: {
        vi: "Hệ NLP chỉ nhận văn bản không xử lý trực tiếp ảnh, nhưng các hệ đọc chữ hoặc đa phương thức có thể kết hợp ảnh với xử lý ngôn ngữ. Do đề không giới hạn loại hệ thống và phương án C bị hỏng nghĩa, không thể khẳng định A là đầu vào luôn không hợp lệ. Ví dụ, ứng dụng quét hóa đơn nhận ảnh trước rồi OCR thành chữ; cùng hệ thống đó vẫn thực hiện tác vụ NLP trên chữ đọc được.",
        en: "A text-only NLP system does not directly process images, but text-reading or multimodal systems can combine images with language processing. Because the system scope is unspecified and option C is semantically corrupted, A cannot be declared universally invalid. For example, a receipt app takes an image and OCRs it into text; the same system then applies NLP to that text."
      },
      optionExplanations: {
        vi: [
          "Image có thể là đầu vào của hệ NLP đa phương thức hoặc pipeline OCR-NLP, dù không phải đầu vào trực tiếp của mọi hệ văn bản.",
          "Text là đầu vào kinh điển của NLP, như email, câu hỏi hoặc tài liệu.",
          "Types input cent bị lỗi hoặc thiếu nghĩa nên không xác định được đó là một loại đầu vào nào để khẳng định đúng sai.",
          "Speech có thể được nhận dạng thành chữ rồi xử lý bằng NLP, hoặc được mô hình đa phương thức dùng trực tiếp."
        ],
        en: [
          "Image can be input to a multimodal or OCR-NLP pipeline, although not directly to every text-only system.",
          "Text is the classic NLP input, such as an email, question, or document.",
          "Types input cent is corrupted or incomplete wording, so it cannot be identified as a definite input type.",
          "Speech can be transcribed and processed by NLP, or consumed directly by a multimodal system."
        ]
      },
      theory: "index.html#nlp-tong-quan",
      references: ["https://arxiv.org/abs/2109.10282"]
    },
    {
      id: 103,
      prompt: "Which of the following is not an algorithm for decoding convolution codes?",
      options: ["Viterbi algorithm", "Stack algorithm", "Fano's sequential coding", "Ant colony optimization"],
      sourceKey: "D",
      topic: "other",
      type: "single",
      answers: [3],
      status: "outside",
      explanation: {
        vi: "Viterbi, Stack và Fano là những phương pháp quen thuộc khi học giải mã mã tích chập. D có vẻ là đáp án giáo trình dự kiến, nhưng đề không giới hạn các phương pháp kinh điển nên chưa đủ căn cứ loại tuyệt đối một phương pháp tối ưu tổng quát. Ví dụ, bộ giải mã có thể dùng Viterbi để tìm đường đi xác suất cao nhất, còn một nghiên cứu khác có thể thử tối ưu đàn kiến trên cùng không gian nghiệm.",
        en: "Viterbi, Stack, and Fano are familiar methods in conventional treatments of convolutional decoding. D appears to be the intended textbook answer, but the question does not restrict itself to classical methods, so it does not justify categorically excluding a general optimization approach. For example, a decoder may use Viterbi to find the most likely path, while another study could try ant-colony optimization over the same solution space."
      },
      optionExplanations: {
        vi: [
          "Viterbi là thuật toán kinh điển dùng quy hoạch động để giải mã mã tích chập theo đường đi có độ tin cậy cao.",
          "Stack algorithm là một phương pháp tìm kiếm theo ngăn xếp từng được dùng cho giải mã mã tích chập.",
          "Fano’s sequential coding là phương pháp giải mã tuần tự quen thuộc trong lý thuyết mã tích chập.",
          "Ant colony optimization không thuộc nhóm thuật toán kinh điển thường được liệt kê, nhưng vẫn có thể được đề xuất như heuristic tối ưu hóa; vì vậy câu review không nên tuyên bố loại tuyệt đối."
        ],
        en: [
          "Viterbi is a classic dynamic-programming decoder that selects a high-likelihood path for convolutional codes.",
          "The Stack algorithm is a stack-based search method used in treatments of convolutional decoding.",
          "Fano’s sequential coding is a familiar sequential decoding method for convolutional codes.",
          "Ant-colony optimization is not usually listed among the classical algorithms, but it could be proposed as a heuristic optimizer; therefore this review item should not categorically exclude it."
        ]
      },
      note: {
        vi: "Thuộc lý thuyết mã truyền tin, ngoài NLP; giữ để tham khảo và không chấm khi chưa xác minh được cách giới hạn của nguồn.",
        en: "This belongs to communication coding theory, outside NLP; it is retained for review without grading until the source's intended scope can be verified."
      },
      theory: "index.html#nlp-tong-quan"
    },
    {
      id: 104,
      prompt: "Typing buckled when you meant bucked is a type of which Spelling error",
      options: ["Non-word Errors", "Real Word Errors", "Cognitive Errors", "Short forms/Slang/Lingo"],
      sourceKey: "B",
      topic: "preprocessing",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Buckled và bucked đều là từ tiếng Anh hợp lệ, nên lỗi tạo ra một từ có thật nhưng không đúng ý định. Đó là real-word error, thường cần ngữ cảnh để phát hiện thay vì chỉ kiểm tra từ điển. Ví dụ, bộ kiểm tra chính tả có thể chấp nhận ‘The horse buckled’ nhưng mô hình ngữ cảnh nhận ra người viết muốn nói ‘bucked’ khi mô tả con ngựa hất người.",
        en: "Buckled and bucked are both valid English words, so the mistake produces a real word that differs from the intended one. This is a real-word error, which usually requires context rather than dictionary lookup alone to detect. For example, a spell checker may accept ‘The horse buckled,’ while context shows the writer meant ‘bucked’ for a horse throwing someone."
      },
      optionExplanations: {
        vi: [
          "Non-word error tạo ra chuỗi không có trong từ điển, còn buckled là một từ hợp lệ nên không thuộc nhóm này.",
          "Đúng: Real Word Error dùng một từ có thật nhưng sai so với từ cần viết trong ngữ cảnh.",
          "Cognitive error nói về lỗi xử lý hoặc lựa chọn trong nhận thức, không phải nhãn chính xác cho dạng lỗi chính tả này.",
          "Short forms, slang và lingo là dạng ngôn ngữ rút gọn hoặc khẩu ngữ, không mô tả việc gõ nhầm bucked thành buckled."
        ],
        en: [
          "A non-word error creates a string absent from the dictionary, whereas buckled is a valid word.",
          "Correct: a real-word error uses a genuine word that is wrong for the intended context.",
          "Cognitive error describes a processing or selection mistake and is not the precise spelling-error category here.",
          "Short forms, slang, and lingo are informal language varieties, not a mistyping of bucked as buckled."
        ]
      },
      theory: "index.html#corpus-pipeline"
    },
    {
      id: 105,
      prompt: "\"The car hit the pole while it was moving.\" what type of ambiguity exists in above sentence?",
      options: ["Semantic", "Syntactic", "Lexical", "Pragmatic"],
      sourceKey: "A",
      topic: "discourse",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Đại từ it có thể quy chiếu đến car hoặc pole, tạo mơ hồ quy chiếu hay hồi chỉ. A là đáp án khái quát theo cách xếp hiện tượng này vào ngữ nghĩa; kiến thức thực tế thường ưu tiên car nhưng không tự xóa khả năng quy chiếu còn lại. Ví dụ, người đọc có thể hiểu chiếc xe đang di chuyển, nhưng nếu câu chuyện nói về cây cột được kéo đi thì pole cũng có thể là tiền ngữ.",
        en: "The pronoun it can refer to the car or the pole, creating referential or anaphoric ambiguity. A is the broad answer under a taxonomy that groups this under semantics; world knowledge usually favors the car without eliminating the other possible reference. For example, readers normally infer that the car was moving, but a story about a pole being towed could make pole the antecedent."
      },
      optionExplanations: {
        vi: [
          "Semantic là nhãn khái quát cho nhiều cách hiểu nghĩa và là lựa chọn gần nhất trong danh sách.",
          "Syntactic ambiguity thường là nhiều cấu trúc cú pháp, trong khi câu này chủ yếu mơ hồ về đối tượng mà it quy chiếu.",
          "Lexical ambiguity là nhiều nghĩa của một từ, không phải nhiều tiền ngữ cho đại từ it.",
          "Pragmatic ambiguity có thể liên quan khi dùng tri thức thế giới để chọn tiền ngữ, nhưng không phải nhãn đặc hiệu nhất và đề thiếu anaphoric ambiguity."
        ],
        en: [
          "Semantic is the broadest available label for multiple interpretations and is the closest choice here.",
          "Syntactic ambiguity normally involves alternative parses, whereas this sentence mainly has uncertainty about it’s referent.",
          "Lexical ambiguity concerns multiple senses of a word, not multiple antecedents for the pronoun it.",
          "Pragmatic ambiguity can matter when world knowledge selects an antecedent, but it is not the most specific label and anaphoric ambiguity is absent."
        ]
      },
      note: {
        vi: "Nhãn chính xác hơn là mơ hồ hồi chỉ, nhưng nhãn đó không có trong các lựa chọn.",
        en: "The more specific label is anaphoric ambiguity, which is absent from the choices."
      },
      theory: "index.html#dien-ngon"
    },
    {
      id: 106,
      prompt: "-Cluster analysis: category of unsupervised learningtechniquies that allow us to discover hidden structures in datawhere we do not know right answer up front Goal: find natural groupings in data such that items in thesame cluster are more similar to each other than those indifferent clusters -K-Means is most popular clustering",
      options: ["How multi-layer perceptron (MLP) functions (steps)", "Concept-based Approach (what, how, weaknesses)", "K-Means Clustering (define clustering and goal)", "Dictionary-based/Keyword Spotting (what, how, weaknesses)"],
      sourceKey: "C",
      topic: "models",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "Đoạn mô tả nói về phân cụm không giám sát và nêu trực tiếp K-means, nên khớp với C. K-means tối ưu độ gọn của các cụm theo mục tiêu khoảng cách, không bảo đảm tìm ra mọi nhóm tự nhiên hay luôn là thuật toán phổ biến nhất. Ví dụ, cửa hàng có thể gom khách hàng theo số lần mua và số tiền chi mà không cần biết nhãn ‘khách thường’ từ trước.",
        en: "The passage describes unsupervised clustering and explicitly names K-means, matching C. K-means optimizes cluster compactness under its distance objective without guaranteeing every natural grouping or a universal popularity ranking. For example, a shop can group customers by purchase frequency and spending without pre-existing ‘regular customer’ labels."
      },
      optionExplanations: {
        vi: [
          "MLP là mạng nơ-ron nhiều lớp, không phải nội dung đoạn mô tả phân cụm K-means.",
          "Concept-based Approach dùng khái niệm và tri thức, trong khi đoạn văn nói về nhóm dữ liệu không có nhãn.",
          "Đúng: C mô tả đúng phân cụm không giám sát, mục tiêu nhóm tự nhiên và thuật toán K-means được nêu trực tiếp.",
          "Dictionary-based hoặc keyword spotting tìm từ khóa trong từ điển, không khám phá cụm dữ liệu theo khoảng cách."
        ],
        en: [
          "An MLP is a multilayer neural network, not the K-means clustering content described in the passage.",
          "A concept-based approach uses concepts and knowledge, whereas the passage concerns grouping unlabeled data.",
          "Correct: C describes unsupervised clustering, its natural-grouping goal, and the explicitly named K-means algorithm.",
          "Dictionary-based or keyword spotting searches for dictionary terms and does not discover distance-based data clusters."
        ]
      },
      theory: "index.html#bieu-dien-hoc-may"
    },
    {
      id: 107,
      prompt: "___deals with the overall communicative and social content and its effect on interpretation.",
      options: ["Tokens", "Pragmatic Analysis", "Symbolic Analysis", "Morphical And Lexical Analysis"],
      sourceKey: "B",
      topic: "discourse",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Phân tích ngữ dụng xét cách tình huống giao tiếp, ý định và bối cảnh xã hội tác động đến cách hiểu phát ngôn. B phù hợp vì nghĩa sử dụng trong hoàn cảnh có thể vượt quá nghĩa từ vựng và cấu trúc câu. Ví dụ, câu ‘Phòng này lạnh quá’ có thể là lời yêu cầu đóng cửa sổ chứ không chỉ thông báo nhiệt độ.",
        en: "Pragmatic analysis examines how communicative situations, intentions, and social context affect utterance interpretation. B fits because meaning in use can extend beyond lexical meanings and sentence structure. For example, ‘This room is cold’ may function as a request to close the window, not merely a temperature report."
      },
      optionExplanations: {
        vi: [
          "Tokens là các đơn vị đầu vào sau tách từ, không phân tích nội dung xã hội và mục đích giao tiếp.",
          "Đúng: pragmatic analysis giải thích tác động của hoàn cảnh, người nói, người nghe và mục đích lên cách hiểu.",
          "Symbolic analysis thường thao tác trên ký hiệu hoặc quy tắc, không nhất thiết xét hiệu ứng giao tiếp xã hội.",
          "Morphical and lexical analysis xét cấu tạo từ và mục từ, thấp hơn phạm vi ngữ dụng của đề."
        ],
        en: [
          "Tokens are input units produced by tokenization and do not analyze social content or communicative intent.",
          "Correct: pragmatic analysis explains how situation, speaker, hearer, and purpose affect interpretation.",
          "Symbolic analysis operates on symbols or rules and does not necessarily address social communicative effects.",
          "Morphological and lexical analysis concerns word structure and lexemes, below the pragmatic scope described."
        ]
      },
      theory: "index.html#dien-ngon"
    },
    {
      id: 108,
      prompt: "Word embeddings capture multiple dimensions of data and are represented as vectors",
      options: ["True", "False"],
      sourceKey: "A",
      topic: "representations",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Word embedding biểu diễn từ bằng vector nhiều chiều được học từ dữ liệu hoặc từ một mục tiêu huấn luyện. Các tọa độ thường là đặc trưng tiềm ẩn, không nhất thiết mỗi chiều tương ứng với một khái niệm có tên rõ ràng. Ví dụ, mô hình có thể biểu diễn ‘doctor’ và ‘nurse’ bằng các vector gần nhau vì chúng xuất hiện trong những ngữ cảnh chăm sóc sức khỏe tương tự.",
        en: "A word embedding represents a word as a multidimensional vector learned from data or a training objective. Its coordinates are usually latent features, rather than each dimension necessarily naming an interpretable concept. For example, a model may place ‘doctor’ and ‘nurse’ near each other because they occur in similar healthcare contexts."
      },
      optionExplanations: {
        vi: [
          "True đúng: embedding dùng nhiều tọa độ để mã hóa các đặc trưng ngữ nghĩa hoặc ngữ cảnh tiềm ẩn của từ.",
          "False không đúng vì biểu diễn vector nhiều chiều chính là đặc điểm cốt lõi của word embedding."
        ],
        en: [
          "True is correct: embeddings use multiple coordinates to encode latent semantic or contextual features of a word.",
          "False is not correct because a multidimensional vector representation is the defining feature of a word embedding."
        ]
      },
      theory: "index.html#vector"
    },
    {
      id: 109,
      prompt: "___also converts a word to its root form.",
      options: ["Rooting", "Dreaming", "Steaming", "Lemmatization"],
      sourceKey: "D",
      topic: "preprocessing",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "Lemmatization đưa dạng từ về lemma, tức dạng mục từ trong từ điển, dựa trên thông tin hình thái và có thể cần từ loại. Cách gọi root form ở đây chỉ dạng cơ sở theo nghĩa thông dụng, không có nghĩa lemma luôn là căn tố hình thái tối giản. Ví dụ, lemmatization thường đưa ‘went’ về ‘go’ và ‘better’ về ‘good’ khi có đủ ngữ cảnh từ loại.",
        en: "Lemmatization maps an inflected form to its dictionary lemma using morphological information and sometimes part of speech. Root form here means a base form informally, rather than implying that a lemma is always the smallest morphological root. For example, lemmatization often maps ‘went’ to ‘go’ and ‘better’ to ‘good’ when part-of-speech context is available."
      },
      optionExplanations: {
        vi: [
          "Rooting không phải tên kỹ thuật chuẩn phổ biến cho việc đưa từ về lemma trong các lựa chọn này.",
          "Dreaming là từ chỉ việc mơ hoặc một dạng từ, không phải kỹ thuật chuẩn hóa từ.",
          "Steaming là xử lý bằng hơi hoặc một từ gây nhiễu, không phải lemmatization; stemming mới là thuật ngữ gần nhưng khác.",
          "Đúng: lemmatization đưa dạng biến tố về lemma có nghĩa trong từ điển."
        ],
        en: [
          "Rooting is not the standard technical name for mapping a word to its dictionary lemma here.",
          "Dreaming describes an activity or word form and is not a word-normalization technique.",
          "Steaming concerns treatment with steam or is a distractor; stemming is the related but different NLP term.",
          "Correct: lemmatization maps an inflected form to a meaningful dictionary lemma."
        ]
      },
      theory: "index.html#hinh-thai"
    },
    {
      id: 110,
      prompt: "Function morphemes are also called___",
      options: ["open-class morphemes", "sub-class morphemes", "super-class morphemes", "closed-class morphemes"],
      sourceKey: "D",
      topic: "morphology",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "Hình vị chức năng chủ yếu biểu đạt quan hệ hoặc vai trò ngữ pháp và thường thuộc các lớp tương đối khép kín. Vì các lớp như mạo từ và liên từ ít nhận thành viên mới hơn danh từ hoặc động từ, D là cách gọi truyền thống phù hợp. Ví dụ, the, and và -ed giúp biểu thị quan hệ hoặc thì nhưng không mang nội dung sự vật cụ thể như book hay run.",
        en: "Function morphemes mainly express grammatical relations or roles and typically belong to relatively closed classes. Classes such as articles and conjunctions admit new members less readily than nouns or verbs, making D the appropriate traditional label. For example, the, and, and -ed mark grammatical relations or tense rather than naming a concrete thing like book or an action like run."
      },
      optionExplanations: {
        vi: [
          "Open-class morphemes là các hình vị nội dung như danh từ và động từ, thường dễ tiếp nhận từ mới hơn.",
          "Sub-class morphemes không phải thuật ngữ chuẩn tương ứng với function morphemes trong phân loại này.",
          "Super-class morphemes cũng không phải tên gọi ngôn ngữ học chuẩn cho hình vị chức năng.",
          "Đúng: function morphemes thường thuộc closed classes như mạo từ, giới từ, liên từ và dấu hiệu biến tố."
        ],
        en: [
          "Open-class morphemes are content morphemes such as nouns and verbs and more readily admit new members.",
          "Sub-class morphemes is not the standard term corresponding to function morphemes in this classification.",
          "Super-class morphemes is likewise not a standard linguistic name for function morphemes.",
          "Correct: function morphemes typically belong to closed classes such as articles, prepositions, conjunctions, and inflections."
        ]
      },
      theory: "index.html#hinh-thai-mo-rong"
    },
    {
      id: 111,
      prompt: "What are the components of NLP?",
      options: ["Morphological and Lexical Analysis", "Syntactic Analysis and Semantic Analysis", "Discourse Integration, Pragmatic Analysis", "All of the others"],
      sourceKey: "D",
      topic: "foundations",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "Các lựa chọn A, B và C liệt kê những cấp độ phân tích truyền thống từ cấu tạo từ đến ngữ cảnh diễn ngôn. D bao gồm chúng, dù hệ NLP hiện đại không nhất thiết triển khai từng cấp thành mô-đun tách biệt. Ví dụ, chatbot có thể dùng tokenizer, parser, mô hình ngữ nghĩa và bộ theo dõi hội thoại để xử lý một yêu cầu đặt bàn.",
        en: "A, B, and C list traditional analysis levels ranging from word structure to discourse context. D includes them all, although a modern NLP system need not implement each as a separate module. For example, a chatbot may use a tokenizer, parser, semantic model, and dialogue tracker to handle a table-booking request."
      },
      optionExplanations: {
        vi: [
          "Morphological và lexical analysis xử lý cấu tạo từ, hình vị và thông tin mục từ, là một phần của NLP.",
          "Syntactic và semantic analysis lần lượt xét cấu trúc câu và nghĩa, cũng là các thành phần cốt lõi.",
          "Discourse integration và pragmatic analysis xử lý liên kết văn bản, bối cảnh và mục đích giao tiếp.",
          "Đúng: D tổng hợp các nhóm phân tích được liệt kê trong A, B và C."
        ],
        en: [
          "Morphological and lexical analysis handle word structure, morphemes, and lexeme information and are NLP components.",
          "Syntactic and semantic analysis examine sentence structure and meaning and are also core components.",
          "Discourse integration and pragmatic analysis handle text coherence, context, and communicative intent.",
          "Correct: D combines the analysis groups listed in A, B, and C."
        ]
      },
      theory: "index.html#nlp-tong-quan"
    },
    {
      id: 112,
      prompt: "The reference to an entity that has been previously introduced into the sentence is called as",
      options: ["discourse", "anaphora", "co refer", "referent"],
      sourceKey: "B",
      topic: "discourse",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Hồi chỉ là việc dùng một biểu thức để quy chiếu về đối tượng đã được giới thiệu trước đó. B nêu đúng hiện tượng này, và tiền ngữ có thể nằm trong câu trước chứ không chỉ trong cùng câu. Ví dụ, ‘Lan bought a bike. She rides it daily’ dùng She để hồi chỉ Lan và it để hồi chỉ chiếc xe.",
        en: "Anaphora uses an expression to refer back to an entity introduced earlier. B names this phenomenon, and the antecedent may occur in a previous sentence rather than only within the same sentence. For example, ‘Lan bought a bike. She rides it daily’ uses She to refer back to Lan and it to refer back to the bike."
      },
      optionExplanations: {
        vi: [
          "Discourse là cấp độ nghiên cứu văn bản hoặc hội thoại nói chung, không phải tên riêng của quan hệ quy chiếu ngược.",
          "Đúng: anaphora là việc một biểu thức như she hoặc it quy chiếu về thực thể đã nêu trước.",
          "Co refer là cách viết rút gọn không chuẩn; coreference là quan hệ hai biểu thức cùng chỉ một thực thể, rộng hơn anaphora.",
          "Referent là chính thực thể được nói đến, không phải quá trình dùng biểu thức để quay lại thực thể đó."
        ],
        en: [
          "Discourse is the broader study of text or conversation, not the specific name for backward reference.",
          "Correct: anaphora is when an expression such as she or it refers back to an entity mentioned earlier.",
          "Co refer is nonstandard wording; coreference is a broader relation in which two expressions denote the same entity.",
          "A referent is the entity being discussed, not the process of referring back to it."
        ]
      },
      theory: "index.html#dien-ngon"
    },
    {
      id: 113,
      prompt: "In the sentence, \"They bought a blue house\", the underlined part (a blue house) is an example of",
      options: ["Noun phrase", "Verb phrase", "Prepositional phrase", "Adverbial phrase"],
      sourceKey: "A",
      topic: "syntax",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "A blue house là cụm danh từ có danh từ trung tâm house, đi cùng từ hạn định a và tính từ blue. Cụm này làm tân ngữ của bought, nên A đúng. Ví dụ, trong ‘They bought a blue house’, có thể thay cả cụm bằng ‘it’ mà vẫn giữ vai trò tân ngữ.",
        en: "A blue house is a noun phrase headed by house, with the determiner a and adjective blue. It functions as the object of bought, so A is correct. For example, in ‘They bought a blue house,’ the whole phrase can be replaced by ‘it’ while keeping the object role."
      },
      optionExplanations: {
        vi: [
          "Đúng: house là danh từ trung tâm, a là từ hạn định và blue là tính từ trong cụm danh từ.",
          "Verb phrase phải có động từ trung tâm như bought; a blue house không có động từ.",
          "Prepositional phrase thường bắt đầu bằng giới từ như in hoặc on; cụm này không có giới từ.",
          "Adverbial phrase bổ nghĩa cho động từ, tính từ hoặc cả câu; cụm a blue house gọi tên một thực thể."
        ],
        en: [
          "Correct: house is the noun head, a is the determiner, and blue is the adjective within the noun phrase.",
          "A verb phrase must have a verb head such as bought; a blue house contains no verb.",
          "A prepositional phrase normally begins with a preposition such as in or on; this phrase does not.",
          "An adverbial phrase modifies a verb, adjective, or clause, whereas a blue house names an entity."
        ]
      },
      theory: "index.html#regex-automata",
      references: ["https://www.nltk.org/book/ch08.html"]
    },
    {
      id: 114,
      prompt: "A Bidirectional Feedback Loop Links Computer Modelling With:",
      options: ["Artificial Science", "Heuristic Processing", "Human Intelligence", "Cognitive Science"],
      sourceKey: "D",
      topic: "foundations",
      type: "single",
      answers: [3],
      status: "outside",
      explanation: {
        vi: "Khoa học nhận thức dùng mô hình máy tính để biểu diễn và kiểm nghiệm giả thuyết về hoạt động nhận thức. D phù hợp với quan hệ hai chiều trong đó kết quả thực nghiệm giúp sửa mô hình và mô hình tạo ra dự đoán cho thực nghiệm. Ví dụ, mô hình xử lý câu dự đoán thời gian đọc, rồi dữ liệu mắt người đọc được dùng để điều chỉnh giả thuyết về hiểu ngôn ngữ.",
        en: "Cognitive science uses computational models to represent and test hypotheses about cognition. D fits the two-way relationship in which empirical findings refine models and models generate predictions for experiments. For example, a sentence-processing model predicts reading time, and eye-tracking data are then used to refine its hypothesis about comprehension."
      },
      optionExplanations: {
        vi: [
          "Artificial Science không phải tên lĩnh vực chuẩn mô tả quan hệ giữa mô hình máy tính và nghiên cứu nhận thức.",
          "Heuristic Processing là một kiểu xử lý dựa trên mẹo hoặc kinh nghiệm, không phải lĩnh vực liên kết hai chiều được hỏi.",
          "Human Intelligence là đối tượng nghiên cứu rộng, nhưng không phải tên ngành nêu cách mô hình hóa và kiểm nghiệm nhận thức.",
          "Đúng: Cognitive Science kết nối mô hình tính toán với bằng chứng về nhận thức và hành vi của con người."
        ],
        en: [
          "Artificial Science is not the standard field describing the relationship between computational models and cognition research.",
          "Heuristic Processing is a style of problem solving, not the two-way interdisciplinary field asked for.",
          "Human Intelligence is a broad subject of study, not the name of the field linking models and cognitive experiments.",
          "Correct: cognitive science links computational models with evidence about human cognition and behavior."
        ]
      },
      theory: "index.html#nlp-tong-quan"
    },
    {
      id: 115,
      prompt: "Statistical Approach is also called",
      options: ["Corpus Based Approach", "Rule Based Approach", "CNN", "K- nearest"],
      sourceKey: "A",
      topic: "models",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Trong cách phân loại nhập môn này, cách tiếp cận thống kê học các quy luật từ ngữ liệu nên A là tên gọi dự kiến. Hai thuật ngữ không hoàn toàn đồng nhất trong mọi tài liệu, vì một phương pháp dựa trên ngữ liệu cũng có thể phục vụ phân tích quy tắc hoặc mô hình nơ-ron. Ví dụ, đếm xác suất ‘good’ đứng trước ‘morning’ trong một corpus là cách học mẫu thống kê từ dữ liệu thật.",
        en: "In this introductory taxonomy, the statistical approach learns patterns from corpora, making A the intended label. The terms are not universal synonyms, since corpus-based work can also support rule analysis or neural models. For example, counting how often ‘good’ precedes ‘morning’ in a corpus learns a statistical pattern from real data."
      },
      optionExplanations: {
        vi: [
          "Đúng theo phân loại của đề: Corpus Based Approach học quy luật hoặc xác suất từ tập văn bản thực tế.",
          "Rule Based Approach dựa vào quy tắc do con người viết, không đồng nghĩa trực tiếp với cách học thống kê từ corpus.",
          "CNN là một kiến trúc mạng nơ-ron tích chập, không phải tên gọi của cách tiếp cận thống kê nói chung.",
          "K-nearest là họ phương pháp láng giềng gần nhất, không phải tên tương đương của cách tiếp cận dựa trên corpus."
        ],
        en: [
          "Correct in the question’s taxonomy: a corpus-based approach learns patterns or probabilities from real text collections.",
          "A rule-based approach relies on human-written rules and is not directly synonymous with statistical learning from a corpus.",
          "CNN is a convolutional neural-network architecture, not the general name for a statistical approach.",
          "K-nearest denotes nearest-neighbor methods and is not an equivalent name for a corpus-based approach."
        ]
      },
      theory: "index.html#corpus-pipeline"
    },
    {
      id: 116,
      prompt: "How to implement NLP?",
      options: ["Machine Learning & Statistical Inference.", "Machine Learning & Al", "Deep Learning", "Python & R"],
      sourceKey: "A",
      topic: "foundations",
      type: "single",
      answers: [0],
      status: "outside",
      explanation: {
        vi: "Học máy và suy luận thống kê là một hướng triển khai NLP, nhưng học sâu cũng là một hướng hợp lệ và Python hoặc R có thể là công cụ thực hiện. Đề trộn phương pháp với ngôn ngữ lập trình và không nêu tiêu chí chọn, nên A không phải đáp án duy nhất được bảo đảm. Ví dụ, một bộ phân loại spam có thể dùng Python với logistic regression hoặc mạng Transformer; cả hai đều là triển khai NLP hợp lệ.",
        en: "Machine learning and statistical inference provide one way to implement NLP, but deep learning is also valid and Python or R can supply implementation tools. The question mixes methods with programming languages without a selection criterion, so A is not guaranteed to be uniquely correct. For example, a spam classifier can use Python with logistic regression or a Transformer; both are valid NLP implementations."
      },
      optionExplanations: {
        vi: [
          "Machine Learning và Statistical Inference là một cặp phương pháp hợp lệ để xây dựng mô hình NLP, nhưng không phải lựa chọn duy nhất.",
          "Machine Learning & Al có vẻ là lỗi gõ của AI; nếu hiểu là AI thì đây cũng là nhóm phương pháp rộng và không đủ rõ để chọn duy nhất.",
          "Deep Learning là hướng triển khai NLP hợp lệ, thường dùng mạng nhiều tầng và dữ liệu lớn.",
          "Python & R là công cụ hoặc ngôn ngữ lập trình, không phải bản thân phương pháp NLP; tuy vậy chúng vẫn có thể dùng để triển khai hệ thống."
        ],
        en: [
          "Machine Learning and Statistical Inference are valid methods for building NLP models, but they are not the only possible approach.",
          "Machine Learning & Al appears to contain a typo for AI; if read as AI, it is a broad method family and is not uniquely specified.",
          "Deep Learning is a valid NLP implementation approach, commonly using multilayer networks and large datasets.",
          "Python and R are programming tools rather than an NLP method, although either can implement an NLP system."
        ]
      },
      theory: "index.html#nlp-tong-quan"
    },
    {
      id: 117,
      prompt: "What is the right order for a text classification model components? 1. Text cleaning 2. Text annotation 3. Gradient descent 4. Model tuning 5. Text to predictors",
      options: ["12345", "13425", "12534", "13452"],
      sourceKey: "C",
      topic: "models",
      type: "single",
      answers: [2],
      status: "conditional",
      explanation: {
        vi: "Theo pipeline đơn giản được ngầm giả định, thứ tự là làm sạch, gán nhãn, chuyển thành đặc trưng, huấn luyện bằng gradient descent rồi tinh chỉnh: 12534. C không phải quy trình bắt buộc cho mọi bộ phân loại, vì gán nhãn có thể diễn ra sớm hơn và việc tinh chỉnh thường lặp lại với huấn luyện. Ví dụ, với email, ta làm sạch văn bản, gắn nhãn spam, đổi thành TF-IDF, học trọng số rồi thử điều chỉnh siêu tham số.",
        en: "Under the implied simplified pipeline, the order is cleaning, annotation, feature conversion, gradient-based training, and tuning: 12534. C is not mandatory for every classifier, since annotation may occur earlier and tuning usually iterates with training. For example, for email, clean the text, label spam, convert it to TF-IDF, learn weights, and then try different hyperparameters."
      },
      optionExplanations: {
        vi: [
          "12345 đặt gradient descent trước khi chuyển văn bản thành predictors, nên mô hình chưa có đặc trưng để học.",
          "13425 đưa gradient descent trước annotation và feature conversion, không phù hợp pipeline huấn luyện đơn giản.",
          "Đúng theo thứ tự ngầm định: 1 làm sạch, 2 gán nhãn, 5 tạo predictors, 3 gradient descent, 4 tuning.",
          "13452 đặt tuning trước gradient descent hoàn tất và vẫn dùng thứ tự không hợp lý cho pipeline cơ bản."
        ],
        en: [
          "12345 places gradient descent before converting text into predictors, leaving the model without features to learn from.",
          "13425 puts gradient descent before annotation and feature conversion, which does not fit the simplified training pipeline.",
          "Correct under the implied order: 1 clean, 2 annotate, 5 create predictors, 3 use gradient descent, 4 tune.",
          "13452 tunes before gradient descent is completed and keeps an unsuitable order for the basic pipeline."
        ]
      },
      note: {
        vi: "Cần chia tập huấn luyện và kiểm định trước khi học các phép biến đổi dựa vào dữ liệu để tránh rò rỉ thông tin.",
        en: "Training and validation data must be separated before fitting data-dependent transformations to avoid information leakage."
      },
      theory: "index.html#corpus-pipeline"
    },
    {
      id: 118,
      prompt: "Finite State Transducer is an advanced version of______and is used to represent the lexicon computationally.",
      options: ["FST", "FSA", "DAWG", "Stemmer Algorithm"],
      sourceKey: "B",
      topic: "morphology",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "FST mở rộng ý tưởng ôtômát hữu hạn bằng cách liên hệ chuỗi đầu vào với chuỗi đầu ra, nên B phù hợp. Trong hình thái học tính toán, quan hệ này có thể nối biểu diễn từ vựng với dạng bề mặt của từ. Ví dụ, một FST có thể ánh xạ biểu diễn số nhiều thành cat:s và xuất ra cats khi máy phân tích từ.",
        en: "An FST extends the finite-state automaton idea by relating input strings to output strings, making B appropriate. In computational morphology, this relation can connect lexical representations with surface word forms. For example, an FST can map a plural lexical representation cat:s to the surface form cats during word analysis."
      },
      optionExplanations: {
        vi: [
          "FST là chính khái niệm được hỏi, không phải phiên bản nâng cao của chính nó.",
          "Đúng: Finite State Transducer mở rộng FSA bằng cách sinh hoặc ánh xạ chuỗi đầu ra bên cạnh việc đọc đầu vào.",
          "DAWG là Directed Acyclic Word Graph, cấu trúc nén từ điển; nó không phải nền tảng được nêu trong định nghĩa FST.",
          "Stemmer Algorithm là thuật toán rút gọn thân từ, không phải máy trạng thái hữu hạn biểu diễn từ vựng bằng quan hệ hai băng."
        ],
        en: [
          "FST is the concept being defined, not an advanced version of itself.",
          "Correct: a finite-state transducer extends an FSA by producing or mapping output strings as it reads input.",
          "A DAWG is a compressed directed acyclic word graph for dictionaries, not the finite-state base named in the definition.",
          "A stemmer algorithm reduces word forms and is not a finite-state machine relating lexical and surface strings."
        ]
      },
      theory: "index.html#regex-automata"
    },
    {
      id: 119,
      prompt: "Which of the following is/are the input(s) to k-means algorithm? (select 3)",
      options: ["Number of clusters", "Class labels", "Distance metric", "Number of centroids"],
      sourceKey: "ACD",
      topic: "models",
      type: "multiple",
      answers: [0, 2, 3],
      status: "conditional",
      explanation: {
        vi: "K-means cần dữ liệu và số cụm k, dùng k tâm cụm và không cần nhãn lớp đã biết. K-means tiêu chuẩn tối thiểu hóa tổng bình phương khoảng cách Euclid trong cụm, nên ACD được giữ theo ý định chọn ba của nguồn. Ví dụ, khi nhóm điểm giao dịch thành ba nhóm khách hàng, ta đặt k = 3, khởi tạo ba tâm và lặp việc gán điểm với cập nhật tâm.",
        en: "K-means requires data and a cluster count k, uses k centroids, and does not require known class labels. Standard K-means minimizes within-cluster squared Euclidean distance, so ACD is retained as the source's intended three selections. For example, when grouping transactions into three customer segments, set k = 3, initialize three centroids, and alternate assignment with centroid updates."
      },
      optionExplanations: {
        vi: [
          "Number of clusters là k, tham số cần biết để K-means quyết định có bao nhiêu nhóm.",
          "Class labels thuộc học có giám sát; K-means phân cụm không cần nhãn đúng có sẵn.",
          "Distance metric thể hiện tiêu chí gần-xa dùng để gán điểm và đánh giá độ gọn cụm; với K-means chuẩn là bình phương Euclid.",
          "Number of centroids bằng số cụm k và mô tả các tâm được khởi tạo/cập nhật, nên được giữ theo ý định chọn ba của nguồn."
        ],
        en: [
          "The number of clusters is k, the parameter K-means needs to determine how many groups to form.",
          "Class labels belong to supervised learning; K-means does not require known correct labels.",
          "A distance metric expresses the near-far criterion for assignment and compactness; standard K-means uses squared Euclidean distance.",
          "The number of centroids equals k and describes the initialized and updated centers, so it is retained as one of the source’s three choices."
        ]
      },
      note: {
        vi: "A và D cùng mô tả k, không phải hai đầu vào độc lập. C nêu vai trò của khoảng cách; K-means tiêu chuẩn không nhận một độ đo tùy ý như tham số thay thế trực tiếp cho mục tiêu Euclid.",
        en: "A and D both describe k, rather than two independent inputs. C reflects the role of distance; standard K-means does not accept an arbitrary metric as a direct replacement for its Euclidean objective."
      },
      theory: "index.html#bieu-dien-hoc-may",
      references: ["https://scikit-learn.org/stable/modules/clustering.html#k-means", "https://scikit-learn.org/stable/modules/generated/sklearn.cluster.KMeans.html"]
    },
    {
      id: 120,
      prompt: "is the process of extracting phrases from unstructured text and more structure to it.",
      options: ["Rooting", "Chunking", "Steaming", "Lemmatization"],
      sourceKey: "B",
      topic: "syntax",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Chunking nhóm các token thành những cụm nông như cụm danh từ, thường dựa trên nhãn từ loại. Nó thêm cấu trúc cục bộ cho văn bản mà không nhất thiết tạo toàn bộ cây cú pháp, nên B đúng. Ví dụ, chunker có thể gom ‘the red bus’ thành một cụm danh từ để hệ thống trích xuất phương tiện và màu sắc.",
        en: "Chunking groups tokens into shallow phrases such as noun phrases, often using part-of-speech tags. It adds local structure without necessarily constructing a complete parse tree, making B correct. For example, a chunker can group ‘the red bus’ as one noun phrase so a system can extract the vehicle and its color."
      },
      optionExplanations: {
        vi: [
          "Rooting không phải tên kỹ thuật chuẩn cho việc nhóm các cụm từ từ văn bản.",
          "Đúng: chunking trích xuất các cụm nông như NP hoặc VP từ chuỗi token.",
          "Steaming không phải kỹ thuật parsing; stemming mới là rút gọn dạng từ và cũng không tạo cụm.",
          "Lemmatization đưa từ về lemma, không nhóm nhiều token thành phrase."
        ],
        en: [
          "Rooting is not the standard name for grouping phrases from text.",
          "Correct: chunking extracts shallow phrases such as noun phrases or verb phrases from token sequences.",
          "Steaming is not a parsing technique; stemming reduces word forms and does not create phrases either.",
          "Lemmatization maps words to lemmas and does not group multiple tokens into a phrase."
        ]
      },
      theory: "index.html#pos-ner",
      references: ["https://www.nltk.org/book/ch07.html"]
    },
    {
      id: 121,
      prompt: "Generating natural, conversational language that explains complex concepts in a way that is easy to consume.",
      options: ["Intuitive", "Relevant", "Timely", "Space"],
      sourceKey: "B",
      topic: "applications",
      type: "single",
      answers: [0],
      status: "outside",
      explanation: {
        vi: "Mô tả nói về việc sinh lời giải thích tự nhiên, dễ hiểu nhưng không định nghĩa hệ phân loại của bốn nhãn được cho. Không có ngữ cảnh nguồn để quyết định duy nhất giữa Intuitive và Relevant, nên chưa thể xác nhận khóa B. Ví dụ, câu trả lời ‘Giải thích như đang nói với học sinh lớp năm’ vừa cần intuitive (dễ nắm) vừa có thể được gọi relevant (đúng nhu cầu người dùng).",
        en: "The description concerns generating natural, understandable explanations but does not define the taxonomy behind the four labels. Without that source context, it cannot uniquely distinguish Intuitive from Relevant, so key B cannot be confirmed. For example, ‘Explain it as if speaking to a fifth grader’ calls for an intuitive answer and may also be considered relevant to the user’s request."
      },
      optionExplanations: {
        vi: [
          "Intuitive có thể mô tả lời giải thích dễ tiếp nhận, nên là một cách đọc hợp lý của mô tả nhưng chưa đủ để xác nhận duy nhất.",
          "Relevant có thể mô tả nội dung phù hợp nhu cầu người dùng và là khóa dự kiến, nhưng đề không định nghĩa nhãn để loại trừ Intuitive.",
          "Timely nói về tính đúng lúc hoặc cập nhật, không trực tiếp nêu việc giải thích phức tạp theo cách dễ hiểu.",
          "Space thường liên quan không gian hoặc độ dài, nhưng không có định nghĩa nguồn nên vai trò của nhãn này chưa thể kết luận tuyệt đối."
        ],
        en: [
          "Intuitive can describe an explanation that is easy to grasp, so it is a plausible reading but not uniquely confirmed.",
          "Relevant can describe content suited to the user’s need and is the intended key, but the prompt does not define the label well enough to exclude Intuitive.",
          "Timely concerns timing or freshness and does not directly describe making a complex explanation easy to consume.",
          "Space usually concerns physical or text space, but without the source taxonomy its role cannot be concluded categorically."
        ]
      },
      theory: "index.html#tac-vu-ngon-ngu"
    },
    {
      id: 122,
      prompt: "What is Syntax Analysis?",
      options: ["This only abstracts the dictionary meaning or the real meaning from the given context.", "This component transfers linear sequences of words into structures. It shows how the words are associated with each other.", "It deals with the overall communicative and social content and its effect on interpretation. It means abstracting or deriving the meaningful use of language in situations.", "It focuses about the proper ordering of words which can affect its meaning. This involves analysis of the words in a sentence by following the grammatical structure of the sentence. The words are transformed into the structure to show how the words are related to each other."],
      sourceKey: "D",
      topic: "syntax",
      type: "multiple",
      answers: [1, 3],
      status: "conditional",
      explanation: {
        vi: "Cả B và D đều mô tả đúng phân tích cú pháp: biến chuỗi từ thành cấu trúc thể hiện quan hệ ngữ pháp. Câu này được chấm dạng nhiều lựa chọn để chọn đủ cả hai. Ví dụ, parser có thể dựng cây cho ‘Birds fly’: B nêu việc chuyển chuỗi thành cấu trúc, còn D nói rõ trật tự và quan hệ ngữ pháp.",
        en: "Both B and D correctly describe syntactic analysis: turning a word sequence into a structure that expresses grammatical relations. The item is graded as multiple-answer so both can be selected. For example, a parser can build a tree for ‘Birds fly’: B states the transformation into structure, while D adds word order and grammatical relations."
      },
      optionExplanations: {
        vi: [
          "A mô tả trừu tượng hóa nghĩa từ hoặc nghĩa theo ngữ cảnh, gần với phân tích ngữ nghĩa hơn.",
          "B mô tả trực tiếp việc chuyển chuỗi từ tuyến tính thành cấu trúc và quan hệ giữa từ, nên là một mô tả phù hợp.",
          "C mô tả tác động của nội dung xã hội và giao tiếp, thuộc ngữ dụng hoặc diễn ngôn.",
          "D cũng mô tả đúng: phân tích trật tự từ và dựng cấu trúc ngữ pháp; chọn D cùng với B."
        ],
        en: [
          "A describes abstracting word or contextual meaning and is closer to semantic analysis.",
          "B directly describes turning a linear word sequence into a structure showing relations, so it is a valid description.",
          "C describes social and communicative effects and belongs to pragmatics or discourse.",
          "D is also valid: it describes word order and grammatical structure; select it together with B."
        ]
      },
      note: {
        vi: "Câu gốc có hai mô tả cú pháp đúng; bộ luyện chấm cả B và D.",
        en: "The source has two valid syntax descriptions; this practice set grades both B and D."
      },
      theory: "index.html#regex-automata",
      references: ["https://www.nltk.org/book/ch08.html"]
    },
    {
      id: 123,
      prompt: "Which of the text parsing techniques can be used for noun phrase detection, verb phrase detection, subject detection, and object detection in NLP.",
      options: ["Part of speech tagging", "Skip Gram and N-Gram extraction", "Continuous Bag of Words", "Dependency Parsing and Constituency Parsing"],
      sourceKey: "D",
      topic: "syntax",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "Phân tích cấu trúc thành phần nhận diện các cụm như NP và VP, còn phân tích phụ thuộc biểu diễn quan hệ như chủ ngữ và tân ngữ. D kết hợp hai kỹ thuật phù hợp, trong khi gán nhãn từ loại riêng lẻ chưa cung cấp đầy đủ cấu trúc này. Ví dụ, constituency parser gom ‘the small dog’ thành NP, còn dependency parser nối dog với barked bằng quan hệ chủ ngữ.",
        en: "Constituency parsing identifies phrases such as NPs and VPs, while dependency parsing represents relations such as subjects and objects. D combines the appropriate techniques, whereas part-of-speech tagging alone does not supply this full structure. For example, a constituency parser groups ‘the small dog’ as an NP, while a dependency parser links dog to barked as the subject."
      },
      optionExplanations: {
        vi: [
          "POS tagging cho biết từ loại từng token nhưng thường chưa chỉ ra toàn bộ ranh giới cụm, chủ ngữ và tân ngữ.",
          "Skip-gram và N-gram học hoặc trích xuất ngữ cảnh chuỗi, không trực tiếp dựng cây cụm hay quan hệ cú pháp.",
          "CBOW dự đoán từ từ ngữ cảnh để học embedding, không phải kỹ thuật parsing xác định thành phần câu.",
          "Đúng: constituency parsing tìm NP/VP, còn dependency parsing tìm quan hệ chủ ngữ/tân ngữ."
        ],
        en: [
          "POS tagging identifies each token’s part of speech but usually does not provide all phrase boundaries and grammatical relations.",
          "Skip-gram and N-gram methods learn or extract sequential context and do not directly build phrase trees or syntax relations.",
          "CBOW predicts a word from context to learn embeddings and is not a parser for sentence constituents.",
          "Correct: constituency parsing finds NP/VP phrases, while dependency parsing finds subject/object relations."
        ]
      },
      theory: "index.html#regex-automata",
      references: ["https://www.nltk.org/book/ch08.html"]
    },
    {
      id: 124,
      prompt: "The study of the sound patterns in natural language and the rules that govern them is:",
      options: ["Phonetics", "Morphology", "Phonology", "Syntax"],
      sourceKey: "C",
      topic: "foundations",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "Âm vị học nghiên cứu hệ thống mẫu âm và các quy luật chi phối chúng trong một ngôn ngữ. Ngữ âm học tập trung hơn vào cách phát âm, đặc tính vật lý và tiếp nhận âm thanh, nên chọn C. Ví dụ, phonology giải thích vì sao âm /t/ có thể được phát âm khác trong các vị trí tiếng Anh, còn phonetics đo đặc tính âm thanh cụ thể.",
        en: "Phonology studies a language's sound patterns and the rules governing them. Phonetics focuses more on sound production, physical properties, and perception, making C correct. For example, phonology explains why /t/ can be realized differently in English contexts, while phonetics measures the actual acoustic properties."
      },
      optionExplanations: {
        vi: [
          "Phonetics nghiên cứu việc tạo ra, truyền và nghe âm thanh, thường nhấn mạnh đặc tính vật lý hơn quy luật hệ thống.",
          "Morphology nghiên cứu cấu tạo từ và hình vị, không phải mẫu âm của ngôn ngữ.",
          "Đúng: phonology nghiên cứu các mẫu âm và quy tắc tổ chức chúng trong một ngôn ngữ.",
          "Syntax nghiên cứu cấu trúc và trật tự câu, không nghiên cứu âm thanh."
        ],
        en: [
          "Phonetics studies sound production, transmission, and perception, emphasizing physical properties rather than the language’s system of rules.",
          "Morphology studies word structure and morphemes, not a language’s sound patterns.",
          "Correct: phonology studies sound patterns and the rules organizing them within a language.",
          "Syntax studies sentence structure and word order, not sound."
        ]
      },
      theory: "index.html#nlp-tong-quan"
    },
    {
      id: 125,
      prompt: "Consider the language L = (a^nb^nc^m| m, n >=0}. Which of the following strings are in L?",
      options: ["abbe", "ab", "aabc", "abbec"],
      sourceKey: "B",
      topic: "syntax",
      type: "single",
      answers: [1],
      status: "conditional",
      explanation: {
        vi: "Nếu đọc ký hiệu dự định là L = {a^n b^n c^m | m,n >= 0}, ab thuộc L với n = 1 và m = 0. Các lựa chọn khác sai số lượng a và b hoặc chứa e ngoài bảng chữ cái, nên B đúng theo cách đọc này. Ví dụ, chuỗi aabbcc có n = 2 và m = 2 nên thuộc L, còn aabcc có số a và b không bằng nhau.",
        en: "Reading the intended notation as L = {a^n b^n c^m | m,n >= 0}, ab belongs to L with n = 1 and m = 0. The other literal choices have unequal a and b counts or contain e outside the alphabet, so B is correct under this reading. For example, aabbcc has n = 2 and m = 2 and belongs to L, whereas aabcc has unequal numbers of a’s and b’s."
      },
      optionExplanations: {
        vi: [
          "abbe chứa e ngoài bảng chữ cái {a,b,c} và cũng có số b không phù hợp với số a.",
          "Đúng theo cách đọc công thức: ab có một a, một b và không có c, tức n = 1, m = 0.",
          "aabc có hai a nhưng chỉ một b, nên vi phạm điều kiện số a bằng số b.",
          "abbec vừa chứa e ngoài bảng chữ cái vừa không có dạng a^n b^n c^m hợp lệ."
        ],
        en: [
          "abbe contains e outside the alphabet {a, b, c} and also has an incompatible count of b’s relative to a’s.",
          "Correct under the intended formula: ab has one a, one b, and no c, so n = 1 and m = 0.",
          "aabc has two a’s but only one b, violating the requirement that the counts of a and b match.",
          "abbec contains e outside the alphabet and does not have the required a^n b^n c^m form."
        ]
      },
      note: {
        vi: "Dấu ngoặc của đề gốc không khớp; chỉ diễn giải công thức thông thường trong lời giải, không sửa chuỗi hay phương án gốc.",
        en: "The source has mismatched delimiters; the explanation uses the conventional formula interpretation without changing any original string or choice."
      },
      theory: "index.html#regex-automata"
    },
    {
      id: 126,
      prompt: "\"He was running quickly into the stadium\". What type of phrase is this?",
      options: ["Noun phrase", "Verb phrase", "Prepositional phrase", "Adjectival phrase"],
      sourceKey: "B",
      topic: "syntax",
      type: "single",
      answers: [1],
      status: "outside",
      explanation: {
        vi: "Toàn bộ He was running quickly into the stadium là một mệnh đề có chủ ngữ và vị ngữ, không phải riêng cụm động từ. B chỉ đúng nếu phần được hỏi là was running quickly into the stadium, nhưng phạm vi gạch chân hoặc đánh dấu đó không có trong bản nguồn. Ví dụ, nếu chỉ gạch chân ‘was running quickly into the stadium’ thì đó là vị ngữ/cụm động từ, còn gạch cả câu thì cần gọi là mệnh đề.",
        en: "The whole string He was running quickly into the stadium is a clause with a subject and predicate, rather than just a verb phrase. B is correct only if the target span is was running quickly into the stadium, but that underlining or span marking is absent from the source. For example, underlining only ‘was running quickly into the stadium’ targets a verb phrase/predicate, while underlining the whole string targets a clause."
      },
      optionExplanations: {
        vi: [
          "Noun phrase phải xoay quanh danh từ; toàn câu có chủ ngữ và động từ nên không đủ căn cứ gọi toàn bộ là NP.",
          "Verb phrase có thể là was running quickly into the stadium nếu đó là phần được đánh dấu, nên B là cách hiểu dự kiến nhưng phụ thuộc phạm vi thiếu trong nguồn.",
          "Prepositional phrase chỉ là into the stadium, không bao gồm chủ ngữ He và động từ was running.",
          "Adjectival phrase bổ nghĩa cho danh từ và thường có tính từ trung tâm; câu này không có cấu trúc như vậy."
        ],
        en: [
          "A noun phrase centers on a noun; the whole string has a subject and verb, so it cannot be identified as an NP without a marked span.",
          "A verb phrase can be was running quickly into the stadium if that is the marked span, making B the intended but span-dependent reading.",
          "The prepositional phrase is only into the stadium and does not include the subject He or verb was running.",
          "An adjectival phrase centers on an adjective and modifies a noun; this sentence does not have that structure."
        ]
      },
      theory: "index.html#regex-automata",
      references: ["https://www.nltk.org/book/ch08.html"]
    },
    {
      id: 127,
      prompt: "Which of the following techniques can be used for the purpose of keyword normalization, the proces converting a keyword into its meaningful base form?",
      options: ["Lemmatization", "Levenshtein distance", "Morphing", "Stemming"],
      sourceKey: "A",
      topic: "preprocessing",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Lemmatization tìm lemma là dạng cơ sở có ý nghĩa trong từ điển, nên A phù hợp nhất với yêu cầu meaningful base form. Stemming cũng được dùng để chuẩn hóa nhưng có thể trả về đoạn thân không phải từ hợp lệ, còn khoảng cách Levenshtein chỉ đo mức khác nhau giữa các chuỗi. Ví dụ, lemmatization đưa ‘was’ về ‘be’ và ‘mice’ về ‘mouse’, giúp kết quả tìm kiếm gắn với mục từ có nghĩa.",
        en: "Lemmatization finds a dictionary lemma, making A the best match for a meaningful base form. Stemming also supports normalization but can return a stem that is not a valid word, while Levenshtein distance only measures differences between strings. For example, lemmatization maps ‘was’ to ‘be’ and ‘mice’ to ‘mouse,’ linking searches to meaningful dictionary entries."
      },
      optionExplanations: {
        vi: [
          "Đúng: lemmatization đưa từ về lemma có nghĩa và thường có trong từ điển.",
          "Levenshtein distance đo số phép chèn, xóa hoặc thay để đổi chuỗi này thành chuỗi kia; nó không tự tìm dạng cơ sở.",
          "Morphing là từ chung về biến đổi hình dạng, không phải kỹ thuật NLP chuẩn cho keyword normalization.",
          "Stemming là kỹ thuật phù hợp để rút gọn từ nhưng có thể tạo stem không phải từ có nghĩa, nên kém chính xác hơn yêu cầu của đề."
        ],
        en: [
          "Correct: lemmatization maps a word to a meaningful lemma that is usually represented in a dictionary.",
          "Levenshtein distance counts insertions, deletions, or substitutions between strings and does not find a base form by itself.",
          "Morphing is a general word for changing form, not a standard NLP technique for keyword normalization.",
          "Stemming is useful for reduction but can produce a nonword stem, making it less exact for the meaningful-base requirement."
        ]
      },
      theory: "index.html#hinh-thai"
    },
    {
      id: 128,
      prompt: "Corpus Based Approach is also called",
      options: ["Statistical Approach", "Rule Based Approach", "CNN", "K- nearest"],
      sourceKey: "A",
      topic: "models",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Trong hệ phân loại của câu hỏi, cách tiếp cận dựa trên ngữ liệu gắn với việc ước lượng quy luật thống kê từ dữ liệu nên chọn A. Đây là cách gọi nhập môn, vì sử dụng ngữ liệu không tự động khiến mọi phương pháp trở thành mô hình thống kê. Ví dụ, một corpus tin tức cho phép ước lượng các từ thường đi cùng ‘bão’, từ đó tạo đặc trưng hoặc xác suất cho mô hình.",
        en: "In the question's taxonomy, a corpus-based approach is associated with estimating statistical patterns from data, making A the intended answer. This is introductory terminology, since using a corpus does not automatically make every method a statistical model. For example, a news corpus can estimate words that commonly occur with ‘storm’ and turn them into model features or probabilities."
      },
      optionExplanations: {
        vi: [
          "Đúng theo phân loại của đề: Statistical Approach học hoặc ước lượng mẫu từ dữ liệu ngữ liệu.",
          "Rule Based Approach viết quy tắc tường minh, khác với việc để dữ liệu cung cấp xác suất hoặc mẫu.",
          "CNN là kiến trúc mạng tích chập, có thể học từ corpus nhưng không đồng nghĩa với corpus-based approach.",
          "K-nearest là phương pháp láng giềng gần nhất, không phải tên gọi của cách tiếp cận dựa trên ngữ liệu."
        ],
        en: [
          "Correct in the question’s taxonomy: a statistical approach learns or estimates patterns from corpus data.",
          "A rule-based approach writes explicit rules, unlike letting data provide probabilities or patterns.",
          "CNN is a convolutional architecture that may train on a corpus but is not synonymous with a corpus-based approach.",
          "K-nearest is a nearest-neighbor method, not the name for a corpus-based approach."
        ]
      },
      theory: "index.html#corpus-pipeline"
    },
    {
      id: 129,
      prompt: "Which is a finite state machine with two tapes: an input tape and an output tape",
      options: ["Finite State Transducers (FSTs)", "Finite State Translators (FSTs)", "Finite Automata", "Deterministic Finite Automaton"],
      sourceKey: "A",
      topic: "foundations",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Finite-state transducer (FST) là tên chuẩn cho máy hữu hạn trạng thái liên hệ băng đầu vào với băng đầu ra, nên chọn A. Một số tài liệu có thể dùng ‘translator’ như cách gọi gần nghĩa, nhưng khóa câu này chọn thuật ngữ chuẩn ‘transducer’, không chấp nhận B như một đáp án thứ hai. Ví dụ, FST có thể đọc chuỗi ‘cats’ ở băng vào và xuất phân tích ‘cat + plural’ ở băng ra.",
        en: "Finite-state transducer (FST) is the standard name for a finite-state machine relating an input tape to an output tape, so select A. Some sources may use ‘translator’ as a near-synonym, but this item's grading convention selects the standard term ‘transducer’ and does not accept B as a second answer. For example, an FST can read ‘cats’ on the input tape and output an analysis such as ‘cat + plural’ on the output tape."
      },
      optionExplanations: {
        vi: [
          "Finite State Transducers là tên chuẩn và mô tả đúng máy hữu hạn có quan hệ giữa đầu vào và đầu ra.",
          "B dùng ‘Translators’ thay cho thuật ngữ chuẩn ‘Transducers’; dù một số tài liệu dùng cách gọi gần nghĩa này, câu chấm theo tên thuật ngữ chuẩn ở A.",
          "Finite Automata thường chỉ nhận và chấp nhận chuỗi đầu vào, không nhất thiết có băng đầu ra để biến đổi chuỗi.",
          "Deterministic Finite Automaton là ôtômát chấp định một băng, không phải transducer có đầu ra."
        ],
        en: [
          "Finite State Transducers is the standard name and correctly describes a finite-state machine relating input and output.",
          "B uses ‘Translators’ rather than the standard term ‘Transducers’; although some sources use the former as an alternative name, this item grades the standard terminology in A.",
          "Finite Automata generally accept input strings and do not necessarily provide an output tape for transformation.",
          "A deterministic finite automaton is a one-tape acceptor, not a transducer with output."
        ]
      },
      theory: "index.html#regex-automata"
    },
    {
      id: 130,
      prompt: "NLP is concerned with the interactions between computers and human (natural) languages.",
      options: ["True", "False"],
      sourceKey: "A",
      topic: "foundations",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "NLP nghiên cứu các phương pháp để máy tính xử lý, hiểu hoặc tạo ra ngôn ngữ tự nhiên của con người. Vì vậy phát biểu mô tả đúng phạm vi chung của lĩnh vực và đáp án là True. Ví dụ, bộ lọc thư rác hiểu nội dung email và hệ dịch tạo câu ở ngôn ngữ đích; cả hai đều là tương tác giữa máy tính và ngôn ngữ người.",
        en: "NLP studies methods that let computers process, understand, or generate human natural language. The statement therefore correctly describes the field's general scope, so the answer is True. For example, a spam filter interprets email content and a translation system generates target-language sentences; both connect computers with human language."
      },
      optionExplanations: {
        vi: [
          "True đúng: NLP tập trung vào việc máy tính xử lý, hiểu, sinh hoặc tương tác với ngôn ngữ tự nhiên của con người.",
          "False không đúng vì phát biểu là mô tả khái quát chuẩn của lĩnh vực NLP."
        ],
        en: [
          "True is correct: NLP concerns computers processing, understanding, generating, or interacting with human natural language.",
          "False is not correct because the statement is a standard general description of NLP."
        ]
      },
      theory: "index.html#nlp-tong-quan"
    }
  ]
});
