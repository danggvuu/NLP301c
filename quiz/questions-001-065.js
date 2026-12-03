window.NLP_QUIZ_PARTS = window.NLP_QUIZ_PARTS || [];
window.NLP_QUIZ_PARTS.push({
  start: 1,
  end: 65,
  questions: [
    {
      id: 1,
      prompt: "_ morphology is a type of word formation that creates new lexemes",
      options: ["Derivational morphology", "Compound morphology", "Inflectional morphology", "Complex morphology"],
      sourceKey: "A",
      topic: "morphology",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Hình thái phái sinh tạo từ vị mới, chẳng hạn happy thành happiness, nên A là đáp án theo cách phân biệt phái sinh với biến tố. Ghép từ cũng có thể tạo từ vị mới, vì vậy định nghĩa này chưa loại trừ hoàn toàn B. Ví dụ đời thường: thêm -ness vào happy tạo happiness để gọi tên trạng thái hạnh phúc.",
        en: "Derivational morphology creates new lexemes, such as happiness from happy, so A fits the intended contrast with inflection. Compounding can also create new lexemes, so the wording does not completely exclude B. Everyday example: adding -ness to happy creates happiness, a word for the state of being happy."
      },
      optionExplanations: {
        vi: ["Đúng theo cách phân loại dự kiến: thêm phụ tố có thể tạo từ vị mới như happy → happiness; tuy nhiên ghép từ ở B cũng tạo từ vị mới nên câu chưa loại trừ hoàn toàn B.", "Ghép hai từ như tooth + brush thành toothbrush cũng tạo từ vị mới; vì thế đây cũng là đáp án có thể bảo vệ nếu hiểu câu theo nghĩa rộng.", "Biến tố thường chỉ thêm thông tin ngữ pháp, như cat → cats, mà không tạo từ vị từ vựng mới; do đó không khớp ý định của câu.", "Complex morphology không phải tên một loại hình thái chuẩn đối lập với biến tố trong các lựa chọn này; từ phức tạp không nhất thiết là loại hình thái tạo từ vị mới."],
        en: ["Correct under the intended classification: an affix can create a lexeme such as happy → happiness; however, compounding in B also creates lexemes, so the wording does not fully exclude B.", "Combining tooth + brush into toothbrush also creates a new lexeme, so this can also be defended under a broad reading of the question.", "Inflection usually adds grammatical information, as in cat → cats, without creating a new lexical item; it is therefore not the intended answer.", "Complex morphology is not a standard type contrasted with inflection among these choices; a complex word is not necessarily a new lexeme." ]
      },
      theory: "index.html#hinh-thai-mo-rong",
      references: ["https://web.stanford.edu/class/linguist139p/Slides.pdf"]
    },
    {
      id: 2,
      prompt: "When the meaning of the words themselves can be misinterpreted then ___ ambiguity occurs.",
      options: ["Scope Ambiguity", "Pragmatic Ambiguity", "Semantic Ambiguity", "None of the others"],
      sourceKey: "C",
      topic: "semantics",
      type: "single",
      answers: [2],
      status: "conditional",
      explanation: {
        vi: "Sự không rõ nghĩa của từ thuộc phạm vi mơ hồ ngữ nghĩa, nên C phù hợp nhất trong các lựa chọn. Thuật ngữ chính xác hơn thường là mơ hồ từ vựng, nhưng đề không đưa ra lựa chọn đó. Ví dụ đời thường: bank trong câu về gửi tiền và bank cạnh dòng sông gợi hai nghĩa khác nhau.",
        en: "Ambiguous word meanings fall within semantic ambiguity, making C the best available option. The more specific term is usually lexical ambiguity, which is absent from the choices. Everyday example: bank in a sentence about deposits and bank beside a river evoke different senses."
      },
      optionExplanations: {
        vi: ["Scope ambiguity là nhiều cách hiểu do phạm vi của từ như every hoặc not; câu hỏi lại nói nghĩa của chính các từ, không nhất thiết là phạm vi.", "Pragmatic ambiguity thường phát sinh từ ngữ cảnh, mục đích hoặc hàm ý giao tiếp; đó không phải trọng tâm mô tả nghĩa từ bị hiểu khác nhau ở đây.", "Đúng nhất trong các lựa chọn: diễn giải khác nhau về nghĩa từ thuộc mơ hồ ngữ nghĩa; nói chính xác hơn, trường hợp từ riêng lẻ thường gọi là mơ hồ từ vựng.", "Không phù hợp vì Semantic Ambiguity ở C có liên quan trực tiếp; tuy nhiên thuật ngữ lexical ambiguity sẽ chính xác hơn nếu được đưa ra."],
        en: ["Scope ambiguity involves alternative readings of the scope of words such as every or not; the question instead describes meanings of the words themselves.", "Pragmatic ambiguity usually arises from context, communicative goals, or implicature; that is not the focus of differing word meanings here.", "Best available choice: alternative interpretations of word meaning fall under semantic ambiguity; more precisely, ambiguity in an individual word is often called lexical ambiguity.", "This is not appropriate because Semantic Ambiguity in C is directly relevant; lexical ambiguity would be the more precise label if offered."]
      },
      theory: "index.html#mo-ho-ngu-canh"
    },
    {
      id: 3,
      prompt: "It is not word embedding library",
      options: ["Word2vec", "Glove", "Fasttext", "TextBlog"],
      sourceKey: "D",
      topic: "representations",
      type: "single",
      answers: [3],
      status: "conditional",
      explanation: {
        vi: "Word2Vec, GloVe và fastText đều gắn với việc học biểu diễn vector của từ, nên D là đáp án dự kiến. Nhãn TextBlog có vẻ là lỗi viết của TextBlob, một thư viện NLP tổng quát chứ không phải phương pháp học word embedding. Ví dụ đời thường: mô hình có thể học vector gần nhau cho cat và kitten từ cách chúng xuất hiện trong văn bản.",
        en: "Word2Vec, GloVe, and fastText are all associated with learning word vectors, making D the intended answer. TextBlog appears to be a misspelling of TextBlob, a general NLP library rather than a word embedding method. Everyday example: a model may learn nearby vectors for cat and kitten from how they occur in text."
      },
      optionExplanations: {
        vi: ["Word2Vec là phương pháp học vector từ; ví dụ từ hay xuất hiện gần coffee có thể có vector liên hệ với coffee.", "GloVe học biểu diễn từ dựa trên thống kê đồng xuất hiện, nên đây cũng là phương pháp gắn với word embedding.", "fastText học biểu diễn có xét các chuỗi ký tự con, hữu ích chẳng hạn khi gặp dạng từ hiếm hoặc biến tố.", "Đáp án dự kiến nếu hiểu TextBlog là lỗi viết của TextBlob: TextBlob là thư viện NLP tổng quát, không phải tên một thuật toán embedding; cần lưu ý đề ghi sai tên thư viện."],
        en: ["Word2Vec learns word vectors; for example, words often occurring near coffee may receive related vectors.", "GloVe learns word representations from co-occurrence statistics, so it too is associated with word embeddings.", "fastText learns representations using character subword units, which can help with rare or inflected forms.", "The intended answer if TextBlog is a typo for TextBlob: TextBlob is a general NLP library, not an embedding algorithm; note that the option misspells the library name."]
      },
      theory: "index.html#bieu-dien-hoc-may"
    },
    {
      id: 4,
      prompt: "What is corpus?",
      options: ["A corpus is collection of Parameters and arguments", "A corpus is a large and structured set of machine-readable texts that have been produced in a natural communicative setting", "It refers to a situation where the context of a phrase gives it multiple interpretation", "All of the others"],
      sourceKey: "B",
      topic: "foundations",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Corpus là tập hợp văn bản hoặc dữ liệu ngôn ngữ được tổ chức để nghiên cứu và xử lý, nên B là mô tả phù hợp. Tham số chương trình và hiện tượng đa nghĩa không phải định nghĩa của corpus. Ví dụ đời thường: tập bài đánh giá nhà hàng được lưu để phân tích ý kiến khách hàng là một corpus.",
        en: "A corpus is an organized collection of texts or language data for analysis and processing, matching B. Program parameters and ambiguity do not define a corpus. Everyday example: a saved collection of restaurant reviews for analyzing customer opinions is a corpus."
      },
      optionExplanations: {
        vi: ["Tham số và đối số là khái niệm lập trình, không phải tập hợp văn bản ngôn ngữ như một corpus.", "Đúng: tập văn bản máy đọc được từ giao tiếp tự nhiên có thể tạo thành corpus; ví dụ kho tin tức dùng để nghiên cứu từ vựng.", "Đây mô tả một tình huống diễn giải mơ hồ, không phải một tập dữ liệu.", "Không đúng vì C không phải định nghĩa corpus, nên không phải tất cả lựa chọn còn lại đều đúng; chỉ B phù hợp."],
        en: ["Parameters and arguments are programming concepts, not a collection of linguistic texts such as a corpus.", "Correct: machine-readable texts from natural communication can form a corpus; for example, a news archive used to study vocabulary.", "This describes an ambiguity in interpretation, not a collection of data.", "Incorrect because C does not define a corpus, so not all the other options are correct; only B fits."]
      },
      theory: "index.html#corpus-pipeline",
      references: ["https://www.nltk.org/book/ch02.html"]
    },
    {
      id: 5,
      prompt: "In NLP, The process of removing words like \"and\", \"is\", \"a\", \"an\", \"the\" from a sentence is called as",
      options: ["Stemming", "Lemmatization", "Stop word", "derivation"],
      sourceKey: "C",
      topic: "preprocessing",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "Loại các từ chức năng phổ biến theo một danh sách là stop word removal, được lựa chọn C gọi tắt là Stop word. Stemming và lemmatization biến đổi dạng từ thay vì loại các từ này khỏi câu. Ví dụ đời thường: khi tìm chủ đề của “the cat is sleeping”, một bộ lọc có thể bỏ the và is để giữ từ nội dung.",
        en: "Removing common function words using a list is stop word removal, abbreviated as Stop word in option C. Stemming and lemmatization change word forms rather than remove these words from a sentence. Everyday example: when finding the topic of “the cat is sleeping,” a filter might remove the and is while retaining content words."
      },
      optionExplanations: {
        vi: ["Stemming rút gọn từ về stem, như connected → connect; nó không phải thao tác loại and, is, a khỏi câu.", "Lemmatization đổi dạng từ về lemma theo từ loại và ngữ cảnh, như are → be; nó không xóa các từ chức năng theo danh sách.", "Đây là lựa chọn được nhắm tới: Stop word gọi tên nhóm từ thường bị loại; tên thao tác đầy đủ là stop-word removal.", "Derivation tạo từ mới bằng hình vị, như teach → teacher, chứ không lọc từ nối hoặc mạo từ khỏi câu."],
        en: ["Stemming reduces a word to a stem, as in connected → connect; it does not remove and, is, or a from a sentence.", "Lemmatization maps a form to its lemma using grammatical information, as in are → be; it does not delete listed function words.", "This is the intended choice: stop word names the group commonly removed; the full operation is stop-word removal.", "Derivation forms a new word with morphology, as in teach → teacher, rather than filtering conjunctions or articles from text."]
      },
      theory: "index.html#corpus-pipeline",
      references: ["https://www.nltk.org/book/ch02.html"]
    },
    {
      id: 6,
      prompt: "What is the number of trigrams in a normalized sentence of length n words?",
      options: ["n", "n-1", "n-2", "n-3"],
      sourceKey: "C",
      topic: "probability",
      type: "single",
      answers: [2],
      status: "conditional",
      explanation: {
        vi: "Một cửa sổ gồm ba từ liên tiếp có n-2 vị trí bắt đầu khi n ít nhất bằng 3 và không thêm token biên. Với câu ngắn hơn hoặc có padding, phải điều chỉnh cách đếm; công thức không padding tổng quát là max(n-2, 0). Ví dụ đời thường: câu gồm 5 từ có các nhóm ba từ ở vị trí 1–3, 2–4 và 3–5, tổng cộng 3 trigram.",
        en: "A window of three consecutive words has n-2 starting positions when n is at least 3 and no boundary tokens are added. Shorter sentences or padding change the count; the general unpadded formula is max(n-2, 0). Everyday example: a five-word sentence has triples at positions 1–3, 2–4, and 3–5, for 3 trigrams."
      },
      optionExplanations: {
        vi: ["n đếm số từ chứ không phải số cửa sổ ba từ; với câu 5 từ, đáp án n sẽ cho 5 nhưng chỉ có 3 cửa sổ.", "n-1 là số cặp từ liên tiếp (bigrams) không padding; với 5 từ sẽ có 4 cặp.", "Đúng: mỗi lần trượt cửa sổ ba từ thêm một vị trí cho đến từ cuối, cho n-2; 5 từ tạo 3 trigram.", "n-3 đếm thiếu một vị trí: từ 1 đến n có thể bắt đầu bộ ba ở vị trí 1 đến n-2."],
        en: ["n counts words, not three-word windows; for five words, n gives 5 although there are only 3 windows.", "n-1 counts adjacent pairs (bigrams) without padding; five words yield 4 pairs.", "Correct: a three-word window can start at positions 1 through n-2; five words yield 3 trigrams.", "n-3 misses one start position: a triple can start at every position from 1 through n-2."]
      },
      theory: "index.html#ngram"
    },
    {
      id: 7,
      prompt: "What is FSA (Finite State Automata)?",
      options: ["Finite state automaton is a model of behavior composed of state, transitions and actions.", "This consists of rules which map the two representations to each other. Each rule is described through a finite-state transducer", "It takes raw corpus as input and produces a segmentation of the word forms observed in the text", "None of the others"],
      sourceKey: "A",
      topic: "models",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "FSA mô hình hóa việc đọc chuỗi bằng một tập trạng thái hữu hạn và các chuyển trạng thái, nên A là mô tả phù hợp nhất. Trong bộ nhận dạng hình thức, điều kiện chấp nhận còn được xác định bởi trạng thái đầu và các trạng thái kết thúc. Ví dụ đời thường: máy bán vé có thể chuyển từ “chưa đủ tiền” sang “đủ tiền” khi nhận từng đồng xu.",
        en: "An FSA processes a sequence using finitely many states and transitions, making A the closest description. A formal recognizer also specifies its initial state and accepting states. Everyday example: a ticket machine can move from “not enough credit” to “paid” as it receives coins."
      },
      optionExplanations: {
        vi: ["Đây là mô tả gần đúng nhất: mô hình có trạng thái và chuyển trạng thái hữu hạn; hành động không phải thành phần bắt buộc của mọi FSA.", "Mô tả này nói về finite-state transducer (FST), ánh xạ giữa hai biểu diễn; FSA thông thường nhận diện chuỗi thay vì ánh xạ hai dạng.", "Mô tả này giống một bộ phân đoạn hình thái nhận corpus và tạo phân tích từ, không phải định nghĩa FSA tổng quát.", "Không đúng vì A mô tả phù hợp FSA; việc một số chi tiết A giản lược không làm cho mọi lựa chọn đều sai."],
        en: ["This is the closest description: the model has finitely many states and transitions; actions are not required components of every FSA.", "This describes a finite-state transducer (FST), which maps between representations; an ordinary FSA recognizes strings rather than mapping two forms.", "This sounds like a morphological segmentation system taking a corpus and analyzing word forms, not a general FSA definition.", "Incorrect because A is a suitable description of an FSA; some simplification in A does not make every option wrong."]
      },
      theory: "index.html#regex-automata"
    },
    {
      id: 8,
      prompt: "In NLP, The process of converting a sentence or paragraph into tokens is referred to as Stemming",
      options: ["True", "False"],
      sourceKey: "B",
      topic: "preprocessing",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Chia câu hoặc đoạn văn thành token được gọi là tokenization, nên phát biểu sai. Stemming rút gọn dạng từ về một stem và là bước xử lý khác. Ví dụ đời thường: câu “I walk home” được tách thành I, walk, home; đó là tokenization chứ không phải stemming.",
        en: "Splitting a sentence or paragraph into tokens is tokenization, so the statement is false. Stemming reduces word forms to a stem and is a different operation. Everyday example: splitting “I walk home” into I, walk, and home is tokenization, not stemming."
      },
      optionExplanations: {
        vi: ["True không đúng: tách văn bản thành các token là tokenization; ví dụ “can't” có thể được tách theo quy tắc tokenizer.", "Đúng: phát biểu đánh đồng tokenization với stemming nên là sai; stemming xử lý dạng từ như playing → play."] ,
        en: ["True is incorrect: dividing text into tokens is tokenization; for example, a tokenizer applies its rules to “can't.”", "Correct: the statement confuses tokenization with stemming and is false; stemming changes word forms, as in playing → play."]
      },
      theory: "index.html#corpus-pipeline",
      references: ["https://www.nltk.org/book/ch03.html"]
    },
    {
      id: 9,
      prompt: "What are the approaches of NLP?",
      options: ["Morphological and Lexical Analysis, Syntactic Analysis, Semantic Analysis, Discourse Integration, Pragmatic Analysis", "Symbolic, Statistical, Connectionist and Hybrid", "Machine Learning, Deep Learning & Al", "None of the others"],
      sourceKey: "A",
      topic: "foundations",
      type: "single",
      answers: [1],
      status: "corrected",
      explanation: {
        vi: "Symbolic, statistical, connectionist và hybrid là các hướng tiếp cận xây dựng hệ thống NLP, nên đáp án là B. Phương án A liệt kê các mức phân tích ngôn ngữ, vì vậy khóa A trong nguồn cần được sửa.",
        en: "Symbolic, statistical, connectionist, and hybrid are approaches to building NLP systems, so B is correct. Option A lists levels of linguistic analysis, which makes the source key A incorrect for this question."
      },
      theory: "index.html#nlp-tong-quan",
      references: ["https://www.coli.uni-saarland.de/crocker/Teaching/Connectionist/lecture1_2up.pdf"]
    },
    {
      id: 10,
      prompt: "___ Is The Type Of Morphology That Changes The Word Category And Affects The Meaning.",
      options: ["Inflectional", "Derivational", "Cliticization", "Text-Proofing"],
      sourceKey: "B",
      topic: "morphology",
      type: "single",
      answers: [1],
      status: "conditional",
      explanation: {
        vi: "Phái sinh có thể đổi từ loại và tạo nghĩa từ vựng mới, chẳng hạn happy thành happiness, nên chọn B. Đây là đặc điểm có thể có chứ không phải điều kiện bắt buộc, vì một số phép phái sinh giữ nguyên từ loại.",
        en: "Derivation can change word class and create a new lexical meaning, as in happy to happiness, so B fits. A class change is possible rather than mandatory because some derivations preserve word class."
      },
      theory: "index.html#hinh-thai-mo-rong"
    },
    {
      id: 11,
      prompt: "When we encounter two or more words with the same form and related meanings, we have what is known as ___",
      options: ["Hyponymy", "Polysemy", "Homonyms", "Source"],
      sourceKey: "B",
      topic: "semantics",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Polysemy là hiện tượng một dạng từ có nhiều nghĩa liên quan với nhau, nên B phù hợp. Theo cách phân biệt thông dụng, homonymy chỉ các từ cùng dạng nhưng có nghĩa không liên quan.",
        en: "Polysemy describes a word form with multiple related senses, matching B. In the usual distinction, homonymy involves identical forms with unrelated meanings."
      },
      theory: "index.html#ngu-nghia",
      references: ["https://www.nltk.org/book/ch02.html"]
    },
    {
      id: 12,
      prompt: "P(rolling an even number or a prime number) on a die",
      options: ["5/6", "1/6", "1/3", "2/3"],
      sourceKey: "A",
      topic: "probability",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Với xúc xắc công bằng sáu mặt, tập số chẵn là {2, 4, 6} và tập số nguyên tố là {2, 3, 5}. Hợp hai tập là {2, 3, 4, 5, 6}, nên xác suất bằng 5/6 và chọn A.",
        en: "For a fair six-sided die, the even outcomes are {2, 4, 6} and the prime outcomes are {2, 3, 5}. Their union is {2, 3, 4, 5, 6}, so the probability is 5/6 and A is correct."
      },
      theory: "index.html#xac-suat-dem"
    },
    {
      id: 13,
      prompt: "P(rolling an odd number or a # >4) on a die",
      options: ["5/6", "2/3", "1/6", "1/3"],
      sourceKey: "B",
      topic: "probability",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Với xúc xắc công bằng sáu mặt, các số lẻ là {1, 3, 5} và các số lớn hơn 4 là {5, 6}. Hợp hai tập có bốn kết quả {1, 3, 5, 6}, nên xác suất là 4/6 = 2/3 và chọn B.",
        en: "For a fair six-sided die, the odd outcomes are {1, 3, 5} and the outcomes greater than 4 are {5, 6}. Their union has four outcomes {1, 3, 5, 6}, giving 4/6 = 2/3 and answer B."
      },
      theory: "index.html#xac-suat-dem"
    },
    {
      id: 14,
      prompt: "Syntactic analysis or parsing may be defined as the process of ___ the ___ of symbols in Natural language conforming to the rules of formal grammar.",
      options: ["Analyzing & Strings", "Defining & Groups", "Reducing & Arrays", "Reviewing & Letters"],
      sourceKey: "A",
      topic: "syntax",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Parsing phân tích các chuỗi ký hiệu theo quy tắc ngữ pháp để xác định cấu trúc cú pháp, nên hai chỗ trống là Analyzing và Strings. Các lựa chọn khác không mô tả đúng thao tác phân tích cú pháp.",
        en: "Parsing analyzes strings of symbols under grammar rules to determine their syntactic structure, so Analyzing and Strings fill the blanks. The other pairs do not describe syntactic analysis."
      },
      theory: "index.html#tac-vu-ngon-ngu",
      references: ["https://www.nltk.org/book/ch08.html"]
    },
    {
      id: 15,
      prompt: "The branches of linguistics that focus on the meaning of a language",
      options: ["Semantics & phonology", "Semantics & pragmatics", "Morphology & pragmatics", "Pragmatics & phonology"],
      sourceKey: "B",
      topic: "semantics",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Semantics nghiên cứu nghĩa được mã hóa trong biểu thức ngôn ngữ, còn pragmatics nghiên cứu cách ngữ cảnh và ý định người nói ảnh hưởng đến nghĩa. Vì vậy B nêu đúng hai nhánh tập trung vào nghĩa.",
        en: "Semantics studies meaning encoded in linguistic expressions, while pragmatics studies how context and speaker intentions affect meaning. B therefore identifies the two branches focused on meaning."
      },
      theory: "index.html#mo-ho-ngu-canh"
    },
    {
      id: 16,
      prompt: "This involves analysis of the words in a sentence by following the grammatical structure of the sentence",
      options: ["Tokens", "Lexical Analysis", "Discourse", "Syntax Analysis"],
      sourceKey: "D",
      topic: "syntax",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "Phân tích các từ theo cấu trúc ngữ pháp của câu là phân tích cú pháp, nên chọn D. Phân tích từ vựng và diễn ngôn tập trung vào những đơn vị hoặc quan hệ khác.",
        en: "Analyzing words according to a sentence's grammatical structure is syntax analysis, so D is correct. Lexical analysis and discourse analysis focus on different units or relationships."
      },
      theory: "index.html#tac-vu-ngon-ngu",
      references: ["https://www.nltk.org/book/ch08.html"]
    },
    {
      id: 17,
      prompt: "What Can Be Called As \"The Knowledge Of What Has Been Said Earlier\"",
      options: ["Situational Context", "Background Knowledge", "Co-Textual Context", "Operational Knowledge"],
      sourceKey: "C",
      topic: "discourse",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "Co-text là phần ngôn ngữ xuất hiện xung quanh một biểu thức, bao gồm những điều đã được nói trước đó. Vì vậy C chỉ đúng ngữ cảnh ngôn ngữ, khác với hoàn cảnh giao tiếp hoặc tri thức nền.",
        en: "Co-text is the surrounding linguistic material, including what has already been said. C therefore names the linguistic context rather than the physical situation or background knowledge."
      },
      theory: "index.html#dien-ngon"
    },
    {
      id: 18,
      prompt: "Discrete representation, aka integerized words",
      options: ["pre-cursor to words as vectors", "distributed word representations", "advantages of distributed word representations", "notion of context as meaning"],
      sourceKey: "A",
      topic: "representations",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Gán một số nguyên riêng cho mỗi từ là cách mã hóa rời rạc, được A mô tả như bước tiền thân của biểu diễn vector học được. Bản thân mã số là tùy ý và không biểu diễn độ gần nghĩa giữa các từ.",
        en: "Assigning each word an integer is a discrete encoding, described by A as a precursor to learned vector representations. The IDs themselves are arbitrary and do not encode semantic similarity."
      },
      theory: "index.html#bieu-dien-hoc-may"
    },
    {
      id: 19,
      prompt: "___ ambiguity refers to a situation where the context of a phrase gives it multiple interpretation",
      options: ["Pragmatic", "Anaphoric", "Discourse", "Cataphoric"],
      sourceKey: "A",
      topic: "semantics",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Mơ hồ dụng học xảy ra khi ngữ cảnh hoặc ý định giao tiếp cho phép nhiều cách hiểu một phát ngôn, nên chọn A. Mơ hồ hồi chỉ và khứ chỉ tập trung hẹp hơn vào việc xác định đối tượng được nhắc đến.",
        en: "Pragmatic ambiguity arises when context or communicative intent permits multiple interpretations of an utterance, so A fits. Anaphoric and cataphoric ambiguity concern the narrower issue of identifying a reference."
      },
      theory: "index.html#mo-ho-ngu-canh"
    },
    {
      id: 20,
      prompt: "How to use WordNet to measure semantic relatedness between words:",
      options: ["Measure the shortest path between two words on WordNet", "Count the number of shared parent nodes", "Measure the difference between their depths in WordNet", "Measure the difference between the size of child nodes they have"],
      sourceKey: "A",
      topic: "semantics",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Một cách đo phổ biến dựa trên độ dài đường đi ngắn nhất giữa hai synset trong hệ phân cấp WordNet, nên A là đáp án dự kiến. Cần chọn nghĩa của từ trước, và độ tương tự phân cấp này không bao quát mọi dạng liên hệ ngữ nghĩa.",
        en: "A common measure uses the shortest path between two synsets in WordNet's taxonomy, making A the intended answer. Word senses must be selected first, and taxonomic similarity does not cover every kind of semantic relatedness."
      },
      theory: "index.html#ngu-nghia",
      references: ["https://www.nltk.org/book/ch02.html"]
    },
    {
      id: 21,
      prompt: "Suppose you have the following training data for Naive Bayes: I liked the dish [LABEL = POS] I disliked the dish because it contains sugar [LABEL = NEG] Really tasty dish [LABEL = POS] What is the unsmoothed Maximum Likelihood Estimate (MLE) of P(POS) for this data?",
      options: ["1/2", "1/3", "2/3", "1"],
      sourceKey: "C",
      topic: "probability",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "Ước lượng MLE cho xác suất tiên nghiệm của lớp là số mẫu thuộc lớp đó chia cho tổng số mẫu. Có hai mẫu POS trong ba mẫu, nên P(POS) = 2/3 và chọn C.",
        en: "The MLE of a class prior is the number of examples in that class divided by the total number of examples. Two of the three examples are POS, so P(POS) = 2/3 and C is correct."
      },
      theory: "index.html#naive-bayes"
    },
    {
      id: 22,
      prompt: "Which application use to determine people in context?",
      options: ["Stemming", "Lemmatization", "Stop word removal", "Named entity recognition"],
      sourceKey: "D",
      topic: "applications",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "Named entity recognition nhận diện các đoạn văn bản chỉ thực thể như người, tổ chức và địa điểm, nên chọn D. Nhận diện tên người trong văn bản không tự động xác minh danh tính thực của người đó.",
        en: "Named entity recognition identifies text spans referring to entities such as people, organizations, and places, so D fits. Recognizing a person mention does not automatically verify that person's real identity."
      },
      theory: "index.html#pos-ner",
      references: ["https://www.nltk.org/book/ch07.html"]
    },
    {
      id: 23,
      prompt: "The Area Of Ai That Investigates Methods Of Facilitating Communication Between People And Computers Is:",
      options: ["Natural Language Processing", "Symbolic Processing", "Decision Support", "Robotics"],
      sourceKey: "A",
      topic: "foundations",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Natural Language Processing phát triển các phương pháp để máy tính phân tích và tạo ngôn ngữ của con người, nên chọn A. Những khả năng này hỗ trợ giao tiếp bằng văn bản hoặc lời nói giữa người và máy.",
        en: "Natural Language Processing develops methods for computers to analyze and generate human language, so A is correct. These capabilities support communication between people and computers through text or speech."
      },
      theory: "index.html#nlp-tong-quan"
    },
    {
      id: 24,
      prompt: "___ used for stripping of affixes. It uses a set of rules containing a list of stems and replacement rules.",
      options: ["Two-level morphology model", "Chomsky Model", "Finite State Automata", "Stemmer"],
      sourceKey: "D",
      topic: "morphology",
      type: "single",
      answers: [3],
      status: "conditional",
      explanation: {
        vi: "Stemmer loại bỏ hoặc thay thế phụ tố để rút một dạng từ về stem, nên D phù hợp nhất. Chi tiết dùng danh sách stem và luật thay thế phụ thuộc thuật toán, vì không phải stemmer nào cũng cần từ điển stem.",
        en: "A stemmer removes or rewrites affixes to reduce a word form to a stem, making D the best answer. Stem lists and replacement rules depend on the algorithm because not every stemmer requires a stem dictionary."
      },
      theory: "index.html#hinh-thai",
      references: ["https://www.nltk.org/book/ch03.html"]
    },
    {
      id: 25,
      prompt: "Morphotactics is a model of",
      options: ["Spelling modifications that may occur during affixation", "How and which morphemes can be affixed to a stem", "All affixes in the English language", "N-grams of affixes and stems"],
      sourceKey: "B",
      topic: "morphology",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Morphotactics mô tả các tổ hợp và thứ tự hình vị hợp lệ trong cấu tạo từ, nên chọn B. Biến đổi chính tả khi gắn phụ tố là vấn đề liên quan nhưng khác với ràng buộc kết hợp hình vị.",
        en: "Morphotactics describes permissible combinations and ordering of morphemes within words, so B fits. Spelling changes during affixation are related but distinct from constraints on morpheme combinations."
      },
      theory: "index.html#hinh-thai-mo-rong",
      references: ["https://web.stanford.edu/class/linguist139p/Slides.pdf"]
    },
    {
      id: 26,
      prompt: "Which of the following component of NLP?",
      options: ["Pragmatic analysis", "Entity extraction", "Syntactic analysis", "All of the others"],
      sourceKey: "D",
      topic: "foundations",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "Phân tích dụng học, trích xuất thực thể và phân tích cú pháp đều là thành phần hoặc tác vụ trong NLP. Vì cả A, B và C đều phù hợp nên chọn D.",
        en: "Pragmatic analysis, entity extraction, and syntactic analysis are all NLP components or tasks. Since A, B, and C all apply, D is correct."
      },
      theory: "index.html#tac-vu-ngon-ngu"
    },
    {
      id: 27,
      prompt: "What are the two subfields of Natural Language Processing?",
      options: ["Context and Expectations", "Recognition and Synthesis", "Semantics of Pragmatics", "Generation and Understanding"],
      sourceKey: "D",
      topic: "foundations",
      type: "single",
      answers: [3],
      status: "conditional",
      explanation: {
        vi: "Cách chia tổng quan thường dùng là hiểu ngôn ngữ tự nhiên và sinh ngôn ngữ tự nhiên, tương ứng với D. Đây là cách tổ chức kiến thức ở mức rộng, không phải khẳng định NLP chỉ có đúng hai chuyên ngành độc lập.",
        en: "A common broad division is natural language understanding and natural language generation, matching D. This is a high-level organization of the field rather than a claim that NLP has exactly two independent subfields."
      },
      theory: "index.html#nlp-tong-quan"
    },
    {
      id: 28,
      prompt: "What is the main challenge/s of NLP?",
      options: ["Handling Ambiguity of Sentences", "Handling Tokenization", "Handling POS-Tagging", "All of the mentioned"],
      sourceKey: "D",
      topic: "foundations",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "Mơ hồ câu, xác định ranh giới token và gán từ loại đều có thể khó vì phụ thuộc ngôn ngữ và ngữ cảnh. Vì cả ba vấn đề đều là thách thức NLP nên chọn D.",
        en: "Sentence ambiguity, token boundaries, and part-of-speech tagging can all be difficult because they depend on language and context. All three are NLP challenges, so D is correct."
      },
      theory: "index.html#nlp-tong-quan"
    },
    {
      id: 29,
      prompt: "An example of unstructured data is ___.",
      options: ["age information", "customer reviews", "movie rating score", "gender of customers"],
      sourceKey: "B",
      topic: "foundations",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Nội dung nhận xét tự do của khách hàng là văn bản không có cấu trúc bảng cố định, nên chọn B. Tuổi, điểm đánh giá và giới tính có thể được lưu trực tiếp trong các trường dữ liệu có cấu trúc.",
        en: "Free-text customer reviews do not have a fixed tabular structure, making B the unstructured data example. Age, rating scores, and gender can be stored directly as structured fields."
      },
      theory: "index.html#corpus-pipeline"
    },
    {
      id: 30,
      prompt: "What are the components of Morphological Analyzer acc., to Shrivastava et. al 2005?",
      options: ["The recognition engine, identifying suffixes, and finding a stem within the input word algorithms", "Morpheme lexeme, Set of rules governing the spelling and composition of morphologically complex words & Decision algorithm", "The recognition engine, set of rules & Algorithm", "All of the others"],
      sourceKey: "A",
      topic: "morphology",
      type: "review",
      answers: [],
      status: "incomplete",
      explanation: {
        vi: "Câu hỏi phụ thuộc vào cách phân chia thành phần trong một bài báo cụ thể, nhưng nguồn không cung cấp tên đầy đủ hay nội dung bài đó. Nhiều lựa chọn mô tả các thành phần có thể có của bộ phân tích hình thái, nên chưa đủ căn cứ để chấm duy nhất A.",
        en: "The answer depends on a particular paper's component breakdown, but the source supplies neither its full citation nor its relevant text. Several choices describe plausible morphological analyzer components, so there is insufficient evidence to grade A as uniquely correct."
      },
      note: {
        vi: "Khóa gốc là A; cần đối chiếu đúng bài Shrivastava và cộng sự năm 2005 trước khi chấm điểm.",
        en: "The original key is A; the exact 2005 paper by Shrivastava and colleagues is needed before grading."
      },
      theory: "index.html#hinh-thai-mo-rong"
    },
    {
      id: 31,
      prompt: "Dictionary-based sentiment analysis is a computational approach relies on a pre-defined list (or dictionary) of sentiment-laden words.",
      options: ["probability model.", "a pre-defined list of sentiment-laden words.", "CRF", "HMM"],
      sourceKey: "B",
      topic: "applications",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Phân tích cảm xúc dựa trên từ điển tra các từ mang sắc thái cảm xúc trong một danh sách có sẵn, nên chọn B. Điểm của các từ có thể được tổng hợp cùng quy tắc xử lý ngữ cảnh để đánh giá văn bản.",
        en: "Dictionary-based sentiment analysis looks up sentiment-bearing words in a predefined lexicon, so B is correct. Their scores can be combined with context rules to assess the text."
      },
      theory: "index.html#tac-vu-ngon-ngu"
    },
    {
      id: 32,
      prompt: "two or more words with the same form and related meanings by extension (foot of a person, of a bed, of a mountain); based on similarity",
      options: ["Metonymy", "hyponymy", "polysemy", "hyponym"],
      sourceKey: "C",
      topic: "semantics",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "Các nghĩa của foot trong ví dụ liên hệ với nhau qua sự mở rộng nghĩa, nên đây là polysemy và chọn C. Hyponymy là quan hệ loại con với loại bao quát, không phải nhiều nghĩa liên quan của cùng một dạng từ.",
        en: "The senses of foot in these examples are related through meaning extension, so this is polysemy and C is correct. Hyponymy is a subtype relation rather than multiple related senses of one word form."
      },
      theory: "index.html#ngu-nghia",
      references: ["https://www.nltk.org/book/ch02.html"]
    },
    {
      id: 33,
      prompt: "Who discovered \"Turing Test\"?",
      options: ["Alan Turing", "Venessa Turing", "Leibniz", "Descartes"],
      sourceKey: "A",
      topic: "foundations",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Alan Turing đề xuất trò chơi bắt chước trong bài viết năm 1950, về sau gắn với tên Turing Test. Vì vậy A là đáp án, còn cách nói đề xuất chính xác hơn discovered trong câu hỏi.",
        en: "Alan Turing proposed the imitation game in his 1950 paper, which later became associated with the Turing Test. A is therefore correct, although proposed is more precise than discovered in the question."
      },
      theory: "index.html#nlp-tong-quan"
    },
    {
      id: 34,
      prompt: "What pragmatic ambiguity refers?",
      options: ["It refers to a situation where the context of a phrase gives it multiple interpretation", "It refers to Statistical analysis", "It refers to only Misinterpreted words", "All of the others"],
      sourceKey: "A",
      topic: "semantics",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Mơ hồ dụng học liên quan đến nhiều cách hiểu do ngữ cảnh hoặc ý định của người nói, nên chọn A. Nó không đồng nghĩa với phân tích thống kê hay chỉ riêng sự đa nghĩa của từ.",
        en: "Pragmatic ambiguity concerns multiple interpretations arising from context or speaker intent, so A is correct. It is neither statistical analysis nor merely ambiguity in individual word meanings."
      },
      theory: "index.html#mo-ho-ngu-canh"
    },
    {
      id: 35,
      prompt: "NLP stands for Natural Language Processing.",
      options: ["True", "False"],
      sourceKey: "A",
      topic: "foundations",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Trong lĩnh vực AI và ngôn ngữ học tính toán, NLP là viết tắt của Natural Language Processing. Vì vậy phát biểu đúng và chọn A.",
        en: "In AI and computational linguistics, NLP stands for Natural Language Processing. The statement is therefore true and A is correct."
      },
      theory: "index.html#nlp-tong-quan"
    },
    {
      id: 36,
      prompt: "Which of the following technique is used to remove semantic ambiguity?",
      options: ["Fuzzy Logic", "Shallow Semantic Analysis", "Syntactic analysis", "Word Sense Disambiguation"],
      sourceKey: "D",
      topic: "semantics",
      type: "single",
      answers: [3],
      status: "conditional",
      explanation: {
        vi: "Word Sense Disambiguation chọn nghĩa phù hợp của một từ theo ngữ cảnh, nên D là kỹ thuật trực tiếp nhất trong các lựa chọn. Nó xử lý mơ hồ nghĩa từ chứ không bảo đảm giải quyết mọi loại mơ hồ ngữ nghĩa như phạm vi lượng từ.",
        en: "Word Sense Disambiguation selects a word's appropriate sense in context, making D the most direct technique offered. It addresses word-sense ambiguity rather than guaranteeing resolution of all semantic ambiguity, such as quantifier scope."
      },
      theory: "index.html#ngu-nghia"
    },
    {
      id: 37,
      prompt: "Which of the following is an advantage of normalizing a word? (select 2)",
      options: ["It helps in reducing the randomness in the word", "It increases the false negatives", "It reduces the dimensionality of the input", "All of the others"],
      sourceKey: "AC",
      topic: "preprocessing",
      type: "multiple",
      answers: [0, 2],
      status: "conditional",
      explanation: {
        vi: "Gộp các dạng từ làm giảm biến thể bề mặt theo ý A và có thể giảm số chiều của biểu diễn dựa trên từ vựng theo C. Randomness ở đây là cách nói không chặt chẽ, không bảo đảm giảm entropy trong mọi thiết lập; số chiều embedding cố định cũng không nhất thiết đổi.",
        en: "Merging word forms reduces surface variation in the sense intended by A and can reduce the dimensions of a vocabulary-based representation as in C. Randomness is informal here and does not guarantee lower entropy in every setup; fixed embedding dimensions need not change either."
      },
      note: {
        vi: "Chọn cả A và C; nguồn ghi AC, không phải câu chỉ chọn một đáp án.",
        en: "Select both A and C; the source key AC denotes multiple answers."
      },
      theory: "index.html#hinh-thai",
      references: ["https://www.nltk.org/book/ch03.html"]
    },
    {
      id: 38,
      prompt: "What is outcome thinking?",
      options: ["Knowing what you want rather than what you don't want.", "Know about others", "Know about the society None", "language"],
      sourceKey: "A",
      topic: "other",
      type: "single",
      answers: [0],
      status: "outside",
      explanation: {
        vi: "Trong Neuro-Linguistic Programming, outcome thinking là tập trung vào kết quả mong muốn thay vì điều không muốn, nên A đúng trong phạm vi đó. Khái niệm này không thuộc Natural Language Processing trong AI dù cùng dùng chữ viết tắt NLP.",
        en: "In Neuro-Linguistic Programming, outcome thinking focuses on what one wants rather than what one does not want, so A fits that usage. This concept is outside AI's Natural Language Processing despite sharing the abbreviation NLP."
      },
      note: {
        vi: "Ngoài phạm vi môn xử lý ngôn ngữ tự nhiên; giữ câu gốc để đối chiếu bộ thẻ.",
        en: "Outside the natural language processing syllabus; retained to preserve the original card set."
      },
      theory: "index.html#nlp-tong-quan"
    },
    {
      id: 39,
      prompt: "___ is also known as shallow parsing.",
      options: ["Rooting", "Chunking", "Steaming", "Lemmatization"],
      sourceKey: "B",
      topic: "syntax",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Chunking nhận diện các cụm như cụm danh từ mà không dựng toàn bộ cây cú pháp, nên còn gọi là shallow parsing. Vì vậy chọn B, còn lemmatization xử lý dạng cơ sở của từ.",
        en: "Chunking identifies units such as noun phrases without constructing a complete parse tree, so it is called shallow parsing. B is therefore correct, while lemmatization concerns base word forms."
      },
      theory: "index.html#tac-vu-ngon-ngu",
      references: ["https://www.nltk.org/book/ch07.html"]
    },
    {
      id: 40,
      prompt: "Parts-of-Speech tagging Does not determine ___",
      options: ["part-of-speech for each word dynamically as per meaning of the sentence", "part-of-speech for each word dynamically as per sentence structure", "all part-of-speech for a specific word given as input", "all part-of-speech for a specific stem from input"],
      sourceKey: "D",
      topic: "syntax",
      type: "review",
      answers: [],
      status: "incomplete",
      explanation: {
        vi: "Gán nhãn từ loại thường chọn nhãn phù hợp cho từng token trong ngữ cảnh, thay vì liệt kê mọi từ loại có thể có của một từ hoặc stem. Vì cả C lẫn D đều có thể không phải đầu ra của tác vụ này, câu phủ định chưa có một đáp án duy nhất.",
        en: "POS tagging normally selects a context-appropriate tag for each token rather than listing every possible part of speech for a word or stem. Since both C and D can describe something the task does not output, the negative question lacks a unique answer."
      },
      note: {
        vi: "Nguồn chọn D, nhưng C cũng mô tả việc tra các khả năng trong từ điển; cần làm rõ đề trước khi chấm.",
        en: "The source selects D, but C also describes dictionary-style enumeration; the question needs clarification before grading."
      },
      theory: "index.html#pos-ner"
    },
    {
      id: 41,
      prompt: "The process of converting data to something a computer can understand is referred to as ___",
      options: ["Post processing", "Pre processing", "Pre defined", "Post defined"],
      sourceKey: "B",
      topic: "preprocessing",
      type: "single",
      answers: [1],
      status: "conditional",
      explanation: {
        vi: "Preprocessing chuẩn bị dữ liệu thô thành dạng phù hợp cho các bước phân tích hoặc mô hình tiếp theo, nên B là lựa chọn dự kiến. Cách nói máy tính hiểu chỉ là mô tả đơn giản hóa, vì chuẩn bị dữ liệu có thể gồm nhiều bước mã hóa và biểu diễn khác nhau.",
        en: "Preprocessing prepares raw data for subsequent analysis or modeling, making B the intended choice. Computer understanding is a simplification here because preparation can involve several distinct encoding and representation steps."
      },
      theory: "index.html#corpus-pipeline"
    },
    {
      id: 42,
      prompt: "\"He doesn't know\" is an example of ___ type of deixis",
      options: ["Personal", "Time", "Social", "Space"],
      sourceKey: "A",
      topic: "discourse",
      type: "single",
      answers: [0],
      status: "standard",
      explanation: {
        vi: "Đại từ He biểu thị ngôi thứ ba và việc xác định người được nói đến phụ thuộc ngữ cảnh, nên chọn Personal. Câu không chứa biểu thức chỉ thời gian, không gian hay cấp bậc xã hội làm trọng tâm của ví dụ.",
        en: "The pronoun He marks a third-person referent whose identity depends on context, so Personal is the intended category. The example does not center on a time, place, or social-status expression."
      },
      theory: "index.html#mo-ho-ngu-canh"
    },
    {
      id: 43,
      prompt: "IR (information Retrieval) and IE (Information Extraction) are the two same thing",
      options: ["TRUE", "FALSE"],
      sourceKey: "B",
      topic: "applications",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Information Retrieval tìm các tài liệu hoặc đoạn văn bản phù hợp với nhu cầu thông tin, còn Information Extraction rút ra thông tin có cấu trúc từ nội dung. Hai tác vụ khác nhau nên phát biểu sai và chọn B.",
        en: "Information Retrieval finds documents or passages relevant to an information need, while Information Extraction derives structured information from content. They are distinct tasks, so the statement is false and B is correct."
      },
      theory: "index.html#tac-vu-ngon-ngu",
      references: ["https://www.nltk.org/book/ch07.html"]
    },
    {
      id: 44,
      prompt: "How many trigrams phrases can be generated from the following sentence, after performing stop word removal? Google is one of the most widely used search engine in Vietnam.",
      options: ["2", "3", "4", "5"],
      sourceKey: "A",
      topic: "preprocessing",
      type: "review",
      answers: [],
      status: "incomplete",
      explanation: {
        vi: "Không thể xác định số trigram duy nhất vì đề không cho danh sách stopword, quy tắc tách token và cách xử lý token biên. Sau khi xác định n token còn lại, số trigram liên tiếp không padding là max(n-2, 0), nên không thể mặc định khóa A đúng.",
        en: "A unique trigram count cannot be determined without the stoplist, tokenization rules, and boundary-token convention. Once n retained tokens are fixed, the unpadded count is max(n-2, 0), so source key A cannot be assumed correct."
      },
      note: {
        vi: "Ví dụ bỏ dấu câu và chỉ loại {is, of, the, most, in} sẽ còn Google one widely used search engine Vietnam, tức 7 token và 5 trigram.",
        en: "For example, removing punctuation and only {is, of, the, most, in} leaves Google one widely used search engine Vietnam, giving 7 tokens and 5 trigrams."
      },
      theory: "index.html#xac-suat-dem",
      references: ["https://www.nltk.org/book/ch02.html"]
    },
    {
      id: 45,
      prompt: "What Creates Problems In Machine Translation?",
      options: ["Different Level Of Ambiguities", "Processing Power", "Memory", "Diversity"],
      sourceKey: "A",
      topic: "applications",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Mơ hồ ở mức từ vựng, cú pháp và ngữ nghĩa khiến hệ dịch khó chọn đúng nghĩa và bản dịch, nên A là đáp án ngôn ngữ học dự kiến. Năng lực tính toán, bộ nhớ và sự đa dạng ngôn ngữ cũng có thể gây khó khăn trong hệ thống thực tế, nên câu hỏi cần được hiểu theo phạm vi này.",
        en: "Lexical, syntactic, and semantic ambiguity make it difficult to select the intended meaning and translation, so A is the intended linguistic answer. Computing resources, memory, and language diversity can also cause practical difficulties, so this answer assumes that linguistic focus."
      },
      theory: "index.html#mo-ho-ngu-canh"
    },
    {
      id: 46,
      prompt: "The collection of documents, required for text analysis is known as ___",
      options: ["Dictionary", "Lexicon", "Corpus", "Stemming"],
      sourceKey: "C",
      topic: "foundations",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "Tập hợp tài liệu được dùng để phân tích ngôn ngữ gọi là corpus, nên chọn C. Dictionary và lexicon tập trung vào mục từ, còn stemming là một phép xử lý từ.",
        en: "A collection of documents used for language analysis is a corpus, so C is correct. A dictionary or lexicon organizes lexical entries, while stemming is a word-processing operation."
      },
      theory: "index.html#corpus-pipeline",
      references: ["https://www.nltk.org/book/ch02.html"]
    },
    {
      id: 47,
      prompt: "Which of the following is not a problem when using Maximum Likelihood Estimation to obtain parameters in a language model?",
      options: ["Unreliable estimates where there is little training data", "Out-of-vocabulary terms", "Overfitting", "Smoothing"],
      sourceKey: "D",
      topic: "probability",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "MLE không làm trơn dễ cho ước lượng kém với dữ liệu thưa và xác suất bằng không cho sự kiện chưa thấy. Smoothing là phương pháp giảm vấn đề này chứ không phải bản thân vấn đề, nên chọn D.",
        en: "Unsmoothed MLE can give unreliable sparse-data estimates and zero probability to unseen events. Smoothing helps address these issues rather than being the problem itself, so D is correct."
      },
      theory: "index.html#smoothing"
    },
    {
      id: 48,
      prompt: "___ is an advanced version of FSA (finite state automata) and is used to represent the lexicon computationally.",
      options: ["FST", "FSA", "DAWG", "Stemmer Algorithm"],
      sourceKey: "A",
      topic: "models",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "FST bổ sung ánh xạ đầu vào và đầu ra cho mô hình hữu hạn trạng thái, nên A phù hợp với ý mở rộng FSA để xử lý từ vựng và hình thái. Advanced chỉ là cách diễn đạt giản lược; FSA và DAWG cũng có thể biểu diễn các tập từ mà không thực hiện cùng loại ánh xạ.",
        en: "An FST adds input-output mappings to finite-state machinery, matching A's intended extension for lexical and morphological processing. Advanced is informal wording; FSAs and DAWGs can also represent word sets without performing the same kind of mapping."
      },
      theory: "index.html#regex-automata",
      references: ["https://web.stanford.edu/class/linguist139p/Slides.pdf"]
    },
    {
      id: 49,
      prompt: "Which is not type of Sentiment Analysis?",
      options: ["Emotion Detection", "Aspect based", "Word based", "Bilingual"],
      sourceKey: "D",
      topic: "applications",
      type: "review",
      answers: [],
      status: "incomplete",
      explanation: {
        vi: "Đề không xác định hệ phân loại tác vụ, mức phân tích hay số ngôn ngữ, nên các lựa chọn không nằm trên cùng một tiêu chí. Phân tích cảm xúc song ngữ có tồn tại và word based cũng không phải tên loại thống nhất, vì vậy chưa thể loại duy nhất D.",
        en: "The question does not specify whether it classifies tasks, analysis levels, or language coverage, so the options mix different criteria. Bilingual sentiment analysis exists and word based is not a universally defined category, preventing D from being uniquely excluded."
      },
      note: {
        vi: "Nguồn chọn D; cần biết hệ phân loại của tài liệu giảng dạy trước khi dùng khóa này để chấm.",
        en: "The source selects D; its teaching taxonomy is needed before using that key for grading."
      },
      theory: "index.html#tac-vu-ngon-ngu"
    },
    {
      id: 50,
      prompt: "This type of automata maps between two sets of symbols.",
      options: ["DFA", "Turing Machine", "FST", "NFA"],
      sourceKey: "C",
      topic: "models",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "Finite-state transducer mô hình hóa quan hệ giữa chuỗi ký hiệu đầu vào và chuỗi ký hiệu đầu ra, nên chọn C. DFA và NFA thông thường là bộ chấp nhận chuỗi, không có băng đầu ra như mô tả này.",
        en: "A finite-state transducer models a relation between input and output symbol sequences, so C matches. Ordinary DFAs and NFAs accept strings without the output mapping described here."
      },
      theory: "index.html#regex-automata"
    },
    {
      id: 51,
      prompt: "___ is a phrase whose head is a noun or a pronoun, optionally accompanied by a set of modifiers.",
      options: ["Pronoun Phrase", "Adverb Phrase", "Noun Phrase", "Proposition Phrase"],
      sourceKey: "C",
      topic: "syntax",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "Cụm danh từ có trung tâm là danh từ hoặc đại từ và có thể có thành phần bổ nghĩa, nên chọn C. Ví dụ the old house có house làm trung tâm của cụm.",
        en: "A noun phrase is headed by a noun or pronoun and may contain modifiers, so C is correct. For example, house is the head of the noun phrase the old house."
      },
      theory: "index.html#tac-vu-ngon-ngu",
      references: ["https://www.nltk.org/book/ch08.html"]
    },
    {
      id: 52,
      prompt: "Elements of Semantic analysis",
      options: ["Hyponymy", "Homonymy", "Polysemy", "Hyponymy, Homonymy, Polysemy"],
      sourceKey: "D",
      topic: "semantics",
      type: "single",
      answers: [3],
      status: "standard",
      explanation: {
        vi: "Hyponymy, homonymy và polysemy đều là các quan hệ hoặc hiện tượng nghĩa từ được nghiên cứu trong ngữ nghĩa học. D tổng hợp cả ba lựa chọn đúng nên là đáp án đầy đủ nhất.",
        en: "Hyponymy, homonymy, and polysemy are all lexical meaning relations or phenomena studied in semantics. D combines all three relevant choices and is therefore the most complete answer."
      },
      theory: "index.html#ngu-nghia"
    },
    {
      id: 53,
      prompt: "_______is the type of morphology that changes the word category and affects the meaning.",
      options: ["Inflectional", "Derivational", "Cliticization", "All of the others"],
      sourceKey: "B",
      topic: "morphology",
      type: "single",
      answers: [1],
      status: "conditional",
      explanation: {
        vi: "Phái sinh tạo nghĩa từ vựng mới và có thể đổi từ loại, chẳng hạn teach thành teacher, nên chọn B. Không phải phép phái sinh nào cũng đổi từ loại, nên câu mô tả một khả năng tiêu biểu thay vì quy tắc tuyệt đối.",
        en: "Derivation creates a new lexical meaning and can change word class, as in teach to teacher, so B fits. Not every derivation changes word class, so the question describes a typical possibility rather than an absolute rule."
      },
      theory: "index.html#hinh-thai-mo-rong"
    },
    {
      id: 54,
      prompt: "What are the input and output of an NLP system?",
      options: ["Speech and noise", "Speech and Written Text", "Noise and Written Text", "Noise and value"],
      sourceKey: "B",
      topic: "foundations",
      type: "single",
      answers: [1],
      status: "conditional",
      explanation: {
        vi: "Lời nói và văn bản viết là hai dạng ngôn ngữ tự nhiên phổ biến mà hệ NLP có thể tiếp nhận hoặc tạo ra, nên B phù hợp nhất. Đây không phải cặp đầu vào và đầu ra bắt buộc cho mọi hệ thống, vì nhiều tác vụ trả về nhãn, cấu trúc hoặc điểm số.",
        en: "Speech and written text are common natural-language forms that NLP systems can process or generate, making B the best choice. They are not a mandatory input-output pair for every system because many tasks return labels, structures, or scores."
      },
      theory: "index.html#nlp-tong-quan"
    },
    {
      id: 55,
      prompt: "Which of the following statement is (are) true for Word2Vec model?",
      options: ["The architecture of word2vec consists of only two layers - continuous bag of words and skip-gram model", "Continuous bag of word (CBOW) is a Recurrent Neural Network model", "Both CBOW and Skip-gram are shallow neural network models", "All of the others"],
      sourceKey: "C",
      topic: "representations",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "CBOW và Skip-gram là hai kiến trúc mạng nông dùng để học vector từ, nên C đúng. Chúng là hai lựa chọn mô hình chứ không phải hai lớp của cùng một mạng, và CBOW không phải mạng hồi quy RNN.",
        en: "CBOW and Skip-gram are shallow neural architectures for learning word vectors, so C is correct. They are alternative models rather than two layers of one network, and CBOW is not a recurrent neural network."
      },
      theory: "index.html#vector"
    },
    {
      id: 56,
      prompt: "Software designed for taking input data(text) and give structural representation of the input after checking the correct syntax or grammar is",
      options: ["Compiler", "Parser", "Painter", "Easydraw"],
      sourceKey: "A",
      topic: "syntax",
      type: "single",
      answers: [1],
      status: "corrected",
      explanation: {
        vi: "Parser phân tích đầu vào theo ngữ pháp và tạo biểu diễn cấu trúc như cây cú pháp, nên đáp án là B. Compiler thường bao gồm bước parsing nhưng còn thực hiện các bước biên dịch khác, vì vậy khóa A trong nguồn cần được sửa.",
        en: "A parser analyzes input under a grammar and produces a structural representation such as a parse tree, so B is correct. A compiler commonly includes parsing along with other compilation stages, so the source key A needs correction."
      },
      theory: "index.html#tac-vu-ngon-ngu",
      references: ["https://www.nltk.org/book/ch08.html"]
    },
    {
      id: 57,
      prompt: "OCR (Optical Character Recognition) uses NLP.",
      options: ["TRUE", "FALSE"],
      sourceKey: "A",
      topic: "applications",
      type: "review",
      answers: [],
      status: "incomplete",
      explanation: {
        vi: "Một số hệ OCR dùng mô hình ngôn ngữ hoặc xử lý văn bản để cải thiện nhận dạng, nhưng nhận dạng ký tự cũng có thể chủ yếu dựa trên thị giác. Đề không chỉ rõ kiến trúc hay muốn hỏi khả năng sử dụng NLP, nên không thể chấm phát biểu này như một mệnh đề đúng với mọi hệ OCR.",
        en: "Some OCR systems use language models or text processing to improve recognition, while character recognition can also rely mainly on visual methods. Without a specified architecture or an explicit can-use interpretation, the statement cannot be graded as universally true of OCR."
      },
      note: {
        vi: "Nguồn chọn A; cần phân biệt OCR có thể dùng NLP với khẳng định mọi OCR đều dùng NLP.",
        en: "The source selects A; distinguish OCR can use NLP from the claim that every OCR system does so."
      },
      theory: "index.html#tac-vu-ngon-ngu"
    },
    {
      id: 58,
      prompt: "Given a sequence of observations and a HMM model, which of the following fundamental problems of HMM finds the most likely sequence of states that produced the observations in an efficient way?",
      options: ["Evaluation problem", "Likelihood estimation problem", "Decoding problem", "Learning problem"],
      sourceKey: "C",
      topic: "models",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "Bài toán decoding tìm chuỗi trạng thái ẩn có xác suất cao nhất khi đã biết chuỗi quan sát và tham số HMM, nên chọn C. Thuật toán Viterbi giải bài toán này bằng quy hoạch động thay vì liệt kê mọi chuỗi trạng thái.",
        en: "Decoding finds the most probable hidden-state sequence given the observations and HMM parameters, so C is correct. The Viterbi algorithm solves it efficiently using dynamic programming instead of enumerating all state sequences."
      },
      theory: "index.html#hmm"
    },
    {
      id: 59,
      prompt: "Which of the following smoothing techniques assigns too much probability to unseen events?",
      options: ["Add-1 smoothing", "Add-k smoothing", "Witten-Bell smoothing", "Good-Turing smoothing"],
      sourceKey: "A",
      topic: "probability",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Add-1 cộng một vào mọi số đếm và thường phân bổ quá nhiều khối xác suất cho các n-gram chưa thấy khi từ vựng lớn, nên A là đáp án điển hình. Đây là nhận xét thường gặp với dữ liệu thưa, không phải định lý đúng cho mọi bộ dữ liệu hoặc mọi giá trị k trong add-k.",
        en: "Add-1 adds one to every count and often allocates excessive probability mass to unseen n-grams with a large vocabulary, making A the standard answer. This is a common sparse-data observation rather than a theorem for every dataset or every add-k setting."
      },
      theory: "index.html#smoothing",
      references: ["https://web.stanford.edu/~jurafsky/slp3/"]
    },
    {
      id: 60,
      prompt: "_ concerns how the immediately preceding sentences affect the interpretation of the next sentence",
      options: ["Pragmatics", "Syntax", "Discourse", "Semantics"],
      sourceKey: "C",
      topic: "discourse",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "Phân tích diễn ngôn nghiên cứu quan hệ giữa các câu và cách văn bản trước đó định hướng việc hiểu câu tiếp theo. Vì câu hỏi nhấn mạnh ngữ cảnh liên câu nên chọn C.",
        en: "Discourse analysis studies relationships across sentences and how preceding text guides interpretation of the next sentence. The question emphasizes this cross-sentence context, so C is correct."
      },
      theory: "index.html#dien-ngon"
    },
    {
      id: 61,
      prompt: "Where the additional variables does are added in HMM?",
      options: ["Temporal model", "Reality model", "Probability model", "In all three models, temporal, reality and probability model"],
      sourceKey: "A",
      topic: "models",
      type: "review",
      answers: [],
      status: "incomplete",
      explanation: {
        vi: "HMM mô hình hóa chuỗi theo thời gian bằng trạng thái ẩn và quan sát, nhưng đề không nói additional variables là biến nào hay được thêm vào mô hình gì. Câu chữ bị lỗi và các tên mô hình chưa được định nghĩa, nên không đủ căn cứ chọn duy nhất A.",
        en: "An HMM represents sequences over time using hidden states and observations, but the question never identifies the additional variables or the model being extended. The garbled wording and undefined model names provide insufficient evidence for a unique answer A."
      },
      note: {
        vi: "Giữ khóa gốc A để đối chiếu; cần khôi phục phát biểu gốc trước khi chấm điểm.",
        en: "Original key A is preserved for comparison; the intended question must be recovered before grading."
      },
      theory: "index.html#hmm"
    },
    {
      id: 62,
      prompt: "Given a sentence or larger chunk of text, determine which words (\"mentions\") refer to the same objects ('entities\")",
      options: ["Anaphora Resolution", "Coreference Resolution", "Noun Resolution", "Pronoun Resolution"],
      sourceKey: "B",
      topic: "discourse",
      type: "single",
      answers: [1],
      status: "standard",
      explanation: {
        vi: "Coreference Resolution nhóm các biểu thức cùng chỉ một thực thể trong văn bản, nên chọn B. Tác vụ này bao gồm nhiều kiểu mention và rộng hơn việc chỉ giải quyết đại từ.",
        en: "Coreference Resolution groups mentions that refer to the same entity in a text, so B is correct. It covers several mention types and is broader than resolving pronouns alone."
      },
      theory: "index.html#dien-ngon"
    },
    {
      id: 63,
      prompt: "Which of the following is used to mapping sentence plan into sentence structure?",
      options: ["Text planning", "Sentence planning", "Text Realization", "All of the others"],
      sourceKey: "C",
      topic: "applications",
      type: "single",
      answers: [2],
      status: "standard",
      explanation: {
        vi: "Realization chuyển một kế hoạch diễn đạt thành cấu trúc và câu chữ cụ thể theo ngữ pháp, nên chọn C. Text planning và sentence planning quyết định nội dung hoặc cách tổ chức trước giai đoạn hiện thực hóa đó.",
        en: "Realization converts a sentence plan into concrete grammatical structure and wording, so C is correct. Text planning and sentence planning make content or organization decisions before that realization stage."
      },
      theory: "index.html#tac-vu-ngon-ngu"
    },
    {
      id: 64,
      prompt: "Lexicon, orthographic rules and spelling variations are the components of____",
      options: ["FST", "FSA", "Two-level morphology", "Stemmer Algorithm"],
      sourceKey: "A",
      topic: "morphology",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "A có thể được hiểu là một bộ phân tích hình thái dùng FST để kết hợp từ vựng với các ánh xạ chính tả giữa dạng từ vựng và dạng bề mặt. Đây không phải định nghĩa cấu phần của mọi FST và cũng không loại trừ mô hình hình thái hai mức ở C, nên khóa nguồn chỉ được giữ theo cách hiểu đó.",
        en: "A is defensible when interpreted as an FST-based morphological analyzer combining lexical information with spelling mappings between lexical and surface forms. These are not universal components of every FST and do not exclude two-level morphology in C, so the source key is retained under that interpretation."
      },
      theory: "index.html#hinh-thai-mo-rong",
      references: ["https://web.stanford.edu/class/linguist139p/Slides.pdf"]
    },
    {
      id: 65,
      prompt: "Speech Segmentation is a subtask of Speech Recognition.",
      options: ["TRUE", "FALSE"],
      sourceKey: "A",
      topic: "applications",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Phân đoạn luồng lời nói thành các đơn vị hoặc khoảng phù hợp có thể là tác vụ con phục vụ nhận dạng tiếng nói, nên A đúng theo cách chia tác vụ này. Một số hệ hiện đại học căn chỉnh hoặc ranh giới một cách ngầm định nên không nhất thiết có một mô-đun phân đoạn riêng.",
        en: "Dividing a speech stream into useful units or intervals can be a subtask of speech recognition, making A correct under that task breakdown. Some modern systems learn alignments or boundaries implicitly and do not require a separate segmentation module."
      },
      theory: "index.html#tac-vu-ngon-ngu"
    }
  ]
});
