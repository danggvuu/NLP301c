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
        vi: "Biểu diễn chuyển ngôn ngữ thành dạng máy tính có thể xử lý, chẳng hạn token, cây cú pháp hoặc vector. Vì vậy A là thành phần nền tảng phù hợp nhất trong các lựa chọn.",
        en: "Representation puts language into forms a computer can process, such as tokens, parse trees, or vectors. This makes A the most appropriate foundational component among the choices."
      },
      theory: "index.html#bieu-dien-hoc-may"
    },
    {
      id: 67,
      prompt: "The word bank can be (river bank or financial institution) it denotes",
      options: ["Antonymy", "Polysemy", "Homonyms", "Synonymy"],
      sourceKey: "B",
      topic: "semantics",
      type: "review",
      answers: [],
      status: "conditional",
      explanation: {
        vi: "Theo cách phân biệt hẹp, hai nghĩa không liên hệ của bank là đồng âm nên C phù hợp. Theo cách dùng rộng coi mọi trường hợp một từ có nhiều nghĩa là polysemy, B cũng được chấp nhận, nên cần biết quy ước của giáo trình.",
        en: "Under the narrow distinction, the unrelated river and financial senses of bank are homonyms, making C appropriate. Under the broader use of polysemy for any word with multiple senses, B is also accepted, so the textbook convention is needed."
      },
      note: {
        vi: "SLP bản 2018 phân biệt đồng âm với đa nghĩa hẹp; phụ lục bản 2025 dùng đa nghĩa rộng và nêu chính ví dụ bank. Không chấm B là luôn sai hoặc C là đáp án duy nhất khi chưa xác định định nghĩa.",
        en: "The 2018 SLP treatment distinguishes homonymy from narrow polysemy; the 2025 appendix uses broad polysemy and explicitly includes bank. Neither an unconditional rejection of B nor a unique C is justified without specifying the definition."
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
        vi: "Tóm tắt, phân tích diễn ngôn và dịch máy đều thuộc các tác vụ xử lý ngôn ngữ tự nhiên. D bao gồm đầy đủ ba ví dụ này.",
        en: "Summarization, discourse analysis, and machine translation are all natural language processing tasks. D includes all three examples."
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
        vi: "Cosine similarity cao biểu thị các vector có hướng gần nhau, không phải độ khác biệt cao. Cosine distance thường bằng 1 trừ cosine similarity, và 0.5 không phải ngưỡng phân biệt phổ quát nên đáp án là False.",
        en: "High cosine similarity means vectors point in similar directions, rather than indicating high dissimilarity. Cosine distance is commonly one minus cosine similarity, and 0.5 is not a universal decision threshold, so the answer is False."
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
        vi: "NLP có thể tóm tắt văn bản, tạo nhãn từ khóa và xác định loại thực thể. Vì cả ba ứng dụng đều hợp lệ, D là đáp án đầy đủ.",
        en: "NLP can summarize text, generate keyword tags, and identify entity types. Since all three applications are valid, D is the complete answer."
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
        vi: "Thêm tầng có thể tăng khả năng biểu diễn nhưng không bảo đảm dự đoán tốt hơn trên dữ liệu mới. Khả năng khái quát còn phụ thuộc dữ liệu, tối ưu hóa và kiểm soát quá khớp nên phát biểu là sai.",
        en: "Adding layers can increase representational capacity but does not guarantee better predictions on unseen inputs. Generalization also depends on data, optimization, and overfitting control, so the statement is false."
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
        vi: "Trong cách phân loại phụ tố biến tố tiếng Anh thông thường, các phụ tố như -s, -ed và -ing đều là hậu tố nên chọn B. Điều này không có nghĩa mọi biến tố đều là thêm hậu tố, vì các dạng bất quy tắc như sang hoặc went dùng cơ chế khác.",
        en: "In the usual classification of English inflectional affixes, endings such as -s, -ed, and -ing are suffixes, making B the intended answer. This does not mean all inflection consists of suffix addition, since irregular forms such as sang or went use other mechanisms."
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
        vi: "Vector từ có thể được tổng hợp thành vector tài liệu, còn bag-of-words và ma trận tài liệu-từ cũng cho phép so sánh tài liệu. D đúng với điều kiện chọn thêm cách tổng hợp và độ đo phù hợp, vì word2vec riêng lẻ chỉ tạo vector cho từ.",
        en: "Word vectors can be aggregated into document vectors, while bag-of-words and document-term matrices also support document comparison. D is valid when suitable aggregation and similarity measures are supplied, because word2vec alone produces word vectors."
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
        vi: "Dịch máy tự động chuyển nội dung từ một ngôn ngữ tự nhiên sang ngôn ngữ tự nhiên khác. Ngôn ngữ đích không bắt buộc là tiếng Anh, và tác vụ này không phải biên dịch sang mã máy.",
        en: "Machine translation automatically renders content from one natural language into another. The target need not be English, and the task is not compilation into machine code."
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
        vi: "Một từ có nhiều nghĩa tạo ra mơ hồ từ vựng vì cần chọn nghĩa phù hợp trong ngữ cảnh. D là nhãn cụ thể nhất, dù hiện tượng này cũng liên quan đến mơ hồ ngữ nghĩa theo nghĩa rộng.",
        en: "A word with multiple meanings creates lexical ambiguity because its intended sense must be selected from context. D is the most specific label, although this also concerns semantic ambiguity in a broader sense."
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
        vi: "Chuẩn hóa có thể gộp các biến thể từ, LSI chiếu xuống không gian hạng thấp và LDA biểu diễn tài liệu bằng phân bố chủ đề. Chọn D khi chuẩn hóa thực sự giảm vốn từ và số chiều ẩn hoặc số chủ đề được đặt nhỏ hơn số đặc trưng ban đầu.",
        en: "Normalization can merge word variants, LSI projects into a lower-rank space, and LDA represents documents through topic distributions. Choose D when normalization actually reduces the vocabulary and the latent dimension or topic count is smaller than the original feature count."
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
        vi: "Diễn ngôn xét ngôn ngữ liên kết trong văn bản hoặc hội thoại, bao gồm tổ chức và quan hệ giữa các phát ngôn. B gần nhất nếu hiểu structure và organisation theo nghĩa đó, nhưng bố cục trình bày đơn thuần không định nghĩa đầy đủ diễn ngôn.",
        en: "Discourse concerns connected language in texts or conversations, including organization and relations between utterances. B is closest when structure and organization have that meaning, but visual layout alone does not fully define discourse."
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
        vi: "Hình vị bị ràng buộc không thể xuất hiện độc lập như một từ và phải kết hợp với hình vị khác. Chẳng hạn un- và -ness là hình vị bị ràng buộc, khác với hình vị tự do như kind.",
        en: "A bound morpheme cannot occur independently as a word and must combine with another morpheme. For example, un- and -ness are bound morphemes, unlike the free morpheme kind."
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
        vi: "Mã khối, mã tích chập và mã turbo là các họ mã kiểm soát lỗi được dùng trong truyền tin. Passive codes không phải tên một họ mã kiểm soát lỗi tiêu chuẩn trong danh sách này nên chọn C.",
        en: "Block, convolutional, and turbo codes are established families of error-control codes used in communication. Passive codes is not a standard error-control code family in this list, making C the answer."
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
        vi: "Porter là thuật toán stemming tiếng Anh nổi tiếng, dùng các quy tắc cắt hậu tố nên B là đáp án dự kiến. Cụm most widely used không phải thứ hạng được bảo đảm cho mọi ngôn ngữ, thời điểm và ứng dụng.",
        en: "Porter is a well-known English stemming algorithm based on suffix-removal rules, so B is the intended answer. The phrase most widely used is not a guaranteed ranking across all languages, periods, and applications."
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
        vi: "Biểu thức chính quy hình thức được xây dựng bằng hợp, nối và phép lặp Kleene trên các biểu thức cơ sở. Phép chiếu không nằm trong ba phép tạo biểu thức nguyên thủy này nên chọn D.",
        en: "Formal regular expressions are built using union, concatenation, and Kleene closure over basic expressions. Projection is not one of these three primitive construction operations, so D is correct."
      },
      theory: "index.html#regex-automata"
    },
    {
      id: 82,
      prompt: "____transfers linear sequences of words into structures",
      options: ["Semantic Analysis", "Tokens", "Lexical Analysis", "Discourse"],
      sourceKey: "A",
      topic: "syntax",
      type: "review",
      answers: [],
      status: "incomplete",
      explanation: {
        vi: "Chuyển chuỗi từ thành cấu trúc ngữ pháp là phân tích cú pháp, hay parsing. Lựa chọn đó bị thiếu nên không thể dùng A, vốn là phân tích ngữ nghĩa, làm đáp án đúng thay thế.",
        en: "Turning a word sequence into grammatical structure is syntactic analysis, or parsing. That option is missing, so A, semantic analysis, cannot serve as a correct substitute."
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
        vi: "Dịch máy có giám sát học từ các cặp câu nguồn và bản dịch đích được căn chỉnh, nên Labelled text là lựa chọn gần nhất. Từ điển có thể hỗ trợ hệ thống nhưng không thay thế dữ liệu song song cung cấp đầu ra đích để huấn luyện.",
        en: "Supervised machine translation learns from aligned source sentences and target translations, making Labelled text the closest choice. A dictionary can assist the system but does not replace parallel examples that supply training targets."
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
        vi: "Mơ hồ phạm vi xuất hiện khi toán tử hoặc lượng từ có thể bao phủ các phần khác nhau của biểu thức. Thứ tự phạm vi của every và a có thể làm thay đổi cách hiểu, nên A phù hợp.",
        en: "Scope ambiguity arises when operators or quantifiers can take scope over different parts of an expression. Different scope orders for every and a can change the interpretation, making A appropriate."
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
        vi: "Chuyển âm thanh lời nói thành bản chép văn bản là speech-to-text, còn gọi là nhận dạng tiếng nói tự động. Text-to-speech thực hiện chiều ngược lại, từ văn bản thành âm thanh.",
        en: "Converting spoken audio into a written transcript is speech-to-text, also called automatic speech recognition. Text-to-speech performs the reverse conversion, from text to audio."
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
        vi: "Nếu chọn đều một học sinh trong cả lớp, có 3 nam thuộc ban nhạc trên tổng 15 người nên P(nam và thuộc ban nhạc) = 3/15 = 1/5. Xác suất có điều kiện khác hẳn: P(thuộc ban nhạc | nam) = 3/7 và P(nam | thuộc ban nhạc) = 3/5.",
        en: "If one student is selected uniformly from the whole class, 3 of the 15 students are boys in the band, so P(boy and band) = 3/15 = 1/5. The conditional probabilities differ: P(band | boy) = 3/7 and P(boy | band) = 3/5."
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
        vi: "Phân tích cảm xúc là tác vụ suy ra thái độ hoặc sắc thái tình cảm từ văn bản, không phải bước chuẩn hóa văn bản thông thường. Các lựa chọn còn lại là những bước tiền xử lý có thể dùng tùy tác vụ, chứ không bắt buộc cho mọi mô hình.",
        en: "Sentiment analysis infers attitudes or emotional polarity from text rather than serving as a routine normalization step. The other choices are possible preprocessing operations whose usefulness depends on the task, rather than universal requirements."
      },
      theory: "index.html#corpus-pipeline"
    },
    {
      id: 88,
      prompt: "Which is NOT a conjunction?",
      options: ["but", "and", "or", "that"],
      sourceKey: "D",
      topic: "syntax",
      type: "review",
      answers: [],
      status: "conditional",
      explanation: {
        vi: "But, and và or là liên từ đẳng lập, còn that có thể là liên từ phụ thuộc hoặc từ bổ ngữ trong câu như I know that she left. D chỉ phù hợp nếu đề hỏi riêng liên từ đẳng lập, nên thiếu ngữ cảnh và định nghĩa để chấm câu hiện tại.",
        en: "But, and, and or are coordinating conjunctions, while that can be a subordinating conjunction or complementizer in I know that she left. D would fit a question specifically about coordinating conjunctions, so the current wording lacks the context and definition needed for grading."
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
        vi: "NER tìm và phân loại các đoạn chỉ thực thể như người, tổ chức hoặc địa điểm. Xác định đại từ đang nói đến thực thể nào thuộc giải quyết hồi chỉ hoặc đồng tham chiếu, nên phát biểu là sai.",
        en: "NER identifies and classifies entity spans such as people, organizations, or locations. Determining which entity a pronoun refers to belongs to anaphora or coreference resolution, so the statement is false."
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
        vi: "Với stoplist {is, the, of, but} và tách theo khoảng trắng sau khi bỏ dấu câu, còn Delhi capital Mumbai financial capital India. Đây là 6 token unigram nhưng chỉ 5 type do capital lặp lại; thay stoplist có thể đổi kết quả.",
        en: "Using the stoplist {is, the, of, but} and whitespace tokenization after punctuation replacement leaves Delhi capital Mumbai financial capital India. This yields 6 unigram tokens but only 5 types because capital repeats; changing the stoplist can change the result."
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
        vi: "Dùng TF = K/T và IDF = log(N/df), với df xấp xỉ N/3 thì IDF xấp xỉ log(3). Tích là (K/T) * log(3), ứng với C theo quy ước này; TF đếm thô hoặc IDF làm trơn sẽ cho công thức khác.",
        en: "With TF = K/T and IDF = log(N/df), a document frequency of approximately N/3 gives IDF approximately log(3). Their product is (K/T) * log(3), matching C under this convention; raw-count TF or smoothed IDF gives a different formula."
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
        vi: "Toán tử và lượng từ có thể có nhiều cách sắp xếp phạm vi tác động, tạo ra các cách hiểu khác nhau. A gọi đúng hiện tượng cụ thể này, còn mơ hồ ngữ nghĩa là một nhãn rộng hơn.",
        en: "Operators and quantifiers can have different scope orderings, producing different interpretations. A names this specific phenomenon, while semantic ambiguity is a broader label."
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
        vi: "Truy hồi thông tin tìm tài liệu đáp ứng truy vấn, chẳng hạn các tài liệu chứa từ khóa trong mô hình khớp từ khóa. Trích xuất thông tin lấy các sự kiện hoặc trường dữ liệu bên trong tài liệu, nên B phù hợp hơn A.",
        en: "Information retrieval finds documents satisfying a query, such as documents containing keywords in a keyword-matching model. Information extraction instead obtains facts or fields from within documents, making B more appropriate than A."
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
        vi: "Cách tiếp cận kết nối dùng mạng các đơn vị xử lý và lưu thông tin đã học trong trọng số liên kết. A mô tả đặc điểm đó, còn B nhấn mạnh biểu diễn quy tắc và C mô tả cách tiếp cận thống kê tổng quát.",
        en: "The connectionist approach uses networks of processing units and stores learned information in connection weights. A describes this feature, while B emphasizes explicit symbolic knowledge and C describes statistical modeling more generally."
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
        vi: "Chuỗi Markov có thể có nhiều phân bố bất biến, chẳng hạn khi hai trạng thái đều hấp thụ và mọi hỗn hợp xác suất của chúng đều bất biến. Điều này không mâu thuẫn với định lý chuỗi hữu hạn bất khả quy có phân bố bất biến duy nhất.",
        en: "A Markov chain can have multiple invariant distributions, for example when both of two states are absorbing and every mixture over them is invariant. This does not contradict the uniqueness of the invariant distribution for a finite irreducible chain."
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
        vi: "Hình thái học nghiên cứu cấu trúc bên trong và cách hình thành từ từ các hình vị. C phù hợp, còn cấu tạo câu thuộc cú pháp và các quy luật âm thuộc âm vị học.",
        en: "Morphology studies the internal structure of words and how words are formed from morphemes. C fits, whereas sentence formation belongs to syntax and sound patterns to phonology."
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
        vi: "Một cách chia phổ biến của NLP là hiểu ngôn ngữ tự nhiên và sinh ngôn ngữ tự nhiên. D nêu hai hướng chức năng đó, dù thực tế chúng có thể kết hợp trong cùng hệ thống.",
        en: "A common functional division of NLP is natural language understanding and natural language generation. D names these two directions, although practical systems can combine them."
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
        vi: "Trong mô hình diễn ngôn nhập môn, cụm danh từ bất định như a student thường giới thiệu một thực thể mới vào ngữ cảnh. A mô tả cách dùng điển hình này, nhưng thực thể mới trong diễn ngôn không nhất thiết hoàn toàn xa lạ với người nghe.",
        en: "In an introductory discourse model, an indefinite noun phrase such as a student typically introduces a new discourse entity. A describes this typical use, but being new to the discourse does not necessarily mean being entirely unknown to the hearer."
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
        vi: "Phân tích cú pháp xét trật tự từ và quan hệ ngữ pháp trong câu. Đổi vị trí chủ ngữ và tân ngữ có thể đổi nghĩa, nhưng cấp độ phân tích được mô tả vẫn là cú pháp nên chọn A.",
        en: "Syntactic analysis examines word order and grammatical relations within sentences. Swapping a subject and object can change meaning, but the level of analysis described is still syntax, so A is correct."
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
        vi: "POS và NER thường gán nhãn theo chuỗi token, còn nhận dạng tiếng nói cũng có các mô hình gán nhãn chuỗi với căn chỉnh âm thanh. D đúng theo nghĩa rộng này, không có nghĩa mọi hệ nhận dạng tiếng nói đều gán đúng một nhãn cho mỗi đơn vị đầu vào.",
        en: "POS tagging and NER commonly label token sequences, while speech recognition also has sequence-labeling models with acoustic alignment. D is valid in this broad sense, without implying that every speech recognizer assigns exactly one label to each input unit."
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
        vi: "Connectionism mô hình hóa tính toán bằng mạng các đơn vị xử lý có trọng số liên kết. Vì vậy C là tên gọi phù hợp, dù mạng nơ-ron cũng có thể được huấn luyện bằng phương pháp thống kê.",
        en: "Connectionism models computation through networks of processing units with weighted connections. C is therefore the appropriate name, even though neural networks can also be trained using statistical methods."
      },
      theory: "index.html#bieu-dien-hoc-may"
    },
    {
      id: 102,
      prompt: "Which of the following is not true input for the NLP?",
      options: ["Image", "Text", "Types input cent", "Speech"],
      sourceKey: "A",
      topic: "foundations",
      type: "review",
      answers: [],
      status: "conditional",
      explanation: {
        vi: "Hệ NLP chỉ nhận văn bản không xử lý trực tiếp ảnh, nhưng các hệ đọc chữ hoặc đa phương thức có thể kết hợp ảnh với xử lý ngôn ngữ. Do đề không giới hạn loại hệ thống và phương án C bị hỏng nghĩa, không thể khẳng định A là đầu vào luôn không hợp lệ.",
        en: "A text-only NLP system does not directly process images, but text-reading or multimodal systems can combine images with language processing. Because the system scope is unspecified and option C is semantically corrupted, A cannot be declared universally invalid."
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
      type: "review",
      answers: [],
      status: "outside",
      explanation: {
        vi: "Viterbi, Stack và Fano là những phương pháp quen thuộc khi học giải mã mã tích chập. D có vẻ là đáp án giáo trình dự kiến, nhưng đề không giới hạn các phương pháp kinh điển nên chưa đủ căn cứ loại tuyệt đối một phương pháp tối ưu tổng quát.",
        en: "Viterbi, Stack, and Fano are familiar methods in conventional treatments of convolutional decoding. D appears to be the intended textbook answer, but the question does not restrict itself to classical methods, so it does not justify categorically excluding a general optimization approach."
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
        vi: "Buckled và bucked đều là từ tiếng Anh hợp lệ, nên lỗi tạo ra một từ có thật nhưng không đúng ý định. Đó là real-word error, thường cần ngữ cảnh để phát hiện thay vì chỉ kiểm tra từ điển.",
        en: "Buckled and bucked are both valid English words, so the mistake produces a real word that differs from the intended one. This is a real-word error, which usually requires context rather than dictionary lookup alone to detect."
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
        vi: "Đại từ it có thể quy chiếu đến car hoặc pole, tạo mơ hồ quy chiếu hay hồi chỉ. A là đáp án khái quát theo cách xếp hiện tượng này vào ngữ nghĩa; kiến thức thực tế thường ưu tiên car nhưng không tự xóa khả năng quy chiếu còn lại.",
        en: "The pronoun it can refer to the car or the pole, creating referential or anaphoric ambiguity. A is the broad answer under a taxonomy that groups this under semantics; world knowledge usually favors the car without eliminating the other possible reference."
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
        vi: "Đoạn mô tả nói về phân cụm không giám sát và nêu trực tiếp K-means, nên khớp với C. K-means tối ưu độ gọn của các cụm theo mục tiêu khoảng cách, không bảo đảm tìm ra mọi nhóm tự nhiên hay luôn là thuật toán phổ biến nhất.",
        en: "The passage describes unsupervised clustering and explicitly names K-means, matching C. K-means optimizes cluster compactness under its distance objective without guaranteeing every natural grouping or a universal popularity ranking."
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
        vi: "Phân tích ngữ dụng xét cách tình huống giao tiếp, ý định và bối cảnh xã hội tác động đến cách hiểu phát ngôn. B phù hợp vì nghĩa sử dụng trong hoàn cảnh có thể vượt quá nghĩa từ vựng và cấu trúc câu.",
        en: "Pragmatic analysis examines how communicative situations, intentions, and social context affect utterance interpretation. B fits because meaning in use can extend beyond lexical meanings and sentence structure."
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
        vi: "Word embedding biểu diễn từ bằng vector nhiều chiều được học từ dữ liệu hoặc từ một mục tiêu huấn luyện. Các tọa độ thường là đặc trưng tiềm ẩn, không nhất thiết mỗi chiều tương ứng với một khái niệm có tên rõ ràng.",
        en: "A word embedding represents a word as a multidimensional vector learned from data or a training objective. Its coordinates are usually latent features, rather than each dimension necessarily naming an interpretable concept."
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
        vi: "Lemmatization đưa dạng từ về lemma, tức dạng mục từ trong từ điển, dựa trên thông tin hình thái và có thể cần từ loại. Cách gọi root form ở đây chỉ dạng cơ sở theo nghĩa thông dụng, không có nghĩa lemma luôn là căn tố hình thái tối giản.",
        en: "Lemmatization maps an inflected form to its dictionary lemma using morphological information and sometimes part of speech. Root form here means a base form informally, rather than implying that a lemma is always the smallest morphological root."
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
        vi: "Hình vị chức năng chủ yếu biểu đạt quan hệ hoặc vai trò ngữ pháp và thường thuộc các lớp tương đối khép kín. Vì các lớp như mạo từ và liên từ ít nhận thành viên mới hơn danh từ hoặc động từ, D là cách gọi truyền thống phù hợp.",
        en: "Function morphemes mainly express grammatical relations or roles and typically belong to relatively closed classes. Classes such as articles and conjunctions admit new members less readily than nouns or verbs, making D the appropriate traditional label."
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
        vi: "Các lựa chọn A, B và C liệt kê những cấp độ phân tích truyền thống từ cấu tạo từ đến ngữ cảnh diễn ngôn. D bao gồm chúng, dù hệ NLP hiện đại không nhất thiết triển khai từng cấp thành mô-đun tách biệt.",
        en: "A, B, and C list traditional analysis levels ranging from word structure to discourse context. D includes them all, although a modern NLP system need not implement each as a separate module."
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
        vi: "Hồi chỉ là việc dùng một biểu thức để quy chiếu về đối tượng đã được giới thiệu trước đó. B nêu đúng hiện tượng này, và tiền ngữ có thể nằm trong câu trước chứ không chỉ trong cùng câu.",
        en: "Anaphora uses an expression to refer back to an entity introduced earlier. B names this phenomenon, and the antecedent may occur in a previous sentence rather than only within the same sentence."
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
        vi: "A blue house là cụm danh từ có danh từ trung tâm house, đi cùng từ hạn định a và tính từ blue. Cụm này làm tân ngữ của bought, nên A đúng.",
        en: "A blue house is a noun phrase headed by house, with the determiner a and adjective blue. It functions as the object of bought, so A is correct."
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
      status: "standard",
      explanation: {
        vi: "Khoa học nhận thức dùng mô hình máy tính để biểu diễn và kiểm nghiệm giả thuyết về hoạt động nhận thức. D phù hợp với quan hệ hai chiều trong đó kết quả thực nghiệm giúp sửa mô hình và mô hình tạo ra dự đoán cho thực nghiệm.",
        en: "Cognitive science uses computational models to represent and test hypotheses about cognition. D fits the two-way relationship in which empirical findings refine models and models generate predictions for experiments."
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
        vi: "Trong cách phân loại nhập môn này, cách tiếp cận thống kê học các quy luật từ ngữ liệu nên A là tên gọi dự kiến. Hai thuật ngữ không hoàn toàn đồng nhất trong mọi tài liệu, vì một phương pháp dựa trên ngữ liệu cũng có thể phục vụ phân tích quy tắc hoặc mô hình nơ-ron.",
        en: "In this introductory taxonomy, the statistical approach learns patterns from corpora, making A the intended label. The terms are not universal synonyms, since corpus-based work can also support rule analysis or neural models."
      },
      theory: "index.html#corpus-pipeline"
    },
    {
      id: 116,
      prompt: "How to implement NLP?",
      options: ["Machine Learning & Statistical Inference.", "Machine Learning & Al", "Deep Learning", "Python & R"],
      sourceKey: "A",
      topic: "foundations",
      type: "review",
      answers: [],
      status: "conditional",
      explanation: {
        vi: "Học máy và suy luận thống kê là một hướng triển khai NLP, nhưng học sâu cũng là một hướng hợp lệ và Python hoặc R có thể là công cụ thực hiện. Đề trộn phương pháp với ngôn ngữ lập trình và không nêu tiêu chí chọn, nên A không phải đáp án duy nhất được bảo đảm.",
        en: "Machine learning and statistical inference provide one way to implement NLP, but deep learning is also valid and Python or R can supply implementation tools. The question mixes methods with programming languages without a selection criterion, so A is not guaranteed to be uniquely correct."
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
        vi: "Theo pipeline đơn giản được ngầm giả định, thứ tự là làm sạch, gán nhãn, chuyển thành đặc trưng, huấn luyện bằng gradient descent rồi tinh chỉnh: 12534. C không phải quy trình bắt buộc cho mọi bộ phân loại, vì gán nhãn có thể diễn ra sớm hơn và việc tinh chỉnh thường lặp lại với huấn luyện.",
        en: "Under the implied simplified pipeline, the order is cleaning, annotation, feature conversion, gradient-based training, and tuning: 12534. C is not mandatory for every classifier, since annotation may occur earlier and tuning usually iterates with training."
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
        vi: "FST mở rộng ý tưởng ôtômát hữu hạn bằng cách liên hệ chuỗi đầu vào với chuỗi đầu ra, nên B phù hợp. Trong hình thái học tính toán, quan hệ này có thể nối biểu diễn từ vựng với dạng bề mặt của từ.",
        en: "An FST extends the finite-state automaton idea by relating input strings to output strings, making B appropriate. In computational morphology, this relation can connect lexical representations with surface word forms."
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
        vi: "K-means cần dữ liệu và số cụm k, dùng k tâm cụm và không cần nhãn lớp đã biết. K-means tiêu chuẩn tối thiểu hóa tổng bình phương khoảng cách Euclid trong cụm, nên ACD được giữ theo ý định chọn ba của nguồn.",
        en: "K-means requires data and a cluster count k, uses k centroids, and does not require known class labels. Standard K-means minimizes within-cluster squared Euclidean distance, so ACD is retained as the source's intended three selections."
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
        vi: "Chunking nhóm các token thành những cụm nông như cụm danh từ, thường dựa trên nhãn từ loại. Nó thêm cấu trúc cục bộ cho văn bản mà không nhất thiết tạo toàn bộ cây cú pháp, nên B đúng.",
        en: "Chunking groups tokens into shallow phrases such as noun phrases, often using part-of-speech tags. It adds local structure without necessarily constructing a complete parse tree, making B correct."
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
      type: "review",
      answers: [],
      status: "incomplete",
      explanation: {
        vi: "Mô tả nói về việc sinh lời giải thích tự nhiên, dễ hiểu nhưng không định nghĩa hệ phân loại của bốn nhãn được cho. Không có ngữ cảnh nguồn để quyết định duy nhất giữa Intuitive và Relevant, nên chưa thể xác nhận khóa B.",
        en: "The description concerns generating natural, understandable explanations but does not define the taxonomy behind the four labels. Without that source context, it cannot uniquely distinguish Intuitive from Relevant, so key B cannot be confirmed."
      },
      theory: "index.html#tac-vu-ngon-ngu"
    },
    {
      id: 122,
      prompt: "What is Syntax Analysis?",
      options: ["This only abstracts the dictionary meaning or the real meaning from the given context.", "This component transfers linear sequences of words into structures. It shows how the words are associated with each other.", "It deals with the overall communicative and social content and its effect on interpretation. It means abstracting or deriving the meaningful use of language in situations.", "It focuses about the proper ordering of words which can affect its meaning. This involves analysis of the words in a sentence by following the grammatical structure of the sentence. The words are transformed into the structure to show how the words are related to each other."],
      sourceKey: "D",
      topic: "syntax",
      type: "review",
      answers: [],
      status: "conditional",
      explanation: {
        vi: "Cả B và D đều mô tả phân tích cú pháp bằng cách biến chuỗi từ thành cấu trúc thể hiện quan hệ ngữ pháp. D đúng nhưng không duy nhất, nên câu hỏi chọn một đáp án cần được làm rõ trước khi chấm.",
        en: "Both B and D describe syntactic analysis as turning word sequences into structures that express grammatical relations. D is valid but not unique, so a single-answer question needs clarification before it can be graded."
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
        vi: "Phân tích cấu trúc thành phần nhận diện các cụm như NP và VP, còn phân tích phụ thuộc biểu diễn quan hệ như chủ ngữ và tân ngữ. D kết hợp hai kỹ thuật phù hợp, trong khi gán nhãn từ loại riêng lẻ chưa cung cấp đầy đủ cấu trúc này.",
        en: "Constituency parsing identifies phrases such as NPs and VPs, while dependency parsing represents relations such as subjects and objects. D combines the appropriate techniques, whereas part-of-speech tagging alone does not supply this full structure."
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
        vi: "Âm vị học nghiên cứu hệ thống mẫu âm và các quy luật chi phối chúng trong một ngôn ngữ. Ngữ âm học tập trung hơn vào cách phát âm, đặc tính vật lý và tiếp nhận âm thanh, nên chọn C.",
        en: "Phonology studies a language's sound patterns and the rules governing them. Phonetics focuses more on sound production, physical properties, and perception, making C correct."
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
        vi: "Nếu đọc ký hiệu dự định là L = {a^n b^n c^m | m,n >= 0}, ab thuộc L với n = 1 và m = 0. Các lựa chọn khác sai số lượng a và b hoặc chứa e ngoài bảng chữ cái, nên B đúng theo cách đọc này.",
        en: "Reading the intended notation as L = {a^n b^n c^m | m,n >= 0}, ab belongs to L with n = 1 and m = 0. The other literal choices have unequal a and b counts or contain e outside the alphabet, so B is correct under this reading."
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
      type: "review",
      answers: [],
      status: "incomplete",
      explanation: {
        vi: "Toàn bộ He was running quickly into the stadium là một mệnh đề có chủ ngữ và vị ngữ, không phải riêng cụm động từ. B chỉ đúng nếu phần được hỏi là was running quickly into the stadium, nhưng phạm vi gạch chân hoặc đánh dấu đó không có trong bản nguồn.",
        en: "The whole string He was running quickly into the stadium is a clause with a subject and predicate, rather than just a verb phrase. B is correct only if the target span is was running quickly into the stadium, but that underlining or span marking is absent from the source."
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
        vi: "Lemmatization tìm lemma là dạng cơ sở có ý nghĩa trong từ điển, nên A phù hợp nhất với yêu cầu meaningful base form. Stemming cũng được dùng để chuẩn hóa nhưng có thể trả về đoạn thân không phải từ hợp lệ, còn khoảng cách Levenshtein chỉ đo mức khác nhau giữa các chuỗi.",
        en: "Lemmatization finds a dictionary lemma, making A the best match for a meaningful base form. Stemming also supports normalization but can return a stem that is not a valid word, while Levenshtein distance only measures differences between strings."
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
        vi: "Trong hệ phân loại của câu hỏi, cách tiếp cận dựa trên ngữ liệu gắn với việc ước lượng quy luật thống kê từ dữ liệu nên chọn A. Đây là cách gọi nhập môn, vì sử dụng ngữ liệu không tự động khiến mọi phương pháp trở thành mô hình thống kê.",
        en: "In the question's taxonomy, a corpus-based approach is associated with estimating statistical patterns from data, making A the intended answer. This is introductory terminology, since using a corpus does not automatically make every method a statistical model."
      },
      theory: "index.html#corpus-pipeline"
    },
    {
      id: 129,
      prompt: "Which is a finite state machine with two tapes: an input tape and an output tape",
      options: ["Finite State Transducers (FSTs)", "Finite State Translators (FSTs)", "Finite Automata", "Deterministic Finite Automaton"],
      sourceKey: "A",
      topic: "foundations",
      type: "review",
      answers: [],
      status: "conditional",
      explanation: {
        vi: "Finite-state transducer là tên chuẩn của máy hữu hạn trạng thái liên hệ băng đầu vào với băng đầu ra. Finite-state translator cũng có thể chỉ thiết bị này, nên khi thiếu quy ước phân biệt hai tên gọi thì A là đáp án dự kiến nhưng chưa duy nhất so với B.",
        en: "Finite-state transducer is the standard name for a finite-state machine relating an input tape to an output tape. Finite-state translator can also name this device, so without a convention distinguishing the terms, A is intended but not uniquely established over B."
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
        vi: "NLP nghiên cứu các phương pháp để máy tính xử lý, hiểu hoặc tạo ra ngôn ngữ tự nhiên của con người. Vì vậy phát biểu mô tả đúng phạm vi chung của lĩnh vực và đáp án là True.",
        en: "NLP studies methods that let computers process, understand, or generate human natural language. The statement therefore correctly describes the field's general scope, so the answer is True."
      },
      theory: "index.html#nlp-tong-quan"
    }
  ]
});
