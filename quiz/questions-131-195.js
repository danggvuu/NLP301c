window.NLP_QUIZ_PARTS=window.NLP_QUIZ_PARTS||[];window.NLP_QUIZ_PARTS.push({start:131,end:195,questions:[
  {
    id: 131,
    prompt: "What are the possible features of a text corpus in NLP?",
    options: ["Count of the word in a document", "Vector notation of the word", "Part of Speech Tag", "Basic Dependency Grammar", "All of the others"],
    sourceKey: "E", topic: "representations", type: "single", answers: [4], status: "standard",
    explanation: {
      vi: "Tần suất từ, biểu diễn vector, nhãn từ loại và quan hệ phụ thuộc đều có thể dùng làm đặc trưng văn bản. Vì vậy E bao quát tất cả các lựa chọn trên.",
      en: "Word counts, vector representations, POS tags, and dependency relations can all serve as text features. Therefore E includes all the listed possibilities."
    },
    theory: "index.html#bieu-dien-hoc-may"
  },
  {
    id: 132,
    prompt: "What will be the perplexity value if you calculate the perplexity of an unsmoothed language model or corpus with unseen words?",
    options: ["Zero", "Infinity", "Any Non-Zero Value", "Inefficient"],
    sourceKey: "B", topic: "probability", type: "single", answers: [1], status: "conditional",
    explanation: {
      vi: "B đúng nếu một từ hoặc sự kiện kiểm tra được gán xác suất bằng 0, khiến xác suất chuỗi bằng 0 và perplexity tiến tới vô cực. Nếu từ lạ được ánh xạ sang UNK có xác suất dương hoặc bị loại khỏi phép đánh giá, kết luận này không tự động đúng.",
      en: "B applies when a test word or event receives zero probability, making the sequence probability zero and perplexity infinite. Mapping unknown words to a positive-probability UNK token or excluding them from evaluation changes that conclusion."
    },
    note: {
      vi: "Chấm B với giả định sự kiện chưa thấy thực sự có xác suất 0 và không được xử lý bằng UNK có xác suất dương.",
      en: "B is graded under the assumption that the unseen event actually has zero probability and is not handled by a positive-probability UNK token."
    },
    theory: "index.html#smoothing"
  },
  {
    id: 133,
    prompt: "Computer vs computational is an example of___morphology.",
    options: ["Inflectional", "Derivational", "Cliticization", "All of the others"],
    sourceKey: "B", topic: "morphology", type: "single", answers: [1], status: "standard",
    explanation: {
      vi: "Computer và computational thuộc họ từ phái sinh liên quan đến compute, với các hậu tố tạo từ vựng mới. Chúng không chỉ là hai dạng ngữ pháp của cùng một từ vị, nên B phù hợp.",
      en: "Computer and computational belong to a derivational family related to compute, with suffixes forming new lexical items. They are not merely grammatical forms of one lexeme, so B fits."
    },
    theory: "index.html#hinh-thai"
  },
  {
    id: 134,
    prompt: "Which of the following is NOT a good example of cohesive device?",
    options: ["Discourse markers", "Pronouns", "Prepositions", "Demonstratives"],
    sourceKey: "C", topic: "discourse", type: "single", answers: [2], status: "conditional",
    explanation: {
      vi: "Trong phân loại nhập môn thường dùng, dấu hiệu diễn ngôn, đại từ và từ chỉ định là những ví dụ điển hình về phương tiện liên kết. C là đáp án dự kiến vì giới từ chủ yếu biểu thị quan hệ trong cụm từ, dù chúng vẫn có thể góp phần liên kết trong ngữ cảnh cụ thể.",
      en: "In a common introductory taxonomy, discourse markers, pronouns, and demonstratives are typical cohesive devices. C is the intended answer because prepositions primarily express relations within phrases, although they can contribute to cohesion in context."
    },
    note: {
      vi: "Đáp án dựa trên phân loại nhập môn, không khẳng định giới từ tuyệt đối không có chức năng liên kết.",
      en: "The answer follows an introductory taxonomy, not a universal claim that prepositions cannot contribute to cohesion."
    },
    theory: "index.html#dien-ngon"
  },
  {
    id: 135,
    prompt: "The Hidden Markov Model directly models the dependency of each hidden state on all previous hidden states",
    options: ["True", "False"],
    sourceKey: "B", topic: "models", type: "single", answers: [1], status: "standard",
    explanation: {
      vi: "HMM bậc nhất giả định trạng thái ẩn hiện tại chỉ phụ thuộc trực tiếp vào trạng thái ẩn ngay trước nó. Vì vậy phát biểu phụ thuộc trực tiếp vào mọi trạng thái trước đó là sai.",
      en: "A first-order HMM assumes that the current hidden state depends directly only on the immediately preceding hidden state. The claim of direct dependence on all previous hidden states is therefore false."
    },
    theory: "index.html#hmm"
  },
  {
    id: 136,
    prompt: "A frequently used statistical model inNLP",
    options: ["Stochestic", "Hybrid", "HMM", "Lengustic"],
    sourceKey: "C", topic: "models", type: "single", answers: [2], status: "standard",
    explanation: {
      vi: "HMM là mô hình xác suất cho chuỗi quan sát và trạng thái ẩn, từng được dùng rộng rãi trong xử lý ngôn ngữ và tiếng nói. Trong các lựa chọn, C nêu tên một mô hình thống kê cụ thể.",
      en: "An HMM is a probabilistic model of observations and hidden states that has been widely used in language and speech processing. Among the options, C names a specific statistical model."
    },
    theory: "index.html#hmm"
  },
  {
    id: 137,
    prompt: "In linguistic morphology__ is the process for reducing inflected wor",
    options: ["Rooting", "Stemming", "Text-Proofing", "Both Rooting & Stemming"],
    sourceKey: "B", topic: "preprocessing", type: "single", answers: [1], status: "conditional",
    explanation: {
      vi: "Nếu phần bị cắt đang mô tả việc rút gọn các dạng biến hình về thân từ, thuật ngữ phù hợp trong các lựa chọn là stemming. Thân từ thu được không nhất thiết là một mục từ hợp lệ trong từ điển.",
      en: "If the truncated definition concerns reducing inflected forms to stems, stemming is the matching option. The resulting stem need not be a valid dictionary word."
    },
    note: {
      vi: "Nguồn kết thúc ở 'wor'; giữ nguyên phần thiếu và chấm B theo cách hiểu nêu trên.",
      en: "The source ends at 'wor'; the truncation is preserved and B is graded under the stated interpretation."
    },
    theory: "index.html#hinh-thai-mo-rong"
  },
  {
    id: 138,
    prompt: "To whether \"duck\" is a verb or a noun can be solved by___",
    options: ["Part-of-speech tagging.", "Lexical analysis", "Semantic analysis", "Pragmatic analysis"],
    sourceKey: "A", topic: "syntax", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Gán nhãn từ loại xác định một từ trong ngữ cảnh đang đóng vai trò danh từ, động từ hay từ loại khác. Vì duck có thể là danh từ hoặc động từ, A là tác vụ trực tiếp giải quyết câu hỏi này.",
      en: "POS tagging identifies whether a word in context functions as a noun, verb, or another part of speech. Since duck can be a noun or a verb, A is the task that directly addresses this question."
    },
    theory: "index.html#pos-ner"
  },
  {
    id: 139,
    prompt: "Which sentence describes inflectional morphology?",
    options: ["Adding a morpheme to produce a new word but the same lexeme.", "Adding a morpheme to produce a new word and different lexeme.", "Adding a morpheme to produce the same word but different lexeme.", "Adding a morpheme to produce the same sentence but different lexeme."],
    sourceKey: "A", topic: "morphology", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Biến hình tạo một dạng từ mang thông tin ngữ pháp mới nhưng vẫn thuộc cùng một từ vị, như cat và cats. Vì vậy A đúng nếu 'new word' được hiểu là dạng từ mới.",
      en: "Inflection produces a grammatical word form while preserving the lexeme, as in cat and cats. Thus A is correct when 'new word' means a new word form."
    },
    theory: "index.html#hinh-thai"
  },
  {
    id: 140,
    prompt: "What refers to a situation where the context of a phrase gives it multiple interpretation",
    options: ["Lexical Ambiguity", "Scope Ambiguity", "Semantic Ambiguity", "Pragmatic Ambiguity"],
    sourceKey: "D", topic: "semantics", type: "single", answers: [3], status: "conditional",
    explanation: {
      vi: "D phù hợp nếu các cách hiểu khác nhau xuất phát từ hoàn cảnh giao tiếp hoặc ý định người nói. Nếu thiếu giả định đó, cách mô tả chung về nhiều cách hiểu chưa phân biệt rõ mơ hồ ngữ dụng với mơ hồ ngữ nghĩa.",
      en: "D fits if the alternative interpretations arise from the communicative situation or the speaker's intention. Without that assumption, the broad wording does not clearly distinguish pragmatic ambiguity from semantic ambiguity."
    },
    note: {
      vi: "Chấm D khi 'context' chỉ ngữ cảnh giao tiếp, thay vì mọi loại ngữ cảnh ngôn ngữ.",
      en: "D is graded when 'context' means the communicative situation rather than any linguistic context."
    },
    theory: "index.html#mo-ho-ngu-canh"
  },
  {
    id: 141,
    prompt: "Which of the following techniques can be used for keyword normalization in NLP, the proces keyword into its base form?",
    options: ["Lemmatization", "Soundex", "Cosine Similarity", "N-grams"],
    sourceKey: "A", topic: "preprocessing", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Lemmatization đưa một dạng từ về từ gốc chuẩn trong từ điển, thường dựa vào thông tin hình thái và từ loại. Soundex, độ tương đồng cosine và n-gram không thực hiện tác vụ chuẩn hóa này.",
      en: "Lemmatization maps a word form to its dictionary base form, often using morphology and POS information. Soundex, cosine similarity, and n-grams do not perform this normalization task."
    },
    note: {
      vi: "Nguồn bị thiếu chữ giữa 'proces' và 'keyword'; câu hỏi được giữ nguyên.",
      en: "The source has missing text between 'proces' and 'keyword'; the prompt is preserved."
    },
    theory: "index.html#corpus-pipeline"
  },
  {
    id: 142,
    prompt: "Symbolic Approach is also called",
    options: ["Convolutional Neural Networks.", "Rule based Approach.", "Corpus based.", "Hybrid"],
    sourceKey: "B", topic: "models", type: "single", answers: [1], status: "standard",
    explanation: {
      vi: "Cách tiếp cận ký hiệu biểu diễn tri thức ngôn ngữ bằng các ký hiệu và quy tắc tường minh. Vì vậy trong phân loại này nó còn được gọi là cách tiếp cận dựa trên luật, tức B.",
      en: "A symbolic approach represents linguistic knowledge through explicit symbols and rules. In this taxonomy, it is also called a rule-based approach, so B is correct."
    },
    theory: "index.html#nlp-tong-quan"
  },
  {
    id: 143,
    prompt: "Parsing determines Parse Trees (Grammatical Analysis) for a given sentence.",
    options: ["TRUE", "FALSE"],
    sourceKey: "A", topic: "syntax", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Phân tích cú pháp xác định cấu trúc ngữ pháp của câu theo một mô hình ngữ pháp. Cây phân tích là một cách biểu diễn cấu trúc đó, nên phát biểu đúng.",
      en: "Parsing identifies a sentence's grammatical structure under a grammar. A parse tree represents that structure, so the statement is true."
    },
    theory: "index.html#tac-vu-ngon-ngu"
  },
  {
    id: 144,
    prompt: "\"He lifted the beetle with red cap.\" contain which type of ambiguity?",
    options: ["Lexical ambiguity", "Syntax Level ambiguity", "Referential ambiguity", "All of the mentioned"],
    sourceKey: "B", topic: "syntax", type: "single", answers: [1], status: "standard",
    explanation: {
      vi: "Cụm giới từ 'with red cap' có thể gắn với cụm danh từ hoặc cụm động từ, tạo các cấu trúc phân tích khác nhau. Đây là mơ hồ gắn kết cú pháp, nên B là đáp án phù hợp.",
      en: "The prepositional phrase 'with red cap' can attach to the noun phrase or the verb phrase, yielding different parses. This is syntactic attachment ambiguity, so B fits."
    },
    theory: "index.html#mo-ho-ngu-canh"
  },
  {
    id: 145,
    prompt: "Examples of NLP?",
    options: ["Digital assistance, chatbots, Text summarization, text retrieval, sentiment analysis...", "Clustering and differentiating patterns.", "Deep Learning, Machine Learning, Al etc.", "None of Above"],
    sourceKey: "A", topic: "applications", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Trợ lý số, chatbot, tóm tắt, truy hồi văn bản và phân tích cảm xúc đều có thể xử lý ngôn ngữ tự nhiên. Các lựa chọn khác chủ yếu nêu kỹ thuật hoặc lĩnh vực rộng, nên A là nhóm ví dụ trực tiếp.",
      en: "Digital assistants, chatbots, summarization, text retrieval, and sentiment analysis can all involve natural language processing. The other choices mainly name general techniques or broader fields, making A the direct set of examples."
    },
    theory: "index.html#tac-vu-ngon-ngu"
  },
  {
    id: 146,
    prompt: "Dog is hyponym of",
    options: ["Forest", "Human", "Animal", "Automobile"],
    sourceKey: "C", topic: "semantics", type: "single", answers: [2], status: "standard",
    explanation: {
      vi: "Hyponym là từ chỉ một loại cụ thể nằm trong phạm trù rộng hơn. Chó là một loại động vật, nên dog là hyponym của animal.",
      en: "A hyponym denotes a specific kind within a broader category. A dog is a kind of animal, so dog is a hyponym of animal."
    },
    theory: "index.html#ngu-nghia"
  },
  {
    id: 147,
    prompt: "Choose form the following areas where NLP can be useful.",
    options: ["Automatic Text Summarization", "Automatic Question-Answering Systems", "Information Retrieval", "All of the others"],
    sourceKey: "D", topic: "applications", type: "single", answers: [3], status: "standard",
    explanation: {
      vi: "NLP có thể hỗ trợ tóm tắt văn bản, trả lời câu hỏi và truy hồi thông tin. Vì cả ba lĩnh vực đều phù hợp, chọn D.",
      en: "NLP can support text summarization, question answering, and information retrieval. Since all three areas are applicable, D is correct."
    },
    theory: "index.html#tac-vu-ngon-ngu"
  },
  {
    id: 148,
    prompt: "In NLP, the process of removing words like \"and\", \"is\", \"a\", \"an\", \"the\" from a sentence is called",
    options: ["Stemming", "Lemmatization", "Stop word", "All of the others"],
    sourceKey: "C", topic: "preprocessing", type: "single", answers: [2], status: "standard",
    explanation: {
      vi: "Việc loại các từ chức năng phổ biến trong danh sách dừng được gọi là loại bỏ stop words. C là lựa chọn chỉ khái niệm đó, dù việc có nên loại chúng còn tùy tác vụ.",
      en: "Removing frequent function words from a stop list is called stop-word removal. C names the relevant concept, although whether to remove these words depends on the task."
    },
    theory: "index.html#corpus-pipeline"
  },
  {
    id: 149,
    prompt: "Which of the following techniques can be used to compute the distance between two word.. (select 2)",
    options: ["Lemmatization", "Euclidean distance", "Cosine Similarity", "N-grams"],
    sourceKey: "BC", topic: "representations", type: "multiple", answers: [1, 2], status: "conditional",
    explanation: {
      vi: "Với các từ đã được biểu diễn bằng vector, khoảng cách Euclidean và độ tương đồng cosine đều dùng để so sánh chúng. Cosine similarity là độ tương đồng chứ không phải khoảng cách; cách chuyển thông dụng là 1 trừ cosine similarity.",
      en: "For words represented as vectors, Euclidean distance and cosine similarity both support comparison. Cosine similarity is a similarity rather than a distance; a common dissimilarity is 1 minus cosine similarity."
    },
    note: {
      vi: "Giữ khóa nguồn BC và chọn cả B, C theo nghĩa so sánh vector; câu nguồn bị cắt ở 'two word..'.",
      en: "The source key BC is preserved and both B and C are selected under a vector-comparison interpretation; the source is truncated at 'two word..'."
    },
    theory: "index.html#vector"
  },
  {
    id: 150,
    prompt: "The Area Of Ai That Investigates Methods Of Facilitating Communication Between People.",
    options: ["Natural Language Processing", "Symbolic Processing", "Decision Support", "Robotics"],
    sourceKey: "A", topic: "foundations", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "NLP nghiên cứu các phương pháp tính toán để xử lý ngôn ngữ con người và hỗ trợ giao tiếp. Trong các lĩnh vực được liệt kê, A phù hợp nhất với mô tả này.",
      en: "NLP studies computational methods for processing human language and supporting communication. Among the listed fields, A best matches this description."
    },
    note: {
      vi: "Nguồn có vẻ bị cắt sau 'People.'; không bổ sung phần câu bị thiếu.",
      en: "The source appears cut off after 'People.'; no missing continuation is supplied."
    },
    theory: "index.html#nlp-tong-quan"
  },
  {
    id: 151,
    prompt: "____depicts analyzing, identifying and description of the structure of words.",
    options: ["Tokens", "Semantic Analysis", "Symbolic Analysis", "Morphical And Lexical Analysis"],
    sourceKey: "D", topic: "morphology", type: "single", answers: [3], status: "standard",
    explanation: {
      vi: "Phân tích hình thái khảo sát cấu trúc bên trong của từ, gồm thân từ và các phụ tố. D là lựa chọn chứa thành phần phân tích hình thái tương ứng với mô tả.",
      en: "Morphological analysis examines the internal structure of words, including stems and affixes. D contains the morphological-analysis component that matches the description."
    },
    theory: "index.html#hinh-thai"
  },
  {
    id: 152,
    prompt: "What are the possible values of the variable?",
    options: ["Variables", "Literals", "Discrete variable", "Possible states of the world"],
    sourceKey: "D", topic: "probability", type: "review", answers: [], status: "incomplete",
    explanation: {
      vi: "Đề không xác định biến nào, miền giá trị của nó hoặc hệ biểu diễn đang sử dụng. D có thể phù hợp trong một mô hình trạng thái thế giới cụ thể, nhưng không thể suy ra chỉ từ câu hỏi hiện có.",
      en: "The question does not identify the variable, its domain, or the representation being used. D could fit a particular possible-world model, but the supplied question alone does not establish it."
    },
    note: {
      vi: "Cần ngữ cảnh hoặc định nghĩa biến từ tài liệu gốc; không ép chấm khóa D.",
      en: "The original variable definition or surrounding material is needed; the source key D is not forced for grading."
    },
    theory: "index.html#xac-suat-dem"
  },
  {
    id: 153,
    prompt: "Which of the following component of LP?",
    options: ["Pragmatic analysis", "Entity extraction", "Syntactic analysis", "All of the others"],
    sourceKey: "D", topic: "foundations", type: "single", answers: [3], status: "conditional",
    explanation: {
      vi: "Nếu LP trong câu nguồn được dùng để chỉ xử lý ngôn ngữ tự nhiên, cả phân tích ngữ dụng, trích xuất thực thể và phân tích cú pháp đều thuộc phạm vi này. Theo giả định đó, D bao gồm tất cả các lựa chọn phù hợp.",
      en: "If LP in the source refers to natural language processing, pragmatic analysis, entity extraction, and syntactic analysis all fall within its scope. Under that assumption, D includes all applicable options."
    },
    note: {
      vi: "Giữ nguyên chữ 'LP'; việc chấm D giả định đây là cách viết thiếu của NLP.",
      en: "The text 'LP' is preserved; grading D assumes it is an incomplete rendering of NLP."
    },
    theory: "index.html#tac-vu-ngon-ngu"
  },
  {
    id: 154,
    prompt: "What is Morphical and Lexical Analysis?",
    options: ["It depicts analyzing, identifying and description of the structure of words. It includes dividing paragraphs, words and the sentences.", "This component transfers linear sequences of words into structures.", "This only abstracts the dictionary meaning or the real meaning from the given context.", "All of the others"],
    sourceKey: "A", topic: "morphology", type: "single", answers: [0], status: "conditional",
    explanation: {
      vi: "A gần nhất với cách nhóm phân tích hình thái và từ vựng trong pipeline nhập môn vì nó nhắc đến cấu trúc từ và phân đoạn văn bản. Về kỹ thuật, phân đoạn đoạn văn hoặc câu là tác vụ riêng, còn B mô tả cú pháp và C thiên về ngữ nghĩa.",
      en: "A is the closest match to an introductory pipeline grouping of morphological and lexical analysis because it mentions word structure and text segmentation. Technically, paragraph or sentence segmentation is a separate task, while B describes syntax and C concerns meaning."
    },
    note: {
      vi: "Chấm A theo cách nhóm thuật ngữ rộng của câu nguồn, không xem mọi thao tác phân đoạn là hình thái học.",
      en: "A is graded under the source's broad grouping of terms, not as a claim that all segmentation is morphology."
    },
    theory: "index.html#corpus-pipeline"
  },
  {
    id: 155,
    prompt: "What Pragmatic Analysis does?",
    options: ["This component transfers linear sequences of words into structures.", "This only abstracts the dictionary meaning or the real meaning from the given context.", "This component transfers linear sequences of words into structures. It shows how the v associated with each other.", "It deals with the overall communicative and social content and its effect on interpretatio abstracting or deriving the meaningful use of language in situations"],
    sourceKey: "D", topic: "discourse", type: "single", answers: [3], status: "standard",
    explanation: {
      vi: "Phân tích ngữ dụng xét cách hoàn cảnh giao tiếp, quan hệ xã hội và ý định người nói ảnh hưởng đến cách hiểu. D nêu đúng trọng tâm đó, còn các mô tả về cấu trúc chuỗi từ thuộc phân tích cú pháp.",
      en: "Pragmatic analysis considers how communicative situations, social relations, and speaker intentions affect interpretation. D expresses that focus, whereas descriptions of word-sequence structure concern syntax."
    },
    note: {
      vi: "Giữ nguyên các đoạn nguồn bị cắt 'the v' và 'interpretatio' trong lựa chọn C và D.",
      en: "The truncated source fragments 'the v' and 'interpretatio' in options C and D are preserved."
    },
    theory: "index.html#dien-ngon"
  },
  {
    id: 156,
    prompt: "Morphological analysis is also known as__",
    options: ["Sentiment Analysis", "Pragmatic Analysis", "CNN", "Lexical Analysis"],
    sourceKey: "D", topic: "morphology", type: "single", answers: [3], status: "conditional",
    explanation: {
      vi: "D là đáp án dự kiến trong cách trình bày nhập môn gộp phân tích hình thái vào phân tích từ vựng. Tuy nhiên hai thuật ngữ không hoàn toàn đồng nghĩa, vì phân tích từ vựng có thể bao gồm cả nhận diện hoặc phân đoạn token.",
      en: "D is the intended answer in an introductory presentation that groups morphology under lexical analysis. The terms are not exact synonyms, since lexical analysis can also include token recognition or segmentation."
    },
    note: {
      vi: "Đáp án phụ thuộc cách dùng thuật ngữ của giáo trình, không phải một đẳng thức định nghĩa phổ quát.",
      en: "The answer depends on the course's terminology rather than a universal equivalence of definitions."
    },
    theory: "index.html#hinh-thai"
  },
  {
    id: 157,
    prompt: "Different learning methods does not include?",
    options: ["Memorization", "Analogy", "Deduction", "Introduction"],
    sourceKey: "D", topic: "models", type: "review", answers: [], status: "conditional",
    explanation: {
      vi: "Nếu đọc nguyên văn, Introduction không phải tên phương pháp học trong danh sách thuật ngữ thường gặp. Tuy nhiên nó có thể là lỗi chép của induction, vốn là một phương pháp học, nên chưa đủ cơ sở ép chấm D.",
      en: "Read literally, Introduction is not a usual learning-method label in this list. It may, however, be a transcription error for induction, which is a learning method, so D should not be forced without clarification."
    },
    note: {
      vi: "Không tự sửa 'Introduction' thành 'induction'; cần đối chiếu tài liệu lớp.",
      en: "Do not silently replace 'Introduction' with 'induction'; the course material is needed to resolve the wording."
    },
    theory: "index.html#bieu-dien-hoc-may"
  },
  {
    id: 158,
    prompt: "The words \"bank/data bank/blood bank\" is an example of___",
    options: ["Homophony", "Synonymy", "Polysemy", "Hyponymy"],
    sourceKey: "C", topic: "semantics", type: "single", answers: [2], status: "standard",
    explanation: {
      vi: "Data bank và blood bank mở rộng nghĩa bank theo ý chung là nơi lưu trữ hoặc tập hợp một nguồn tài nguyên. Các nghĩa có liên hệ của cùng một từ tạo thành hiện tượng đa nghĩa, tức C.",
      en: "Data bank and blood bank extend bank through a related idea of storing or collecting a resource. Related senses of one word illustrate polysemy, so C is correct."
    },
    theory: "index.html#ngu-nghia"
  },
  {
    id: 159,
    prompt: "Natural Language Processing (NLP) is the field of",
    options: ["Artificial Intelligence", "Computer Science", "Linguistics", "All of the others"],
    sourceKey: "D", topic: "foundations", type: "single", answers: [3], status: "standard",
    explanation: {
      vi: "NLP là lĩnh vực liên ngành kết hợp khoa học máy tính, trí tuệ nhân tạo và ngôn ngữ học. Vì cả ba lĩnh vực đều đóng góp vào NLP, D là đáp án bao quát.",
      en: "NLP is an interdisciplinary field combining computer science, artificial intelligence, and linguistics. Since all three contribute to NLP, D is the inclusive answer."
    },
    theory: "index.html#nlp-tong-quan"
  },
  {
    id: 160,
    prompt: "How does the Statistical Approach work?",
    options: ["It uses statistical methods to resolve some of the difficulties in symbolic approach. It does this by harnessing various mathematical techniques and often using large text corpora to develop approximately generalized models of linguistic phenomena based on actual examples.", "It performs extensive analysis of linguistic phenomena through explicit representation of facts about language and well-understood knowledge representation schemas and associated algorithms.", "It harnesses various mathematical techniques and often uses large text corpora to develop approximately generalized models of linguistic phenomena based on actual examples.", "All of the others"],
    sourceKey: "A", topic: "models", type: "review", answers: [], status: "conditional",
    explanation: {
      vi: "A và C đều mô tả việc học mô hình ngôn ngữ từ ví dụ bằng kỹ thuật toán học và ngữ liệu, vì nội dung C đã nằm trong A. B mô tả cách tiếp cận ký hiệu, nên D không phù hợp và câu chọn một đáp án không thể loại C một cách công bằng.",
      en: "A and C both describe developing language models from examples with mathematical techniques and corpora, because C is contained within A. B describes a symbolic approach, so D does not fit and a single-answer question cannot fairly reject C."
    },
    note: {
      vi: "Khóa nguồn A được giữ nguyên; để ở chế độ ôn tập vì A và C trùng nội dung đúng.",
      en: "The source key A is preserved; review mode is used because A and C overlap in correct content."
    },
    theory: "index.html#bieu-dien-hoc-may"
  },
  {
    id: 161,
    prompt: "What will be the perplexity value if you calculate the perplexity of an unsmoothed language model on a test corpus with unseen words?",
    options: ["Zero", "Infinity", "Any Non-Zero Value", "Inefficient"],
    sourceKey: "B", topic: "probability", type: "single", answers: [1], status: "conditional",
    explanation: {
      vi: "Nếu mô hình gán xác suất 0 cho một sự kiện trong tập kiểm tra, log-likelihood âm vô cực dẫn đến perplexity vô cực. Vì vậy B đúng với giả định từ lạ không được ánh xạ sang UNK có xác suất dương hoặc xử lý bằng một quy ước khác.",
      en: "If the model assigns zero probability to a test event, negative-infinite log likelihood yields infinite perplexity. Therefore B holds when unknown words are not mapped to a positive-probability UNK token or handled by another evaluation convention."
    },
    note: {
      vi: "Giữ riêng câu gần trùng với 132; điều kiện quyết định là xác suất 0 chứ không chỉ nhãn 'unsmoothed'.",
      en: "This near-duplicate of 132 remains a separate record; zero event probability, not merely the label 'unsmoothed', is the decisive condition."
    },
    theory: "index.html#smoothing"
  },
  {
    id: 162,
    prompt: "Which of the following techniques can be used for the purpose of keyword normalization, the process of converting a keyword into its meaningful base form?",
    options: ["Lemmatization", "Levenshtein distance", "Morphing", "Stemming"],
    sourceKey: "A", topic: "preprocessing", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Cụm 'meaningful base form' chỉ lemma, tức dạng từ điển có ý nghĩa của từ. Lemmatization nhắm đến dạng này, còn stemming có thể chỉ cho một thân từ không tồn tại độc lập.",
      en: "The phrase 'meaningful base form' points to a lemma, the meaningful dictionary form of a word. Lemmatization targets that form, whereas stemming may produce a stem that is not an independent word."
    },
    theory: "index.html#hinh-thai-mo-rong"
  },
  {
    id: 163,
    prompt: "The study of the sound patterns in natural language and the rules that govern them is:",
    options: ["Phonetics", "Morphology", "Phonology", "Syntax"],
    sourceKey: "C", topic: "foundations", type: "single", answers: [2], status: "standard",
    explanation: {
      vi: "Âm vị học nghiên cứu hệ thống âm thanh và những quy luật tổ chức âm trong ngôn ngữ. Ngữ âm học tập trung vào đặc tính phát âm, âm học và tri giác của âm, nên C phù hợp hơn A.",
      en: "Phonology studies sound systems and the rules governing their organization in a language. Phonetics focuses on the articulatory, acoustic, and perceptual properties of sounds, making C the better match than A."
    },
    theory: "index.html#nlp-tong-quan"
  },
  {
    id: 164,
    prompt: "_____deals with the overall communicative and social content and its effect on interpretation.",
    options: ["Tokens", "Pragmatic Analysis", "Symbolic Analysis", "Morphical And Lexical Analysis"],
    sourceKey: "B", topic: "discourse", type: "single", answers: [1], status: "standard",
    explanation: {
      vi: "Ngữ dụng học xem xét ảnh hưởng của hoàn cảnh giao tiếp và bối cảnh xã hội đến ý nghĩa được hiểu. Vì vậy B khớp trực tiếp với mô tả của câu hỏi.",
      en: "Pragmatics examines how communicative situations and social context affect interpreted meaning. B therefore directly matches the description."
    },
    theory: "index.html#dien-ngon"
  },
  {
    id: 165,
    prompt: "Which of the following is not true input for the LP?",
    options: ["Image", "Text", "Types input", "Speech"],
    sourceKey: "A", topic: "foundations", type: "review", answers: [], status: "conditional",
    explanation: {
      vi: "Nếu chỉ xét một pipeline ngôn ngữ văn bản hoặc tiếng nói truyền thống, ảnh có thể không phải đầu vào trực tiếp được giáo trình dự kiến. Tuy nhiên ảnh chứa chữ qua OCR và hệ thống ngôn ngữ đa phương thức vẫn có thể cung cấp đầu vào, nên không thể khẳng định A luôn là đầu vào không hợp lệ.",
      en: "For a traditional text-or-speech language pipeline, an image may be outside the directly intended input types. However, text-bearing images through OCR and multimodal language systems can provide inputs, so A cannot universally be declared invalid."
    },
    note: {
      vi: "Phạm vi 'LP' và lựa chọn 'Types input' chưa rõ; cần ngữ cảnh giáo trình trước khi chấm điểm.",
      en: "The scope of 'LP' and the option 'Types input' are unclear; course context is needed before grading."
    },
    theory: "index.html#nlp-tong-quan"
  },
  {
    id: 166,
    prompt: "What type of architecture is a named entity recognition using?",
    options: ["Many to many", "Many to one", "One to many"],
    sourceKey: "A", topic: "models", type: "single", answers: [0], status: "conditional",
    explanation: {
      vi: "Trong cách mô hình hóa NER bằng gán nhãn chuỗi, nhiều token đầu vào tương ứng với nhiều nhãn đầu ra. Khi xét cách biểu diễn đó, A là kiến trúc many-to-many, dù NER còn có các thiết kế theo span hoặc sinh văn bản.",
      en: "In sequence-labeling NER, multiple input tokens correspond to multiple output labels. Under that formulation, A is many-to-many, although NER can also use span-based or generative designs."
    },
    note: {
      vi: "Chấm A cho NER dạng gán nhãn token, không coi đó là kiến trúc duy nhất của mọi hệ NER.",
      en: "A is graded for token-labeling NER, not as the only architecture available for every NER system."
    },
    theory: "index.html#pos-ner"
  },
  {
    id: 167,
    prompt: "eg. 'do', 'eat', 'go' are examples of which type of verb",
    options: ["Regular verb", "Irregular verb", "Complex verb", "Normal verb"],
    sourceKey: "B", topic: "morphology", type: "single", answers: [1], status: "standard",
    explanation: {
      vi: "Do, eat và go có các dạng quá khứ bất quy tắc như did, ate và went. Chúng không tạo quá khứ theo quy tắc thêm -ed thông thường, nên B đúng.",
      en: "Do, eat, and go have irregular past-tense forms such as did, ate, and went. They do not follow the regular -ed pattern, so B is correct."
    },
    theory: "index.html#hinh-thai"
  },
  {
    id: 168,
    prompt: "Input layer ved sim unped per rature), one or more hiddenlayers and a output layer (w. one output per target",
    options: ["What needs to be chosen?", "Feedforeword network", "Neural network", "Recurrent network"],
    sourceKey: "C", topic: "models", type: "review", answers: [], status: "incomplete",
    explanation: {
      vi: "Mảnh câu về lớp đầu vào, lớp ẩn và lớp đầu ra phù hợp với mô tả chung của mạng nơ-ron. Nó cũng phù hợp với mạng truyền thẳng ở B, trong khi phần đề bị hỏng không cung cấp tiêu chí phân biệt B và C.",
      en: "The fragment about input, hidden, and output layers fits a general neural-network description. It also fits the feedforward network in B, and the damaged prompt provides no criterion that distinguishes B from C."
    },
    note: {
      vi: "Giữ nguyên toàn bộ câu bị hỏng và chữ 'Feedforeword'; không dựng lại một câu hỏi mới để ép chọn C.",
      en: "The garbled prompt and 'Feedforeword' spelling are preserved; no reconstructed question is used to force C."
    },
    theory: "index.html#bieu-dien-hoc-may"
  },
  {
    id: 169,
    prompt: "In add-k smoothing method, for a small k value, what would be perplexity?",
    options: ["High perplexity", "Zero perplexity", "Low perplexity", "Perplexity is not disturbed"],
    sourceKey: "A", topic: "probability", type: "review", answers: [], status: "conditional",
    explanation: {
      vi: "Ảnh hưởng của k đến perplexity phụ thuộc số đếm, kích thước từ vựng, cách xử lý OOV và phân bố dữ liệu đánh giá. k nhỏ có thể làm xác suất sự kiện chưa thấy rất thấp nhưng không đảm bảo perplexity luôn cao, nên cần chọn k bằng tập xác thực.",
      en: "The effect of k on perplexity depends on counts, vocabulary size, OOV handling, and the evaluation distribution. A small k can assign very low probability to unseen events but does not guarantee high perplexity, so k should be selected with validation data."
    },
    note: {
      vi: "Không ép chấm A khi chưa có mô hình, số đếm và tập đánh giá cụ thể.",
      en: "A is not forced without a specified model, counts, and evaluation set."
    },
    theory: "index.html#smoothing"
  },
  {
    id: 170,
    prompt: "Syntactical analysis is done at___level",
    options: ["Sentence", "Word", "Lexicon", "Symbol"],
    sourceKey: "A", topic: "syntax", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Phân tích cú pháp xét cách các từ kết hợp thành cấu trúc ngữ pháp của câu. Vì vậy trong các mức được đưa ra, mức câu ở A phù hợp nhất.",
      en: "Syntactic analysis examines how words combine into a sentence's grammatical structure. Among the listed levels, the sentence level in A is the best fit."
    },
    theory: "index.html#tac-vu-ngon-ngu"
  },
  {
    id: 171,
    prompt: "For HMM Model, with N hidden states, V observable states, what is the dimension of State Transition Probability Matrix",
    options: ["N×V", "N×1", "N*N", "1 For HMM Model, with N hidden states, V observable states, what is the dimension of Emission Probability *N"],
    sourceKey: "C", topic: "models", type: "review", answers: [], status: "incomplete",
    explanation: {
      vi: "Theo ký hiệu HMM thường dùng và quy ước mỗi hàng là một trạng thái, ma trận chuyển A có kích thước N×N như lựa chọn C, còn ma trận phát B có kích thước N×V. Lựa chọn D chứa mảnh của một câu hỏi về ma trận phát, nên bản ghi bị lẫn nội dung và được để ôn tập thay vì âm thầm dựng lại đề.",
      en: "In common HMM notation with states as rows, transition matrix A is N×N as in option C, while emission matrix B is N×V. Option D contains an embedded emission-matrix question fragment, so the mixed record remains for review instead of being silently reconstructed."
    },
    note: {
      vi: "A và B trong giải thích là tên ma trận, không phải nhãn lựa chọn; không tách mảnh D thành câu hỏi mới.",
      en: "A and B in the explanation name matrices, not answer options; the fragment in D is not split into an invented extra question."
    },
    theory: "index.html#hmm"
  },
  {
    id: 172,
    prompt: "The english words through and threw are examples of_",
    options: ["Automymy", "Polysemy", "Synonymy", "Homophony"],
    sourceKey: "D", topic: "semantics", type: "single", answers: [3], status: "standard",
    explanation: {
      vi: "Through và threw có cách phát âm giống nhau nhưng khác cách viết và nghĩa. Đó là quan hệ đồng âm, tức homophony ở D.",
      en: "Through and threw have the same pronunciation but different spellings and meanings. That relationship is homophony, so D is correct."
    },
    theory: "index.html#ngu-nghia"
  },
  {
    id: 173,
    prompt: "The words 'there' and their causes which of the following type of ambiguity?",
    options: ["Syntactic", "Semantic", "Phonological", "Pragmatic"],
    sourceKey: "C", topic: "semantics", type: "single", answers: [2], status: "standard",
    explanation: {
      vi: "There và their thường đồng âm nên người nghe có thể cần ngữ cảnh để phân biệt. Sự nhập nhằng do chuỗi âm giống nhau thuộc mức âm vị, tức C, còn chữ viết phân biệt rõ hai từ.",
      en: "There and their are typically homophones, so a listener may need context to distinguish them. This ambiguity from the same sound sequence is phonological, making C correct, while their written forms remain distinct."
    },
    theory: "index.html#mo-ho-ngu-canh"
  },
  {
    id: 174,
    prompt: "Which of the following is not correct with respect to levels of semantic analysis?",
    options: ["Word level", "Character level", "Sentence level", "Utterance level"],
    sourceKey: "B", topic: "semantics", type: "single", answers: [1], status: "conditional",
    explanation: {
      vi: "Trong phân loại nhập môn theo nghĩa của từ, câu và phát ngôn, mức ký tự không phải một cấp ngữ nghĩa thường được liệt kê. Vì vậy B là đáp án dự kiến, dù các mô hình vẫn có thể học biểu diễn ký tự có ích cho xử lý nghĩa.",
      en: "In an introductory taxonomy of word, sentence, and utterance meaning, the character level is not usually listed as a semantic-analysis level. B is therefore intended, although models can still learn character representations useful for meaning-related tasks."
    },
    note: {
      vi: "Chấm theo phân loại cấp phân tích của câu hỏi, không phủ nhận xử lý ký tự trong NLP.",
      en: "Grading follows the question's level taxonomy rather than denying character-level processing in NLP."
    },
    theory: "index.html#ngu-nghia"
  },
  {
    id: 175,
    prompt: "WordNet is the___database",
    options: ["Symbol", "Word", "Lexical|", "Annotation"],
    sourceKey: "C", topic: "semantics", type: "single", answers: [2], status: "standard",
    explanation: {
      vi: "WordNet là cơ sở dữ liệu từ vựng tổ chức các nghĩa từ thành tập đồng nghĩa và liên kết chúng bằng quan hệ ngữ nghĩa. Vì vậy C chỉ đúng loại tài nguyên này.",
      en: "WordNet is a lexical database that organizes word senses into synonym sets and connects them through semantic relations. C therefore names the appropriate resource type."
    },
    note: {
      vi: "Dấu '|' ở cuối lựa chọn 'Lexical|' là ký tự nguồn được giữ nguyên.",
      en: "The trailing '|' in the option 'Lexical|' is preserved from the source."
    },
    theory: "index.html#ngu-nghia"
  },
  {
    id: 176,
    prompt: "Rule-based POS taggers doesnt possess which of the following properties",
    options: ["The rules in Rule-based POS tagging are built auto", "These taggers are knowledge-driven taggers", "These taggers are consist of many hand written rules", "The information is coded in the form of rules."],
    sourceKey: "A", topic: "models", type: "review", answers: [], status: "conditional",
    explanation: {
      vi: "A chỉ là đáp án dự kiến khi 'rule-based' được giới hạn ở bộ gán nhãn có luật viết tay theo cách trình bày truyền thống. Các bộ gán nhãn dựa trên biến đổi như Brill có thể học luật tự động, nên A không phải thuộc tính luôn sai của toàn bộ nhóm này.",
      en: "A is intended only if 'rule-based' is restricted to traditional hand-written-rule taggers. Transformation-based taggers such as Brill can learn rules automatically, so A is not universally false for the entire category."
    },
    note: {
      vi: "Cần xác định phạm vi định nghĩa của giáo trình; phần cuối 'built auto' cũng được giữ nguyên như nguồn.",
      en: "The course's definition must be specified; the truncated ending 'built auto' is also preserved from the source."
    },
    theory: "index.html#pos-ner"
  },
  {
    id: 177,
    prompt: "Two words with very closely related meanings",
    options: ["Antonyms", "Homonyms", "Synonyms", "Hyponymy"],
    sourceKey: "C", topic: "semantics", type: "single", answers: [2], status: "standard",
    explanation: {
      vi: "Các từ có nghĩa giống hoặc gần nhau được gọi là từ đồng nghĩa. Chúng không nhất thiết thay thế cho nhau trong mọi ngữ cảnh, nhưng C là khái niệm đúng.",
      en: "Words with the same or closely related meanings are called synonyms. They need not be interchangeable in every context, but C is the correct concept."
    },
    theory: "index.html#ngu-nghia"
  },
  {
    id: 178,
    prompt: "SVD, PCA",
    options: ["What does a co-occurence matrix look like?", "Types of Prediction embeddings", "What are some examples of co-occurence matrix technologies?", "Word2vec is not a single algorithm but a combination of two techniques"],
    sourceKey: "D", topic: "representations", type: "single", answers: [2], status: "corrected",
    explanation: {
      vi: "SVD và PCA là các kỹ thuật phân rã hoặc giảm chiều ma trận có thể dùng với biểu diễn dựa trên đồng xuất hiện, nên C phù hợp nhất. Chúng không phải hai mô hình dự đoán CBOW và skip-gram của Word2vec, nên khóa D trong nguồn không phù hợp.",
      en: "SVD and PCA are matrix decomposition or dimensionality-reduction techniques usable with co-occurrence-based representations, making C the best match. They are not Word2vec's CBOW and skip-gram predictive models, so the source key D does not fit."
    },
    note: {
      vi: "Khóa nguồn D được giữ nguyên để đối chiếu; đáp án chấm đã sửa thành C.",
      en: "The source key D is preserved for comparison; the graded answer is corrected to C."
    },
    theory: "index.html#vector"
  },
  {
    id: 179,
    prompt: "Which one of the following is morpheme of the word \"unbelievable\"?",
    options: ["un", "unbe", "evable", "able"],
    sourceKey: "A", topic: "morphology", type: "multiple", answers: [0, 3], status: "corrected",
    explanation: {
      vi: "Unbelievable có thể phân tích thành tiền tố un-, thân believe và hậu tố -able. Vì cả un ở A lẫn able ở D đều là hình vị, cần chọn cả hai thay vì chỉ chọn A.",
      en: "Unbelievable can be analyzed into the prefix un-, the base believe, and the suffix -able. Since both un in A and able in D are morphemes, both should be selected rather than only A."
    },
    note: {
      vi: "Câu gốc yêu cầu chọn một và có khóa A; bản chấm công khai chuyển sang nhiều lựa chọn A, D mà vẫn giữ nguyên câu hỏi và khóa nguồn.",
      en: "The original asks for one answer and has key A; grading explicitly changes to multiple selections A and D while preserving the original prompt and source key."
    },
    theory: "index.html#hinh-thai"
  },
  {
    id: 180,
    prompt: "Video summarization extracts the most important frames from the __content",
    options: ["Video", "Image", "Sound", "Doccument"],
    sourceKey: "A", topic: "other", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Tóm tắt video có thể chọn các khung hình tiêu biểu từ nội dung video để biểu diễn những phần quan trọng. Vì câu hỏi nói đến các frame, A là nguồn nội dung phù hợp.",
      en: "Video summarization can select representative frames from video content to capture important parts. Because the question concerns frames, A is the appropriate source content."
    },
    theory: "index.html#tac-vu-ngon-ngu"
  },
  {
    id: 181,
    prompt: "Every word is a row, every word is a column, the number isthe number of times the two words occur in the same context",
    options: ["CountVector could also be a", "What are some examples of co-occurence matrix technologies?", "Two types of word embeddings", "What does a co-occurence matrix look like?"],
    sourceKey: "B", topic: "representations", type: "single", answers: [3], status: "corrected",
    explanation: {
      vi: "Mô tả hàng là từ, cột là từ và ô là số lần cùng xuất hiện chính là cấu trúc ma trận đồng xuất hiện từ-từ. Vì vậy D khớp nội dung mô tả, còn B hỏi ví dụ về kỹ thuật chứ không hỏi hình dạng ma trận.",
      en: "Rows and columns indexed by words with entries counting shared contexts describe a word-word co-occurrence matrix. D matches that description, whereas B asks for example techniques rather than the matrix's structure."
    },
    note: {
      vi: "Giữ khóa nguồn B; đáp án chấm sửa thành D để khớp đúng mô tả ma trận.",
      en: "The source key B is preserved; the graded answer is corrected to D to match the matrix description."
    },
    theory: "index.html#vector"
  },
  {
    id: 182,
    prompt: "Which of the following techniques can be used for keyword normalization in NLP, the process of converting a keyword into its base form?",
    options: ["Lemmatization", "Soundex", "Cosine Similarity", "N-grams"],
    sourceKey: "A", topic: "preprocessing", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Lemmatization chuyển các dạng biến đổi của từ về lemma chuẩn trong từ điển. Các lựa chọn còn lại lần lượt liên quan đến mã hóa âm, so sánh vector và chuỗi token, nên A là đáp án đúng.",
      en: "Lemmatization converts word variants to their dictionary lemma. The other choices concern phonetic coding, vector comparison, and token sequences, so A is correct."
    },
    theory: "index.html#corpus-pipeline"
  },
  {
    id: 183,
    prompt: "What is corpus?",
    options: ["A corpus is collection of Parameters and arguments", "Corpus is a large collection of written text belonging to a particular language", "It refers to a situation where the context of a phrase gives it multiple interpretation", "All of the others."],
    sourceKey: "B", topic: "preprocessing", type: "single", answers: [1], status: "conditional",
    explanation: {
      vi: "B mô tả một loại corpus phổ biến là tập văn bản được thu thập cho nghiên cứu hoặc xử lý ngôn ngữ. Định nghĩa tổng quát rộng hơn vì corpus cũng có thể gồm tiếng nói, bản phiên âm hoặc dữ liệu nhiều ngôn ngữ.",
      en: "B describes a common kind of corpus: a text collection assembled for language study or processing. The general definition is broader because a corpus may also include speech, transcripts, or multiple languages."
    },
    note: {
      vi: "Chọn B là đáp án gần đúng nhất trong danh sách, không giới hạn mọi corpus ở văn bản viết của một ngôn ngữ.",
      en: "B is the closest available answer, not a restriction of every corpus to written text in one language."
    },
    theory: "index.html#corpus-pipeline"
  },
  {
    id: 184,
    prompt: "Which of the following instances the regular expression Ib(one|two|three)lb* can recognize?",
    options: ["\"one\"", "\"onetwo\"", "'TWO\"", "\"Onetwothree\""],
    sourceKey: "A", topic: "preprocessing", type: "review", answers: [], status: "incomplete",
    explanation: {
      vi: "Biểu thức nguyên văn Ib(one|two|three)lb* hợp lệ về cú pháp nhưng yêu cầu các chữ I, b, l thực sự, nên không khớp lựa chọn nào đã cho. Chỉ khi giả định lỗi OCR và thay bằng \\b(?:one|two|three)\\b thì 'one' mới là đáp án dự kiến; đó là giả định sửa đề chứ không phải mẫu gốc.",
      en: "The literal expression Ib(one|two|three)lb* is syntactically valid but requires actual I, b, and l characters, so none of the supplied choices matches. Only an assumed OCR repair to \\b(?:one|two|three)\\b makes 'one' the intended answer; that is a repair assumption rather than the original pattern."
    },
    note: {
      vi: "Không diễn giải các chữ I hoặc l như dấu gạch chéo ngược và không chấm A cho biểu thức nguyên văn.",
      en: "The letters I and l are not interpreted as backslashes, and A is not graded as correct for the literal expression."
    },
    theory: "index.html#regex-automata"
  },
  {
    id: 185,
    prompt: "a_____often called a pattern, specifies a set of strings required for a particular purpose. A simple way specify a finite set of strings is to list its elements or members.",
    options: ["Regular Expression", "Non regular Expression", "Finite Automata", "None of the others"],
    sourceKey: "A", topic: "preprocessing", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Biểu thức chính quy là ký pháp mô tả một tập chuỗi và thường được gọi là một mẫu. Tập chuỗi được mô tả có thể hữu hạn hoặc vô hạn, nên câu về liệt kê tập hữu hạn không giới hạn khái niệm này.",
      en: "A regular expression is notation describing a set of strings and is often called a pattern. The described set may be finite or infinite, so the remark about listing finite sets does not limit the concept."
    },
    theory: "index.html#regex-automata"
  },
  {
    id: 186,
    prompt: "____are created by removing the suffixes or prefixes used with a word. This process is called as",
    options: ["Stems, Stemming", "Lemma, Lemmatization", "Corpus", "Suffix stripping"],
    sourceKey: "A", topic: "preprocessing", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Loại hoặc rút gọn phụ tố để thu được thân từ là cách stemming thường hoạt động. A điền đúng cả sản phẩm là stems lẫn tên quá trình là stemming.",
      en: "Removing or reducing affixes to obtain stems is how stemming commonly operates. A supplies both the result, stems, and the process, stemming."
    },
    theory: "index.html#hinh-thai-mo-rong"
  },
  {
    id: 187,
    prompt: "The words are transformed into the structure to show how the words are related to each other. This process is called as_____",
    options: ["Syntax Analysis", "Semantic Analysis", "Lexical Analysis", "Pragmatic Analysis"],
    sourceKey: "A", topic: "syntax", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Phân tích cú pháp xây dựng cấu trúc cho thấy quan hệ ngữ pháp giữa các từ trong câu. Vì đề nhấn mạnh cấu trúc và quan hệ giữa từ, A phù hợp hơn phân tích nghĩa hoặc ngữ dụng.",
      en: "Syntactic analysis builds structures showing grammatical relationships between words in a sentence. Because the prompt emphasizes structure and word relations, A fits better than semantic or pragmatic analysis."
    },
    theory: "index.html#tac-vu-ngon-ngu"
  },
  {
    id: 188,
    prompt: "Which of the following is an advantage of normalizing a word?",
    options: ["It quarantees word to be inconsistent", "It helps in reducing the randomness in the word", "It increases the false negatives", "It increases the dimensionality of the input"],
    sourceKey: "B", topic: "preprocessing", type: "single", answers: [1], status: "conditional",
    explanation: {
      vi: "Chuẩn hóa có thể gộp các biến thể bề mặt của từ, giảm độ phân tán không cần thiết trong biểu diễn. B gần với lợi ích đó nếu 'randomness' được hiểu không chính thức là sự biến thiên dạng từ, chứ không phải bảo đảm giảm một đại lượng ngẫu nhiên cụ thể.",
      en: "Normalization can merge surface variants and reduce unnecessary variation in representations. B approximates that benefit if 'randomness' informally means word-form variation, not a guarantee about a particular statistical randomness measure."
    },
    note: {
      vi: "Lợi ích phụ thuộc tác vụ; chuẩn hóa quá mức có thể làm mất các phân biệt mang nghĩa.",
      en: "The benefit is task-dependent; excessive normalization can remove meaningful distinctions."
    },
    theory: "index.html#corpus-pipeline"
  },
  {
    id: 189,
    prompt: "Which of the following measurements are used to evaluate the quality of entity recognition?Which of the following measurements are used to evaluate the quality of entity recognition?",
    options: ["Precision", "Recall", "F-measure", "All of the others"],
    sourceKey: "D", topic: "applications", type: "single", answers: [3], status: "standard",
    explanation: {
      vi: "Precision đo độ đúng của các thực thể dự đoán, recall đo khả năng tìm đủ thực thể và F-measure kết hợp hai đại lượng này. Cả ba đều dùng để đánh giá NER với quy tắc khớp thực thể được xác định, nên D đúng.",
      en: "Precision measures the correctness of predicted entities, recall measures coverage of gold entities, and F-measure combines the two. All three evaluate NER under a specified entity-matching convention, so D is correct."
    },
    note: {
      vi: "Phần câu hỏi bị lặp liền nhau trong nguồn được giữ nguyên đầy đủ.",
      en: "The immediately repeated question text in the source is preserved in full."
    },
    theory: "index.html#danh-gia"
  },
  {
    id: 190,
    prompt: "When training a language model, if we use an overty narrow corpus, the probabilities",
    options: ["Don't reflect the task", "Reflect all possible wordings", "Reflect intuition", "Don't generalize"],
    sourceKey: "D", topic: "models", type: "single", answers: [3], status: "conditional",
    explanation: {
      vi: "Nếu tập ngữ liệu quá hẹp so với miền cần áp dụng, xác suất học được sẽ khái quát hóa kém ra các cách diễn đạt hoặc ngữ cảnh khác. D nêu hệ quả chung được dự kiến, còn A còn phụ thuộc việc tập ngữ liệu có phù hợp với tác vụ cụ thể hay không.",
      en: "If the corpus is too narrow for the target domain, learned probabilities will generalize poorly to other wordings or contexts. D states the intended general consequence, while A additionally depends on whether the corpus matches the particular task."
    },
    note: {
      vi: "Chấm D khi mục tiêu là khái quát hóa ra một miền rộng hơn tập ngữ liệu huấn luyện.",
      en: "D is graded when the goal is generalization to a broader domain than the training corpus."
    },
    theory: "index.html#ngram"
  },
  {
    id: 191,
    prompt: "Which of the following is not a learning approach for QA system",
    options: ["Unsupervised approach", "Supervised approach", "Knowledge based approach", "Sense disambiguation approach"],
    sourceKey: "D", topic: "applications", type: "review", answers: [], status: "conditional",
    explanation: {
      vi: "D có vẻ là đáp án giáo trình dự kiến vì phân giải nghĩa từ thường là một tác vụ thành phần chứ không phải một họ phương pháp học tổng quát. Tuy nhiên cách tiếp cận dựa trên tri thức ở C cũng không nhất thiết là một phương pháp học, nên từ 'learning' khiến phân loại này không có đáp án duy nhất chắc chắn.",
      en: "D appears to be the intended course answer because word-sense disambiguation is usually a component task rather than a general learning paradigm. However, the knowledge-based approach in C is not necessarily a learning method either, so the word 'learning' prevents a securely unique answer."
    },
    note: {
      vi: "Cần phân biệt 'cách tiếp cận QA' với 'phương pháp học'; giữ khóa D nhưng không ép chấm khi thiếu hệ phân loại của lớp.",
      en: "QA approaches must be distinguished from learning paradigms; key D is preserved but not forced without the course taxonomy."
    },
    theory: "index.html#tac-vu-ngon-ngu"
  },
  {
    id: 192,
    prompt: "One of the main challenge/s of NLP is",
    options: ["Handling Tokenization", "Handling Ambiguity of Sentences", "Handling POS-Tagging", "All of the others"],
    sourceKey: "D", topic: "foundations", type: "single", answers: [3], status: "standard",
    explanation: {
      vi: "Tách token, xử lý mơ hồ câu và gán nhãn từ loại đều có thể khó do ngôn ngữ và ngữ cảnh. Vì cả ba đều là thách thức thực tế của NLP, D là đáp án bao quát.",
      en: "Tokenization, sentence ambiguity, and POS tagging can all be difficult because of language-specific behavior and context. All three are practical NLP challenges, so D is the inclusive answer."
    },
    theory: "index.html#mo-ho-ngu-canh"
  },
  {
    id: 193,
    prompt: "History of Natural Language Processing does not include",
    options: ["Automata Theory", "Compression Algorithms", "CFG by Chomsky", "Predicate and First Order Logic"],
    sourceKey: "B", topic: "foundations", type: "review", answers: [], status: "conditional",
    explanation: {
      vi: "Một bài giảng lịch sử cụ thể có thể liệt kê automata, CFG và logic mà không đưa thuật toán nén vào danh sách. Tuy nhiên nén dữ liệu có liên hệ với lý thuyết thông tin và mô hình ngôn ngữ, nên không thể loại B khỏi toàn bộ lịch sử NLP nếu thiếu phạm vi tài liệu lớp.",
      en: "A particular history lecture may list automata, CFGs, and logic while omitting compression algorithms. Compression is nevertheless connected to information theory and language modeling, so B cannot be excluded from all NLP history without the course's scope."
    },
    note: {
      vi: "Cần đối chiếu bài giảng lịch sử; khóa B được giữ để tham khảo nhưng câu không được chấm tự động.",
      en: "The history lecture is needed; key B is retained for reference but the item is not automatically graded."
    },
    theory: "index.html#nlp-tong-quan"
  },
  {
    id: 194,
    prompt: "Regular expressions are combination of simple units as given in options, select incorrect unit.",
    options: ["Character or string", "Concatenation", "Kleen star", "Conjunction"],
    sourceKey: "D", topic: "preprocessing", type: "single", answers: [3], status: "conditional",
    explanation: {
      vi: "Biểu thức chính quy cổ điển được xây dựng từ ký hiệu cùng các phép hợp, nối và sao Kleene. Phép hội không phải toán tử nguyên thủy trong định nghĩa đó, nên D phù hợp, dù một số hệ mở rộng có thể hỗ trợ giao hoặc điều kiện tương đương.",
      en: "Classical regular expressions are built from symbols with union, concatenation, and Kleene star. Conjunction is not a primitive operator in that definition, so D fits, although some extended systems support intersection or equivalent constraints."
    },
    note: {
      vi: "Chấm theo định nghĩa biểu thức chính quy cổ điển; giữ nguyên cách viết nguồn 'Kleen star'.",
      en: "Grading follows the classical regular-expression definition; the source spelling 'Kleen star' is preserved."
    },
    theory: "index.html#regex-automata"
  },
  {
    id: 195,
    prompt: "Which of the below are NLP use cases?",
    options: ["Detecting objects from an image", "Facial Recognition", "Speech Biometric", "Text Summarization"],
    sourceKey: "D", topic: "applications", type: "single", answers: [3], status: "standard",
    explanation: {
      vi: "Tóm tắt văn bản xử lý nội dung ngôn ngữ để tạo một bản ngắn hơn, nên D là ứng dụng NLP rõ ràng. Phát hiện vật thể và nhận diện khuôn mặt thuộc thị giác máy tính, còn sinh trắc tiếng nói chủ yếu xác định người nói từ tín hiệu âm thanh.",
      en: "Text summarization processes linguistic content to produce a shorter version, making D a clear NLP application. Object detection and facial recognition concern computer vision, while speech biometrics primarily identifies speakers from acoustic signals."
    },
    theory: "index.html#tac-vu-ngon-ngu"
  }
]});
