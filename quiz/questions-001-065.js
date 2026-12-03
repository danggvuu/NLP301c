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
        vi: "Symbolic, statistical, connectionist và hybrid là các hướng tiếp cận xây dựng hệ thống NLP, nên đáp án là B. Phương án A liệt kê các mức phân tích ngôn ngữ, vì vậy khóa A trong nguồn cần được sửa. Ví dụ đời thường: bàn phím điện thoại có thể dùng mô hình thống kê để gợi ý từ tiếp theo trong tin nhắn.",
        en: "Symbolic, statistical, connectionist, and hybrid are approaches to building NLP systems, so B is correct. Option A lists levels of linguistic analysis, which makes the source key A incorrect for this question. Everyday example: a phone keyboard can use a statistical model to suggest the next word in a text message."
      },
      optionExplanations: {
        vi: ["A liệt kê các công đoạn phân tích ngôn ngữ như hình thái, cú pháp và ngữ nghĩa, không phải các hướng xây dựng hệ NLP.", "Đúng: symbolic, statistical, connectionist và hybrid là các nhóm hướng tiếp cận hệ thống NLP.", "Học máy và học sâu là các kỹ thuật hoặc lĩnh vực quan trọng, nhưng không phải bộ phân loại bốn hướng mà câu hỏi nhắm tới; ‘Al’ có thể là lỗi gõ của AI.", "Không đúng vì B nêu trực tiếp các hướng tiếp cận; A và C cũng có nội dung liên quan nhưng không khớp cách phân loại dự kiến."],
        en: ["A lists language-analysis stages such as morphology, syntax, and semantics, not approaches to building NLP systems.", "Correct: symbolic, statistical, connectionist, and hybrid are categories of NLP system approaches.", "Machine learning and deep learning are important techniques or fields, but not the four-way approach classification intended here; ‘Al’ may be a typo for AI.", "Incorrect because B directly names the approaches; A and C are related but do not match the intended classification."]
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
        vi: "Phái sinh có thể đổi từ loại và tạo nghĩa từ vựng mới, chẳng hạn happy thành happiness, nên chọn B. Đây là đặc điểm có thể có chứ không phải điều kiện bắt buộc, vì một số phép phái sinh giữ nguyên từ loại. Ví dụ đời thường: thêm -ness vào happy tạo danh từ happiness để nói về cảm giác vui vẻ.",
        en: "Derivation can change word class and create a new lexical meaning, as in happy to happiness, so B fits. A class change is possible rather than mandatory because some derivations preserve word class. Everyday example: adding -ness to happy forms the noun happiness for talking about a feeling of joy."
      },
      optionExplanations: {
        vi: ["Inflectional morphology thường biểu thị ngữ pháp như số nhiều trong cat → cats, không nhất thiết đổi từ loại hay tạo nghĩa từ vựng mới.", "Đúng nhất: phái sinh tạo từ hoặc nghĩa từ vựng mới và đôi khi đổi từ loại, như happy (tính từ) → happiness (danh từ).", "Cliticization gắn một clitic phụ thuộc vào từ lân cận; đó không phải tên cho quá trình phái sinh đổi từ loại được mô tả.", "Không đúng vì inflection và cliticization không khớp mô tả, còn text-proofing không phải loại hình thái; do đó không phải tất cả lựa chọn đều đúng."],
        en: ["Inflectional morphology typically marks grammar, as in cat → cats, without necessarily changing word class or creating a new lexical meaning.", "Best fit: derivation forms a new lexical item or meaning and can change word class, as in the adjective happy → the noun happiness.", "Cliticization attaches a dependent clitic to a neighboring word; it is not the name for the derivational process described.", "Incorrect because inflection and cliticization do not fit, and text-proofing is not a morphology type; therefore not all the other choices apply."]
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
        vi: "Polysemy là hiện tượng một dạng từ có nhiều nghĩa liên quan với nhau, nên B phù hợp. Theo cách phân biệt thông dụng, homonymy chỉ các từ cùng dạng nhưng có nghĩa không liên quan. Ví dụ đời thường: mắt của người và mắt lưới cùng dùng từ mắt vì các nghĩa có liên hệ về hình dạng hoặc chức năng.",
        en: "Polysemy describes a word form with multiple related senses, matching B. In the usual distinction, homonymy involves identical forms with unrelated meanings. Everyday example: the eye of a person and the eye of a net use related senses of eye based on shape or function."
      },
      optionExplanations: {
        vi: ["Hyponymy là quan hệ bao-hàm loại, như táo là một loại quả, chứ không phải nhiều nghĩa liên quan của cùng một từ.", "Đúng: polysemy là nhiều nghĩa có liên hệ của một dạng từ, như mắt người và mắt lưới.", "Homonyms thường có cùng dạng nhưng nghĩa không liên quan, chẳng hạn bank là bờ sông và bank là ngân hàng theo phân biệt thông dụng.", "Source nghĩa là nguồn hoặc xuất xứ, không phải thuật ngữ chỉ quan hệ giữa các nghĩa của từ."],
        en: ["Hyponymy is a category relation, as apple is a kind of fruit, not multiple related senses of one word.", "Correct: polysemy is a set of related senses for one word form, such as a person's eye and the eye of a net.", "Homonyms usually share a form but have unrelated meanings, such as bank by a river and a financial bank in the usual distinction.", "Source means an origin or provider, not a term for a relationship among word senses."]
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
        vi: "Với xúc xắc công bằng sáu mặt, tập số chẵn là {2, 4, 6} và tập số nguyên tố là {2, 3, 5}. Hợp hai tập là {2, 3, 4, 5, 6}, nên xác suất bằng 5/6 và chọn A. Ví dụ đời thường: trong sáu kết quả có thể có khi tung xúc xắc, chỉ số 1 không thỏa điều kiện.",
        en: "For a fair six-sided die, the even outcomes are {2, 4, 6} and the prime outcomes are {2, 3, 5}. Their union is {2, 3, 4, 5, 6}, so the probability is 5/6 and A is correct. Everyday example: among the six possible results of a die roll, only 1 fails both conditions."
      },
      optionExplanations: {
        vi: ["Đúng: năm mặt 2, 3, 4, 5, 6 thỏa ít nhất một điều kiện, nên xác suất là 5/6.", "1/6 là xác suất giao hai điều kiện: chỉ mặt 2 vừa chẵn vừa nguyên tố; câu hỏi dùng ‘or’ nên cần hợp.", "1/3 chỉ đếm hai kết quả, trong khi các kết quả thỏa ‘chẵn hoặc nguyên tố’ là năm mặt.", "2/3 tương ứng bốn kết quả; cách đếm này bỏ sót một trong các mặt 2, 3, 4, 5, 6."],
        en: ["Correct: five faces, 2, 3, 4, 5, and 6, satisfy at least one condition, so the probability is 5/6.", "1/6 is the intersection: only 2 is both even and prime; the question asks for the union using ‘or.’", "1/3 counts only two outcomes, while five faces satisfy ‘even or prime.’", "2/3 corresponds to four outcomes and misses one of the qualifying faces 2, 3, 4, 5, and 6."]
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
        vi: "Với xúc xắc công bằng sáu mặt, các số lẻ là {1, 3, 5} và các số lớn hơn 4 là {5, 6}. Hợp hai tập có bốn kết quả {1, 3, 5, 6}, nên xác suất là 4/6 = 2/3 và chọn B. Ví dụ đời thường: khi tung xúc xắc, các mặt thỏa ít nhất một điều kiện là 1, 3, 5 và 6.",
        en: "For a fair six-sided die, the odd outcomes are {1, 3, 5} and the outcomes greater than 4 are {5, 6}. Their union has four outcomes {1, 3, 5, 6}, giving 4/6 = 2/3 and answer B. Everyday example: a die roll qualifies if it shows 1, 3, 5, or 6."
      },
      optionExplanations: {
        vi: ["5/6 đếm năm mặt, nhưng chỉ 1, 3, 5 và 6 là số lẻ hoặc lớn hơn 4.", "Đúng: có bốn kết quả thuận lợi trong sáu mặt, nên xác suất là 4/6 = 2/3.", "1/6 chỉ đếm một kết quả, trong khi có bốn mặt thỏa ít nhất một điều kiện.", "1/3 tương đương hai mặt; con số này bỏ sót hai trong bốn kết quả thuận lợi."],
        en: ["5/6 counts five faces, but only 1, 3, 5, and 6 are odd or greater than 4.", "Correct: four of the six faces qualify, giving 4/6 = 2/3.", "1/6 counts only one outcome, although four faces satisfy at least one condition.", "1/3 corresponds to two faces and omits two of the four qualifying outcomes."]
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
        vi: "Parsing phân tích các chuỗi ký hiệu theo quy tắc ngữ pháp để xác định cấu trúc cú pháp, nên hai chỗ trống là Analyzing và Strings. Các lựa chọn khác không mô tả đúng thao tác phân tích cú pháp. Ví dụ đời thường: parser có thể phân tích “Mèo ngủ” thành chủ ngữ “Mèo” và vị ngữ “ngủ”.",
        en: "Parsing analyzes strings of symbols under grammar rules to determine their syntactic structure, so Analyzing and Strings fill the blanks. The other pairs do not describe syntactic analysis. Everyday example: a parser can analyze “Cats sleep” as a subject, “Cats,” and a predicate, “sleep.”"
      },
      optionExplanations: {
        vi: ["Đúng: parsing phân tích chuỗi ký hiệu theo ngữ pháp; ‘Analyzing & Strings’ khớp với định nghĩa câu hỏi.", "Defining & Groups nói về định nghĩa các nhóm, không nêu việc phân tích chuỗi theo quy tắc cú pháp.", "Reducing & Arrays gợi ý xử lý cấu trúc dữ liệu, không phải phân tích cú pháp ngôn ngữ tự nhiên.", "Reviewing & Letters không mô tả thao tác xác định cấu trúc câu bằng ngữ pháp."],
        en: ["Correct: parsing analyzes strings of symbols under grammar rules; ‘Analyzing & Strings’ fits the definition.", "Defining & Groups describes defining groups, not analyzing a string under syntactic rules.", "Reducing & Arrays suggests data-structure processing, not parsing natural-language syntax.", "Reviewing & Letters does not describe determining sentence structure with a grammar."]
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
        vi: "Semantics nghiên cứu nghĩa được mã hóa trong biểu thức ngôn ngữ, còn pragmatics nghiên cứu cách ngữ cảnh và ý định người nói ảnh hưởng đến nghĩa. Vì vậy B nêu đúng hai nhánh tập trung vào nghĩa. Ví dụ đời thường: semantics giúp hiểu “trời mưa”, còn pragmatics giúp hiểu lời nhắc ấy có thể hàm ý mang ô.",
        en: "Semantics studies meaning encoded in linguistic expressions, while pragmatics studies how context and speaker intentions affect meaning. B therefore identifies the two branches focused on meaning. Everyday example: semantics gives the meaning of “It is raining,” while pragmatics can reveal that the remark is a hint to bring an umbrella."
      },
      optionExplanations: {
        vi: ["Phonology nghiên cứu hệ thống âm thanh, không phải một trong hai nhánh tập trung chính vào nghĩa như semantics và pragmatics.", "Đúng: semantics và pragmatics cùng nghiên cứu nghĩa, lần lượt xét nghĩa biểu đạt và nghĩa trong ngữ cảnh.", "Morphology nghiên cứu cấu tạo từ, nên cặp này không gồm hai nhánh trọng tâm về nghĩa.", "Phonology nghiên cứu âm thanh; chỉ pragmatics trong cặp này tập trung vào nghĩa và cách hiểu theo ngữ cảnh."],
        en: ["Phonology studies sound systems, not one of the two main meaning-focused fields paired with semantics here.", "Correct: semantics and pragmatics both study meaning, focusing respectively on encoded meaning and contextual interpretation.", "Morphology studies word structure, so this pair does not contain the two fields focused on meaning.", "Phonology studies sounds; only pragmatics in this pair concerns meaning and contextual interpretation."]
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
        vi: "Phân tích các từ theo cấu trúc ngữ pháp của câu là phân tích cú pháp, nên chọn D. Phân tích từ vựng và diễn ngôn tập trung vào những đơn vị hoặc quan hệ khác. Ví dụ đời thường: trong “Bạn gửi gói hàng”, phân tích cú pháp nhận ra ai gửi và vật gì được gửi.",
        en: "Analyzing words according to a sentence's grammatical structure is syntax analysis, so D is correct. Lexical analysis and discourse analysis focus on different units or relationships. Everyday example: in “You sent the parcel,” syntax analysis identifies who sent what."
      },
      optionExplanations: {
        vi: ["Tokens là các đơn vị sau khi tách văn bản, chẳng hạn “gửi” là một token; đó không phải tên của phân tích cấu trúc ngữ pháp.", "Lexical Analysis tập trung vào từ và thuộc tính từ vựng, không mô tả trực tiếp cấu trúc ngữ pháp toàn câu.", "Discourse nghiên cứu quan hệ giữa các câu và ngữ cảnh rộng hơn, thay vì cấu trúc ngữ pháp bên trong một câu.", "Đúng: Syntax Analysis phân tích cách các từ kết hợp theo ngữ pháp của câu."],
        en: ["Tokens are units produced by text segmentation, such as “sent”; that is not the name for analyzing grammatical structure.", "Lexical analysis focuses on words and lexical properties rather than directly describing a sentence's grammatical structure.", "Discourse analysis studies relations among sentences and broader context, not the grammar within one sentence.", "Correct: syntax analysis examines how words combine according to sentence grammar."]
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
        vi: "Co-text là phần ngôn ngữ xuất hiện xung quanh một biểu thức, bao gồm những điều đã được nói trước đó. Vì vậy C chỉ đúng ngữ cảnh ngôn ngữ, khác với hoàn cảnh giao tiếp hoặc tri thức nền. Ví dụ đời thường: sau câu “Tôi mua một quả táo”, từ “nó” trong câu kế tiếp có thể được hiểu nhờ câu vừa nói.",
        en: "Co-text is the surrounding linguistic material, including what has already been said. C therefore names the linguistic context rather than the physical situation or background knowledge. Everyday example: after “I bought an apple,” the word “it” in the next sentence can be understood from what was just said."
      },
      optionExplanations: {
        vi: ["Situational Context là hoàn cảnh bên ngoài như nơi chốn và người đang hiện diện, không riêng phần lời đã nói trước đó.", "Background Knowledge là tri thức có sẵn về thế giới; nó khác với các câu chữ cụ thể đứng trước trong hội thoại.", "Đúng: Co-Textual Context là ngữ cảnh được tạo bởi văn bản hoặc lời nói lân cận, gồm nội dung đã nói trước.", "Operational Knowledge không phải thuật ngữ chuẩn ở đây cho ngữ cảnh ngôn ngữ trước đó."],
        en: ["Situational context is the external setting, such as the place and people present, not specifically the earlier words.", "Background knowledge is prior knowledge about the world, distinct from the particular words already spoken.", "Correct: co-textual context is supplied by nearby text or speech, including what was said earlier.", "Operational knowledge is not the standard term here for the preceding linguistic context."]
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
        vi: "Gán một số nguyên riêng cho mỗi từ là cách mã hóa rời rạc, được A mô tả như bước tiền thân của biểu diễn vector học được. Bản thân mã số là tùy ý và không biểu diễn độ gần nghĩa giữa các từ. Ví dụ đời thường: từ “trà” có thể mang ID 17 và “cà phê” ID 42, nhưng hai số đó không cho biết hai từ gần nghĩa.",
        en: "Assigning each word an integer is a discrete encoding, described by A as a precursor to learned vector representations. The IDs themselves are arbitrary and do not encode semantic similarity. Everyday example: “tea” might have ID 17 and “coffee” ID 42, but those numbers do not say how related the words are."
      },
      optionExplanations: {
        vi: ["Đúng theo cách gọi trong câu hỏi: mã hóa mỗi từ bằng một ID nguyên là bước đơn giản trước khi học vector từ.", "Đây là biểu diễn phân tán đã học, thường là vector nhiều chiều; nó khác với một ID rời rạc đơn lẻ.", "Đây nói về lợi ích của biểu diễn phân tán, không phải tên của cách biểu diễn các từ bằng số nguyên.", "Đây là quan niệm dùng ngữ cảnh để giải thích nghĩa, không phải dạng mã hóa từ thành ID nguyên."],
        en: ["Correct in the terminology intended: assigning each word an integer ID is a simple precursor to learned word vectors.", "This describes learned distributed representations, often multidimensional vectors, rather than a single discrete ID.", "This names benefits of distributed representations, not the integer-ID representation itself.", "This is the idea of interpreting meaning through context, not a method for encoding each word as an integer ID."]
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
        vi: "Mơ hồ dụng học xảy ra khi ngữ cảnh hoặc ý định giao tiếp cho phép nhiều cách hiểu một phát ngôn, nên chọn A. Mơ hồ hồi chỉ và khứ chỉ tập trung hẹp hơn vào việc xác định đối tượng được nhắc đến. Ví dụ đời thường: câu “Ở đây hơi lạnh” có thể chỉ là nhận xét hoặc lời nhờ đóng cửa sổ, tùy tình huống.",
        en: "Pragmatic ambiguity arises when context or communicative intent permits multiple interpretations of an utterance, so A fits. Anaphoric and cataphoric ambiguity concern the narrower issue of identifying a reference. Everyday example: “It is a bit cold in here” may be an observation or an indirect request to close a window, depending on the situation."
      },
      optionExplanations: {
        vi: ["Đúng: Pragmatic ambiguity nảy sinh khi ngữ cảnh của cụm từ hoặc phát ngôn cho phép nhiều cách diễn giải.", "Anaphoric ambiguity liên quan đến biểu thức hồi chỉ cần tìm đối tượng đã nhắc trước đó, không bao quát mọi mơ hồ do ngữ cảnh.", "Discourse ambiguity có thể liên quan diễn ngôn rộng hơn, nhưng lựa chọn này không phải nhãn trực tiếp nhất theo mô tả của câu.", "Không đúng vì B và D không phải các dạng được mô tả trực tiếp ở đây; A là cách khớp rõ nhất."],
        en: ["Correct: pragmatic ambiguity arises when context for a phrase or utterance permits multiple interpretations.", "Anaphoric ambiguity concerns an anaphor whose referent was mentioned earlier, a narrower issue than all context-based ambiguity.", "Discourse ambiguity can concern broader discourse structure, but it is not the most direct label for the description given.", "Incorrect because B and D are not directly described here; A is the clearest fit."]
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
        vi: "Một cách đo phổ biến dựa trên độ dài đường đi ngắn nhất giữa hai synset trong hệ phân cấp WordNet, nên A là đáp án dự kiến. Cần chọn nghĩa của từ trước, và độ tương tự phân cấp này không bao quát mọi dạng liên hệ ngữ nghĩa. Ví dụ đời thường: khoảng cách giữa synset của “chó” và “mèo” có thể so sánh quan hệ trong cây phân loại sinh vật.",
        en: "A common measure uses the shortest path between two synsets in WordNet's taxonomy, making A the intended answer. Word senses must be selected first, and taxonomic similarity does not cover every kind of semantic relatedness. Everyday example: the path between the dog and cat synsets can compare their relationship in a taxonomy of living things."
      },
      optionExplanations: {
        vi: ["Đúng theo phép đo đường đi: cần chọn synset tương ứng với từng nghĩa rồi đếm cạnh trên đường ngắn nhất giữa chúng.", "Đếm tổ tiên chung có thể là một tín hiệu phân cấp, nhưng không phải định nghĩa phép đo đường đi ngắn nhất được hỏi.", "Chênh lệch độ sâu một mình không đo đầy đủ khoảng cách giữa hai nút; các synset cùng độ sâu vẫn có thể xa nhau.", "Số nút con mô tả cấu trúc phân nhánh cục bộ, không phải khoảng cách ngắn nhất giữa hai nghĩa."],
        en: ["Correct for a path-based measure: select the synset for each sense, then count edges on the shortest path between them.", "Counting shared ancestors can provide a hierarchical signal, but it is not the shortest-path measure asked for.", "Depth difference alone does not measure the full distance between nodes; two synsets at the same depth may still be far apart.", "The number of child nodes describes local branching, not the shortest distance between two senses."]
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
        vi: "Ước lượng MLE cho xác suất tiên nghiệm của lớp là số mẫu thuộc lớp đó chia cho tổng số mẫu. Có hai mẫu POS trong ba mẫu, nên P(POS) = 2/3 và chọn C. Ví dụ đời thường: nếu 2 trong 3 nhận xét món ăn được gắn nhãn tích cực, tỷ lệ MLE của lớp tích cực là 2/3.",
        en: "The MLE of a class prior is the number of examples in that class divided by the total number of examples. Two of the three examples are POS, so P(POS) = 2/3 and C is correct. Everyday example: if 2 of 3 meal reviews are labeled positive, the MLE prior for the positive class is 2/3."
      },
      optionExplanations: {
        vi: ["1/2 không khớp tần suất lớp trong dữ liệu: hai trong ba câu được gắn POS, không phải một nửa.", "1/3 là tỷ lệ của một mẫu trong ba; chỉ có một mẫu NEG, còn POS có hai mẫu.", "Đúng: hai mẫu POS trên tổng ba mẫu cho xác suất tiên nghiệm MLE 2/3.", "1 là xác suất của lớp nếu cả ba mẫu đều POS; dữ liệu có một câu NEG nên không thể là 1."],
        en: ["1/2 does not match the class frequency: two of the three sentences are labeled POS, not one half.", "1/3 is the share of one example out of three; one example is NEG, while two are POS.", "Correct: two POS examples out of three give an MLE class prior of 2/3.", "1 would mean all three examples are POS, but one sentence is labeled NEG."]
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
        vi: "Named entity recognition nhận diện các đoạn văn bản chỉ thực thể như người, tổ chức và địa điểm, nên chọn D. Nhận diện tên người trong văn bản không tự động xác minh danh tính thực của người đó. Ví dụ đời thường: hệ thống có thể đánh dấu “Mai” là tên người trong câu “Mai đặt lịch khám”.",
        en: "Named entity recognition identifies text spans referring to entities such as people, organizations, and places, so D fits. Recognizing a person mention does not automatically verify that person's real identity. Everyday example: a system can mark “Mai” as a person name in “Mai booked a checkup.”"
      },
      optionExplanations: {
        vi: ["Stemming rút gọn hình thức từ về stem, không xác định các đoạn văn bản nói đến người.", "Lemmatization đưa từ về dạng từ điển, chẳng hạn went → go; nó không nhận diện thực thể người.", "Stop word removal loại từ chức năng phổ biến theo danh sách, không phân loại tên người trong ngữ cảnh.", "Đúng: Named Entity Recognition phát hiện và phân loại các lượt nhắc đến thực thể như người trong văn bản."] ,
        en: ["Stemming reduces word forms to stems; it does not identify text spans that refer to people.", "Lemmatization maps a word to its dictionary form, such as went → go; it does not recognize person entities.", "Stop-word removal filters common function words and does not classify person names in context.", "Correct: Named Entity Recognition detects and classifies mentions of entities such as people in text."]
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
        vi: "Natural Language Processing phát triển các phương pháp để máy tính phân tích và tạo ngôn ngữ của con người, nên chọn A. Những khả năng này hỗ trợ giao tiếp bằng văn bản hoặc lời nói giữa người và máy. Ví dụ đời thường: trợ lý điện thoại hiểu lệnh “đặt báo thức lúc bảy giờ” nhờ xử lý ngôn ngữ tự nhiên.",
        en: "Natural Language Processing develops methods for computers to analyze and generate human language, so A is correct. These capabilities support communication between people and computers through text or speech. Everyday example: a phone assistant can understand “set an alarm for seven” using natural-language processing."
      },
      optionExplanations: {
        vi: ["Đúng: NLP là lĩnh vực xử lý và tạo ngôn ngữ con người, giúp người dùng tương tác với máy tính bằng câu chữ hoặc lời nói.", "Symbolic Processing là cách biểu diễn hoặc xử lý bằng ký hiệu, nhưng không phải tên lĩnh vực cụ thể được mô tả.", "Decision Support cung cấp thông tin cho quyết định; nó không tập trung riêng vào giao tiếp ngôn ngữ giữa người và máy.", "Robotics nghiên cứu hệ thống robot; robot có thể dùng NLP nhưng lĩnh vực này không đồng nghĩa với xử lý ngôn ngữ tự nhiên."],
        en: ["Correct: NLP analyzes and generates human language, enabling people to interact with computers through text or speech.", "Symbolic processing is a way to represent or manipulate symbols, not the specific field described.", "Decision support helps people make decisions; it is not specifically the study of language communication between people and computers.", "Robotics studies robotic systems; a robot may use NLP, but robotics is not synonymous with natural-language processing."]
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
        vi: "Stemmer loại bỏ hoặc thay thế phụ tố để rút một dạng từ về stem, nên D phù hợp nhất. Chi tiết dùng danh sách stem và luật thay thế phụ thuộc thuật toán, vì không phải stemmer nào cũng cần từ điển stem. Ví dụ đời thường: bộ tìm kiếm có thể chuẩn hóa “walked” và “walking” về “walk” để tìm các trang liên quan.",
        en: "A stemmer removes or rewrites affixes to reduce a word form to a stem, making D the best answer. Stem lists and replacement rules depend on the algorithm because not every stemmer requires a stem dictionary. Everyday example: a search tool may reduce “walked” and “walking” to “walk” to find related pages."
      },
      optionExplanations: {
        vi: ["Two-level morphology model mô tả quan hệ giữa dạng từ vựng và dạng mặt, không phải tên công cụ tổng quát để rút gọn từ về stem.", "Chomsky Model không phải tên chuẩn của bộ loại phụ tố theo danh sách stem và luật thay thế.", "Finite State Automata là mô hình tính toán có thể dùng để triển khai bộ xử lý hình thái, nhưng bản thân nó không phải công cụ stemmer được hỏi.", "Đúng nhất: stemmer xử lý phụ tố để tạo stem; cách dùng danh sách và luật cụ thể tùy thuật toán."],
        en: ["A two-level morphology model describes relations between lexical and surface forms; it is not the general name for a tool that reduces words to stems.", "Chomsky Model is not the standard name for an affix-stripping tool based on stems and replacement rules.", "A finite-state automaton is a computational model that can implement morphology, but it is not itself the stemmer tool asked for.", "Best fit: a stemmer processes affixes to produce stems, with the exact lists and rules depending on the algorithm."]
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
        vi: "Morphotactics mô tả các tổ hợp và thứ tự hình vị hợp lệ trong cấu tạo từ, nên chọn B. Biến đổi chính tả khi gắn phụ tố là vấn đề liên quan nhưng khác với ràng buộc kết hợp hình vị. Ví dụ đời thường: tiếng Anh cho phép tạo “unhappiness” theo thứ tự un- + happy + -ness, không phải sắp xếp phụ tố tùy ý.",
        en: "Morphotactics describes permissible combinations and ordering of morphemes within words, so B fits. Spelling changes during affixation are related but distinct from constraints on morpheme combinations. Everyday example: English forms “unhappiness” with un- + happy + -ness rather than allowing affixes in any order."
      },
      optionExplanations: {
        vi: ["Đây là biến đổi chính tả có thể đi kèm gắn phụ tố, không phải trọng tâm về tổ hợp và trật tự hình vị của morphotactics.", "Đúng: morphotactics quy định hình vị nào có thể kết hợp với stem và thứ tự kết hợp hợp lệ.", "Một danh sách tất cả phụ tố chỉ là kho mục từ, không mô tả các ràng buộc kết hợp của chúng.", "N-gram có thể thống kê chuỗi hình vị hoặc stem, nhưng không phải định nghĩa về mô hình các tổ hợp hình vị hợp lệ."],
        en: ["This concerns spelling changes that may accompany affixation, not morphotactics' focus on morpheme combinations and order.", "Correct: morphotactics specifies which morphemes may combine with a stem and in what valid order.", "A list of all affixes is an inventory, not a model of the constraints on how they combine.", "N-grams can statistically describe sequences of affixes and stems, but are not the definition of permissible morpheme combinations."]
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
        vi: "Phân tích dụng học, trích xuất thực thể và phân tích cú pháp đều là thành phần hoặc tác vụ trong NLP. Vì cả A, B và C đều phù hợp nên chọn D. Ví dụ đời thường: trợ lý du lịch có thể phân tích cú pháp yêu cầu, nhận ra tên thành phố và suy luận ý định đặt vé.",
        en: "Pragmatic analysis, entity extraction, and syntactic analysis are all NLP components or tasks. Since A, B, and C all apply, D is correct. Everyday example: a travel assistant can parse a request, recognize a city name, and infer the intent to book a ticket."
      },
      optionExplanations: {
        vi: ["Pragmatic analysis là thành phần NLP giúp diễn giải ý định và nghĩa dựa trên ngữ cảnh.", "Entity extraction là tác vụ NLP rút ra các thực thể như tên người, địa điểm hoặc tổ chức.", "Syntactic analysis là thành phần NLP xác định cấu trúc ngữ pháp của câu.", "Đúng: cả phân tích dụng học, trích xuất thực thể và phân tích cú pháp đều thuộc các thành phần hoặc tác vụ NLP."],
        en: ["Pragmatic analysis is an NLP component for interpreting intent and meaning in context.", "Entity extraction is an NLP task that identifies entities such as people, places, or organizations.", "Syntactic analysis is an NLP component that determines a sentence's grammatical structure.", "Correct: pragmatic analysis, entity extraction, and syntactic analysis are all NLP components or tasks."]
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
        vi: "Cách chia tổng quan thường dùng là hiểu ngôn ngữ tự nhiên và sinh ngôn ngữ tự nhiên, tương ứng với D. Đây là cách tổ chức kiến thức ở mức rộng, không phải khẳng định NLP chỉ có đúng hai chuyên ngành độc lập. Ví dụ đời thường: chatbot hiểu câu hỏi “Mấy giờ đóng cửa?” rồi tạo câu trả lời phù hợp.",
        en: "A common broad division is natural language understanding and natural language generation, matching D. This is a high-level organization of the field rather than a claim that NLP has exactly two independent subfields. Everyday example: a chatbot understands “What time do you close?” and then generates an appropriate reply."
      },
      optionExplanations: {
        vi: ["Context and Expectations là các yếu tố ảnh hưởng đến diễn giải, không phải cặp tiểu lĩnh vực tổng quát thường được nêu.", "Recognition and Synthesis có thể mô tả một số nhiệm vụ đầu vào/đầu ra, nhưng không khớp cách chia hiểu và sinh ngôn ngữ được nhắm tới.", "Semantics of Pragmatics diễn đạt một chủ đề về nghĩa, không phải tên cặp hai phân nhánh NLP.", "Đúng theo cách chia rộng thường dùng: NLP gồm các hệ thống hiểu ngôn ngữ và tạo/sinh ngôn ngữ."],
        en: ["Context and expectations influence interpretation, but they are not the usual pair of broad NLP subfields.", "Recognition and synthesis can describe some input/output tasks, but do not match the intended understanding-and-generation division.", "Semantics of pragmatics names a topic about meaning, not a pair of NLP subfields.", "Correct under a common broad division: NLP includes systems for understanding and generating language."]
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
        vi: "Mơ hồ câu, xác định ranh giới token và gán từ loại đều có thể khó vì phụ thuộc ngôn ngữ và ngữ cảnh. Vì cả ba vấn đề đều là thách thức NLP nên chọn D. Ví dụ đời thường: hệ thống đọc tin nhắn cần xử lý cách tách từ, từ loại và câu có thể mang nhiều nghĩa.",
        en: "Sentence ambiguity, token boundaries, and part-of-speech tagging can all be difficult because they depend on language and context. All three are NLP challenges, so D is correct. Everyday example: a messaging assistant must handle word boundaries, word classes, and sentences with multiple possible meanings."
      },
      optionExplanations: {
        vi: ["Đúng là một thách thức: cùng một câu hoặc từ có thể được hiểu khác nhau tùy cấu trúc và ngữ cảnh.", "Tokenization cũng là thách thức vì dấu câu, từ ghép và cách viết khác nhau làm ranh giới token không luôn hiển nhiên.", "Gán POS có thể khó khi một từ đảm nhiệm từ loại khác nhau tùy cách dùng trong câu.", "Đúng: A, B và C đều là những khó khăn thực tế trong NLP nên lựa chọn tổng hợp này phù hợp."],
        en: ["This is a genuine challenge: a sentence or word can have different readings depending on structure and context.", "Tokenization is also challenging because punctuation, compounds, and writing conventions can make token boundaries unclear.", "POS tagging can be difficult when the same word takes different grammatical roles in different sentences.", "Correct: A, B, and C are all practical NLP challenges, so the combined choice applies."]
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
        vi: "Nội dung nhận xét tự do của khách hàng là văn bản không có cấu trúc bảng cố định, nên chọn B. Tuổi, điểm đánh giá và giới tính có thể được lưu trực tiếp trong các trường dữ liệu có cấu trúc. Ví dụ đời thường: câu “Món ngon nhưng giao chậm” là nhận xét tự do, còn điểm 4/5 là một trường số rõ ràng.",
        en: "Free-text customer reviews do not have a fixed tabular structure, making B the unstructured data example. Age, rating scores, and gender can be stored directly as structured fields. Everyday example: “The food was good but delivery was slow” is free-text, while a 4/5 rating is a clearly defined numeric field."
      },
      optionExplanations: {
        vi: ["Tuổi thường là một giá trị số có kiểu và cột xác định, nên có thể lưu trong dữ liệu có cấu trúc.", "Đúng: nhận xét tự do có câu chữ và độ dài biến đổi, không tuân theo các cột cố định như một trường tuổi hay điểm số.", "Điểm đánh giá thường là số trong một thang đã định trước, nên là dữ liệu có cấu trúc.", "Giới tính trong biểu mẫu thường được lưu bằng giá trị của một trường có tập lựa chọn hoặc quy ước rõ ràng."],
        en: ["Age is typically a typed numeric value in a defined field, so it can be stored as structured data.", "Correct: a free-form review has variable wording and length rather than fixed columns such as age or score fields.", "A rating is usually a number on a defined scale, making it structured data.", "Gender in a form is typically stored as a value in a defined field or set of choices."]
      },
      theory: "index.html#corpus-pipeline"
    },
    {
      id: 30,
      prompt: "What are the components of Morphological Analyzer acc., to Shrivastava et. al 2005?",
      options: ["The recognition engine, identifying suffixes, and finding a stem within the input word algorithms", "Morpheme lexeme, Set of rules governing the spelling and composition of morphologically complex words & Decision algorithm", "The recognition engine, set of rules & Algorithm", "All of the others"],
      sourceKey: "A",
      topic: "morphology",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Câu hỏi phụ thuộc vào cách phân chia thành phần trong một bài báo cụ thể, nhưng nguồn không cung cấp tên đầy đủ hay nội dung bài đó. Nhiều lựa chọn mô tả các thành phần có thể có của bộ phân tích hình thái, nên chưa đủ căn cứ để chấm duy nhất A. Ví dụ đời thường: để phân tích “unhappy”, một công cụ có thể nhận diện tiền tố un-, tìm stem happy và áp dụng quy tắc; ví dụ này không xác định cách chia thành phần của bài báo được dẫn.",
        en: "The answer depends on a particular paper's component breakdown, but the source supplies neither its full citation nor its relevant text. Several choices describe plausible morphological analyzer components, so there is insufficient evidence to grade A as uniquely correct. Everyday example: to analyze “unhappy,” a tool might identify un-, find the stem happy, and apply a rule; this example does not establish the component breakdown in the cited paper."
      },
      optionExplanations: {
        vi: ["Phương án này nêu một engine nhận diện cùng thao tác tìm hậu tố và stem, nhưng thiếu nguồn bài báo để biết đó có đúng danh sách thành phần được hỏi hay không.", "Morpheme lexeme, luật chính tả/cấu tạo và thuật toán quyết định là một cách phân chia khả dĩ; đề không cung cấp trích dẫn đủ để kiểm chứng.", "Engine nhận diện, tập luật và thuật toán cũng là mô tả khái quát có vẻ hợp lý, nhưng không thể xác nhận là bộ thành phần của tài liệu được nêu.", "Không thể chọn ‘All of the others’ khi chưa xác định được các mô tả A–C có cùng thuộc sơ đồ trong bài báo hay không; vì vậy câu vẫn để review, không chấm điểm."],
        en: ["This option names a recognition engine and suffix/stem procedures, but the missing paper citation prevents confirming that these are its specified components.", "A morpheme lexicon, spelling/formation rules, and a decision algorithm are a plausible breakdown; the question provides too little citation detail to verify it.", "A recognition engine, rule set, and algorithm are also a plausible general description, but cannot be confirmed as the cited paper's components.", "‘All of the others’ cannot be selected without knowing whether A–C belong to the same breakdown in the paper; the item therefore remains under review and ungraded."]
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
        vi: "Phân tích cảm xúc dựa trên từ điển tra các từ mang sắc thái cảm xúc trong một danh sách có sẵn, nên chọn B. Điểm của các từ có thể được tổng hợp cùng quy tắc xử lý ngữ cảnh để đánh giá văn bản. Ví dụ đời thường: bộ lọc phản hồi sản phẩm có thể tra “tuyệt vời” là tích cực và “tệ” là tiêu cực trong từ điển cảm xúc.",
        en: "Dictionary-based sentiment analysis looks up sentiment-bearing words in a predefined lexicon, so B is correct. Their scores can be combined with context rules to assess the text. Everyday example: a product-feedback filter can look up “excellent” as positive and “awful” as negative in a sentiment lexicon."
      },
      optionExplanations: {
        vi: ["Probability model là một cách mô hình hóa bằng xác suất, không phải danh sách từ mang sắc thái cảm xúc dùng trong phương pháp dựa trên từ điển.", "Đúng: phương pháp dựa trên từ điển phụ thuộc một danh sách từ cảm xúc được xác định trước.", "CRF là mô hình xác suất có điều kiện dùng cho gán nhãn chuỗi; nó không định nghĩa phân tích cảm xúc dựa trên từ điển.", "HMM là mô hình chuỗi xác suất, không phải từ điển các từ mang sắc thái cảm xúc."],
        en: ["A probability model is a probabilistic modeling approach, not the list of sentiment-bearing words used by a lexicon method.", "Correct: a dictionary-based approach relies on a predefined list of sentiment-bearing words.", "A CRF is a conditional probabilistic model for sequence labeling; it does not define dictionary-based sentiment analysis.", "An HMM is a probabilistic sequence model, not a lexicon of sentiment-bearing words."]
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
        vi: "Các nghĩa của foot trong ví dụ liên hệ với nhau qua sự mở rộng nghĩa, nên đây là polysemy và chọn C. Hyponymy là quan hệ loại con với loại bao quát, không phải nhiều nghĩa liên quan của cùng một dạng từ. Ví dụ đời thường: một người có thể nói “chân bàn” để chỉ phần đỡ ở dưới của chiếc bàn.",
        en: "The senses of foot in these examples are related through meaning extension, so this is polysemy and C is correct. Hyponymy is a subtype relation rather than multiple related senses of one word form. Everyday example: someone may say “the foot of the table” for the supporting part at its bottom."
      },
      optionExplanations: {
        vi: ["Metonymy là cách gọi dựa trên liên hệ gần kề, như “Nhà Trắng” để chỉ chính quyền; ví dụ foot ở đây là các nghĩa liên quan của cùng từ.", "Hyponymy là quan hệ loại con, như hoa hồng là một loại hoa, không phải hiện tượng nhiều nghĩa của foot.", "Đúng: polysemy là nhiều nghĩa liên quan của một dạng từ, như foot của người, giường và núi.", "Hyponym là một từ chỉ loại cụ thể nằm dưới một loại rộng hơn; nó không phải tên hiện tượng được mô tả."],
        en: ["Metonymy names something through an associated entity, as “the White House” for an administration; these examples instead extend senses of one word.", "Hyponymy is a subtype relation, as rose is a kind of flower, not the multiple senses of foot.", "Correct: polysemy is multiple related senses of one form, such as the foot of a person, bed, or mountain.", "A hyponym is a word for a specific member of a broader category; it is not the name of the phenomenon described."]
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
        vi: "Alan Turing đề xuất trò chơi bắt chước trong bài viết năm 1950, về sau gắn với tên Turing Test. Vì vậy A là đáp án, còn cách nói đề xuất chính xác hơn discovered trong câu hỏi. Ví dụ đời thường: người dùng có thể trò chuyện với chatbot để phán đoán câu trả lời có vẻ do người hay máy tạo ra.",
        en: "Alan Turing proposed the imitation game in his 1950 paper, which later became associated with the Turing Test. A is therefore correct, although proposed is more precise than discovered in the question. Everyday example: a person can chat with a bot and judge whether its replies seem human-produced or machine-produced."
      },
      optionExplanations: {
        vi: ["Đúng: Alan Turing đề xuất trò chơi bắt chước, tiền thân của phép thử mang tên ông.", "Venessa Turing không phải người được ghi nhận đề xuất trò chơi bắt chước; tên này có vẻ là phương án gây nhiễu.", "Leibniz có đóng góp nền tảng cho logic và tính toán, nhưng không đề xuất Turing Test.", "Descartes là triết gia có ảnh hưởng đến tư tưởng phương Tây, không phải người đề xuất trò chơi bắt chước năm 1950."],
        en: ["Correct: Alan Turing proposed the imitation game, the idea behind the test named after him.", "Venessa Turing is not credited with proposing the imitation game; the name appears to be a distractor.", "Leibniz made foundational contributions to logic and computation, but did not propose the Turing Test.", "Descartes was an influential philosopher, not the person who proposed the 1950 imitation game."]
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
        vi: "Mơ hồ dụng học liên quan đến nhiều cách hiểu do ngữ cảnh hoặc ý định của người nói, nên chọn A. Nó không đồng nghĩa với phân tích thống kê hay chỉ riêng sự đa nghĩa của từ. Ví dụ đời thường: “Bạn có thể đưa muối không?” vừa hỏi khả năng vừa thường hàm ý nhờ đưa lọ muối.",
        en: "Pragmatic ambiguity concerns multiple interpretations arising from context or speaker intent, so A is correct. It is neither statistical analysis nor merely ambiguity in individual word meanings. Everyday example: “Can you pass the salt?” asks about ability literally but usually functions as a polite request."
      },
      optionExplanations: {
        vi: ["Đúng: ngữ cảnh và ý định giao tiếp có thể khiến cùng một cụm hoặc câu được hiểu theo nhiều cách.", "Phân tích thống kê là một phương pháp tính toán, không phải nghĩa của mơ hồ dụng học.", "Cách hiểu sai từ riêng lẻ thuộc mơ hồ từ vựng/ngữ nghĩa; dụng học rộng hơn và phụ thuộc vào tình huống giao tiếp.", "Không đúng vì phân tích thống kê và chỉ mơ hồ từ không phải định nghĩa của pragmatic ambiguity, nên không thể chọn tất cả."],
        en: ["Correct: context and communicative intent can make the same phrase or sentence support multiple readings.", "Statistical analysis is a computational method, not the meaning of pragmatic ambiguity.", "Misinterpreting an individual word is lexical or semantic ambiguity; pragmatics also depends on the communicative situation.", "Incorrect because statistical analysis and word-only ambiguity do not define pragmatic ambiguity, so not all choices apply."]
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
        vi: "Trong lĩnh vực AI và ngôn ngữ học tính toán, NLP là viết tắt của Natural Language Processing. Vì vậy phát biểu đúng và chọn A. Ví dụ đời thường: tính năng tự động hoàn thành tin nhắn là một ứng dụng xử lý ngôn ngữ tự nhiên.",
        en: "In AI and computational linguistics, NLP stands for Natural Language Processing. The statement is therefore true and A is correct. Everyday example: automatic message completion is an application of natural-language processing."
      },
      optionExplanations: {
        vi: ["Đúng: trong ngữ cảnh AI và ngôn ngữ học, NLP viết tắt cho Natural Language Processing.", "Sai: False phủ nhận cụm từ viết tắt đúng; NLP không có nghĩa khác trong phát biểu này."],
        en: ["Correct: in AI and linguistics, NLP is the abbreviation for Natural Language Processing.", "Incorrect: False denies the correct expansion of the abbreviation in this statement."]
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
        vi: "Word Sense Disambiguation chọn nghĩa phù hợp của một từ theo ngữ cảnh, nên D là kỹ thuật trực tiếp nhất trong các lựa chọn. Nó xử lý mơ hồ nghĩa từ chứ không bảo đảm giải quyết mọi loại mơ hồ ngữ nghĩa như phạm vi lượng từ. Ví dụ đời thường: trong câu về tiền gửi, hệ thống chọn nghĩa “ngân hàng” của bank thay vì nghĩa “bờ sông”.",
        en: "Word Sense Disambiguation selects a word's appropriate sense in context, making D the most direct technique offered. It addresses word-sense ambiguity rather than guaranteeing resolution of all semantic ambiguity, such as quantifier scope. Everyday example: in a sentence about deposits, a system selects the financial sense of bank rather than a riverbank."
      },
      optionExplanations: {
        vi: ["Fuzzy Logic biểu diễn mức độ đúng hoặc ranh giới mờ, nhưng không phải kỹ thuật trực tiếp chọn nghĩa từ theo ngữ cảnh.", "Shallow Semantic Analysis trích xuất thông tin nghĩa ở mức nông, song tên gọi này không chỉ rõ tác vụ chọn một nghĩa từ như WSD.", "Syntactic analysis xác định cấu trúc ngữ pháp; cấu trúc có thể hỗ trợ diễn giải nhưng không tự nó giải quyết mọi mơ hồ nghĩa từ.", "Đúng nhất: Word Sense Disambiguation chọn nghĩa từ phù hợp với ngữ cảnh; phạm vi áp dụng chủ yếu là mơ hồ nghĩa từ."],
        en: ["Fuzzy logic represents degrees of truth or vague boundaries; it is not the direct technique for selecting a contextual word sense.", "Shallow semantic analysis extracts meaning at a limited level, but does not specifically name the task of choosing a word's sense as WSD does.", "Syntactic analysis determines grammatical structure; it can help interpretation but does not itself resolve every word-sense ambiguity.", "Best fit: Word Sense Disambiguation selects the contextually appropriate word sense, chiefly addressing lexical-sense ambiguity."]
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
        vi: "Gộp các dạng từ làm giảm biến thể bề mặt theo ý A và có thể giảm số chiều của biểu diễn dựa trên từ vựng theo C. Randomness ở đây là cách nói không chặt chẽ, không bảo đảm giảm entropy trong mọi thiết lập; số chiều embedding cố định cũng không nhất thiết đổi. Ví dụ đời thường: chuẩn hóa “connect”, “connected” và “connecting” về cùng một dạng có thể giảm số mục từ cần lưu trong bộ đếm văn bản.",
        en: "Merging word forms reduces surface variation in the sense intended by A and can reduce the dimensions of a vocabulary-based representation as in C. Randomness is informal here and does not guarantee lower entropy in every setup; fixed embedding dimensions need not change either. Everyday example: normalizing “connect,” “connected,” and “connecting” to one form can reduce the number of entries in a text-frequency table."
      },
      optionExplanations: {
        vi: ["Được xem là lợi ích theo cách diễn đạt của đề: gộp biến thể giúp biểu diễn bớt phân tán; ‘randomness’ không phải cam kết giảm entropy trong mọi trường hợp.", "Không phải lợi ích: chuẩn hóa quá mức có thể làm mất khác biệt nghĩa và tăng false negatives, nhưng đây không phải mục tiêu mong muốn.", "Đúng trong biểu diễn dựa trên từ vựng: gộp các dạng từ làm giảm số đặc trưng cần lưu; với embedding có kích thước cố định, số chiều không nhất thiết giảm.", "Không đúng vì B mô tả một tác hại có thể có chứ không phải lợi ích, nên không thể chọn tất cả các lựa chọn khác."],
        en: ["This is an intended benefit: merging variants makes representation less fragmented; ‘randomness’ does not guarantee lower entropy in every setup.", "Not an advantage: over-normalization can erase meaning distinctions and increase false negatives, which is an undesirable side effect.", "Correct for a vocabulary-based representation: merging forms reduces the number of features; a fixed-size embedding need not lose dimensions.", "Incorrect because B describes a possible harm, not an advantage, so not all the other choices are correct."]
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
        vi: "Trong Neuro-Linguistic Programming, outcome thinking là tập trung vào kết quả mong muốn thay vì điều không muốn, nên A đúng trong phạm vi đó. Khái niệm này không thuộc Natural Language Processing trong AI dù cùng dùng chữ viết tắt NLP. Ví dụ đời thường: thay vì chỉ nghĩ “không muốn trễ”, một người đặt mục tiêu “ra khỏi nhà lúc 8 giờ để đến đúng hẹn”.",
        en: "In Neuro-Linguistic Programming, outcome thinking focuses on what one wants rather than what one does not want, so A fits that usage. This concept is outside AI's Natural Language Processing despite sharing the abbreviation NLP. Everyday example: instead of only thinking “I do not want to be late,” someone sets the goal “leave home at 8 to arrive on time.”"
      },
      optionExplanations: {
        vi: ["Đúng theo thuật ngữ của Neuro-Linguistic Programming: xác định kết quả mong muốn thay vì chỉ mô tả điều cần tránh.", "‘Know about others’ nói chung về hiểu biết người khác, không nêu trọng tâm định hướng mục tiêu của outcome thinking.", "Lựa chọn này mơ hồ và có thêm chữ ‘None’; nó không đưa ra định nghĩa rõ về tư duy hướng kết quả.", "Language là một lĩnh vực hoặc năng lực chung, không phải định nghĩa của outcome thinking."],
        en: ["Correct in Neuro-Linguistic Programming usage: specify a desired result rather than only describing what to avoid.", "‘Know about others’ is a general idea about other people, not the goal-focused meaning of outcome thinking.", "This option is unclear and includes ‘None’; it does not give a clear definition of outcome thinking.", "Language is a broad subject or ability, not a definition of outcome thinking."]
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
        vi: "Chunking nhận diện các cụm như cụm danh từ mà không dựng toàn bộ cây cú pháp, nên còn gọi là shallow parsing. Vì vậy chọn B, còn lemmatization xử lý dạng cơ sở của từ. Ví dụ đời thường: trong câu “Your parcel arrived today”, chunker có thể nhận diện “Your parcel” là cụm danh từ và “arrived today” là cụm động từ.",
        en: "Chunking identifies units such as noun phrases without constructing a complete parse tree, so it is called shallow parsing. B is therefore correct, while lemmatization concerns base word forms. Everyday example: in “Your parcel arrived today,” a chunker can identify “Your parcel” as a noun phrase and “arrived today” as a verb phrase."
      },
      optionExplanations: {
        vi: ["Rooting không phải tên chuẩn của tác vụ shallow parsing; root thường chỉ gốc hoặc thành phần trung tâm, không phải việc gom cụm.", "Đúng: chunking gom các từ thành cụm nông như cụm danh từ mà không phân tích toàn bộ cấu trúc lồng nhau.", "Steaming nghĩa là hấp hoặc làm nóng; đây có vẻ là lỗi viết của stemming, vốn rút gọn dạng từ chứ không phân tích cụm.", "Lemmatization đưa dạng biến đổi về lemma, như went về go; nó không nhận diện cụm cú pháp."],
        en: ["Rooting is not the standard name for shallow parsing; a root usually means a base or central element, not phrase grouping.", "Correct: chunking groups words into shallow units such as noun phrases without parsing the full nested structure.", "Steaming means heating with steam; this may be a typo for stemming, which reduces word forms rather than parsing phrases.", "Lemmatization maps an inflected form to its lemma, such as went to go; it does not identify syntactic phrases."]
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
      type: "single",
      answers: [3],
      status: "conditional",
      explanation: {
        vi: "Gán nhãn từ loại thường chọn nhãn phù hợp cho từng token trong ngữ cảnh, thay vì liệt kê mọi từ loại có thể có của một từ hoặc stem. Vì cả C lẫn D đều có thể không phải đầu ra của tác vụ này, câu phủ định chưa có một đáp án duy nhất. Ví dụ đời thường: trong “They book a room” và “Read the book”, hệ thống gán nhãn book theo vai trò trong từng câu, chứ không nhất thiết liệt kê mọi nhãn có thể có của từ đó.",
        en: "POS tagging normally selects a context-appropriate tag for each token rather than listing every possible part of speech for a word or stem. Since both C and D can describe something the task does not output, the negative question lacks a unique answer. Everyday example: in “They book a room” and “Read the book,” a tagger labels book according to its role in each sentence rather than necessarily listing every possible tag for the word."
      },
      optionExplanations: {
        vi: ["Diễn giải này gần với POS tagging: câu ngữ cảnh giúp chọn nhãn cho từng token, như book là động từ trong “book a room”; nhưng câu hỏi phủ định vẫn có thể khiến các lựa chọn C và D cùng đúng.", "Cấu trúc câu là một tín hiệu quan trọng để chọn nhãn, như vị trí sau the gợi book là danh từ; đây cũng là điều POS tagging thường xác định.", "Nếu hiểu là liệt kê mọi từ loại có thể có cho một từ đầu vào (book có thể là danh từ hoặc động từ), POS tagger thông thường không làm việc tra cứu toàn bộ đó; vì vậy đây là một ứng viên cho điều nó không xác định.", "Liệt kê tất cả từ loại của một stem cũng giống tra cứu các khả năng từ vựng hơn là gán một nhãn theo ngữ cảnh; D cũng có thể là đáp án, nên chưa thể chọn duy nhất."],
        en: ["This is close to POS tagging: sentence context helps select a label for each token, as book is a verb in “book a room”; however, the negative wording still allows both C and D to fit.", "Sentence structure is an important cue for choosing a tag, as the position after the suggests book is a noun; this is also something POS tagging normally determines.", "If this means listing every possible part of speech for an input word (book can be a noun or a verb), an ordinary tagger does not perform that full lexical lookup; this is therefore a candidate for what it does not determine.", "Listing all parts of speech for a stem is likewise lexical lookup rather than context-based assignment of one tag; D may also be correct, so there is no unique answer as written."]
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
        vi: "Preprocessing chuẩn bị dữ liệu thô thành dạng phù hợp cho các bước phân tích hoặc mô hình tiếp theo, nên B là lựa chọn dự kiến. Cách nói máy tính hiểu chỉ là mô tả đơn giản hóa, vì chuẩn bị dữ liệu có thể gồm nhiều bước mã hóa và biểu diễn khác nhau. Ví dụ đời thường: trước khi phân loại đánh giá cửa hàng, chương trình có thể chuẩn hóa dấu câu và tách câu thành token.",
        en: "Preprocessing prepares raw data for subsequent analysis or modeling, making B the intended choice. Computer understanding is a simplification here because preparation can involve several distinct encoding and representation steps. Everyday example: before classifying store reviews, a program might normalize punctuation and split sentences into tokens."
      },
      optionExplanations: {
        vi: ["Post-processing thường chỉnh sửa hoặc định dạng kết quả sau phân tích; ví dụ sắp xếp lại nhãn đầu ra, không phải chuẩn bị dữ liệu đầu vào.", "Đúng theo ý định: preprocessing làm sạch, biến đổi hoặc mã hóa dữ liệu trước khi đưa vào tác vụ; ví dụ tách lời nhận xét thành token.", "Predefined nghĩa là được xác định trước, không phải tên quy trình chuyển đổi dữ liệu.", "Post defined không phải thuật ngữ chuẩn cho bước xử lý dữ liệu trong NLP."],
        en: ["Post-processing usually edits or formats results after analysis, such as reorganizing output labels, rather than preparing input data.", "Correct as intended: preprocessing cleans, transforms, or encodes data before a task; for example, it can tokenize a customer review.", "Predefined means specified in advance; it is not the name of a data-conversion process.", "Post defined is not a standard term for an NLP data-processing stage."]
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
        vi: "Đại từ He biểu thị ngôi thứ ba và việc xác định người được nói đến phụ thuộc ngữ cảnh, nên chọn Personal. Câu không chứa biểu thức chỉ thời gian, không gian hay cấp bậc xã hội làm trọng tâm của ví dụ. Ví dụ đời thường: khi bạn nói “He is waiting outside” với bạn bè, họ cần biết người đàn ông nào đang được nhắc đến.",
        en: "The pronoun He marks a third-person referent whose identity depends on context, so Personal is the intended category. The example does not center on a time, place, or social-status expression. Everyday example: when you tell a friend “He is waiting outside,” they need the conversation context to know which man you mean."
      },
      optionExplanations: {
        vi: ["Đúng: He là đại từ nhân xưng ngôi thứ ba; người nghe xác định người được nói đến từ tình huống giao tiếp.", "Time deixis dùng từ như now hoặc tomorrow để định vị thời gian; câu này không có biểu thức thời gian như vậy.", "Social deixis đánh dấu quan hệ xã hội hoặc kính ngữ, như cách xưng hô trang trọng; He không tự nó biểu thị cấp bậc đó.", "Space deixis định vị nơi chốn bằng từ như here hoặc there; câu không lấy vị trí không gian làm yếu tố chỉ xuất được hỏi."],
        en: ["Correct: He is a third-person personal pronoun; listeners use the conversational situation to identify its referent.", "Time deixis uses words such as now or tomorrow to locate an event in time; this sentence has no such time expression.", "Social deixis marks social relations or honorific status, such as a formal title; He does not itself encode that status.", "Space deixis locates something with words such as here or there; the sentence does not center on a spatial expression being asked about."]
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
        vi: "Information Retrieval tìm các tài liệu hoặc đoạn văn bản phù hợp với nhu cầu thông tin, còn Information Extraction rút ra thông tin có cấu trúc từ nội dung. Hai tác vụ khác nhau nên phát biểu sai và chọn B. Ví dụ đời thường: tìm email xác nhận chuyến bay là IR; trích ngày bay và mã đặt chỗ từ email đó là IE.",
        en: "Information Retrieval finds documents or passages relevant to an information need, while Information Extraction derives structured information from content. They are distinct tasks, so the statement is false and B is correct. Everyday example: finding a flight-confirmation email is IR; extracting its travel date and booking code is IE."
      },
      optionExplanations: {
        vi: ["TRUE không đúng: IR xếp hạng tài liệu liên quan, còn IE chuyển chi tiết trong tài liệu thành trường dữ liệu; tìm email và trích mã đặt chỗ là hai việc khác nhau.", "Đúng: phát biểu nói IR và IE là cùng một việc, nhưng một bên truy hồi nội dung còn bên kia trích xuất dữ liệu từ nội dung đó."],
        en: ["TRUE is incorrect: IR ranks relevant documents, while IE turns details in a document into data fields; finding an email and extracting its booking code are different operations.", "Correct: the statement equates IR and IE, but one retrieves content while the other extracts data from that content."]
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
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Không thể xác định số trigram duy nhất vì đề không cho danh sách stopword, quy tắc tách token và cách xử lý token biên. Sau khi xác định n token còn lại, số trigram liên tiếp không padding là max(n-2, 0), nên không thể mặc định khóa A đúng. Ví dụ đời thường: với câu tìm kiếm về Google, nếu bỏ đúng {is, of, the, most, in} và tách theo khoảng trắng thì còn 7 token, tạo 5 trigram; một danh sách khác có thể đổi kết quả.",
        en: "A unique trigram count cannot be determined without the stoplist, tokenization rules, and boundary-token convention. Once n retained tokens are fixed, the unpadded count is max(n-2, 0), so source key A cannot be assumed correct. Everyday example: for the sentence about Google search, removing exactly {is, of, the, most, in} and splitting on spaces leaves 7 tokens and 5 trigrams; another stoplist can change the result."
      },
      optionExplanations: {
        vi: ["Hai trigram chỉ xuất hiện nếu còn 4 token liên tiếp, vì n-2=2; đề chưa xác định có đúng 4 token sau khi lọc hay không.", "Ba trigram tương ứng 5 token còn lại; đây là kết quả có thể có với một lựa chọn stopword/tokenization, không thể suy ra từ đề hiện tại.", "Bốn trigram tương ứng 6 token còn lại; cần biết stoplist và cách tách từ để xác nhận.", "Năm trigram tương ứng 7 token còn lại; ví dụ bỏ {is, of, the, most, in} và tách theo khoảng trắng cho kết quả này, nhưng đề không quy định danh sách đó."],
        en: ["Two trigrams require 4 retained tokens because n-2=2; the question does not establish that exactly 4 tokens remain after filtering.", "Three trigrams correspond to 5 retained tokens; this is possible under one stoplist/tokenization choice but cannot be inferred from the prompt as written.", "Four trigrams correspond to 6 retained tokens; the stoplist and tokenization rules are needed to verify this count.", "Five trigrams correspond to 7 retained tokens; removing {is, of, the, most, in} and splitting on spaces gives this result, but the prompt does not specify that list."]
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
        vi: "Mơ hồ ở mức từ vựng, cú pháp và ngữ nghĩa khiến hệ dịch khó chọn đúng nghĩa và bản dịch, nên A là đáp án ngôn ngữ học dự kiến. Năng lực tính toán, bộ nhớ và sự đa dạng ngôn ngữ cũng có thể gây khó khăn trong hệ thống thực tế, nên câu hỏi cần được hiểu theo phạm vi này. Ví dụ đời thường: khi dịch tin nhắn “Meet me by the bank”, ngữ cảnh phải cho biết bank là ngân hàng hay bờ sông.",
        en: "Lexical, syntactic, and semantic ambiguity make it difficult to select the intended meaning and translation, so A is the intended linguistic answer. Computing resources, memory, and language diversity can also cause practical difficulties, so this answer assumes that linguistic focus. Everyday example: when translating “Meet me by the bank,” context must clarify whether bank means a financial institution or a riverbank."
      },
      optionExplanations: {
        vi: ["Đây là trở ngại ngôn ngữ học trực tiếp: từ bank trong lời chỉ đường có thể chỉ ngân hàng hoặc bờ sông, làm đổi bản dịch.", "Công suất xử lý có thể giới hạn tốc độ hoặc quy mô của hệ dịch, dù không phải đáp án ngôn ngữ học dự kiến của câu.", "Thiếu bộ nhớ có thể gây vấn đề vận hành khi mô hình hoặc dữ liệu lớn, nhưng khác với mơ hồ ngôn ngữ.", "Sự đa dạng ngôn ngữ như trật tự từ và hình thái khác nhau cũng làm dịch khó; đây là lý do câu cần được hiểu theo trọng tâm ngôn ngữ học đã nêu."],
        en: ["This is a direct linguistic obstacle: bank in directions can mean a financial institution or riverbank, changing the translation.", "Limited processing power can restrict a translation system's speed or scale, although it is not the intended linguistic answer here.", "Insufficient memory can create operational problems for a large model or dataset, but it differs from linguistic ambiguity.", "Language diversity, including differences in word order and morphology, also makes translation difficult; this is why the intended answer assumes a linguistic focus."]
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
        vi: "Tập hợp tài liệu được dùng để phân tích ngôn ngữ gọi là corpus, nên chọn C. Dictionary và lexicon tập trung vào mục từ, còn stemming là một phép xử lý từ. Ví dụ đời thường: kho tin nhắn hỗ trợ khách hàng được ẩn danh và tập hợp để nghiên cứu câu hỏi thường gặp là một corpus.",
        en: "A collection of documents used for language analysis is a corpus, so C is correct. A dictionary or lexicon organizes lexical entries, while stemming is a word-processing operation. Everyday example: an anonymized archive of customer-support messages collected to study common questions is a corpus."
      },
      optionExplanations: {
        vi: ["Dictionary là sách hoặc cơ sở dữ liệu định nghĩa các mục từ, không phải tên chung cho toàn bộ tập tài liệu phân tích.", "Lexicon là danh mục từ vựng cùng thông tin về từ; nó không nhất thiết là tập văn bản tự nhiên được dùng làm ngữ liệu.", "Đúng: corpus là tập văn bản được thu thập để khảo sát ngôn ngữ, chẳng hạn các tin nhắn hỗ trợ đã ẩn danh.", "Stemming rút gọn dạng từ về stem, như connecting về connect; đây là thao tác, không phải bộ sưu tập tài liệu."],
        en: ["A dictionary is a book or database defining lexical entries, not the general name for a whole document collection used in analysis.", "A lexicon is an inventory of words and their information; it is not necessarily a collection of natural-language texts used as data.", "Correct: a corpus is a collection of texts gathered for language study, such as anonymized support messages.", "Stemming reduces a word form to a stem, as connecting to connect; it is an operation, not a document collection."]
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
        vi: "MLE không làm trơn dễ cho ước lượng kém với dữ liệu thưa và xác suất bằng không cho sự kiện chưa thấy. Smoothing là phương pháp giảm vấn đề này chứ không phải bản thân vấn đề, nên chọn D. Ví dụ đời thường: mô hình học lời nhắn đặt cà phê có thể chưa từng thấy cụm “oat milk”; làm trơn giúp cụm mới không bị xác suất bằng không.",
        en: "Unsmoothed MLE can give unreliable sparse-data estimates and zero probability to unseen events. Smoothing helps address these issues rather than being the problem itself, so D is correct. Everyday example: a model trained on coffee orders may never have seen “oat milk”; smoothing prevents that new phrase from receiving zero probability."
      },
      optionExplanations: {
        vi: ["Ước lượng từ ít dữ liệu thường thiếu ổn định; một cách viết đơn hàng hiếm có thể nhận tần suất quá thấp chỉ vì ít ví dụ.", "Từ ngoài từ vựng gây khó vì mô hình không có mục đã học cho nó; chẳng hạn tên đồ uống mới có thể không xuất hiện trong tập huấn luyện.", "Overfitting xảy ra khi mô hình bám quá sát ví dụ huấn luyện và kém trên dữ liệu mới; đây là một rủi ro của ước lượng.", "Đúng: smoothing điều chỉnh xác suất để giảm tác động của số đếm thưa hoặc sự kiện chưa thấy, nên là biện pháp khắc phục chứ không phải vấn đề được hỏi."],
        en: ["Sparse-data estimates can be unreliable; an unusual way of writing an order may receive a poor estimate simply because examples are scarce.", "An out-of-vocabulary term is difficult because the model has no learned entry for it; a newly named drink may be absent from training data.", "Overfitting occurs when a model follows training examples too closely and performs poorly on new data; it is a risk of estimation.", "Correct: smoothing adjusts probabilities to reduce the impact of sparse counts or unseen events, so it is a remedy rather than the problem asked for."]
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
        vi: "FST bổ sung ánh xạ đầu vào và đầu ra cho mô hình hữu hạn trạng thái, nên A phù hợp với ý mở rộng FSA để xử lý từ vựng và hình thái. Advanced chỉ là cách diễn đạt giản lược; FSA và DAWG cũng có thể biểu diễn các tập từ mà không thực hiện cùng loại ánh xạ. Ví dụ đời thường: một bộ phân tích có thể ánh xạ cats thành cat + số nhiều để phần mềm tra cứu dạng từ gốc.",
        en: "An FST adds input-output mappings to finite-state machinery, matching A's intended extension for lexical and morphological processing. Advanced is informal wording; FSAs and DAWGs can also represent word sets without performing the same kind of mapping. Everyday example: an analyzer can map cats to cat plus plural so software can look up the base form."
      },
      optionExplanations: {
        vi: ["Đúng theo ý câu: FST gắn đầu ra hoặc phân tích với chuỗi đầu vào, như ánh xạ cats thành cat + plural; tuy nhiên từ advanced không phải cấp bậc hình thức chính xác.", "FSA nhận diện một chuỗi có thuộc ngôn ngữ hay không; nó có thể kiểm tra từ hợp lệ nhưng không tự ánh xạ dạng bề mặt sang phân tích đầu ra như FST.", "DAWG là cấu trúc đồ thị có hướng không chu trình để lưu trữ từ vựng gọn; nó có thể biểu diễn tập từ nhưng không phải lựa chọn dự kiến cho ánh xạ hai chuỗi.", "Thuật toán stemmer rút gọn dạng từ, chẳng hạn connected thành connect; đó là thao tác cụ thể chứ không phải mô hình automata dùng để biểu diễn lexicon."],
        en: ["Correct as intended: an FST associates output or an analysis with an input string, as mapping cats to cat + plural; however, advanced is not a precise formal hierarchy.", "An FSA recognizes whether a string belongs to a language; it can check a valid word but does not itself map a surface form to an output analysis as an FST does.", "A DAWG is a directed acyclic graph structure for compactly storing words; it can represent a word set but is not the intended choice for mapping between two strings.", "A stemmer algorithm reduces a word form, such as connected to connect; it is an operation, not an automaton model for representing a lexicon."]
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
      type: "single",
      answers: [3],
      status: "conditional",
      explanation: {
        vi: "Đề không xác định hệ phân loại tác vụ, mức phân tích hay số ngôn ngữ, nên các lựa chọn không nằm trên cùng một tiêu chí. Phân tích cảm xúc song ngữ có tồn tại và word based cũng không phải tên loại thống nhất, vì vậy chưa thể loại duy nhất D. Ví dụ đời thường: đánh giá “Pin tốt nhưng màn hình tối” có thể được phân tích theo cảm xúc, theo khía cạnh pin/màn hình, hoặc bằng từ điển từ; cách làm cũng có thể hỗ trợ hai ngôn ngữ.",
        en: "The question does not specify whether it classifies tasks, analysis levels, or language coverage, so the options mix different criteria. Bilingual sentiment analysis exists and word based is not a universally defined category, preventing D from being uniquely excluded. Everyday example: a review saying “Battery is great but the screen is dim” can be analyzed by sentiment task, by battery/screen aspect, or with word-level lexicons; a system may also support two languages."
      },
      optionExplanations: {
        vi: ["Emotion detection là một dạng tác vụ liên quan đến cảm xúc; ví dụ nhận ra người viết vui hay thất vọng, nên không thể mặc định đây không phải loại phân tích cảm xúc.", "Aspect-based là cách phân tích cảm xúc theo từng khía cạnh, như tách nhận xét về pin khỏi nhận xét về màn hình.", "Word based không phải nhãn phân loại thống nhất; có thể nói đến phương pháp dựa trên từ hoặc mức phân tích từ, nên cần định nghĩa trong tài liệu nguồn.", "Bilingual mô tả phạm vi ngôn ngữ chứ không cùng trục với loại tác vụ; hệ phân tích cảm xúc có thể xử lý hai ngôn ngữ, vì thế D không thể bị loại chắc chắn."],
        en: ["Emotion detection is a related sentiment task, such as identifying whether a reviewer sounds happy or disappointed, so it cannot simply be ruled out as a type.", "Aspect-based analysis evaluates sentiment for each aspect, such as separating comments about battery life from screen quality.", "Word based is not a universally standardized category label; it could refer to a word-based method or analysis level and needs a definition from the source.", "Bilingual describes language coverage rather than the same axis as task type; a sentiment system can support two languages, so D cannot be confidently excluded."]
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
        vi: "Finite-state transducer mô hình hóa quan hệ giữa chuỗi ký hiệu đầu vào và chuỗi ký hiệu đầu ra, nên chọn C. DFA và NFA thông thường là bộ chấp nhận chuỗi, không có băng đầu ra như mô tả này. Ví dụ đời thường: bộ phân tích từ có thể nhận dogs và xuất dog + số nhiều để ứng dụng từ điển tra mục từ.",
        en: "A finite-state transducer models a relation between input and output symbol sequences, so C matches. Ordinary DFAs and NFAs accept strings without the output mapping described here. Everyday example: a word analyzer can take dogs and output dog + plural so a dictionary app can look up the entry."
      },
      optionExplanations: {
        vi: ["DFA có trạng thái xác định để chấp nhận hoặc từ chối chuỗi, như kiểm tra mã PIN đúng định dạng; nó không ánh xạ chuỗi sang chuỗi đầu ra.", "Turing Machine là mô hình tính toán tổng quát dùng băng và quy tắc chuyển trạng thái; mô tả này rộng hơn loại automata ánh xạ ký hiệu được hỏi.", "Đúng: FST gắn chuỗi đầu ra hoặc nhãn với chuỗi đầu vào, như phân tích dogs thành dog và thông tin số nhiều.", "NFA có thể chấp nhận chuỗi qua nhiều đường trạng thái, nhưng bản thân nó không tạo chuỗi ký hiệu đầu ra như transducer."],
        en: ["A DFA uses deterministic states to accept or reject strings, as when checking a PIN's format; it does not map one string to an output string.", "A Turing machine is a general computation model with a tape and transition rules; it is broader than the symbol-mapping automaton asked about.", "Correct: an FST associates an output string or label with an input string, as analyzing dogs into dog plus plural information.", "An NFA can accept a string along multiple possible state paths, but it does not itself produce an output symbol sequence as a transducer does."]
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
        vi: "Cụm danh từ có trung tâm là danh từ hoặc đại từ và có thể có thành phần bổ nghĩa, nên chọn C. Ví dụ đời thường: trong lời nhắc “Put the old house key here”, cụm the old house key có key làm trung tâm.",
        en: "A noun phrase is headed by a noun or pronoun and may contain modifiers, so C is correct. Everyday example: in the reminder “Put the old house key here,” the phrase the old house key is headed by key."
      },
      optionExplanations: {
        vi: ["Pronoun Phrase có thể chỉ một cụm do đại từ làm trung tâm; trong nhiều cách phân tích, nó là trường hợp cụ thể hoặc chồng lấn với noun phrase, nên thuật ngữ trong câu có phần không tuyệt đối.", "Adverb Phrase có trạng từ làm trung tâm, như very quickly trong “Leave very quickly”; nó không có danh từ hoặc đại từ làm trung tâm.", "Đáp án dự kiến: Noun Phrase có danh từ hoặc đại từ làm trung tâm, như the old house hoặc they trong “They arrived”.", "Proposition Phrase không phải tên cụm cú pháp chuẩn tương ứng với định nghĩa; có thể đề muốn nói prepositional phrase, vốn có giới từ làm trung tâm."],
        en: ["A Pronoun Phrase can be headed by a pronoun; in many analyses it is a specific case of, or overlaps with, a noun phrase, so the terminology is not absolute.", "An Adverb Phrase is headed by an adverb, as very quickly in “Leave very quickly”; it is not headed by a noun or pronoun.", "The intended answer: a Noun Phrase has a noun or pronoun as its head, as in the old house or they in “They arrived.”", "Proposition Phrase is not the standard name for the phrase defined here; the question may mean prepositional phrase, which is headed by a preposition."]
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
        vi: "Hyponymy, homonymy và polysemy đều là các quan hệ hoặc hiện tượng nghĩa từ được nghiên cứu trong ngữ nghĩa học. D tổng hợp cả ba lựa chọn đúng nên là đáp án đầy đủ nhất. Ví dụ đời thường: tra từ bear có thể cho thấy bear là một loại mammal (hyponymy), bear “chịu đựng” khác bear “con gấu” (homonymy), còn foot của người và chân núi là các nghĩa liên quan (polysemy).",
        en: "Hyponymy, homonymy, and polysemy are all lexical meaning relations or phenomena studied in semantics. D combines all three relevant choices and is therefore the most complete answer. Everyday example: looking up bear can illustrate that a bear is a kind of mammal (hyponymy), bear “tolerate” versus “animal” (homonymy), and related senses such as a person's foot and the foot of a mountain (polysemy)."
      },
      optionExplanations: {
        vi: ["Hyponymy là quan hệ loại con–loại bao quát: táo là một loại trái cây; đây là hiện tượng ngữ nghĩa nên A đúng nhưng chưa bao quát hết.", "Homonymy là các từ cùng dạng nhưng nghĩa không liên quan, như bear “con gấu” và bear “chịu đựng”; đây cũng là hiện tượng ngữ nghĩa.", "Polysemy là nhiều nghĩa liên quan của một từ, như foot của người và foot của núi; đây cũng là hiện tượng ngữ nghĩa.", "Đúng và đầy đủ nhất: D gồm cả ba hiện tượng ở A, B và C, đều được khảo sát trong ngữ nghĩa học từ vựng."],
        en: ["Hyponymy is a subtype-to-supertype relation: an apple is a kind of fruit; it is a semantic relation, but not the only one listed.", "Homonymy involves same-form words with unrelated meanings, such as bear the animal and bear meaning tolerate; it too is a semantic phenomenon.", "Polysemy is one word with related senses, such as a person's foot and the foot of a mountain; it is also a semantic phenomenon.", "Correct and most complete: D includes all three phenomena in A, B, and C, each studied in lexical semantics."]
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
        vi: "Phái sinh tạo nghĩa từ vựng mới và có thể đổi từ loại, chẳng hạn teach thành teacher, nên chọn B. Không phải phép phái sinh nào cũng đổi từ loại, nên câu mô tả một khả năng tiêu biểu thay vì quy tắc tuyệt đối. Ví dụ đời thường: thêm hậu tố vào teach tạo teacher, từ chỉ người dạy thay vì hành động dạy.",
        en: "Derivation creates a new lexical meaning and can change word class, as in teach to teacher, so B fits. Not every derivation changes word class, so the question describes a typical possibility rather than an absolute rule. Everyday example: adding a suffix to teach makes teacher, a word for the person rather than the action."
      },
      optionExplanations: {
        vi: ["Inflectional morphology thường biểu thị ngữ pháp mà không tạo từ loại mới, như cat thành cats; vì vậy không phải đáp án dự kiến.", "Đúng: derivation có thể đổi từ loại và nghĩa từ vựng, như teach (động từ) thành teacher (danh từ), dù không phải trường hợp nào cũng đổi loại.", "Cliticization gắn một clitic phụ thuộc vào từ lân cận, như 'll trong we'll; nó không phải tên loại hình thái được mô tả là tạo từ loại mới.", "Không đúng vì inflection và cliticization không nhất thiết đổi từ loại hoặc nghĩa theo định nghĩa câu hỏi; chỉ B phù hợp với ý định."],
        en: ["Inflectional morphology usually marks grammar without creating a new word class, as cat becomes cats; it is not the intended answer.", "Correct: derivation can change word class and lexical meaning, as teach (verb) becomes teacher (noun), though this is not true of every derivation.", "Cliticization attaches a dependent clitic to a neighboring word, as 'll in we'll; it is not the morphological type described as changing word class.", "Incorrect because inflection and cliticization do not necessarily change word class or meaning as the question describes; only B fits the intended definition."]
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
        vi: "Lời nói và văn bản viết là hai dạng ngôn ngữ tự nhiên phổ biến mà hệ NLP có thể tiếp nhận hoặc tạo ra, nên B phù hợp nhất. Đây không phải cặp đầu vào và đầu ra bắt buộc cho mọi hệ thống, vì nhiều tác vụ trả về nhãn, cấu trúc hoặc điểm số. Ví dụ đời thường: trợ lý giọng nói nhận câu hỏi nói thành tiếng và có thể trả lời bằng văn bản trên màn hình.",
        en: "Speech and written text are common natural-language forms that NLP systems can process or generate, making B the best choice. They are not a mandatory input-output pair for every system because many tasks return labels, structures, or scores. Everyday example: a voice assistant can take a spoken question and show a written reply on screen."
      },
      optionExplanations: {
        vi: ["Speech là đầu vào ngôn ngữ thường gặp, nhưng noise là nhiễu tín hiệu chứ không phải dạng đầu ra ngôn ngữ tự nhiên điển hình.", "Đúng nhất trong các lựa chọn: lời nói và văn bản viết là các dạng ngôn ngữ mà hệ NLP xử lý hoặc tạo; ví dụ trợ lý nghe câu nói rồi hiển thị câu trả lời.", "Noise có thể lẫn trong âm thanh đầu vào, nhưng không phải bản thân ngôn ngữ; văn bản viết là dạng hợp lệ còn noise không phải một đầu ra NLP điển hình.", "Noise và value không nêu các dạng ngôn ngữ tự nhiên đầu vào/đầu ra; value có thể là kết quả số của tác vụ riêng nhưng đáp án ghép này không phù hợp."],
        en: ["Speech is a common language input, but noise is signal interference rather than a typical natural-language output form.", "Best among the choices: speech and written text are language forms that NLP systems process or generate; for example, an assistant hears speech and displays a reply.", "Noise can be mixed into an audio input, but it is not itself language; written text is valid, while noise is not a typical NLP output.", "Noise and value do not identify natural-language input/output forms; a value can be a task-specific numeric result, but this pair does not fit the question."]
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
        vi: "CBOW và Skip-gram là hai kiến trúc mạng nông dùng để học vector từ, nên C đúng. Chúng là hai lựa chọn mô hình chứ không phải hai lớp của cùng một mạng, và CBOW không phải mạng hồi quy RNN. Ví dụ đời thường: từ câu “Please bring fresh coffee”, CBOW dùng các từ xung quanh để dự đoán từ giữa, còn Skip-gram dùng một từ để dự đoán các từ lân cận.",
        en: "CBOW and Skip-gram are shallow neural architectures for learning word vectors, so C is correct. They are alternative models rather than two layers of one network, and CBOW is not a recurrent neural network. Everyday example: from “Please bring fresh coffee,” CBOW uses surrounding words to predict a center word, while Skip-gram uses a word to predict nearby words."
      },
      optionExplanations: {
        vi: ["Sai: CBOW và Skip-gram là hai kiến trúc thay thế nhau, không phải hai lớp cấu thành một mạng Word2Vec duy nhất.", "Sai: CBOW dự đoán từ đích từ ngữ cảnh mà không cần hồi quy qua chuỗi trạng thái như RNN.", "Đúng: cả CBOW lẫn Skip-gram là mạng nơ-ron nông được huấn luyện để học biểu diễn từ từ ngữ cảnh.", "Sai vì A và B không đúng, nên không thể chọn “All of the others”; chỉ phát biểu C đúng."],
        en: ["Incorrect: CBOW and Skip-gram are alternative architectures, not two layers that make up one Word2Vec network.", "Incorrect: CBOW predicts a target word from its context without recurrently passing through sequence states as an RNN does.", "Correct: CBOW and Skip-gram are both shallow neural networks trained to learn word representations from context.", "Incorrect because A and B are false, so “All of the others” cannot be selected; only C is true."]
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
        vi: "Parser phân tích đầu vào theo ngữ pháp và tạo biểu diễn cấu trúc như cây cú pháp, nên đáp án là B. Compiler thường bao gồm bước parsing nhưng còn thực hiện các bước biên dịch khác, vì vậy khóa A trong nguồn cần được sửa. Ví dụ đời thường: parser có thể phân tích “Please close the door” để nhận ra please là từ yêu cầu và close the door là cụm mệnh lệnh.",
        en: "A parser analyzes input under a grammar and produces a structural representation such as a parse tree, so B is correct. A compiler commonly includes parsing along with other compilation stages, so the source key A needs correction. Everyday example: a parser can analyze “Please close the door” to identify please as a request marker and close the door as the command phrase."
      },
      optionExplanations: {
        vi: ["Compiler là chương trình dịch mã và thường gọi parser như một bước bên trong; nó còn kiểm tra kiểu, tối ưu hoặc sinh mã nên rộng hơn định nghĩa trực tiếp.", "Đúng: parser kiểm tra cấu trúc theo ngữ pháp và tạo cây hoặc biểu diễn cú pháp cho đầu vào.", "Painter là công cụ vẽ, không phân tích cú pháp ngôn ngữ theo bộ quy tắc.", "Easydraw không phải tên chuẩn của phần mềm phân tích ngữ pháp hay tạo cấu trúc cú pháp."],
        en: ["A compiler translates code and commonly calls a parser as one internal stage; it also performs tasks such as type checking, optimization, or code generation, so it is broader than the direct definition.", "Correct: a parser checks structure against a grammar and produces a syntax tree or other structural representation.", "A painter is a drawing tool, not software that parses language according to grammar rules.", "Easydraw is not a standard name for software that analyzes grammar and creates syntactic structure."]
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
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "Một số hệ OCR dùng mô hình ngôn ngữ hoặc xử lý văn bản để cải thiện nhận dạng, nhưng nhận dạng ký tự cũng có thể chủ yếu dựa trên thị giác. Đề không chỉ rõ kiến trúc hay muốn hỏi khả năng sử dụng NLP, nên không thể chấm phát biểu này như một mệnh đề đúng với mọi hệ OCR. Ví dụ đời thường: ứng dụng quét hóa đơn có thể dùng ngữ cảnh giá tiền để sửa ký tự bị đọc nhầm, nhưng một bộ đọc chữ đơn giản cũng có thể chỉ dựa vào hình ảnh.",
        en: "Some OCR systems use language models or text processing to improve recognition, while character recognition can also rely mainly on visual methods. Without a specified architecture or an explicit can-use interpretation, the statement cannot be graded as universally true of OCR. Everyday example: a receipt-scanning app may use price context to correct a misread character, while a basic character reader may rely only on the image."
      },
      optionExplanations: {
        vi: ["TRUE có thể đúng nếu câu có nghĩa là một hệ OCR cụ thể dùng mô hình ngôn ngữ để sửa kết quả; ví dụ ngữ cảnh tổng hóa đơn giúp phân biệt 8 với B. Câu không nói rõ là “có thể” hay “luôn luôn”.", "FALSE có thể hợp lý nếu OCR được hiểu hẹp là nhận dạng ký tự từ hình ảnh và không nhất thiết dùng NLP; nhưng nhiều sản phẩm kết hợp OCR với xử lý ngôn ngữ, nên khẳng định phủ định tuyệt đối cũng không an toàn."],
        en: ["TRUE can be correct if the claim means that a particular OCR system uses a language model to correct output; for example, receipt totals can help distinguish 8 from B. The prompt does not clarify whether it means can or always.", "FALSE can be reasonable if OCR is narrowly defined as recognizing characters from images without necessarily using NLP; however, many products combine OCR with language processing, so an absolute denial is also unsafe."]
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
        vi: "Bài toán decoding tìm chuỗi trạng thái ẩn có xác suất cao nhất khi đã biết chuỗi quan sát và tham số HMM, nên chọn C. Thuật toán Viterbi giải bài toán này bằng quy hoạch động thay vì liệt kê mọi chuỗi trạng thái. Ví dụ đời thường: từ các lần bạn mở ô và dữ liệu mưa, mô hình có thể suy ra chuỗi trạng thái thời tiết có khả năng cao nhất trong tuần.",
        en: "Decoding finds the most probable hidden-state sequence given the observations and HMM parameters, so C is correct. The Viterbi algorithm solves it efficiently using dynamic programming instead of enumerating all state sequences. Everyday example: from observations such as carrying an umbrella and rainfall data, a model can infer the most likely sequence of weather states during the week."
      },
      optionExplanations: {
        vi: ["Evaluation thường tính xác suất chuỗi quan sát theo mô hình, như P(dữ liệu mưa | HMM), chứ không chọn chuỗi trạng thái ẩn tốt nhất.", "Likelihood estimation thường nói đến tính hoặc ước lượng độ hợp lý; cách gọi có thể chồng lấn với evaluation, nhưng không nêu rõ yêu cầu tìm chuỗi trạng thái nhất khả năng.", "Đúng: decoding tìm chuỗi trạng thái ẩn tối ưu từ các quan sát; Viterbi là thuật toán kinh điển cho việc này.", "Learning ước lượng tham số HMM từ dữ liệu, chẳng hạn xác suất chuyển giữa trạng thái; đây khác với giải mã chuỗi khi mô hình đã cho."],
        en: ["Evaluation usually computes the probability of an observation sequence under a model, such as P(rain data | HMM), rather than selecting the best hidden-state sequence.", "Likelihood estimation commonly refers to computing or estimating likelihood; terminology may overlap with evaluation, but it does not specifically state that the most likely state sequence is sought.", "Correct: decoding finds the optimal hidden-state sequence from observations; Viterbi is the standard algorithm for this task.", "Learning estimates HMM parameters from data, such as transition probabilities between states; this differs from decoding with a given model."]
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
        vi: "Add-1 cộng một vào mọi số đếm và thường phân bổ quá nhiều khối xác suất cho các n-gram chưa thấy khi từ vựng lớn, nên A là đáp án điển hình. Đây là nhận xét thường gặp với dữ liệu thưa, không phải định lý đúng cho mọi bộ dữ liệu hoặc mọi giá trị k trong add-k. Ví dụ đời thường: trong dữ liệu đơn hàng quán cà phê ít, cộng một cho mọi cặp từ có thể dành quá nhiều xác suất cho những cặp chưa từng xuất hiện.",
        en: "Add-1 adds one to every count and often allocates excessive probability mass to unseen n-grams with a large vocabulary, making A the standard answer. This is a common sparse-data observation rather than a theorem for every dataset or every add-k setting. Everyday example: with few coffee-shop orders, adding one to every word pair can reserve too much probability for pairs never observed."
      },
      optionExplanations: {
        vi: ["Add-1 cộng hằng số 1 cho mọi sự kiện; với từ vựng lớn và dữ liệu thưa, lượng xác suất cộng vào các sự kiện chưa thấy có thể quá cao.", "Add-k cộng một giá trị k; tác động tùy k và dữ liệu. Khi k=1 nó trùng Add-1, nhưng câu hỏi thường nhắm đến Add-1 cụ thể.", "Witten-Bell phân bổ xác suất cho sự kiện chưa thấy dựa trên số loại đã quan sát và tần suất, thường tránh cộng một đồng loạt.", "Good-Turing ước lượng khối xác suất sự kiện chưa thấy từ số sự kiện xuất hiện một lần; đây là kỹ thuật làm trơn khác, không phải đáp án điển hình được hỏi."],
        en: ["Add-1 adds a constant of 1 to every event; with a large vocabulary and sparse data, the added mass for unseen events can be excessive.", "Add-k adds a value k, so its effect depends on k and the data. At k=1 it is Add-1, but the question conventionally targets Add-1 specifically.", "Witten-Bell allocates probability to unseen events using the number of observed types and token counts, rather than uniformly adding one.", "Good-Turing estimates unseen-event mass from the number of events seen once; it is another smoothing method, not the conventional answer being targeted."]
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
        vi: "Phân tích diễn ngôn nghiên cứu quan hệ giữa các câu và cách văn bản trước đó định hướng việc hiểu câu tiếp theo. Vì câu hỏi nhấn mạnh ngữ cảnh liên câu nên chọn C. Ví dụ đời thường: sau câu “I left my umbrella by the door”, câu “Can you bring it?” được hiểu nhờ liên kết diễn ngôn với câu trước.",
        en: "Discourse analysis studies relationships across sentences and how preceding text guides interpretation of the next sentence. The question emphasizes this cross-sentence context, so C is correct. Everyday example: after “I left my umbrella by the door,” the sentence “Can you bring it?” is understood through its discourse link to the earlier sentence."
      },
      optionExplanations: {
        vi: ["Pragmatics xem xét ý định và ngữ cảnh giao tiếp rộng; ví dụ câu hỏi “Can you pass the salt?” có thể là lời nhờ. Nhưng ảnh hưởng từ câu đứng ngay trước được gọi cụ thể hơn là diễn ngôn.", "Syntax nghiên cứu cấu trúc và trật tự từ bên trong câu, như vị trí chủ ngữ trong “The bus arrived”; nó không chủ yếu mô tả tác động của câu trước.", "Đúng: discourse phân tích mạch liên kết giữa câu và văn bản, như đại từ it nối về chiếc ô được nhắc ở câu trước.", "Semantics nghiên cứu nghĩa quy ước của câu và từ; quan hệ diễn giải liên câu được xử lý ở cấp diễn ngôn, dù hai lĩnh vực có giao thoa."],
        en: ["Pragmatics considers speaker intent and broader context; for example, “Can you pass the salt?” can function as a request. The effect of the immediately preceding sentence is more specifically discourse.", "Syntax studies structure and word order within a sentence, as in the subject position in “The bus arrived”; it does not primarily describe the effect of the prior sentence.", "Correct: discourse analyzes links across sentences and texts, such as it referring back to the umbrella mentioned in the previous sentence.", "Semantics studies conventional meanings of words and sentences; interpretation across sentences is handled at the discourse level, though the fields can interact."]
      },
      theory: "index.html#dien-ngon"
    },
    {
      id: 61,
      prompt: "Where the additional variables does are added in HMM?",
      options: ["Temporal model", "Reality model", "Probability model", "In all three models, temporal, reality and probability model"],
      sourceKey: "A",
      topic: "models",
      type: "single",
      answers: [0],
      status: "conditional",
      explanation: {
        vi: "HMM mô hình hóa chuỗi theo thời gian bằng trạng thái ẩn và quan sát, nhưng đề không nói additional variables là biến nào hay được thêm vào mô hình gì. Câu chữ bị lỗi và các tên mô hình chưa được định nghĩa, nên không đủ căn cứ chọn duy nhất A. Ví dụ đời thường: một mô hình có thể suy ra trạng thái thời tiết ẩn từ quan sát mang ô, nhưng ví dụ đó không xác định “additional variables” trong câu hỏi muốn nói gì.",
        en: "An HMM represents sequences over time using hidden states and observations, but the question never identifies the additional variables or the model being extended. The garbled wording and undefined model names provide insufficient evidence for a unique answer A. Everyday example: a model might infer hidden weather states from umbrella observations, but that example does not establish what “additional variables” means in this question."
      },
      optionExplanations: {
        vi: ["Temporal model có thể gợi ý cấu trúc theo thời gian, nhưng đề không định nghĩa thuật ngữ này hoặc biến nào được thêm vào đó.", "Reality model không được giải thích trong câu; không thể biết đây là tên mô hình cụ thể hay lỗi chép.", "Probability model là cách gọi quá rộng: HMM vốn đã là mô hình xác suất, nhưng đề không nói biến nào được thêm.", "Lựa chọn này khẳng định cả ba loại mô hình cùng nhận biến bổ sung, nhưng không có định nghĩa hoặc ngữ cảnh để kiểm chứng; vì vậy vẫn không thể chấm chắc chắn."],
        en: ["Temporal model may suggest a time-based structure, but the prompt does not define this term or identify which variables are added to it.", "Reality model is not explained in the question; it is unclear whether this is a specific model name or a transcription error.", "Probability model is too broad: an HMM is already probabilistic, but the prompt does not say which variables are added.", "This choice claims all three model types receive additional variables, but there are no definitions or context to verify that claim, so grading remains uncertain."]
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
        vi: "Coreference Resolution nhóm các biểu thức cùng chỉ một thực thể trong văn bản, nên chọn B. Tác vụ này bao gồm nhiều kiểu mention và rộng hơn việc chỉ giải quyết đại từ. Ví dụ đời thường: trong “Maya bought a bike. She rides it daily”, hệ thống nối She với Maya và it với a bike.",
        en: "Coreference Resolution groups mentions that refer to the same entity in a text, so B is correct. It covers several mention types and is broader than resolving pronouns alone. Everyday example: in “Maya bought a bike. She rides it daily,” a system links She to Maya and it to a bike."
      },
      optionExplanations: {
        vi: ["Anaphora Resolution giải quyết biểu thức hồi chỉ dựa vào nội dung trước đó; nó có thể xử lý She trong ví dụ, nhưng không bao quát mọi loại quan hệ đồng tham chiếu.", "Đúng và rộng nhất: coreference resolution nhóm mọi mention cùng chỉ một thực thể, như Maya và She hoặc a bike và it.", "Noun Resolution không phải tên chuẩn thống nhất cho tác vụ xác định các biểu thức cùng chỉ một thực thể; nó có thể bị hiểu hẹp là danh ngữ.", "Pronoun Resolution chỉ tập trung vào đại từ như She và it; coreference cũng xử lý tên riêng và danh ngữ như Maya và a bike."],
        en: ["Anaphora resolution resolves a backward reference using earlier text; it can handle She in the example but does not cover every kind of coreference relation.", "Correct and broadest: coreference resolution groups all mentions of the same entity, such as Maya and She or a bike and it.", "Noun Resolution is not a consistently standard name for linking expressions that refer to one entity; it could be interpreted narrowly as noun phrases.", "Pronoun Resolution focuses only on pronouns such as She and it; coreference also handles names and noun phrases such as Maya and a bike."]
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
        vi: "Realization chuyển một kế hoạch diễn đạt thành cấu trúc và câu chữ cụ thể theo ngữ pháp, nên chọn C. Text planning và sentence planning quyết định nội dung hoặc cách tổ chức trước giai đoạn hiện thực hóa đó. Ví dụ đời thường: từ kế hoạch nhắc “cuộc hẹn lúc 3 giờ, mang theo giấy tờ”, realization tạo câu “Your appointment is at 3; please bring your documents.”",
        en: "Realization converts a sentence plan into concrete grammatical structure and wording, so C is correct. Text planning and sentence planning make content or organization decisions before that realization stage. Everyday example: from a reminder plan containing “appointment at 3, bring documents,” realization produces “Your appointment is at 3; please bring your documents.”"
      },
      optionExplanations: {
        vi: ["Text planning tổ chức nội dung và mạch văn bản ở cấp toàn bài, chẳng hạn chọn lời chào rồi mới đến thông tin cuộc hẹn.", "Sentence planning quyết định nội dung và cách diễn đạt của từng câu, như chọn nhắc giờ hẹn trước hay yêu cầu mang giấy tờ trước.", "Đúng: text realization biến kế hoạch câu thành dạng ngôn ngữ cụ thể, gồm từ ngữ và cấu trúc ngữ pháp.", "Không đúng vì text planning và sentence planning là các giai đoạn lập kế hoạch trước realization; chúng không cùng thực hiện việc ánh xạ kế hoạch câu thành cấu trúc câu."],
        en: ["Text planning organizes content and flow across a whole text, such as choosing to give a greeting before appointment details.", "Sentence planning chooses the content and phrasing of an individual sentence, such as whether to mention the appointment time before the request to bring documents.", "Correct: text realization turns a sentence plan into concrete language, including words and grammatical structure.", "Incorrect because text planning and sentence planning are planning stages before realization; they do not together perform the mapping from sentence plan to sentence structure."]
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
        vi: "A có thể được hiểu là một bộ phân tích hình thái dùng FST để kết hợp từ vựng với các ánh xạ chính tả giữa dạng từ vựng và dạng bề mặt. Đây không phải định nghĩa cấu phần của mọi FST và cũng không loại trừ mô hình hình thái hai mức ở C, nên khóa nguồn chỉ được giữ theo cách hiểu đó. Ví dụ đời thường: bộ phân tích có thể liên hệ dạng từ điển cat với dạng bề mặt cats và đánh dấu phần biến tố số nhiều.",
        en: "A is defensible when interpreted as an FST-based morphological analyzer combining lexical information with spelling mappings between lexical and surface forms. These are not universal components of every FST and do not exclude two-level morphology in C, so the source key is retained under that interpretation. Everyday example: an analyzer can relate the dictionary form cat to the surface form cats and mark the plural inflection."
      },
      optionExplanations: {
        vi: ["FST có thể kết hợp mục từ với các ánh xạ giữa dạng từ vựng và bề mặt, chẳng hạn cat + plural ↔ cats; đây là cách hiểu phù hợp với khóa nguồn, nhưng không phải mọi FST đều chứa đúng các thành phần này.", "FSA nhận diện chuỗi hợp lệ bằng trạng thái hữu hạn, nhưng không nhất thiết có từ vựng cùng các quan hệ chính tả/đầu ra như mô tả.", "Two-level morphology cũng dùng từ vựng và các ràng buộc giữa dạng từ vựng với dạng bề mặt; vì vậy C có thể chồng lấn về ý, khiến câu chưa phân biệt hoàn toàn mô hình.", "Stemmer Algorithm rút gọn dạng từ bằng quy tắc như removing -s để lấy cat từ cats; nó không nhất thiết bao gồm từ vựng và ánh xạ chính tả đầy đủ."],
        en: ["An FST can combine lexical entries with mappings between lexical and surface forms, such as cat + plural ↔ cats; this fits the source key's interpretation, but not every FST contains exactly these components.", "An FSA recognizes valid strings using finite states, but does not necessarily contain a lexicon and spelling/input-output relations as described.", "Two-level morphology also uses a lexicon and constraints between lexical and surface forms; C can therefore overlap in meaning, leaving the question incompletely discriminating.", "A stemmer algorithm reduces a word form by rules, such as removing -s to get cat from cats; it need not include a full lexicon and spelling mappings."]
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
        vi: "Phân đoạn luồng lời nói thành các đơn vị hoặc khoảng phù hợp có thể là tác vụ con phục vụ nhận dạng tiếng nói, nên A đúng theo cách chia tác vụ này. Một số hệ hiện đại học căn chỉnh hoặc ranh giới một cách ngầm định nên không nhất thiết có một mô-đun phân đoạn riêng. Ví dụ đời thường: khi chép một tin nhắn thoại dài, hệ thống có thể chia luồng âm thanh thành các khoảng lời nói trước khi chuyển thành chữ.",
        en: "Dividing a speech stream into useful units or intervals can be a subtask of speech recognition, making A correct under that task breakdown. Some modern systems learn alignments or boundaries implicitly and do not require a separate segmentation module. Everyday example: when transcribing a long voice message, a system may divide the audio stream into speech intervals before converting it to text."
      },
      optionExplanations: {
        vi: ["TRUE phù hợp nếu phân đoạn được xem là bước hỗ trợ trong pipeline nhận dạng, chẳng hạn chia bản ghi âm thành các đoạn lời nói để xử lý.", "FALSE có thể phù hợp nếu câu khẳng định mọi hệ nhận dạng đều phải có mô-đun phân đoạn riêng; hệ end-to-end có thể học ranh giới ngầm định. Vì đề không nói rõ cách hiểu, câu giữ tính điều kiện và không nên khái quát tuyệt đối."],
        en: ["TRUE fits when segmentation is treated as a supporting stage in a recognition pipeline, such as dividing a recording into speech segments for processing.", "FALSE can fit if the statement claims every recognizer must have a separate segmentation module; an end-to-end system may learn boundaries implicitly. Because the prompt does not specify this distinction, the claim is conditional and should not be generalized absolutely."]
      },
      theory: "index.html#tac-vu-ngon-ngu"
    }
  ]
});
