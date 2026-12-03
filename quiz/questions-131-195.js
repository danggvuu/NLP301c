window.NLP_QUIZ_PARTS=window.NLP_QUIZ_PARTS||[];window.NLP_QUIZ_PARTS.push({start:131,end:195,questions:[
  {
    id: 131,
    prompt: "What are the possible features of a text corpus in NLP?",
    options: ["Count of the word in a document", "Vector notation of the word", "Part of Speech Tag", "Basic Dependency Grammar", "All of the others"],
    sourceKey: "E", topic: "representations", type: "single", answers: [4], status: "standard",
    explanation: {
      vi: "Tần suất từ, biểu diễn vector, nhãn từ loại và quan hệ phụ thuộc đều có thể dùng làm đặc trưng văn bản. Vì vậy E bao quát tất cả các lựa chọn trên. Ví dụ thực tế: khi phân loại đánh giá quán ăn, hệ thống có thể đếm từ 'ngon', dùng vector của từ đó, nhận diện nó là tính từ và xác định nó bổ nghĩa cho món ăn nào.",
      en: "Word counts, vector representations, POS tags, and dependency relations can all serve as text features. Therefore E includes all the listed possibilities. Practical example: a restaurant-review classifier can count 'delicious', use its vector, identify it as an adjective, and determine which dish it describes."
    },
    optionExplanations: {
      vi: [
        "Số lần xuất hiện của từ là đặc trưng đếm hợp lệ; chẳng hạn 'ngon' xuất hiện ba lần có thể là tín hiệu đánh giá tích cực. Tuy nhiên lựa chọn này chỉ nêu một trong nhiều loại đặc trưng.",
        "Vector mã hóa từ thành các giá trị số để mô hình xử lý, chẳng hạn so sánh 'ngon' với 'tuyệt'. Đây là đặc trưng hợp lệ nhưng không bao quát các lựa chọn khác.",
        "Nhãn từ loại như danh từ hay tính từ cung cấp thông tin ngữ pháp hữu ích cho văn bản. Nó cũng là đặc trưng, nên không thể chỉ chọn riêng đặc trưng đếm hay vector.",
        "Quan hệ phụ thuộc cho biết từ nào làm chủ ngữ, bổ ngữ hoặc bổ nghĩa cho từ nào; ví dụ nối 'ngon' với 'phở'. Thông tin cấu trúc này có thể được mã hóa thành đặc trưng.",
        "Đây là lựa chọn đầy đủ: cả số đếm, vector, nhãn từ loại và quan hệ phụ thuộc đều có thể cung cấp đặc trưng cho mô hình NLP."
      ],
      en: [
        "Word frequency is a valid count feature; three occurrences of 'delicious', for example, may signal a positive review. This option covers only one of the available feature types.",
        "A vector encodes a word numerically for a model, for example to compare 'delicious' with 'excellent'. It is a valid feature representation but does not cover the other choices.",
        "A POS tag such as noun or adjective provides useful grammatical information. It is also a feature, so counts or vectors are not the only possibilities.",
        "Dependency relations identify subjects, complements, and modifiers; for example, they link 'delicious' to 'noodles'. This structural information can be encoded as features.",
        "This is the complete choice: counts, vectors, POS tags, and dependency relations can all supply features to an NLP model."
      ]
    },
    theory: "index.html#bieu-dien-hoc-may"
  },
  {
    id: 132,
    prompt: "What will be the perplexity value if you calculate the perplexity of an unsmoothed language model or corpus with unseen words?",
    options: ["Zero", "Infinity", "Any Non-Zero Value", "Inefficient"],
    sourceKey: "B", topic: "probability", type: "single", answers: [1], status: "conditional",
    explanation: {
      vi: "B đúng nếu một từ hoặc sự kiện kiểm tra được gán xác suất bằng 0, khiến xác suất chuỗi bằng 0 và perplexity tiến tới vô cực. Nếu từ lạ được ánh xạ sang UNK có xác suất dương hoặc bị loại khỏi phép đánh giá, kết luận này không tự động đúng. Ví dụ thực tế: bộ gợi ý tin nhắn chưa từng thấy 'matcha' và gán P(matcha | uống) = 0 sẽ làm xác suất câu kiểm tra 'uống matcha' bằng 0, dù các từ khác đều quen thuộc.",
      en: "B applies when a test word or event receives zero probability, making the sequence probability zero and perplexity infinite. Mapping unknown words to a positive-probability UNK token or excluding them from evaluation changes that conclusion. Practical example: a messaging predictor that assigns P(matcha | drink) = 0 makes the test sequence 'drink matcha' have zero probability even if its other words are familiar."
    },
    optionExplanations: {
      vi: [
        "Zero nhầm xác suất chuỗi với perplexity: xác suất bằng 0 làm nghịch đảo của nó tăng vô hạn, chứ không làm perplexity bằng 0.",
        "Infinity đúng theo giả định sự kiện chưa thấy có xác suất 0: perplexity là nghịch đảo xác suất chuỗi được chuẩn hóa theo độ dài, nên có giới hạn vô cực.",
        "Một giá trị dương hữu hạn chỉ có thể tính được khi mọi sự kiện được đánh giá có xác suất dương; điều đó không đúng với sự kiện xác suất 0 đang giả định. Cách viết 'any' cũng không xác định giá trị cần tìm.",
        "Inefficient mô tả hiệu quả tính toán hoặc hoạt động, không phải giá trị số của perplexity; một mô hình chạy nhanh vẫn có thể gán xác suất 0."
      ],
      en: [
        "Zero confuses sequence probability with perplexity: zero probability makes its inverse diverge rather than making perplexity zero.",
        "Infinity is correct when the unseen event has zero probability: perplexity is the length-normalized inverse sequence probability, which has an infinite limit here.",
        "A finite positive value requires positive probability for every evaluated event, contrary to the assumed zero-probability event. The word 'any' also fails to specify the required result.",
        "Inefficient describes computational or operational efficiency, not a numerical perplexity value; even a fast model can assign zero probability."
      ]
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
      vi: "Computer và computational thuộc họ từ phái sinh liên quan đến compute, với các hậu tố tạo từ vựng mới. Chúng không chỉ là hai dạng ngữ pháp của cùng một từ vị, nên B phù hợp. Ví dụ thực tế: khi đọc quảng cáo 'computer repair' và 'computational skills', ta gặp một danh từ chỉ thiết bị và một tính từ chỉ tính chất; đây không phải cặp số ít/số nhiều như computer/computers, cũng không hàm ý computational được tạo trực tiếp từ computer.",
      en: "Computer and computational belong to a derivational family related to compute, with suffixes forming new lexical items. They are not merely grammatical forms of one lexeme, so B fits. Practical example: advertisements for 'computer repair' and 'computational skills' use a device noun and a property adjective, unlike the singular/plural pair computer/computers; this does not imply that computational is derived directly from computer."
    },
    optionExplanations: {
      vi: [
        "Biến hình giữ nguyên từ vị và chỉ đổi thông tin ngữ pháp, như computer thành computers. Computer và computational khác từ vị và chức năng từ vựng, nên không thuộc kiểu này.",
        "Phái sinh tạo các từ vị mới trong họ compute, như danh từ computer và tính từ computational. Khác biệt này phù hợp với derivational morphology.",
        "Cliticization gắn một yếu tố phụ thuộc cú pháp vào từ chủ, như 'll trong I'll. Các hậu tố tạo từ của họ compute không phải ví dụ đang hỏi về clitic.",
        "Không chọn tất cả vì phái sinh, biến hình và cliticization là những quá trình khác nhau; cặp từ này minh họa phái sinh chứ không đồng thời minh họa cả ba."
      ],
      en: [
        "Inflection preserves the lexeme and changes grammatical information, as in computer/computers. Computer and computational differ lexically and therefore do not illustrate this process.",
        "Derivation creates new lexemes in the compute family, including the noun computer and the adjective computational. This distinction matches derivational morphology.",
        "Cliticization attaches a syntactically dependent element to a host, such as 'll in I'll. The word-forming suffixes in the compute family are not the clitic phenomenon asked about.",
        "All is unsuitable because derivation, inflection, and cliticization are distinct processes; this pair illustrates derivation rather than all three together."
      ]
    },
    theory: "index.html#hinh-thai"
  },
  {
    id: 134,
    prompt: "Which of the following is NOT a good example of cohesive device?",
    options: ["Discourse markers", "Pronouns", "Prepositions", "Demonstratives"],
    sourceKey: "C", topic: "discourse", type: "single", answers: [2], status: "conditional",
    explanation: {
      vi: "Trong phân loại nhập môn thường dùng, dấu hiệu diễn ngôn, đại từ và từ chỉ định là những ví dụ điển hình về phương tiện liên kết. C là đáp án dự kiến vì giới từ chủ yếu biểu thị quan hệ trong cụm từ, dù chúng vẫn có thể góp phần liên kết trong ngữ cảnh cụ thể. Ví dụ thực tế: trong 'Lan mua bánh. Cô ấy mang cái đó về; tuy nhiên, bánh đã nguội', 'cô ấy', 'cái đó' và 'tuy nhiên' nối các thông tin; 'về' chủ yếu chỉ hướng trong cách dùng này.",
      en: "In a common introductory taxonomy, discourse markers, pronouns, and demonstratives are typical cohesive devices. C is the intended answer because prepositions primarily express relations within phrases, although they can contribute to cohesion in context. Practical example: in 'Lan bought a cake. She took that home; however, it was cold', 'she', 'that', and 'however' connect information, whereas 'in' in 'in a box' mainly expresses a spatial relation."
    },
    optionExplanations: {
      vi: [
        "Dấu hiệu diễn ngôn như 'tuy nhiên' nêu quan hệ tương phản giữa hai ý, nên là ví dụ rõ về phương tiện liên kết và không phù hợp với yêu cầu chọn NOT.",
        "Đại từ như 'cô ấy' có thể quy chiếu lại Lan ở câu trước, giúp nối các câu mà không lặp tên; vì thế đây là phương tiện liên kết điển hình.",
        "Giới từ như 'in' trong 'in a box' chủ yếu xác lập quan hệ trong cụm từ, nên là đáp án dự kiến theo phân loại này. Điều đó không loại trừ vai trò liên kết của chúng trong ngữ cảnh khác.",
        "Từ chỉ định như 'điều đó' có thể trỏ lại cả sự việc vừa kể, nên tạo liên kết quy chiếu và không phải lựa chọn cần loại."
      ],
      en: [
        "Discourse markers such as 'however' express a contrast between ideas, making them clear cohesive devices rather than the requested NOT example.",
        "Pronouns such as 'she' can refer back to Lan in the preceding sentence and connect sentences without repeating a name, so they are typical cohesive devices.",
        "Prepositions such as 'in' in 'in a box' primarily establish relations within phrases, making this the intended answer in this taxonomy. This does not exclude cohesive uses in other contexts.",
        "Demonstratives such as 'that' can point back to a previously described event, creating referential cohesion rather than providing the requested exception."
      ]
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
      vi: "HMM bậc nhất giả định trạng thái ẩn hiện tại chỉ phụ thuộc trực tiếp vào trạng thái ẩn ngay trước nó. Vì vậy phát biểu phụ thuộc trực tiếp vào mọi trạng thái trước đó là sai. Ví dụ thực tế: trong một HMM gán từ loại cho tin nhắn, nhãn của từ thứ ba dùng xác suất chuyển từ nhãn thứ hai; ảnh hưởng của nhãn thứ nhất được truyền gián tiếp qua chuỗi, không phải một đầu vào trực tiếp riêng.",
      en: "A first-order HMM assumes that the current hidden state depends directly only on the immediately preceding hidden state. The claim of direct dependence on all previous hidden states is therefore false. Practical example: an HMM tagging a message uses the transition from the second tag to the third; the first tag influences the chain indirectly rather than through a separate direct dependency."
    },
    optionExplanations: {
      vi: [
        "True bỏ qua giả định Markov bậc nhất: P(s_t | s_1,...,s_{t-1}) được rút thành P(s_t | s_{t-1}), không giữ mọi trạng thái quá khứ làm phụ thuộc trực tiếp.",
        "False đúng vì HMM bậc nhất chỉ mô hình hóa trực tiếp chuyển tiếp từ trạng thái ngay trước; phụ thuộc gián tiếp qua chuỗi không làm phát biểu về 'all previous' trở thành đúng."
      ],
      en: [
        "True overlooks the first-order Markov assumption: P(s_t | s_1,...,s_{t-1}) reduces to P(s_t | s_{t-1}), rather than retaining direct dependencies on every past state.",
        "False is correct because a first-order HMM directly models only the transition from the preceding state; indirect dependence through the chain does not validate 'all previous'."
      ]
    },
    theory: "index.html#hmm"
  },
  {
    id: 136,
    prompt: "A frequently used statistical model inNLP",
    options: ["Stochestic", "Hybrid", "HMM", "Lengustic"],
    sourceKey: "C", topic: "models", type: "single", answers: [2], status: "standard",
    explanation: {
      vi: "HMM là mô hình xác suất cho chuỗi quan sát và trạng thái ẩn, từng được dùng rộng rãi trong xử lý ngôn ngữ và tiếng nói. Trong các lựa chọn, C nêu tên một mô hình thống kê cụ thể. Ví dụ thực tế: khi gán nhãn từ loại cho 'I book tickets', HMM xem các từ là quan sát và các nhãn đại từ, động từ, danh từ là trạng thái ẩn cần suy ra.",
      en: "An HMM is a probabilistic model of observations and hidden states that has been widely used in language and speech processing. Among the options, C names a specific statistical model. Practical example: when tagging 'I book tickets', an HMM treats the words as observations and pronoun, verb, and noun tags as hidden states to infer."
    },
    optionExplanations: {
      vi: [
        "Nếu 'Stochestic' định nói stochastic, nó chỉ tính chất ngẫu nhiên/xác suất của một nhóm phương pháp, chưa phải tên một mô hình cụ thể như HMM.",
        "Hybrid mô tả cách kết hợp phương pháp, chẳng hạn luật và thống kê; bản thân tên này không chỉ ra một mô hình xác suất chuỗi cụ thể.",
        "HMM là Hidden Markov Model, có xác suất chuyển trạng thái và xác suất phát quan sát; đây chính là mô hình thống kê cụ thể được hỏi.",
        "'Lengustic' có vẻ là cách viết lỗi của linguistic, một mô tả liên quan ngôn ngữ; nó không nêu tên mô hình thống kê có tham số xác suất trong danh sách này."
      ],
      en: [
        "If 'Stochestic' means stochastic, it describes the random or probabilistic nature of a class of methods rather than naming a specific model such as an HMM.",
        "Hybrid describes combining methods, such as rules and statistics; the label alone does not specify a particular probabilistic sequence model.",
        "HMM stands for Hidden Markov Model and includes state-transition and observation-emission probabilities, so it names the specific statistical model sought.",
        "'Lengustic' appears to be a misspelling of linguistic, a language-related description; it does not name a statistical model with probability parameters here."
      ]
    },
    theory: "index.html#hmm"
  },
  {
    id: 137,
    prompt: "In linguistic morphology__ is the process for reducing inflected wor",
    options: ["Rooting", "Stemming", "Text-Proofing", "Both Rooting & Stemming"],
    sourceKey: "B", topic: "preprocessing", type: "single", answers: [1], status: "conditional",
    explanation: {
      vi: "Nếu phần bị cắt đang mô tả việc rút gọn các dạng biến hình về thân từ, thuật ngữ phù hợp trong các lựa chọn là stemming. Thân từ thu được không nhất thiết là một mục từ hợp lệ trong từ điển. Ví dụ thực tế: công cụ tìm kiếm có thể rút 'connected' và 'connecting' về 'connect' để tìm cùng nhóm kết quả; một bộ stemmer khác cũng có thể tạo thân từ không dùng độc lập.",
      en: "If the truncated definition concerns reducing inflected forms to stems, stemming is the matching option. The resulting stem need not be a valid dictionary word. Practical example: a search engine may reduce 'connected' and 'connecting' to 'connect' to retrieve the same results; other stemming outputs need not be standalone words."
    },
    optionExplanations: {
      vi: [
        "Rooting không phải tên thao tác chuẩn thường dùng cho bước rút dạng từ về stem trong NLP; hơn nữa căn tố ngôn ngữ học không nhất thiết trùng với stem do thuật toán tạo ra.",
        "Stemming là thao tác cần chọn nếu phần đề thiếu đang nói đến việc rút các dạng biến hình về thân từ, chẳng hạn connected thành connect.",
        "Text-Proofing liên quan kiểm tra hoặc hiệu đính văn bản, như phát hiện lỗi chính tả, không phải phép rút thân từ được mô tả.",
        "Không cần ghép Rooting với Stemming: theo cách hiểu đã nêu, thuật ngữ đúng là stemming và đề không cung cấp cơ sở xem rooting là tên tương đương."
      ],
      en: [
        "Rooting is not the usual standard label for reducing word forms to stems in NLP; a linguistic root also need not equal an algorithmic stem.",
        "Stemming is the appropriate choice if the missing text describes reducing inflected forms to stems, for example connected to connect.",
        "Text-Proofing concerns checking or editing text, such as finding spelling errors, rather than the described reduction to stems.",
        "There is no need to combine Rooting with Stemming: under the stated interpretation, stemming is the relevant term and the prompt does not establish rooting as an equivalent label."
      ]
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
      vi: "Gán nhãn từ loại xác định một từ trong ngữ cảnh đang đóng vai trò danh từ, động từ hay từ loại khác. Vì duck có thể là danh từ hoặc động từ, A là tác vụ trực tiếp giải quyết câu hỏi này. Ví dụ thực tế: trong 'Feed the duck', duck là danh từ chỉ con vịt; trong lời cảnh báo 'Duck!', nó là động từ yêu cầu cúi xuống.",
      en: "POS tagging identifies whether a word in context functions as a noun, verb, or another part of speech. Since duck can be a noun or a verb, A is the task that directly addresses this question. Practical example: duck is an animal noun in 'Feed the duck' but a verb telling someone to lower their head in 'Duck!'."
    },
    optionExplanations: {
      vi: [
        "Gán nhãn từ loại trực tiếp xuất nhãn danh từ hoặc động từ cho duck dựa trên câu chứa nó, đúng với quyết định đề bài yêu cầu.",
        "Phân tích từ vựng có thể liệt kê các mục duck và các từ loại khả dĩ, nhưng tên tác vụ chuyên biệt để chọn từ loại đang dùng trong ngữ cảnh là POS tagging.",
        "Phân tích ngữ nghĩa phân biệt nội dung như con vịt với hành động cúi xuống và có thể hỗ trợ, nhưng đầu ra được hỏi ở đây là nhãn từ loại, không phải mô tả nghĩa.",
        "Phân tích ngữ dụng xét ý định và tình huống giao tiếp, như vì sao ai đó hét 'Duck!'; nó không phải tên trực tiếp của bước gán nhãn danh từ/động từ."
      ],
      en: [
        "POS tagging directly assigns a noun or verb tag to duck using its sentence context, matching the decision requested in the question.",
        "Lexical analysis may list entries for duck and their possible categories, but the specialized task of choosing the category used in context is POS tagging.",
        "Semantic analysis distinguishes meanings such as the bird and the lowering action and may help, but the requested output is a POS tag rather than a meaning description.",
        "Pragmatic analysis considers intentions and situations, such as why someone shouts 'Duck!'; it is not the direct name for assigning noun/verb tags."
      ]
    },
    theory: "index.html#pos-ner"
  },
  {
    id: 139,
    prompt: "Which sentence describes inflectional morphology?",
    options: ["Adding a morpheme to produce a new word but the same lexeme.", "Adding a morpheme to produce a new word and different lexeme.", "Adding a morpheme to produce the same word but different lexeme.", "Adding a morpheme to produce the same sentence but different lexeme."],
    sourceKey: "A", topic: "morphology", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Biến hình tạo một dạng từ mang thông tin ngữ pháp mới nhưng vẫn thuộc cùng một từ vị, như cat và cats. Vì vậy A đúng nếu 'new word' được hiểu là dạng từ mới. Ví dụ thực tế: danh sách mua sắm ghi 'one apple' hoặc 'three apples'; hậu tố -s đổi số lượng ngữ pháp, không tạo một loại vật mới hay một từ vị khác.",
      en: "Inflection produces a grammatical word form while preserving the lexeme, as in cat and cats. Thus A is correct when 'new word' means a new word form. Practical example: a shopping list has 'one apple' or 'three apples'; -s changes grammatical number without creating a new kind of object or a different lexeme."
    },
    optionExplanations: {
      vi: [
        "Đúng nếu 'new word' nghĩa là dạng từ mới: thêm -s vào apple tạo apples nhưng cả hai vẫn thuộc từ vị APPLE.",
        "Tạo từ vị khác là đặc điểm phái sinh, như teach thành teacher; nó không mô tả biến hình giữ cùng từ vị như apple/apples.",
        "Mệnh đề 'same word but different lexeme' không nêu được quan hệ biến hình: điều cần giữ là từ vị, trong khi dạng từ có thể thay đổi.",
        "Biến hình tác động đến dạng từ và thông tin ngữ pháp của từ, không được định nghĩa bằng việc tạo cùng một câu với từ vị khác."
      ],
      en: [
        "Correct if 'new word' means a new word form: adding -s to apple gives apples while both belong to the lexeme APPLE.",
        "Creating a different lexeme characterizes derivation, as in teach/teacher, rather than the lexeme-preserving inflection in apple/apples.",
        "'Same word but different lexeme' does not express the inflectional relationship: the lexeme is preserved while the word form may change.",
        "Inflection concerns word forms and their grammatical information, not producing the same sentence with a different lexeme."
      ]
    },
    theory: "index.html#hinh-thai"
  },
  {
    id: 140,
    prompt: "What refers to a situation where the context of a phrase gives it multiple interpretation",
    options: ["Lexical Ambiguity", "Scope Ambiguity", "Semantic Ambiguity", "Pragmatic Ambiguity"],
    sourceKey: "D", topic: "semantics", type: "single", answers: [3], status: "conditional",
    explanation: {
      vi: "D phù hợp nếu các cách hiểu khác nhau xuất phát từ hoàn cảnh giao tiếp hoặc ý định người nói. Nếu thiếu giả định đó, cách mô tả chung về nhiều cách hiểu chưa phân biệt rõ mơ hồ ngữ dụng với mơ hồ ngữ nghĩa. Ví dụ thực tế: 'Ở đây lạnh quá' có thể chỉ báo nhiệt độ hoặc ngầm nhờ người bên cạnh đóng cửa sổ; tình huống giúp suy ra ý định chứ không đổi nghĩa từ 'lạnh'.",
      en: "D fits if the alternative interpretations arise from the communicative situation or the speaker's intention. Without that assumption, the broad wording does not clearly distinguish pragmatic ambiguity from semantic ambiguity. Practical example: 'It is cold here' may report the temperature or indirectly ask someone to close a window; the situation supplies the intention without changing the word cold."
    },
    optionExplanations: {
      vi: [
        "Mơ hồ từ vựng do một từ có nhiều nghĩa, như bank là ngân hàng hoặc bờ sông. Đây không phải trọng tâm nếu 'context' đang chỉ ý định trong hoàn cảnh giao tiếp.",
        "Mơ hồ phạm vi liên quan cách lượng từ hoặc phủ định chi phối nhau, như 'không phải ai cũng đến'. Đề không nêu cấu trúc phạm vi như vậy.",
        "Mơ hồ ngữ nghĩa là ứng viên theo cách hiểu rộng về nhiều nghĩa; chỉ khi giới hạn context ở tình huống và ý định người nói mới ưu tiên D hơn lựa chọn này.",
        "Mơ hồ ngữ dụng phù hợp với giả định đã nêu: cùng lời nói về cái lạnh có thể là thông báo hoặc lời nhờ đóng cửa tùy người nghe và hoàn cảnh."
      ],
      en: [
        "Lexical ambiguity comes from a word with multiple senses, such as bank for a financial institution or a river edge. That is not the focus if context means communicative intention.",
        "Scope ambiguity concerns the interaction of quantifiers or negation, as in 'not everyone came'. The question does not specify such a scope configuration.",
        "Semantic ambiguity is a candidate under a broad reading of multiple meanings; D is preferred only when context specifically means the situation and speaker intention.",
        "Pragmatic ambiguity fits the stated assumption: the same remark about cold can be a report or a request to close a window depending on the listener and situation."
      ]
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
      vi: "Lemmatization đưa một dạng từ về từ gốc chuẩn trong từ điển, thường dựa vào thông tin hình thái và từ loại. Soundex, độ tương đồng cosine và n-gram không thực hiện tác vụ chuẩn hóa này. Ví dụ thực tế: khi tìm bài viết về 'child', hệ thống có thể đưa 'children' về lemma child để khớp truy vấn dù hai dạng không chỉ khác nhau ở một hậu tố đơn giản.",
      en: "Lemmatization maps a word form to its dictionary base form, often using morphology and POS information. Soundex, cosine similarity, and n-grams do not perform this normalization task. Practical example: a search for 'child' can also retrieve articles containing 'children' by mapping children to the lemma child, despite the irregular form."
    },
    optionExplanations: {
      vi: [
        "Lemmatization tạo dạng mục từ như children thành child, nên trực tiếp đáp ứng yêu cầu đưa từ khóa về dạng cơ sở.",
        "Soundex mã hóa tên hoặc từ theo cách phát âm gần nhau để hỗ trợ so khớp, chứ không suy ra lemma như child từ children.",
        "Cosine similarity đo mức gần nhau về hướng giữa hai vector; nó cần biểu diễn đầu vào và không tự biến một từ thành dạng từ điển.",
        "N-gram là chuỗi n đơn vị liên tiếp, như bigram 'young children'; tạo chuỗi này không đưa children về child."
      ],
      en: [
        "Lemmatization produces dictionary forms such as children to child, directly meeting the requirement to reduce a keyword to its base form.",
        "Soundex encodes names or words by approximate pronunciation for matching rather than deriving a lemma such as child from children.",
        "Cosine similarity measures directional similarity between vectors; it requires representations and does not itself convert a word to its dictionary form.",
        "An n-gram is a sequence of n consecutive units, such as 'young children'; creating this sequence does not change children to child."
      ]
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
      vi: "Cách tiếp cận ký hiệu biểu diễn tri thức ngôn ngữ bằng các ký hiệu và quy tắc tường minh. Vì vậy trong phân loại này nó còn được gọi là cách tiếp cận dựa trên luật, tức B. Ví dụ thực tế: chatbot đặt lịch có luật 'nếu người dùng nói hủy lịch thì hỏi mã đặt chỗ'; hành vi được mô tả trực tiếp bằng điều kiện và thao tác.",
      en: "A symbolic approach represents linguistic knowledge through explicit symbols and rules. In this taxonomy, it is also called a rule-based approach, so B is correct. Practical example: a booking chatbot uses the rule 'if the user asks to cancel, request the booking code', explicitly specifying its condition and action."
    },
    optionExplanations: {
      vi: [
        "CNN là một họ mạng nơ-ron học bộ lọc từ dữ liệu, không phải tên gọi khác của cách biểu diễn tri thức bằng ký hiệu và luật tường minh.",
        "Rule based Approach là tên phù hợp trong phân loại này vì hệ thống vận hành theo các luật đã biểu diễn, như luật xử lý yêu cầu hủy lịch.",
        "Corpus based nhấn mạnh việc dùng ngữ liệu làm bằng chứng hoặc dữ liệu học; nó không đồng nghĩa với symbolic, dù ngữ liệu có thể hỗ trợ xây dựng luật.",
        "Hybrid kết hợp nhiều cách tiếp cận, chẳng hạn luật với mô hình học từ dữ liệu; nó không phải tên thay thế riêng cho thành phần ký hiệu."
      ],
      en: [
        "A CNN is a neural-network family that learns filters from data, not another name for explicit symbolic knowledge and rules.",
        "Rule based Approach is the matching name in this taxonomy because the system follows represented rules, such as the cancellation-handling rule.",
        "Corpus based emphasizes using language collections as evidence or training data; it is not synonymous with symbolic, although corpora may inform rules.",
        "Hybrid combines approaches, such as rules and learned models, rather than serving as an alternative name for the symbolic component alone."
      ]
    },
    theory: "index.html#nlp-tong-quan"
  },
  {
    id: 143,
    prompt: "Parsing determines Parse Trees (Grammatical Analysis) for a given sentence.",
    options: ["TRUE", "FALSE"],
    sourceKey: "A", topic: "syntax", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Phân tích cú pháp xác định cấu trúc ngữ pháp của câu theo một mô hình ngữ pháp. Cây phân tích là một cách biểu diễn cấu trúc đó, nên phát biểu đúng. Ví dụ thực tế: với 'Lan mua bánh', parser có thể nhận diện 'Lan' là chủ ngữ và 'mua bánh' là cụm động từ; cây biểu diễn cách các phần này kết hợp, đôi khi có nhiều cây nếu câu mơ hồ.",
      en: "Parsing identifies a sentence's grammatical structure under a grammar. A parse tree represents that structure, so the statement is true. Practical example: for 'Lan buys bread', a parser can identify Lan as the subject and buys bread as the verb phrase; a tree represents their combination, with multiple trees possible for an ambiguous sentence."
    },
    optionExplanations: {
      vi: [
        "TRUE đúng vì parsing là phân tích cấu trúc ngữ pháp, có thể biểu diễn bằng cây thành phần hoặc cây phụ thuộc; nó không đòi hỏi mọi câu chỉ có một cây duy nhất.",
        "FALSE sẽ phủ nhận chức năng xây dựng cấu trúc của parsing. Việc một parser có thể trả nhiều phân tích không làm phát biểu về cây phân tích trở thành sai."
      ],
      en: [
        "TRUE is correct because parsing analyzes grammatical structure, which can be represented by constituency or dependency trees; it does not require a unique tree for every sentence.",
        "FALSE would deny parsing's structural-analysis role. A parser's ability to return multiple analyses does not invalidate the statement about parse trees."
      ]
    },
    theory: "index.html#tac-vu-ngon-ngu"
  },
  {
    id: 144,
    prompt: "\"He lifted the beetle with red cap.\" contain which type of ambiguity?",
    options: ["Lexical ambiguity", "Syntax Level ambiguity", "Referential ambiguity", "All of the mentioned"],
    sourceKey: "B", topic: "syntax", type: "single", answers: [1], status: "standard",
    explanation: {
      vi: "Cụm giới từ 'with red cap' có thể gắn với cụm danh từ hoặc cụm động từ, tạo các cấu trúc phân tích khác nhau. Đây là mơ hồ gắn kết cú pháp, nên B là đáp án phù hợp. Ví dụ thực tế: khi đọc chú thích ảnh này, ta có thể hiểu vật được nâng có mũ đỏ hoặc việc nâng gắn với một chiếc mũ đỏ như phương tiện; cách sau kém tự nhiên về đời sống nhưng vẫn cho thấy hai vị trí gắn cấu trúc. Từ beetle cũng có thể có nhiều nghĩa, nhưng điểm được kiểm tra ở đây là vị trí của cụm with.",
      en: "The prepositional phrase 'with red cap' can attach to the noun phrase or the verb phrase, yielding different parses. This is syntactic attachment ambiguity, so B fits. Practical example: a reader of this photo caption might take the lifted object to have a red cap or understand the cap as associated with the lifting, for instance as an instrument; the latter is less plausible in everyday life but illustrates the other attachment. Beetle can also have different senses, but the tested issue is where the with-phrase attaches."
    },
    optionExplanations: {
      vi: [
        "Mơ hồ từ vựng là khác nghĩa của một từ; beetle có thể gợi kiểu mơ hồ đó, nhưng nó không giải thích trực tiếp hai cách gắn cụm 'with red cap' đang được nhấn mạnh.",
        "Mơ hồ cú pháp là đáp án dự kiến vì 'with red cap' có thể bổ nghĩa cho danh ngữ beetle hoặc gắn vào hành động lifted, tạo hai cấu trúc.",
        "Mơ hồ quy chiếu đòi hỏi chưa rõ một biểu thức chỉ người hay vật nào, như he chỉ ai. Việc câu chứa he chưa tự nó chứng minh có nhiều đối tượng quy chiếu trong ngữ cảnh.",
        "Không đủ cơ sở chọn tất cả: sự mơ hồ gắn kết đã rõ, nhưng câu riêng lẻ không thiết lập đồng thời mơ hồ quy chiếu, dù có thể thảo luận thêm nghĩa của beetle."
      ],
      en: [
        "Lexical ambiguity concerns different senses of a word; beetle may invite that discussion, but it does not directly explain the highlighted alternative attachments of 'with red cap'.",
        "Syntactic ambiguity is intended because 'with red cap' can modify the beetle noun phrase or attach to the lifting action, producing different structures.",
        "Referential ambiguity requires uncertainty about which entity an expression denotes, such as who he refers to. The presence of he alone does not establish competing referents in context.",
        "All is not established: attachment ambiguity is clear, but the isolated sentence does not also establish referential ambiguity, even if beetle has lexical senses worth discussing."
      ]
    },
    theory: "index.html#mo-ho-ngu-canh"
  },
  {
    id: 145,
    prompt: "Examples of NLP?",
    options: ["Digital assistance, chatbots, Text summarization, text retrieval, sentiment analysis...", "Clustering and differentiating patterns.", "Deep Learning, Machine Learning, Al etc.", "None of Above"],
    sourceKey: "A", topic: "applications", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Trợ lý số, chatbot, tóm tắt, truy hồi văn bản và phân tích cảm xúc đều có thể xử lý ngôn ngữ tự nhiên. Các lựa chọn khác chủ yếu nêu kỹ thuật hoặc lĩnh vực rộng, nên A là nhóm ví dụ trực tiếp. Ví dụ thực tế: ứng dụng mua sắm trả lời câu hỏi 'đơn hàng ở đâu?', tóm tắt đánh giá và nhận biết lời phàn nàn đang dùng các tác vụ NLP khác nhau.",
      en: "Digital assistants, chatbots, summarization, text retrieval, and sentiment analysis can all involve natural language processing. The other choices mainly name general techniques or broader fields, making A the direct set of examples. Practical example: a shopping app answering 'Where is my order?', summarizing reviews, and detecting complaints uses several NLP tasks."
    },
    optionExplanations: {
      vi: [
        "Nhóm này liệt kê các ứng dụng trực tiếp làm việc với ngôn ngữ, từ đối thoại đến tóm tắt và phân tích cảm xúc, nên đáp ứng câu hỏi về ví dụ NLP.",
        "Phân cụm và phân biệt mẫu là kỹ thuật tổng quát, có thể áp dụng cho ảnh, số liệu hoặc văn bản; thiếu đối tượng ngôn ngữ nên không phải nhóm ví dụ trực tiếp nhất.",
        "Deep learning, machine learning và AI là phương pháp hoặc lĩnh vực rộng có thể phục vụ NLP, không phải bản thân các tác vụ ngôn ngữ cụ thể được yêu cầu.",
        "None of Above không phù hợp vì nhóm trợ lý số, chatbot và xử lý văn bản ở lựa chọn đầu đã cung cấp các ví dụ NLP rõ ràng."
      ],
      en: [
        "This group lists applications that directly handle language, from dialogue to summarization and sentiment analysis, so it answers the request for NLP examples.",
        "Clustering and pattern discrimination are general techniques applicable to images, numbers, or text; without a language object, they are not the most direct examples.",
        "Deep learning, machine learning, and AI are broad methods or fields that may support NLP rather than the concrete language tasks requested.",
        "None of Above is unsuitable because the first group already supplies clear NLP examples such as chatbots and text processing."
      ]
    },
    theory: "index.html#tac-vu-ngon-ngu"
  },
  {
    id: 146,
    prompt: "Dog is hyponym of",
    options: ["Forest", "Human", "Animal", "Automobile"],
    sourceKey: "C", topic: "semantics", type: "single", answers: [2], status: "standard",
    explanation: {
      vi: "Hyponym là từ chỉ một loại cụ thể nằm trong phạm trù rộng hơn. Chó là một loại động vật, nên dog là hyponym của animal. Ví dụ thực tế: khi cửa hàng phân loại sản phẩm cho thú nuôi, dog và cat đều có thể nằm dưới nhóm animal; phép thử là 'mọi con chó đều là động vật', không phải 'mọi động vật đều là chó'.",
      en: "A hyponym denotes a specific kind within a broader category. A dog is a kind of animal, so dog is a hyponym of animal. Practical example: a pet shop can place dog and cat under animal; the test is 'every dog is an animal', not 'every animal is a dog'."
    },
    optionExplanations: {
      vi: [
        "Forest là khu rừng, không phải loại sinh vật bao hàm dog; chó có thể ở trong rừng nhưng quan hệ nơi chốn không phải quan hệ 'là một loại'.",
        "Human chỉ người; chó không phải một loại người, dù cả người và chó đều thuộc phạm trù rộng hơn là động vật.",
        "Animal là phạm trù bao hàm dog: một con chó luôn là một động vật. Vì vậy dog là hạ danh và animal là thượng danh.",
        "Automobile là ô tô, một loại phương tiện; chó không thuộc phạm trù này nên không có quan hệ hạ danh được hỏi."
      ],
      en: [
        "Forest denotes a wooded area, not a biological category containing dogs; a dog can be in a forest, but location is not an 'is-a-kind-of' relation.",
        "Human denotes people; a dog is not a kind of human, even though both belong to the broader animal category.",
        "Animal includes dog: every dog is an animal. Thus dog is the hyponym and animal the hypernym.",
        "Automobile is a vehicle category; dogs are not members of it, so the requested hyponym relation does not hold."
      ]
    },
    theory: "index.html#ngu-nghia"
  },
  {
    id: 147,
    prompt: "Choose form the following areas where NLP can be useful.",
    options: ["Automatic Text Summarization", "Automatic Question-Answering Systems", "Information Retrieval", "All of the others"],
    sourceKey: "D", topic: "applications", type: "single", answers: [3], status: "standard",
    explanation: {
      vi: "NLP có thể hỗ trợ tóm tắt văn bản, trả lời câu hỏi và truy hồi thông tin. Vì cả ba lĩnh vực đều phù hợp, chọn D. Ví dụ thực tế: với một hợp đồng thuê nhà, ứng dụng có thể rút ra các điều khoản chính, trả lời 'tiền cọc bao nhiêu?' và tìm đúng đoạn nói về hoàn cọc.",
      en: "NLP can support text summarization, question answering, and information retrieval. Since all three areas are applicable, D is correct. Practical example: an app handling a rental agreement can summarize its terms, answer 'How much is the deposit?', and retrieve the clause about returning it."
    },
    optionExplanations: {
      vi: [
        "Tóm tắt tự động cần chọn hoặc diễn đạt lại nội dung quan trọng của văn bản, như điều khoản chính của hợp đồng; đây là ứng dụng NLP nhưng chưa bao quát tất cả.",
        "Hệ hỏi đáp cần hiểu câu hỏi và tìm hoặc tạo câu trả lời từ thông tin có sẵn, như số tiền cọc; NLP hữu ích trực tiếp cho tác vụ này.",
        "Truy hồi thông tin có thể dùng NLP để xử lý truy vấn và nội dung tài liệu, như tìm điều khoản hoàn cọc, dù không phải mọi hệ truy hồi đều cần phân tích ngôn ngữ sâu.",
        "Chọn tất cả vì NLP có thể hỗ trợ cả tóm tắt, hỏi đáp và truy hồi; ba lựa chọn đầu không loại trừ nhau."
      ],
      en: [
        "Automatic summarization selects or rephrases important text, such as the main terms of an agreement; it is an NLP application but does not cover all listed areas.",
        "Question-answering systems interpret questions and locate or generate answers from available information, such as the deposit amount; NLP directly supports this task.",
        "Information retrieval can use NLP to process queries and documents, such as locating a deposit-return clause, although not every retrieval system needs deep language analysis.",
        "All is correct because NLP can support summarization, question answering, and retrieval; the first three options are not mutually exclusive."
      ]
    },
    theory: "index.html#tac-vu-ngon-ngu"
  },
  {
    id: 148,
    prompt: "In NLP, the process of removing words like \"and\", \"is\", \"a\", \"an\", \"the\" from a sentence is called",
    options: ["Stemming", "Lemmatization", "Stop word", "All of the others"],
    sourceKey: "C", topic: "preprocessing", type: "single", answers: [2], status: "standard",
    explanation: {
      vi: "Việc loại các từ chức năng phổ biến trong danh sách dừng được gọi là loại bỏ stop words. C là lựa chọn chỉ khái niệm đó, dù việc có nên loại chúng còn tùy tác vụ. Ví dụ thực tế: hệ tìm kiếm có thể rút 'the price of a ticket' còn các từ nội dung 'price ticket' theo danh sách dừng; nhưng hệ dịch cần giữ nhiều từ chức năng để bảo toàn quan hệ ngữ pháp.",
      en: "Removing frequent function words from a stop list is called stop-word removal. C names the relevant concept, although whether to remove these words depends on the task. Practical example: a search system may reduce 'the price of a ticket' to the content words 'price ticket' using a stop list, whereas translation needs many function words to preserve grammatical relations."
    },
    optionExplanations: {
      vi: [
        "Stemming rút dạng của một từ, như tickets thành ticket, chứ không quyết định bỏ toàn bộ các từ như the hoặc and.",
        "Lemmatization đổi từ về lemma, như is thành be; nó không đồng nghĩa với xóa từ đó khỏi câu.",
        "Stop word là tên nhóm từ được nêu; thao tác chính xác là stop-word removal, tức loại các token có trong danh sách dừng của tác vụ.",
        "Không chọn tất cả vì rút thân từ, tìm lemma và loại từ dừng là ba phép xử lý khác nhau, dù có thể cùng xuất hiện trong một pipeline."
      ],
      en: [
        "Stemming reduces a word form, such as tickets to ticket, rather than deciding to remove entire words such as the or and.",
        "Lemmatization maps a word to its lemma, such as is to be; it does not mean deleting that word from the sentence.",
        "Stop word names the listed word category; the precise operation is stop-word removal, deleting tokens on the task's stop list.",
        "All is unsuitable because stemming, lemmatization, and stop-word removal are distinct operations, even when used in one pipeline."
      ]
    },
    theory: "index.html#corpus-pipeline"
  },
  {
    id: 149,
    prompt: "Which of the following techniques can be used to compute the distance between two word.. (select 2)",
    options: ["Lemmatization", "Euclidean distance", "Cosine Similarity", "N-grams"],
    sourceKey: "BC", topic: "representations", type: "multiple", answers: [1, 2], status: "conditional",
    explanation: {
      vi: "Với các từ đã được biểu diễn bằng vector, khoảng cách Euclidean và độ tương đồng cosine đều dùng để so sánh chúng. Cosine similarity là độ tương đồng chứ không phải khoảng cách; cách chuyển thông dụng là 1 trừ cosine similarity. Ví dụ thực tế: khi tìm từ gần 'cà phê' trong hệ gợi ý đồ uống, mô hình có thể so vector của nó với 'trà' bằng độ dài đoạn nối hai vector hoặc góc giữa chúng; hai phép đo có thể xếp hạng khác nhau nếu độ lớn vector khác nhau.",
      en: "For words represented as vectors, Euclidean distance and cosine similarity both support comparison. Cosine similarity is a similarity rather than a distance; a common dissimilarity is 1 minus cosine similarity. Practical example: a drink recommender can compare the vectors for coffee and tea by their straight-line separation or their angle; rankings can differ when vector magnitudes differ."
    },
    optionExplanations: {
      vi: [
        "Lemmatization chuẩn hóa dạng từ về lemma, không trả về độ xa hay độ gần giữa hai vector từ; vì vậy không phải một trong hai phép so sánh cần chọn.",
        "Khoảng cách Euclidean tính căn tổng bình phương chênh lệch các tọa độ, nên đo trực tiếp khoảng cách giữa hai từ đã vector hóa.",
        "Cosine similarity so hướng của hai vector khác 0 và được chọn theo nghĩa so sánh trong đề; 1 - cosine là độ bất tương đồng thông dụng, không nên đồng nhất similarity với một khoảng cách metric.",
        "N-gram là cách biểu diễn chuỗi con hoặc ngữ cảnh; nó có thể giúp xây dựng đặc trưng nhưng tự nó không phải phép đo khoảng cách giữa hai từ."
      ],
      en: [
        "Lemmatization normalizes a word form to a lemma rather than returning separation or similarity between word vectors, so it is not one of the two comparisons sought.",
        "Euclidean distance takes the square root of summed squared coordinate differences, directly measuring the distance between vectorized words.",
        "Cosine similarity compares the directions of nonzero vectors and is selected under the question's comparison interpretation; 1 - cosine is a common dissimilarity, and similarity should not be equated with a distance metric.",
        "An n-gram represents a subsequence or context; it can help construct features but is not itself a distance measure between two words."
      ]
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
      vi: "NLP nghiên cứu các phương pháp tính toán để xử lý ngôn ngữ con người và hỗ trợ giao tiếp. Trong các lĩnh vực được liệt kê, A phù hợp nhất với mô tả này. Ví dụ thực tế: ứng dụng dịch tin nhắn tiếng Việt sang tiếng Anh giúp hai người không cùng ngôn ngữ trao đổi, dựa trên việc xử lý nội dung ngôn ngữ của tin nhắn.",
      en: "NLP studies computational methods for processing human language and supporting communication. Among the listed fields, A best matches this description. Practical example: an app translating Vietnamese messages into English helps two people communicate by processing the linguistic content of their messages."
    },
    optionExplanations: {
      vi: [
        "NLP trực tiếp nghiên cứu xử lý ngôn ngữ con người, gồm dịch máy và đối thoại, nên là lĩnh vực phù hợp nhất với mô tả hỗ trợ giao tiếp này.",
        "Symbolic processing là cách thao tác trên ký hiệu có thể dùng trong nhiều bài toán AI; nó không riêng chỉ lĩnh vực nghiên cứu giao tiếp bằng ngôn ngữ tự nhiên.",
        "Decision support hỗ trợ lựa chọn hoặc ra quyết định, chẳng hạn chọn phương án giao hàng; giao tiếp ngôn ngữ có thể là giao diện nhưng không phải trọng tâm định nghĩa.",
        "Robotics tập trung vào hệ thống robot cảm nhận và hành động; robot có thể dùng NLP để nghe lệnh nhưng robotics không đồng nghĩa với lĩnh vực được mô tả."
      ],
      en: [
        "NLP directly studies human-language processing, including translation and dialogue, making it the best match for facilitating communication here.",
        "Symbolic processing manipulates symbols in many AI problems; it does not specifically name the field studying communication through natural language.",
        "Decision support helps select actions or make decisions, such as choosing a delivery plan; language may be an interface rather than its defining focus.",
        "Robotics concerns robots that perceive and act; a robot may use NLP to understand commands, but robotics is not equivalent to the described field."
      ]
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
      vi: "Phân tích hình thái khảo sát cấu trúc bên trong của từ, gồm thân từ và các phụ tố. D là lựa chọn chứa thành phần phân tích hình thái tương ứng với mô tả. Ví dụ thực tế: ứng dụng học tiếng Anh phân tích 'reusable' thành re- + use + -able để giải thích vì sao nhãn trên chai có nghĩa 'có thể dùng lại'.",
      en: "Morphological analysis examines the internal structure of words, including stems and affixes. D contains the morphological-analysis component that matches the description. Practical example: an English-learning app analyzes reusable as re- + use + -able to explain a bottle label meaning 'able to be used again'."
    },
    optionExplanations: {
      vi: [
        "Token là đơn vị dữ liệu sau phân đoạn, như reusable là một token; tên đơn vị này không phải quá trình phân tích cấu trúc bên trong của từ.",
        "Phân tích ngữ nghĩa xét nghĩa và cách kết hợp nghĩa; có thể dùng kết quả hình thái nhưng không phải tên chính xác cho việc nhận diện thân từ và phụ tố.",
        "Symbolic analysis là mô tả cách phân tích bằng ký hiệu nói chung, không xác định riêng mức cấu trúc từ mà câu hỏi đang nói đến.",
        "Lựa chọn này chứa phân tích hình thái, là bước nhận diện các thành phần như re-, use và -able; vì vậy khớp trực tiếp mô tả cấu trúc từ."
      ],
      en: [
        "A token is a segmented data unit, such as reusable as one token; naming the unit does not name the process of analyzing its internal structure.",
        "Semantic analysis concerns meaning and its composition; it can use morphological results but is not the precise label for identifying bases and affixes.",
        "Symbolic analysis broadly describes analysis using symbols and does not specifically identify the word-structure level in the question.",
        "This option includes morphological analysis, which identifies components such as re-, use, and -able and directly matches the description of word structure."
      ]
    },
    theory: "index.html#hinh-thai"
  },
  {
    id: 152,
    prompt: "What are the possible values of the variable?",
    options: ["Variables", "Literals", "Discrete variable", "Possible states of the world"],
    sourceKey: "D", topic: "probability", type: "single", answers: [3], status: "conditional",
    explanation: {
      vi: "Đề không xác định biến nào, miền giá trị của nó hoặc hệ biểu diễn đang sử dụng. D có thể phù hợp trong một mô hình trạng thái thế giới cụ thể, nhưng không thể suy ra chỉ từ câu hỏi hiện có. Ví dụ thực tế: biến 'phương tiện đi làm' có thể nhận các giá trị đi bộ, xe buýt hoặc xe máy; biến 'nhiệt độ' lại có miền số. Phải biết biến được định nghĩa thế nào trước khi chọn mô tả miền giá trị.",
      en: "The question does not identify the variable, its domain, or the representation being used. D could fit a particular possible-world model, but the supplied question alone does not establish it. Practical example: a commute-mode variable might take walking, bus, or motorbike as values, whereas temperature has a numerical domain. The variable must be defined before its possible values can be characterized."
    },
    optionExplanations: {
      vi: [
        "Variables thường là tên các biến cần gán giá trị; trong hệ biểu diễn bậc cao, giá trị cũng có thể là đối tượng biểu diễn biến. Chưa có định nghĩa nên chưa biết cách hiểu nào được dùng.",
        "Literals có thể chỉ giá trị viết trực tiếp trong chương trình, như 3 hoặc 'bus', hoặc một khái niệm trong logic. Khả năng phù hợp phụ thuộc hệ biểu diễn chưa được cung cấp.",
        "Discrete variable mô tả loại biến có miền hữu hạn hoặc đếm được, như số chuyến xe; nó không tự liệt kê miền giá trị của biến chưa được xác định.",
        "Possible states of the world phù hợp nếu biến được định nghĩa để nhận các trạng thái thế giới làm giá trị. Khóa nguồn D chưa đủ thay cho định nghĩa còn thiếu nên câu vẫn không chấm điểm."
      ],
      en: [
        "Variables usually names the variables to be assigned values; in a higher-order representation, values could themselves represent variables. The missing definition prevents choosing the intended reading.",
        "Literals can mean directly written program values such as 3 or 'bus', or a concept in logic. Their relevance depends on the unspecified representation.",
        "Discrete variable describes a variable with a finite or countable domain, such as a trip count; it does not itself list the domain of the unidentified variable.",
        "Possible states of the world fits if the variable is defined to take world states as values. Source key D cannot replace the missing definition, so the question remains ungraded."
      ]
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
      vi: "Nếu LP trong câu nguồn được dùng để chỉ xử lý ngôn ngữ tự nhiên, cả phân tích ngữ dụng, trích xuất thực thể và phân tích cú pháp đều thuộc phạm vi này. Theo giả định đó, D bao gồm tất cả các lựa chọn phù hợp. Ví dụ thực tế: với lời nhắn 'Đặt bàn cho Lan ở Hà Nội tối nay nhé', trợ lý có thể trích tên và địa điểm, phân tích quan hệ câu, rồi hiểu đây là yêu cầu đặt bàn chứ không chỉ thông báo.",
      en: "If LP in the source refers to natural language processing, pragmatic analysis, entity extraction, and syntactic analysis all fall within its scope. Under that assumption, D includes all applicable options. Practical example: for 'Book Lan a table in Hanoi tonight, please', an assistant can extract a name and location, analyze grammatical relations, and interpret the utterance as a booking request."
    },
    optionExplanations: {
      vi: [
        "Phân tích ngữ dụng giúp suy ra ý định đặt bàn từ lời nhắn; nó thuộc phạm vi NLP theo giả định LP = NLP, nhưng chỉ là một thành phần.",
        "Trích xuất thực thể nhận diện Lan và Hà Nội là các thực thể; đây là tác vụ NLP hợp lệ chứ không phải thành phần cần loại khỏi danh sách.",
        "Phân tích cú pháp xác định quan hệ giữa các từ trong yêu cầu, nên cũng nằm trong xử lý ngôn ngữ chứ không loại trừ hai tác vụ trên.",
        "Tất cả phù hợp khi LP có nghĩa NLP: hiểu ý định, nhận diện thực thể và phân tích cấu trúc đều là các tác vụ trong phạm vi này."
      ],
      en: [
        "Pragmatic analysis helps infer the booking intention from the message; it falls within NLP if LP means NLP, but it is only one component.",
        "Entity extraction identifies Lan and Hanoi as entities; this is a valid NLP task rather than an item to exclude.",
        "Syntactic analysis identifies grammatical relations in the request, so it also belongs to language processing and does not exclude the other tasks.",
        "All applies if LP means NLP: interpreting intention, extracting entities, and analyzing structure are all within its scope."
      ]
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
      vi: "A gần nhất với cách nhóm phân tích hình thái và từ vựng trong pipeline nhập môn vì nó nhắc đến cấu trúc từ và phân đoạn văn bản. Về kỹ thuật, phân đoạn đoạn văn hoặc câu là tác vụ riêng, còn B mô tả cú pháp và C thiên về ngữ nghĩa. Ví dụ thực tế: xử lý đánh giá 'The shoes were reusable.' có thể tách thành các token rồi nhận diện re- + use + -able; bước tách câu và bước phân tích hình thái vẫn cần được phân biệt.",
      en: "A is the closest match to an introductory pipeline grouping of morphological and lexical analysis because it mentions word structure and text segmentation. Technically, paragraph or sentence segmentation is a separate task, while B describes syntax and C concerns meaning. Practical example: processing 'The shoes were reusable.' can involve tokenization followed by analysis of re- + use + -able; sentence segmentation and morphological analysis should still be distinguished."
    },
    optionExplanations: {
      vi: [
        "Đây là mô tả gần nhất vì nhắc đến cấu trúc từ và xử lý đơn vị từ vựng. Chọn theo cách nhóm rộng của nguồn, không suy ra rằng phân đoạn mọi đoạn văn và câu đều là hình thái học.",
        "Chuyển chuỗi từ thành cấu trúc là phân tích cú pháp, như tạo cây chủ ngữ - vị ngữ, khác với phân tích thành phần bên trong một từ.",
        "Rút ra nghĩa từ điển hoặc nghĩa trong ngữ cảnh thuộc phân tích nghĩa; nó không định nghĩa nhiệm vụ nhận diện thân từ, phụ tố hay token.",
        "Không chọn tất cả vì B chuyển sang cấu trúc câu và C chuyển sang nghĩa; chúng là các mức phân tích khác với mô tả hình thái/từ vựng đang hỏi."
      ],
      en: [
        "This is the closest description because it mentions word structure and lexical units. It is selected under the source's broad grouping, without making all paragraph and sentence segmentation part of morphology.",
        "Turning a word sequence into structure is syntactic analysis, such as building a subject-predicate tree, rather than analyzing a word's internal components.",
        "Deriving dictionary or contextual meaning concerns semantic interpretation, not the identification of bases, affixes, or tokens.",
        "All is unsuitable because B concerns sentence structure and C concerns meaning, which are different analysis levels from the requested morphological/lexical description."
      ]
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
      vi: "Phân tích ngữ dụng xét cách hoàn cảnh giao tiếp, quan hệ xã hội và ý định người nói ảnh hưởng đến cách hiểu. D nêu đúng trọng tâm đó, còn các mô tả về cấu trúc chuỗi từ thuộc phân tích cú pháp. Ví dụ thực tế: ở bàn ăn, 'Bạn đưa giúp lọ muối được không?' thường là lời nhờ đưa muối, không phải bài kiểm tra xem người nghe có khả năng đưa tay hay không.",
      en: "Pragmatic analysis considers how communicative situations, social relations, and speaker intentions affect interpretation. D expresses that focus, whereas descriptions of word-sequence structure concern syntax. Practical example: at dinner, 'Can you pass the salt?' is normally a request to pass it rather than a test of the listener's physical ability."
    },
    optionExplanations: {
      vi: [
        "Biến chuỗi từ thành cấu trúc mô tả parsing, không cho biết người nói đang hỏi khả năng hay đưa ra lời nhờ trong một tình huống cụ thể.",
        "Chỉ lấy nghĩa từ điển hoặc nghĩa được mô tả chung chưa bao quát ý định giao tiếp và quan hệ xã hội; trọng tâm đặc trưng của ngữ dụng nằm ở D.",
        "Phần đọc được lặp mô tả cấu trúc và quan hệ giữa các từ, thuộc cú pháp; đoạn 'the v' bị thiếu không cung cấp mô tả rõ hơn về ý định giao tiếp.",
        "Đúng vì xét nội dung giao tiếp, bối cảnh xã hội và tác động của chúng đến cách dùng ngôn ngữ, như hiểu câu hỏi về lọ muối là lời nhờ lịch sự."
      ],
      en: [
        "Transforming a word sequence into structure describes parsing; it does not determine whether a speaker is asking about ability or making a request in context.",
        "Only extracting dictionary or broadly contextual meaning does not capture communicative intention and social relations; D states the distinctive pragmatic focus.",
        "The readable part repeats a description of word structure and relations, which concerns syntax; the truncated 'the v' does not supply a clearer account of communicative intention.",
        "Correct because it considers communicative content, social context, and their effect on language use, such as interpreting the salt question as a polite request."
      ]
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
      vi: "D là đáp án dự kiến trong cách trình bày nhập môn gộp phân tích hình thái vào phân tích từ vựng. Tuy nhiên hai thuật ngữ không hoàn toàn đồng nghĩa, vì phân tích từ vựng có thể bao gồm cả nhận diện hoặc phân đoạn token. Ví dụ thực tế: pipeline đọc đơn hàng có thể gọi bước tách 'books' thành một token và nhận diện book + -s chung là xử lý từ vựng; chỉ thao tác phân tích book + -s là phân tích hình thái.",
      en: "D is the intended answer in an introductory presentation that groups morphology under lexical analysis. The terms are not exact synonyms, since lexical analysis can also include token recognition or segmentation. Practical example: an order-processing pipeline may group recognizing books as a token and analyzing book + -s under lexical processing; only the latter operation is morphological analysis."
    },
    optionExplanations: {
      vi: [
        "Sentiment analysis xác định sắc thái như hài lòng hoặc bực bội trong đánh giá, không phải tên của quá trình phân tích cấu trúc từ.",
        "Pragmatic analysis xét ý định và ngữ cảnh giao tiếp, như câu nói là lời nhờ hay thông báo; nó khác mức thân từ và phụ tố.",
        "CNN là một kiến trúc mạng nơ-ron có thể dùng cho nhiều tác vụ, không phải tên đồng nghĩa của một mức phân tích ngôn ngữ.",
        "Lexical analysis là đáp án theo cách nhóm thuật ngữ của nguồn. Cần nhớ phạm vi của nó có thể rộng hơn morphology, nên đây không phải hai thuật ngữ tương đương tuyệt đối."
      ],
      en: [
        "Sentiment analysis identifies attitudes such as satisfaction or frustration in reviews, rather than naming the analysis of word structure.",
        "Pragmatic analysis concerns communicative intentions and context, such as a request versus a statement, rather than bases and affixes.",
        "CNN names a neural-network architecture usable for many tasks, not a synonym for a linguistic analysis level.",
        "Lexical analysis is intended under the source's terminology. Its scope can be broader than morphology, so the two terms are not universally interchangeable."
      ]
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
    sourceKey: "D", topic: "models", type: "single", answers: [3], status: "conditional",
    explanation: {
      vi: "Nếu đọc nguyên văn, Introduction không phải tên phương pháp học trong danh sách thuật ngữ thường gặp. Tuy nhiên nó có thể là lỗi chép của induction, vốn là một phương pháp học, nên chưa đủ cơ sở ép chấm D. Ví dụ thực tế: học tuyến xe buýt có thể bằng ghi nhớ số tuyến, so sánh với tuyến quen, suy ra từ quy tắc hoặc quy nạp từ nhiều chuyến đi; nếu Introduction định chỉ induction thì danh sách không còn cùng một đáp án loại trừ.",
      en: "Read literally, Introduction is not a usual learning-method label in this list. It may, however, be a transcription error for induction, which is a learning method, so D should not be forced without clarification. Practical example: one can learn bus routes by memorizing numbers, comparing familiar routes, applying rules, or inducing patterns from trips; if Introduction means induction, the intended exclusion changes."
    },
    optionExplanations: {
      vi: [
        "Memorization có thể được xem là học bằng ghi nhớ, như nhớ cặp số tuyến và điểm đến; việc nó nằm trong hệ phân loại nào cần dựa vào giáo trình.",
        "Analogy có thể chỉ học bằng tương tự, như dùng hiểu biết về một tuyến xe để suy ra cách dùng tuyến gần giống; đây là ứng viên hợp lý trong danh sách phương pháp học rộng.",
        "Deduction có thể xuất hiện trong các phân loại học hoặc suy luận dựa trên quy tắc, như áp dụng luật đổi tuyến; ranh giới giữa học và suy luận cần được giáo trình xác định.",
        "Introduction đọc nguyên văn nghĩa là phần giới thiệu, nên gợi ý đáp án nguồn D; nếu là lỗi của induction thì lại chỉ quy nạp, một phương pháp học. Vì hai cách đọc khác nhau, không ép chấm."
      ],
      en: [
        "Memorization can count as learning by retaining examples, such as route-number and destination pairs; its place in a taxonomy depends on the course.",
        "Analogy can mean learning by similarity, such as using a familiar bus route to understand a similar one; it is plausible in a broad learning-method list.",
        "Deduction can appear in classifications of rule-based learning or reasoning, such as applying a transfer rule; the course must define the learning/reasoning boundary.",
        "Read literally, Introduction means introductory material and suggests source answer D; if it is a typo for induction, it names a learning method instead. These readings prevent forced grading."
      ]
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
      vi: "Data bank và blood bank mở rộng nghĩa bank theo ý chung là nơi lưu trữ hoặc tập hợp một nguồn tài nguyên. Các nghĩa có liên hệ của cùng một từ tạo thành hiện tượng đa nghĩa, tức C. Ví dụ thực tế: bệnh viện nói đến blood bank để lưu máu, còn công ty nói đến data bank để lưu dữ liệu; cả hai giữ nét nghĩa kho dự trữ nhưng vật được lưu khác nhau.",
      en: "Data bank and blood bank extend bank through a related idea of storing or collecting a resource. Related senses of one word illustrate polysemy, so C is correct. Practical example: a hospital uses a blood bank to store blood, while a company uses a data bank to store data; both retain the repository idea but store different resources."
    },
    optionExplanations: {
      vi: [
        "Homophony nhấn mạnh các từ phát âm giống nhau, thường minh họa bằng through/threw; ở đây điểm chính là các nghĩa có liên hệ của bank, không chỉ sự giống âm.",
        "Synonymy đòi hỏi các từ có nghĩa gần nhau; blood bank và data bank không đồng nghĩa vì một nơi lưu máu, một nơi lưu dữ liệu.",
        "Polysemy phù hợp vì cùng hình thức bank có các nghĩa mở rộng liên quan đến nơi dự trữ nguồn tài nguyên.",
        "Hyponymy là quan hệ loại cụ thể với phạm trù rộng như dog/animal; đề đang minh họa liên hệ giữa các nghĩa của bank chứ không thiết lập hệ phân loại đó."
      ],
      en: [
        "Homophony emphasizes words sharing a pronunciation, as in through/threw; the point here is the related senses of bank rather than sound alone.",
        "Synonymy requires similar meanings; blood bank and data bank are not synonyms because one stores blood and the other data.",
        "Polysemy fits because the same form bank has related extended senses involving a repository of resources.",
        "Hyponymy relates a specific kind to a broader category, as in dog/animal; the question illustrates related senses of bank rather than establishing that taxonomy."
      ]
    },
    theory: "index.html#ngu-nghia"
  },
  {
    id: 159,
    prompt: "Natural Language Processing (NLP) is the field of",
    options: ["Artificial Intelligence", "Computer Science", "Linguistics", "All of the others"],
    sourceKey: "D", topic: "foundations", type: "single", answers: [3], status: "standard",
    explanation: {
      vi: "NLP là lĩnh vực liên ngành kết hợp khoa học máy tính, trí tuệ nhân tạo và ngôn ngữ học. Vì cả ba lĩnh vực đều đóng góp vào NLP, D là đáp án bao quát. Ví dụ thực tế: xây chatbot chăm sóc khách hàng cần phần mềm để chạy hệ thống, mô hình AI để suy ra phản hồi và hiểu biết ngôn ngữ học để xử lý từ loại, nghĩa và ngữ cảnh.",
      en: "NLP is an interdisciplinary field combining computer science, artificial intelligence, and linguistics. Since all three contribute to NLP, D is the inclusive answer. Practical example: building a customer-service chatbot requires software to run it, AI models to infer responses, and linguistic knowledge about grammar, meaning, and context."
    },
    optionExplanations: {
      vi: [
        "AI đóng góp các phương pháp suy luận và học cho xử lý ngôn ngữ; lựa chọn này đúng một phần nhưng bỏ qua khoa học máy tính và ngôn ngữ học.",
        "Khoa học máy tính cung cấp thuật toán, cấu trúc dữ liệu và hệ thống triển khai NLP; chỉ chọn nó sẽ bỏ qua hai lĩnh vực cũng phù hợp.",
        "Ngôn ngữ học cung cấp kiến thức về hình thái, cú pháp, nghĩa và sử dụng ngôn ngữ; đây là đóng góp quan trọng nhưng không phải toàn bộ tính liên ngành.",
        "Tất cả là đáp án bao quát vì NLP kết hợp đóng góp của cả AI, khoa học máy tính và ngôn ngữ học, thay vì buộc chỉ thuộc một lĩnh vực."
      ],
      en: [
        "AI contributes reasoning and learning methods for language processing; this is partly right but omits computer science and linguistics.",
        "Computer science supplies algorithms, data structures, and implementation systems for NLP; choosing it alone omits two other relevant fields.",
        "Linguistics provides knowledge of morphology, syntax, meaning, and language use; this is important but not the whole interdisciplinary picture.",
        "All is the inclusive answer because NLP combines AI, computer science, and linguistics rather than belonging exclusively to one of them."
      ]
    },
    theory: "index.html#nlp-tong-quan"
  },
  {
    id: 160,
    prompt: "How does the Statistical Approach work?",
    options: ["It uses statistical methods to resolve some of the difficulties in symbolic approach. It does this by harnessing various mathematical techniques and often using large text corpora to develop approximately generalized models of linguistic phenomena based on actual examples.", "It performs extensive analysis of linguistic phenomena through explicit representation of facts about language and well-understood knowledge representation schemas and associated algorithms.", "It harnesses various mathematical techniques and often uses large text corpora to develop approximately generalized models of linguistic phenomena based on actual examples.", "All of the others"],
    sourceKey: "A", topic: "models", type: "single", answers: [0], status: "conditional",
    explanation: {
      vi: "A và C đều mô tả việc học mô hình ngôn ngữ từ ví dụ bằng kỹ thuật toán học và ngữ liệu, vì nội dung C đã nằm trong A. B mô tả cách tiếp cận ký hiệu, nên D không phù hợp và câu chọn một đáp án không thể loại C một cách công bằng. Ví dụ thực tế: bộ lọc thư rác học từ nhiều email đã quan sát để ước lượng mẫu từ đáng ngờ; quá trình này khớp cả mô tả dài ở A lẫn phần mô tả ngữ liệu ở C, khác với việc chỉ viết tay luật chặn từ.",
      en: "A and C both describe developing language models from examples with mathematical techniques and corpora, because C is contained within A. B describes a symbolic approach, so D does not fit and a single-answer question cannot fairly reject C. Practical example: a spam filter learns suspicious word patterns from observed emails; this matches both A's longer description and C's corpus-based description, unlike relying solely on hand-written blocking rules."
    },
    optionExplanations: {
      vi: [
        "A mô tả hợp lý cách dùng thống kê và ngữ liệu để học từ ví dụ, đồng thời nói đến hạn chế của phương pháp ký hiệu. Nó bao hàm C nên khóa A không tạo ra đáp án duy nhất.",
        "B đặc trưng cho biểu diễn tri thức ký hiệu tường minh; thành phần này có thể kết hợp với thống kê trong hệ lai, nhưng chưa mô tả riêng cơ chế học từ ngữ liệu mà câu hỏi nhắm đến.",
        "C cũng mô tả đúng cơ chế thống kê từ ví dụ và lặp lại phần cốt lõi của A; không thể xem C kém hợp lệ chỉ vì ngắn hơn.",
        "D chỉ được biện hộ nếu đề nói rộng về một hệ lai chứa cả biểu diễn ký hiệu. Với nghĩa cách tiếp cận thống kê riêng, B không cùng mô tả với A và C; câu vẫn để ôn tập do A/C trùng nhau."
      ],
      en: [
        "A plausibly describes statistical learning from examples and corpora while mentioning limitations of symbolic methods. It includes C, so source key A does not establish a unique answer.",
        "B characterizes explicit symbolic knowledge representation; it can combine with statistics in a hybrid system, but does not specifically describe the corpus-learning mechanism targeted here.",
        "C also describes statistical learning from examples and repeats A's core content; being shorter does not make C less valid.",
        "D could be defended only under a broader hybrid-system interpretation that includes symbolic representation. For the statistical approach alone, B differs from A and C; A/C overlap keeps the question in review mode."
      ]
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
      vi: "Nếu mô hình gán xác suất 0 cho một sự kiện trong tập kiểm tra, log-likelihood âm vô cực dẫn đến perplexity vô cực. Vì vậy B đúng với giả định từ lạ không được ánh xạ sang UNK có xác suất dương hoặc xử lý bằng một quy ước khác. Ví dụ thực tế: mô hình đọc thực đơn chỉ biết 'trà xanh' nhưng gặp từ mới 'kombucha' có xác suất 0 trong tập kiểm tra; chỉ một sự kiện như vậy cũng làm mất giá trị perplexity hữu hạn của toàn tập.",
      en: "If the model assigns zero probability to a test event, negative-infinite log likelihood yields infinite perplexity. Therefore B holds when unknown words are not mapped to a positive-probability UNK token or handled by another evaluation convention. Practical example: a menu language model knows green tea but encounters a new word kombucha assigned probability zero; that single event prevents a finite perplexity for the entire test set."
    },
    optionExplanations: {
      vi: [
        "Perplexity không bằng xác suất từ mới: P = 0 dẫn đến log P âm vô cực và perplexity vô cực, không phải bằng 0.",
        "Infinity là kết quả theo quy ước giới hạn khi một sự kiện được chấm có xác suất 0; điều kiện này phải được kiểm tra thay vì chỉ nhìn nhãn unsmoothed.",
        "Không thể suy ra một số dương hữu hạn tùy ý khi có sự kiện xác suất 0. Perplexity hữu hạn chỉ trở lại nếu có xử lý như UNK xác suất dương theo quy ước đánh giá phù hợp.",
        "Inefficient không phải giá trị perplexity; câu hỏi đang hỏi hậu quả toán học của xác suất 0 chứ không hỏi thời gian hoặc tài nguyên tính toán."
      ],
      en: [
        "Perplexity is not the new word's probability: P = 0 gives negative-infinite log probability and infinite perplexity, not zero.",
        "Infinity is the limiting result when an evaluated event has zero probability; this condition must be checked rather than inferred solely from the label unsmoothed.",
        "An arbitrary finite positive value cannot follow from a zero-probability event. Finite perplexity requires handling such as a positive-probability UNK under the evaluation convention.",
        "Inefficient is not a perplexity value; the question concerns the mathematical consequence of zero probability rather than runtime or computational resources."
      ]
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
      vi: "Cụm 'meaningful base form' chỉ lemma, tức dạng từ điển có ý nghĩa của từ. Lemmatization nhắm đến dạng này, còn stemming có thể chỉ cho một thân từ không tồn tại độc lập. Ví dụ thực tế: trong tìm kiếm cửa hàng, lemmatizer có thể đổi 'studies' về study, trong khi một stemmer cắt hậu tố có thể cho studi; studi vẫn dùng làm khóa tìm kiếm nhưng không phải mục từ tiếng Anh thông thường.",
      en: "The phrase 'meaningful base form' points to a lemma, the meaningful dictionary form of a word. Lemmatization targets that form, whereas stemming may produce a stem that is not an independent word. Practical example: a shop's search system can lemmatize studies to study, whereas a suffix-based stemmer may produce studi; studi can be an indexing key without being an ordinary dictionary word."
    },
    optionExplanations: {
      vi: [
        "Lemmatization nhắm tới dạng từ điển như study từ studies, nên đáp ứng phần quan trọng 'meaningful base form' trong đề.",
        "Levenshtein distance đếm số thao tác chèn, xóa hoặc thay ký tự tối thiểu giữa hai chuỗi; nó đo khác biệt chính tả chứ không xác định lemma.",
        "Morphing không phải tên chuẩn của phép chuẩn hóa từ về lemma trong danh sách này; không nên nhầm cách gọi chung về biến đổi với lemmatization.",
        "Stemming cũng chuẩn hóa từ và có thể tình cờ cho từ hợp lệ, nhưng không bảo đảm dạng có nghĩa trong từ điển, như studies có thể thành studi; do đó A chính xác hơn."
      ],
      en: [
        "Lemmatization targets a dictionary form such as study from studies, satisfying the key phrase 'meaningful base form'.",
        "Levenshtein distance counts the minimum character insertions, deletions, or substitutions between strings; it measures spelling difference rather than identifying a lemma.",
        "Morphing is not the standard name for normalization to a lemma in this list; a general transformation label should not be confused with lemmatization.",
        "Stemming also normalizes words and may happen to yield a valid word, but does not guarantee a meaningful dictionary form, as studies may become studi; A is more precise."
      ]
    },
    theory: "index.html#hinh-thai-mo-rong"
  },
  {
    id: 163,
    prompt: "The study of the sound patterns in natural language and the rules that govern them is:",
    options: ["Phonetics", "Morphology", "Phonology", "Syntax"],
    sourceKey: "C", topic: "foundations", type: "single", answers: [2], status: "standard",
    explanation: {
      vi: "Âm vị học nghiên cứu hệ thống âm thanh và những quy luật tổ chức âm trong ngôn ngữ. Ngữ âm học tập trung vào đặc tính phát âm, âm học và tri giác của âm, nên C phù hợp hơn A. Ví dụ thực tế: khi học phát âm tiếng Anh, ta thấy hậu tố số nhiều -s có thể đọc /s/ trong cats và /z/ trong dogs theo âm đứng trước; việc mô tả quy luật phân bố này thuộc âm vị học.",
      en: "Phonology studies sound systems and the rules governing their organization in a language. Phonetics focuses on the articulatory, acoustic, and perceptual properties of sounds, making C the better match than A. Practical example: English plural -s is pronounced /s/ in cats and /z/ in dogs depending on the preceding sound; explaining this distribution is phonological analysis."
    },
    optionExplanations: {
      vi: [
        "Phonetics nghiên cứu cách tạo, truyền và nghe âm, như dây thanh có rung khi phát /z/ hay không; đề lại nhấn mạnh hệ thống mẫu âm và quy tắc chi phối chúng.",
        "Morphology nghiên cứu cấu trúc từ, như hậu tố số nhiều -s; quy luật chọn cách phát âm /s/ hay /z/ của hậu tố là khía cạnh âm vị được hỏi.",
        "Phonology là âm vị học, nghiên cứu cách các âm được tổ chức và phân bố theo quy tắc trong một ngôn ngữ, nên khớp trực tiếp đề.",
        "Syntax nghiên cứu cách từ kết hợp thành cụm và câu, chẳng hạn vị trí chủ ngữ; nó không phải cấp quy luật tổ chức âm thanh."
      ],
      en: [
        "Phonetics studies sound production, transmission, and perception, such as vocal-fold vibration in /z/; the stem instead emphasizes sound-system patterns and rules.",
        "Morphology studies word structure, such as the plural suffix -s; the rule choosing its /s/ or /z/ pronunciation is the phonological aspect asked about.",
        "Phonology studies the rule-governed organization and distribution of sounds within a language, directly matching the definition.",
        "Syntax studies how words combine into phrases and sentences, such as subject placement, rather than rules organizing speech sounds."
      ]
    },
    theory: "index.html#nlp-tong-quan"
  },
  {
    id: 164,
    prompt: "_____deals with the overall communicative and social content and its effect on interpretation.",
    options: ["Tokens", "Pragmatic Analysis", "Symbolic Analysis", "Morphical And Lexical Analysis"],
    sourceKey: "B", topic: "discourse", type: "single", answers: [1], status: "standard",
    explanation: {
      vi: "Ngữ dụng học xem xét ảnh hưởng của hoàn cảnh giao tiếp và bối cảnh xã hội đến ý nghĩa được hiểu. Vì vậy B khớp trực tiếp với mô tả của câu hỏi. Ví dụ thực tế: đồng nghiệp nói 'Sắp đến giờ họp rồi' khi bạn còn ngồi uống cà phê có thể đang nhắc bạn lên phòng họp; ý nhắc nhở được suy từ hoàn cảnh và quan hệ giữa hai người.",
      en: "Pragmatics examines how communicative situations and social context affect interpreted meaning. B therefore directly matches the description. Practical example: a colleague saying 'The meeting starts soon' while you are still having coffee may be prompting you to head to the meeting room; the reminder is inferred from the situation and relationship."
    },
    optionExplanations: {
      vi: [
        "Tokens là các đơn vị đầu vào như từng từ của câu nhắc họp; chúng không phải một phương pháp phân tích ảnh hưởng của bối cảnh xã hội.",
        "Pragmatic Analysis xét mục đích giao tiếp và hoàn cảnh để hiểu câu thông báo giờ họp có thể là lời nhắc, nên đúng với mô tả.",
        "Symbolic Analysis nói về việc dùng biểu diễn ký hiệu, có thể áp dụng ở nhiều mức; nó không riêng gọi tên phân tích ngữ cảnh giao tiếp.",
        "Phân tích hình thái và từ vựng làm việc với cấu trúc, dạng từ hoặc đơn vị từ vựng; chúng không trực tiếp giải thích hàm ý nhắc nhở của cả phát ngôn."
      ],
      en: [
        "Tokens are input units such as the words in the meeting reminder; they are not an analysis of social context's effects.",
        "Pragmatic Analysis uses communicative purpose and circumstances to interpret a statement about meeting time as a possible reminder, matching the description.",
        "Symbolic Analysis describes using symbolic representations across various levels; it does not specifically name communicative-context analysis.",
        "Morphological and lexical analysis concerns word structure, forms, or lexical units; it does not directly explain the utterance's implied reminder."
      ]
    },
    theory: "index.html#dien-ngon"
  },
  {
    id: 165,
    prompt: "Which of the following is not true input for the LP?",
    options: ["Image", "Text", "Types input", "Speech"],
    sourceKey: "A", topic: "foundations", type: "single", answers: [0], status: "conditional",
    explanation: {
      vi: "Nếu chỉ xét một pipeline ngôn ngữ văn bản hoặc tiếng nói truyền thống, ảnh có thể không phải đầu vào trực tiếp được giáo trình dự kiến. Tuy nhiên ảnh chứa chữ qua OCR và hệ thống ngôn ngữ đa phương thức vẫn có thể cung cấp đầu vào, nên không thể khẳng định A luôn là đầu vào không hợp lệ. Ví dụ thực tế: ứng dụng dịch biển hiệu có thể nhận ảnh chụp rồi OCR lấy chữ, trong khi ứng dụng dịch tin nhắn chỉ nhận văn bản gõ; câu trả lời phụ thuộc việc đang xét đầu vào toàn hệ thống hay riêng mô-đun xử lý văn bản.",
      en: "For a traditional text-or-speech language pipeline, an image may be outside the directly intended input types. However, text-bearing images through OCR and multimodal language systems can provide inputs, so A cannot universally be declared invalid. Practical example: a sign-translation app accepts a photo and extracts text with OCR, whereas a message translator accepts typed text; the answer depends on whether input means the whole system's input or only the text-processing module's input."
    },
    optionExplanations: {
      vi: [
        "Image có thể nằm ngoài đầu vào trực tiếp của một mô-đun NLP chỉ nhận văn bản, nhưng ảnh biển hiệu là đầu vào hợp lý của hệ OCR kết hợp NLP hoặc hệ đa phương thức; cần biết phạm vi LP.",
        "Text là đầu vào tự nhiên của nhiều hệ NLP, như nội dung tin nhắn cần dịch; việc nó là đầu vào trực tiếp hay đã qua xử lý vẫn phụ thuộc pipeline.",
        "'Types input' chưa có nghĩa rõ trong đề. Nếu định viết typed input thì có thể là văn bản gõ; không nên tự sửa rồi dùng cách hiểu đó để chấm loại một lựa chọn khác.",
        "Speech có thể là đầu vào của hệ ngôn ngữ nói, thường qua nhận dạng tiếng nói hoặc xử lý trực tiếp; một mô-đun chỉ nhận chữ lại cần bước chuyển đổi. Sự khác biệt phạm vi khiến câu cần ôn tập."
      ],
      en: [
        "Image may be outside the direct inputs of a text-only NLP module, but a sign photo is a valid input to OCR plus NLP or a multimodal system; LP's scope must be known.",
        "Text is a natural input to many NLP systems, such as messages to translate; whether it is direct or preprocessed input still depends on the pipeline.",
        "'Types input' is unclear. If it means typed input, it could refer to entered text; silently repairing it would not justify grading another option as excluded.",
        "Speech can enter a spoken-language system through recognition or direct processing, while a text-only module needs conversion first. This scope distinction supports review mode."
      ]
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
      vi: "Trong cách mô hình hóa NER bằng gán nhãn chuỗi, nhiều token đầu vào tương ứng với nhiều nhãn đầu ra. Khi xét cách biểu diễn đó, A là kiến trúc many-to-many, dù NER còn có các thiết kế theo span hoặc sinh văn bản. Ví dụ thực tế: với tin nhắn 'Lan visits Hanoi', hệ gán nhãn token có thể trả [B-PER, O, B-LOC], tức ba token vào và ba nhãn ra; câu hỏi đang xét dạng bài toán này chứ không xác định một kiến trúc mạng duy nhất.",
      en: "In sequence-labeling NER, multiple input tokens correspond to multiple output labels. Under that formulation, A is many-to-many, although NER can also use span-based or generative designs. Practical example: for 'Lan visits Hanoi', a token tagger may return [B-PER, O, B-LOC], giving three input tokens and three output labels; this describes the task formulation rather than a unique network architecture."
    },
    optionExplanations: {
      vi: [
        "Many to many phù hợp với NER gán nhãn token vì mỗi token trong chuỗi đầu vào nhận một nhãn tương ứng, kể cả nhãn O cho từ không thuộc thực thể.",
        "Many to one thường mô tả việc gom cả câu thành một nhãn, như phân loại cảm xúc; một nhãn toàn câu không thể chỉ vị trí của Lan và Hanoi trong NER dạng này.",
        "One to many thường mô tả một đầu vào tạo chuỗi đầu ra; nó không khớp cách đếm nhiều token vào và nhiều nhãn token ra đang giả định. Các thiết kế NER khác không bị loại trừ bởi kết luận này."
      ],
      en: [
        "Many to many matches token-labeling NER because every token in the input sequence receives a corresponding label, including O for non-entity tokens.",
        "Many to one typically maps a whole sentence to one label, as in sentiment classification; one sentence label cannot locate Lan and Hanoi in this NER formulation.",
        "One to many usually maps one input to an output sequence and does not match the assumed multiple tokens and multiple token labels. This does not exclude other NER designs."
      ]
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
      vi: "Do, eat và go có các dạng quá khứ bất quy tắc như did, ate và went. Chúng không tạo quá khứ theo quy tắc thêm -ed thông thường, nên B đúng. Ví dụ thực tế: kể chuyện hôm qua, ta nói 'I went home and ate dinner', không dùng goed hay eated; dạng quá khứ phải được học cùng từng động từ.",
      en: "Do, eat, and go have irregular past-tense forms such as did, ate, and went. They do not follow the regular -ed pattern, so B is correct. Practical example: recounting yesterday, one says 'I went home and ate dinner', not goed or eated; the past forms must be learned with the verbs."
    },
    optionExplanations: {
      vi: [
        "Regular verb tạo quá khứ theo mẫu thông thường như walk/walked; did, ate và went không theo mẫu này nên không thuộc nhóm được nêu ở A.",
        "Irregular verb đúng vì do/did, eat/ate và go/went có dạng quá khứ không tạo bằng quy tắc -ed thông thường.",
        "Complex verb thường gợi cấu trúc động từ phức hoặc nhiều thành phần; ba từ đơn ở đề được nhóm theo cách biến đổi quá khứ, không phải độ phức của cụm động từ.",
        "Normal verb không phải nhãn phân loại đối lập với regular/irregular trong câu này. Dù các động từ rất thông dụng, tần suất sử dụng không làm chúng thành động từ có quy tắc."
      ],
      en: [
        "A regular verb forms its past with the usual pattern, as in walk/walked; did, ate, and went do not follow that pattern.",
        "Irregular verb is correct because do/did, eat/ate, and go/went do not form their past tense with the ordinary -ed rule.",
        "Complex verb usually concerns multi-part verb structure; the three single verbs here are grouped by past-tense formation rather than verb-phrase complexity.",
        "Normal verb is not the relevant category opposing regular and irregular here. Being common everyday verbs does not make their inflection regular."
      ]
    },
    theory: "index.html#hinh-thai"
  },
  {
    id: 168,
    prompt: "Input layer ved sim unped per rature), one or more hiddenlayers and a output layer (w. one output per target",
    options: ["What needs to be chosen?", "Feedforeword network", "Neural network", "Recurrent network"],
    sourceKey: "C", topic: "models", type: "single", answers: [2], status: "conditional",
    explanation: {
      vi: "Mảnh câu về lớp đầu vào, lớp ẩn và lớp đầu ra phù hợp với mô tả chung của mạng nơ-ron. Nó cũng phù hợp với mạng truyền thẳng ở B, trong khi phần đề bị hỏng không cung cấp tiêu chí phân biệt B và C. Ví dụ thực tế: mạng dự đoán tiền điện từ số giờ bật điều hòa có thể nhận các đặc trưng ở lớp vào, xử lý ở lớp ẩn và xuất một số tiền; mô tả này vừa gọi được là neural network vừa có thể là feedforward network nếu không có kết nối hồi quy.",
      en: "The fragment about input, hidden, and output layers fits a general neural-network description. It also fits the feedforward network in B, and the damaged prompt provides no criterion that distinguishes B from C. Practical example: a network predicting an electricity bill can take air-conditioner usage features, process hidden layers, and output a cost; it is both a neural network and potentially a feedforward network if it has no recurrent connections."
    },
    optionExplanations: {
      vi: [
        "'What needs to be chosen?' có dạng câu hỏi phụ hơn là tên kiến trúc; vì đề đã hỏng, chưa rõ nó vốn là một lựa chọn hay phần chỉ dẫn bị đặt nhầm.",
        "Nếu 'Feedforeword' định nói feedforward thì mô tả lớp vào, lớp ẩn và lớp ra hoàn toàn có thể khớp; phần còn lại chưa nêu hướng kết nối để phân biệt nó với C.",
        "Neural network là tên tổng quát phù hợp với mảnh mô tả và khóa nguồn C, nhưng B là một trường hợp con cũng phù hợp nên không thể ép chọn riêng C.",
        "Recurrent network cũng có thể có đầu vào, thành phần ẩn và đầu ra; đề chưa cung cấp hoặc phủ nhận kết nối hồi quy. Cần bản gốc để biết kiến trúc cụ thể được hỏi."
      ],
      en: [
        "'What needs to be chosen?' reads like a secondary question rather than an architecture name; the damaged source leaves unclear whether it was an option or misplaced instruction.",
        "If 'Feedforeword' means feedforward, an input/hidden/output-layer description can fit it; the remaining text does not specify connection direction to distinguish it from C.",
        "Neural network is a suitable general label and matches source key C, but B is a compatible subtype, preventing a uniquely forced C.",
        "A recurrent network can also have input, hidden, and output components; the fragment neither supplies nor excludes recurrent connections. The original is needed to identify the intended architecture."
      ]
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
    sourceKey: "A", topic: "probability", type: "single", answers: [0], status: "conditional",
    explanation: {
      vi: "Ảnh hưởng của k đến perplexity phụ thuộc số đếm, kích thước từ vựng, cách xử lý OOV và phân bố dữ liệu đánh giá. k nhỏ có thể làm xác suất sự kiện chưa thấy rất thấp nhưng không đảm bảo perplexity luôn cao, nên cần chọn k bằng tập xác thực. Ví dụ thực tế: bộ gợi ý sau 'uống' đã thấy 'trà' 99 trong 100 lần, với V = 10 và k = 0,01 thì P(trà | uống) xấp xỉ 0,989, còn một từ trong từ vựng chưa đi sau 'uống' có xác suất khoảng 0,0001. Tập kiểm tra chủ yếu dùng 'trà' hay từ hiếm sẽ cho perplexity rất khác nhau.",
      en: "The effect of k on perplexity depends on counts, vocabulary size, OOV handling, and the evaluation distribution. A small k can assign very low probability to unseen events but does not guarantee high perplexity, so k should be selected with validation data. Practical example: after drink, a predictor has seen tea 99 times out of 100; with V = 10 and k = 0.01, P(tea | drink) is about 0.989, while an in-vocabulary word never seen after drink gets about 0.0001. A test set dominated by tea versus rare continuations yields very different perplexities."
    },
    optionExplanations: {
      vi: [
        "High perplexity có thể xảy ra nếu tập kiểm tra chứa nhiều sự kiện chưa thấy và k nhỏ cấp cho chúng rất ít xác suất. Chỉ biết k nhỏ chưa đủ bảo đảm kịch bản này.",
        "Trong mô hình xác suất rời rạc chuẩn, perplexity không nhỏ hơn 1, nên zero không được suy ra từ add-k. Đây là ràng buộc toán học của chỉ số, không phải căn cứ để ép chấm A trong đề thiếu dữ kiện.",
        "Low perplexity có thể xảy ra khi dữ liệu kiểm tra chủ yếu gồm các tiếp nối quen thuộc có xác suất cao; k nhỏ có thể giữ nhiều khối xác suất cho chúng. Cần dữ liệu để so với A.",
        "Perplexity có thể ít thay đổi trong một số cấu hình nhưng không có quy luật bất biến theo k: k xuất hiện trong cả tử và mẫu của xác suất làm trơn. Chưa đủ dữ kiện để chọn một hệ quả duy nhất."
      ],
      en: [
        "High perplexity is possible when the test set contains many unseen events that receive little probability under small k. Small k alone does not establish that scenario.",
        "For a standard discrete probability model, perplexity is at least 1, so add-k does not imply zero. This mathematical constraint does not justify forcing A in an underspecified question.",
        "Low perplexity is possible when test data mostly contains familiar, high-probability continuations; small k can retain more probability mass for them. Data is needed to compare this with A.",
        "Perplexity may change little in some settings, but it is not generally invariant to k: k appears in both the numerator and denominator of smoothed probabilities. A unique consequence cannot be selected from the supplied information."
      ]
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
      vi: "Phân tích cú pháp xét cách các từ kết hợp thành cấu trúc ngữ pháp của câu. Vì vậy trong các mức được đưa ra, mức câu ở A phù hợp nhất. Ví dụ thực tế: 'Lan gọi Nam' và 'Nam gọi Lan' dùng cùng các từ nhưng đổi chủ ngữ và đối tượng được gọi; muốn phân biệt phải xét quan hệ trong câu chứ không chỉ tra từng từ.",
      en: "Syntactic analysis examines how words combine into a sentence's grammatical structure. Among the listed levels, the sentence level in A is the best fit. Practical example: 'Lan calls Nam' and 'Nam calls Lan' contain the same words but reverse the caller and recipient; identifying the difference requires sentence relations rather than isolated dictionary entries."
    },
    optionExplanations: {
      vi: [
        "Sentence là mức phù hợp nhất trong các lựa chọn vì cú pháp xác định cấu trúc cụm từ và quan hệ ngữ pháp trong câu, như ai gọi ai.",
        "Word là mức thường xét dạng từ hoặc nghĩa từ; một từ riêng lẻ không đủ cho biết nó đang làm chủ ngữ hay tân ngữ trong câu cụ thể.",
        "Lexicon là kho mục từ và thuộc tính của chúng, không phải đơn vị câu mà bộ phân tích cú pháp đang xây dựng cấu trúc.",
        "Symbol là khái niệm đơn vị biểu diễn quá chung; việc parser dùng ký hiệu không có nghĩa nhiệm vụ cú pháp được phân loại ở mức ký hiệu riêng lẻ."
      ],
      en: [
        "Sentence is the best listed level because syntax determines phrase structure and grammatical relations within sentences, such as who calls whom.",
        "Word is typically the level for word forms or lexical meaning; an isolated word does not establish its subject or object role in a particular sentence.",
        "Lexicon denotes a collection of lexical entries and their properties, not the sentence unit whose structure a parser constructs.",
        "Symbol is too general a representational unit; a parser's use of symbols does not classify syntactic analysis as isolated-symbol analysis."
      ]
    },
    theory: "index.html#tac-vu-ngon-ngu"
  },
  {
    id: 171,
    prompt: "For HMM Model, with N hidden states, V observable states, what is the dimension of State Transition Probability Matrix",
    options: ["N×V", "N×1", "N*N", "1 For HMM Model, with N hidden states, V observable states, what is the dimension of Emission Probability *N"],
    sourceKey: "C", topic: "models", type: "single", answers: [2], status: "conditional",
    explanation: {
      vi: "Theo ký hiệu HMM thường dùng và quy ước mỗi hàng là một trạng thái, ma trận chuyển A có kích thước N×N như lựa chọn C, còn ma trận phát B có kích thước N×V. Lựa chọn D chứa mảnh của một câu hỏi về ma trận phát, nên bản ghi bị lẫn nội dung và được để ôn tập thay vì âm thầm dựng lại đề. Ví dụ thực tế: HMM thời tiết có N = 2 trạng thái nắng/mưa và V = 3 quan sát mang ô/mặc áo mưa/không mang gì; bảng chuyển thời tiết là 2×2, bảng phát quan sát là 2×3 và phân bố trạng thái ban đầu có hai phần tử.",
      en: "In common HMM notation with states as rows, transition matrix A is N×N as in option C, while emission matrix B is N×V. Option D contains an embedded emission-matrix question fragment, so the mixed record remains for review instead of being silently reconstructed. Practical example: a weather HMM has N = 2 hidden states, sunny/rainy, and V = 3 observations, umbrella/raincoat/neither; its transition table is 2×2, emission table 2×3, and initial-state distribution has two entries."
    },
    optionExplanations: {
      vi: [
        "N×V phù hợp với bảng phát khi hàng là trạng thái ẩn và cột là quan sát. Nếu chỉ xét câu hỏi chuyển trạng thái ở phần đầu, đây là bảng khác; mảnh về emission trong D có thể là nguồn gây lẫn.",
        "N×1 có thể biểu diễn vector xác suất ban đầu theo cột. Nó chưa thể chứa mọi cặp trạng thái nguồn - đích cần cho bảng chuyển, trừ những trường hợp suy biến không được đề nêu.",
        "N*N tương ứng N×N và khớp bảng chuyển giữa N trạng thái nguồn và N trạng thái đích. Đây là kết luận cho phần stem đọc được, nhưng bản ghi vẫn không chấm vì D lẫn câu hỏi khác.",
        "D trộn '1', mảnh câu hỏi emission và '*N', nên chưa phải biểu thức kích thước xác định. Nếu định ghi 1×N thì có thể là vector hàng, nhưng không được tự sửa phần nguồn hỏng để chấm."
      ],
      en: [
        "N×V fits an emission table with hidden states as rows and observations as columns. For the opening transition-matrix question, this is a different table; D's emission fragment may explain the confusion.",
        "N×1 can represent a column vector of initial-state probabilities. It cannot hold all source-destination state pairs required for transitions except in unspecified degenerate cases.",
        "N*N denotes N×N and fits transitions from N source states to N destination states. This resolves the readable stem, but the mixed record remains ungraded because D contains another question.",
        "D mixes '1', an emission-question fragment, and '*N', so it is not a determinate dimension expression. If 1×N was intended, it might describe a row vector, but that repair cannot be assumed for grading."
      ]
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
      vi: "Through và threw có cách phát âm giống nhau nhưng khác cách viết và nghĩa. Đó là quan hệ đồng âm, tức homophony ở D. Ví dụ thực tế: trong 'She threw the ball through the window', threw chỉ hành động ném còn through chỉ hướng đi xuyên qua; người nghe phân biệt hai từ cùng âm /θruː/ nhờ vị trí và nghĩa trong câu.",
      en: "Through and threw have the same pronunciation but different spellings and meanings. That relationship is homophony, so D is correct. Practical example: in 'She threw the ball through the window', threw names the throwing action and through describes its path; listeners distinguish the shared sound /θruː/ using syntax and meaning."
    },
    optionExplanations: {
      vi: [
        "'Automymy' không phải nhãn thông dụng của quan hệ được minh họa ở đây. Nếu nguồn định nói antonymy thì đó là trái nghĩa, trong khi through và threw không phải một cặp nghĩa đối lập.",
        "Polysemy là một từ có nhiều nghĩa liên quan; through và threw là hai dạng viết và hai mục từ khác nhau, không phải các nghĩa liên quan của cùng một từ.",
        "Synonymy là gần nghĩa; hành động ném của threw không đồng nghĩa với quan hệ xuyên qua của through.",
        "Homophony đúng vì through và threw cùng cách phát âm /θruː/ nhưng khác cách viết và nghĩa."
      ],
      en: [
        "'Automymy' is not a usual label for the relation illustrated here. If antonymy was intended, that means opposite meanings, whereas through and threw are not opposites.",
        "Polysemy concerns related senses of one word; through and threw are distinct written forms and lexical items rather than related senses of one word.",
        "Synonymy means similar meaning; threw's throwing action is not synonymous with through's path relation.",
        "Homophony is correct because through and threw share the pronunciation /θruː/ while differing in spelling and meaning."
      ]
    },
    theory: "index.html#ngu-nghia"
  },
  {
    id: 173,
    prompt: "The words 'there' and their causes which of the following type of ambiguity?",
    options: ["Syntactic", "Semantic", "Phonological", "Pragmatic"],
    sourceKey: "C", topic: "semantics", type: "single", answers: [2], status: "standard",
    explanation: {
      vi: "There và their thường đồng âm nên người nghe có thể cần ngữ cảnh để phân biệt. Sự nhập nhằng do chuỗi âm giống nhau thuộc mức âm vị, tức C, còn chữ viết phân biệt rõ hai từ. Ví dụ thực tế: ứng dụng chuyển giọng nói thành chữ phải chọn there trong 'Put it there' và their trong 'It is their bag'; tín hiệu âm của riêng từ có thể giống nhau nên cần xét các từ xung quanh.",
      en: "There and their are typically homophones, so a listener may need context to distinguish them. This ambiguity from the same sound sequence is phonological, making C correct, while their written forms remain distinct. Practical example: a speech-to-text app must write there in 'Put it there' and their in 'It is their bag'; the isolated word's sound may be identical, requiring surrounding context."
    },
    optionExplanations: {
      vi: [
        "Syntactic ambiguity xảy ra khi cùng chuỗi từ có nhiều cấu trúc, như hai vị trí gắn cụm giới từ; cặp there/their trước hết tạo khó khăn do trùng âm, dù cú pháp giúp phân biệt.",
        "Semantic có liên quan đến nghĩa sau khi chọn từ, nhưng nguyên nhân cụ thể được đề minh họa là hai từ khác nhau phát âm giống nhau, nên nhãn âm vị chính xác hơn.",
        "Phonological đúng vì người nghe nhận cùng một chuỗi âm cho there và their trong nhiều giọng tiếng Anh; văn bản viết không có sự nhập nhằng âm thanh này.",
        "Pragmatic ambiguity liên quan ý định và tình huống giao tiếp; ngữ cảnh có thể giúp nhận dạng từ nhưng việc dùng ngữ cảnh không tự biến hiện tượng đồng âm thành mơ hồ ngữ dụng."
      ],
      en: [
        "Syntactic ambiguity gives one word sequence multiple structures, such as alternative prepositional-phrase attachments; there/their primarily creates a sound-based problem, although syntax helps resolve it.",
        "Meaning matters after word identification, but the specific cause illustrated is two words sharing a pronunciation, making phonological the more precise label.",
        "Phonological is correct because there and their share a sound sequence in many English accents; their written forms do not have this sound-based ambiguity.",
        "Pragmatic ambiguity concerns intention and communicative situation; context can help identify a word without making homophony a pragmatic ambiguity."
      ]
    },
    theory: "index.html#mo-ho-ngu-canh"
  },
  {
    id: 174,
    prompt: "Which of the following is not correct with respect to levels of semantic analysis?",
    options: ["Word level", "Character level", "Sentence level", "Utterance level"],
    sourceKey: "B", topic: "semantics", type: "single", answers: [1], status: "conditional",
    explanation: {
      vi: "Trong phân loại nhập môn theo nghĩa của từ, câu và phát ngôn, mức ký tự không phải một cấp ngữ nghĩa thường được liệt kê. Vì vậy B là đáp án dự kiến, dù các mô hình vẫn có thể học biểu diễn ký tự có ích cho xử lý nghĩa. Ví dụ thực tế: ứng dụng hỗ trợ mua sắm có thể xét nghĩa từ 'rẻ', nghĩa câu 'món này không rẻ' và hàm ý của lời nói đó trong cuộc mặc cả; việc tách chữ r và ẻ là một mức biểu diễn khác, không phải cấp nghĩa riêng trong phân loại này.",
      en: "In an introductory taxonomy of word, sentence, and utterance meaning, the character level is not usually listed as a semantic-analysis level. B is therefore intended, although models can still learn character representations useful for meaning-related tasks. Practical example: a shopping assistant can analyze the word cheap, the sentence 'This is not cheap', and that utterance in a bargaining situation; splitting cheap into letters is a different representation level rather than a separate meaning level in this taxonomy."
    },
    optionExplanations: {
      vi: [
        "Word level xét nghĩa của mục từ, như cheap nghĩa là giá thấp trong một cách dùng; đây là cấp phân tích nghĩa được công nhận trong hệ phân loại của đề.",
        "Character level là đáp án cần chọn theo phân loại này: ký tự là đơn vị biểu diễn, không phải cấp nghĩa thường được liệt kê cùng từ, câu và phát ngôn. Điều này không phủ nhận ký tự có thể góp phần mang nghĩa trong hệ chữ hoặc mô hình.",
        "Sentence level xét nghĩa kết hợp và tác động của phủ định, như 'not cheap' không có nghĩa như 'cheap'; vì vậy đây là một cấp phù hợp.",
        "Utterance level xét phát ngôn trong hoàn cảnh sử dụng; ranh giới với ngữ dụng tùy giáo trình nhưng nó nằm trong cách nhóm rộng được câu hỏi dùng."
      ],
      en: [
        "Word level concerns lexical meaning, such as cheap meaning low-priced in one use; it is a recognized meaning-analysis level in the question's taxonomy.",
        "Character level is the intended exception: characters are representation units rather than a meaning level normally listed alongside words, sentences, and utterances. This does not deny meaningful contributions from characters in writing systems or models.",
        "Sentence level concerns composed meaning and negation, as 'not cheap' differs from 'cheap', so it is an appropriate level.",
        "Utterance level considers an utterance in its use context; its boundary with pragmatics varies by course, but it belongs to the broad grouping used here."
      ]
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
      vi: "WordNet là cơ sở dữ liệu từ vựng tổ chức các nghĩa từ thành tập đồng nghĩa và liên kết chúng bằng quan hệ ngữ nghĩa. Vì vậy C chỉ đúng loại tài nguyên này. Ví dụ thực tế: ứng dụng học từ có thể tra nghĩa danh từ car, thấy automobile trong cùng tập đồng nghĩa ở nghĩa phù hợp và lần theo quan hệ đến phạm trù vehicle; WordNet không chỉ là danh sách chuỗi chữ.",
      en: "WordNet is a lexical database that organizes word senses into synonym sets and connects them through semantic relations. C therefore names the appropriate resource type. Practical example: a vocabulary app can look up a noun sense of car, find automobile in the corresponding synonym set, and follow a relation to vehicle; WordNet is more than a list of strings."
    },
    optionExplanations: {
      vi: [
        "Symbol quá chung: mọi dữ liệu máy tính đều có biểu diễn ký hiệu, nhưng nhãn này không mô tả đặc trưng tổ chức nghĩa từ và quan hệ từ vựng của WordNet.",
        "Word chỉ nói đến từ một cách chung chung; WordNet còn phân biệt các nghĩa và quan hệ giữa chúng, nên lexical là tên loại cơ sở dữ liệu chính xác hơn.",
        "Lexical là đáp án đúng vì WordNet tổ chức tri thức từ vựng theo synset và quan hệ ngữ nghĩa; dấu | đi kèm chỉ là ký tự nguồn được giữ nguyên.",
        "Annotation thường gợi dữ liệu được gán nhãn theo từng trường hợp xuất hiện trong corpus; WordNet chủ yếu là tài nguyên nghĩa từ, dù có thể được dùng để chú giải corpus."
      ],
      en: [
        "Symbol is too general: computer data has symbolic representations, but this label does not identify WordNet's organization of word senses and lexical relations.",
        "Word refers only broadly to words; WordNet distinguishes senses and their relationships, so lexical is the more precise database category.",
        "Lexical is correct because WordNet organizes lexical knowledge into synsets and semantic relations; the attached | is simply preserved source text.",
        "Annotation usually suggests labels assigned to individual occurrences in a corpus; WordNet is primarily a word-sense resource, although it can support corpus annotation."
      ]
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
    sourceKey: "A", topic: "models", type: "single", answers: [0], status: "conditional",
    explanation: {
      vi: "A chỉ là đáp án dự kiến khi 'rule-based' được giới hạn ở bộ gán nhãn có luật viết tay theo cách trình bày truyền thống. Các bộ gán nhãn dựa trên biến đổi như Brill có thể học luật tự động, nên A không phải thuộc tính luôn sai của toàn bộ nhóm này. Ví dụ thực tế: để gán can là danh từ trong 'the can rusted', chuyên gia có thể viết luật đổi nhãn sau the; bộ học biến đổi cũng có thể học một luật ngữ cảnh tương tự từ lỗi trên dữ liệu gán nhãn. Cùng hình thức luật không đồng nghĩa cùng cách tạo luật.",
      en: "A is intended only if 'rule-based' is restricted to traditional hand-written-rule taggers. Transformation-based taggers such as Brill can learn rules automatically, so A is not universally false for the entire category. Practical example: to tag can as a noun in 'the can rusted', an expert can write a rule changing a tag after the; a transformation learner can also learn a similar context rule from errors on annotated data. Sharing a rule format does not imply the same rule-generation process."
    },
    optionExplanations: {
      vi: [
        "Nếu 'built auto' nghĩa là xây tự động, đặc tính này đối lập với luật viết tay trong định nghĩa hẹp nhưng phù hợp với luật học được của các bộ gán nhãn như Brill. Vì vậy A phụ thuộc phạm vi, không bị loại tuyệt đối.",
        "Knowledge-driven mô tả hợp lý các bộ gán nhãn luật viết tay dựa vào tri thức chuyên gia. Với luật học từ dữ liệu, cách đối lập knowledge-driven/data-driven cần được làm rõ trước.",
        "Nhiều luật viết tay là đặc điểm quen thuộc của hệ truyền thống, nhưng không phải điều kiện bắt buộc của mọi hệ dùng luật; các luật cũng có thể được học hoặc kết hợp nguồn.",
        "Mã hóa thông tin thành luật là mô tả chung phù hợp với hệ dựa trên luật, dù luật do người viết hay do máy học. Lựa chọn này không giải quyết được sự nhập nhằng về nguồn tạo luật ở A."
      ],
      en: [
        "If 'built auto' means automatically built, it contrasts with hand-written rules under the narrow definition but fits learned rules in taggers such as Brill. A therefore depends on scope rather than being universally excluded.",
        "Knowledge-driven plausibly describes traditional expert-written-rule taggers. For rules learned from data, the intended knowledge-driven/data-driven distinction needs clarification.",
        "Many hand-written rules characterize traditional systems, but are not required of every rule-using tagger; rules can also be learned or combined from different sources.",
        "Encoding information as rules broadly fits rule-based systems whether people or learning algorithms produce the rules. This option does not resolve A's ambiguity about rule origin."
      ]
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
      vi: "Các từ có nghĩa giống hoặc gần nhau được gọi là từ đồng nghĩa. Chúng không nhất thiết thay thế cho nhau trong mọi ngữ cảnh, nhưng C là khái niệm đúng. Ví dụ thực tế: quảng cáo xe có thể dùng car hoặc automobile để chỉ cùng loại phương tiện trong nghĩa phù hợp; automobile trang trọng hơn nên gần nghĩa không có nghĩa là luôn cùng sắc thái.",
      en: "Words with the same or closely related meanings are called synonyms. They need not be interchangeable in every context, but C is the correct concept. Practical example: a vehicle advertisement may use car or automobile for the same kind of vehicle in the relevant sense; automobile is more formal, so similar meaning does not imply identical style."
    },
    optionExplanations: {
      vi: [
        "Antonyms là từ trái nghĩa như hot/cold, nên chỉ quan hệ đối lập chứ không phải hai nghĩa rất gần nhau.",
        "Homonyms liên quan đến trùng hình thức âm hoặc chữ theo cách định nghĩa được dùng, không đòi hỏi nghĩa gần nhau; giống hình thức không phải đồng nghĩa.",
        "Synonyms là các từ có nghĩa giống hoặc gần nhau, như car/automobile ở nghĩa phương tiện, nên khớp trực tiếp định nghĩa.",
        "Hyponymy là quan hệ bao hàm giữa loại cụ thể và loại rộng, như dog/animal; dù có liên hệ nghĩa, hai từ không có cùng mức độ khái quát như cặp đồng nghĩa."
      ],
      en: [
        "Antonyms have opposite meanings, such as hot/cold, rather than very closely related meanings.",
        "Homonyms share a sound or spelling under the definition used, without requiring related meanings; shared form is not synonymy.",
        "Synonyms have the same or closely related meanings, such as car/automobile in the vehicle sense, directly matching the definition.",
        "Hyponymy relates a specific kind to a broader category, such as dog/animal; the words differ in generality rather than forming a synonym pair."
      ]
    },
    theory: "index.html#ngu-nghia"
  },
  {
    id: 178,
    prompt: "SVD, PCA",
    options: ["What does a co-occurence matrix look like?", "Types of Prediction embeddings", "What are some examples of co-occurence matrix technologies?", "Word2vec is not a single algorithm but a combination of two techniques"],
    sourceKey: "D", topic: "representations", type: "single", answers: [2], status: "corrected",
    explanation: {
      vi: "SVD và PCA là các kỹ thuật phân rã hoặc giảm chiều ma trận có thể dùng với biểu diễn dựa trên đồng xuất hiện, nên C phù hợp nhất. Chúng không phải hai mô hình dự đoán CBOW và skip-gram của Word2vec, nên khóa D trong nguồn không phù hợp. Ví dụ thực tế: từ hàng nghìn cột ngữ cảnh trong đánh giá mua sắm, ta có thể tạo biểu diễn từ ít chiều hơn để tìm các từ gần 'giày'; SVD rút gọn hoặc PCA trên dữ liệu được xử lý phù hợp là các kỹ thuật ma trận, không phải hai tên khác của Word2vec.",
      en: "SVD and PCA are matrix decomposition or dimensionality-reduction techniques usable with co-occurrence-based representations, making C the best match. They are not Word2vec's CBOW and skip-gram predictive models, so the source key D does not fit. Practical example: thousands of review-context columns can be reduced to shorter word representations for finding words near shoes; truncated SVD or PCA on appropriately processed data are matrix techniques, not alternative names for Word2vec's two models."
    },
    optionExplanations: {
      vi: [
        "Câu hỏi về hình dạng ma trận cần mô tả hàng, cột và ô đếm; SVD và PCA là tên kỹ thuật xử lý ma trận, không phải mô tả hình dạng đó.",
        "Prediction embeddings gợi các mô hình học bằng dự đoán như CBOW và skip-gram; SVD và PCA thuộc nhóm thao tác ma trận/giảm chiều chứ không phải hai mô hình đó.",
        "Đây là câu hỏi khớp nhất với câu trả lời 'SVD, PCA': chúng là ví dụ kỹ thuật có thể dùng cho biểu diễn ma trận đồng xuất hiện, dù PCA và SVD không hoàn toàn đồng nhất.",
        "Mô tả Word2vec với hai kỹ thuật nhắm đến CBOW và skip-gram, không phải SVD và PCA. Vì vậy đáp án chấm C được giữ dù khóa nguồn vẫn là D."
      ],
      en: [
        "A question about a matrix's appearance calls for rows, columns, and count entries; SVD and PCA name processing techniques rather than that structure.",
        "Prediction embeddings suggests prediction-trained models such as CBOW and skip-gram; SVD and PCA are matrix/dimensionality-reduction techniques rather than those two models.",
        "This question best matches the answer 'SVD, PCA': they are example techniques usable with co-occurrence-matrix representations, although PCA and SVD are not identical.",
        "The description of Word2vec's two techniques points to CBOW and skip-gram, not SVD and PCA. The graded C is therefore retained while source key D remains preserved."
      ]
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
      vi: "Unbelievable có thể phân tích thành tiền tố un-, thân believe và hậu tố -able. Vì cả un ở A lẫn able ở D đều là hình vị, cần chọn cả hai thay vì chỉ chọn A. Ví dụ thực tế: gặp tiêu đề 'an unbelievable story', người học có thể hiểu believable là 'có thể tin được', còn un- phủ định thành 'không thể tin được'; chữ e cuối believe biến đổi khi ghép -able nhưng không xóa vai trò hình vị của hậu tố.",
      en: "Unbelievable can be analyzed into the prefix un-, the base believe, and the suffix -able. Since both un in A and able in D are morphemes, both should be selected rather than only A. Practical example: in the headline 'an unbelievable story', believable means able to be believed and un- negates it; the spelling change to believe's final e before -able does not remove the suffix's morpheme status."
    },
    optionExplanations: {
      vi: [
        "un là tiền tố un- mang nghĩa phủ định trong unbelievable, nên là một hình vị và cần chọn.",
        "unbe ghép tiền tố un- với một phần của believe; toàn đoạn này không phải một đơn vị hình vị tối thiểu trong cách phân tích từ đang xét.",
        "evable cắt ngang thân believe rồi nối phần còn lại với hậu tố; nó không tương ứng một hình vị độc lập trong unbelievable.",
        "able tương ứng hậu tố -able mang ý 'có thể được...', nên cũng là hình vị. Chọn D cùng A theo đáp án nhiều lựa chọn đã được sửa công khai trong bản ghi."
      ],
      en: [
        "un is the negative prefix un- in unbelievable, so it is a morpheme and should be selected.",
        "unbe combines the prefix un- with part of believe; the whole substring is not a minimal morpheme in this analysis.",
        "evable cuts through the base believe and includes the suffix, so it does not correspond to a single morpheme in unbelievable.",
        "able corresponds to the suffix -able meaning 'able to be...', so it is also a morpheme. Select D together with A under the record's explicitly corrected multiple-answer grading."
      ]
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
      vi: "Tóm tắt video có thể chọn các khung hình tiêu biểu từ nội dung video để biểu diễn những phần quan trọng. Vì câu hỏi nói đến các frame, A là nguồn nội dung phù hợp. Ví dụ thực tế: điện thoại tạo bản xem nhanh chuyến du lịch bằng cách chọn khung hình lúc lên xe, đến biển và chụp ảnh nhóm từ clip dài; đây là kiểu tóm tắt bằng keyframe, không phải mọi cách tóm tắt video đều chỉ xuất ảnh tĩnh.",
      en: "Video summarization can select representative frames from video content to capture important parts. Because the question concerns frames, A is the appropriate source content. Practical example: a phone creates a trip preview by selecting frames of boarding, reaching the beach, and the group photo from a long clip; this is keyframe summarization, while other video summaries may use short clips instead."
    },
    optionExplanations: {
      vi: [
        "Video là chuỗi khung hình theo thời gian, nên cung cấp các frame để chọn những thời điểm tiêu biểu trong kiểu tóm tắt đề mô tả.",
        "Image là một ảnh tĩnh; nó có thể là khung hình được xuất ra nhưng không phải nguồn chuỗi frame của hoạt động tóm tắt video đang hỏi.",
        "Sound có thể giúp xác định đoạn video quan trọng, nhưng âm thanh riêng không chứa các khung hình thị giác để trích xuất như đề nêu.",
        "Document là nội dung tài liệu cần cách tóm tắt khác; dù tài liệu có thể nhúng video, đáp án trực tiếp cho nguồn frame vẫn là video."
      ],
      en: [
        "Video supplies a time-ordered sequence of frames from which representative moments can be selected in the described summarization method.",
        "Image is a still picture and may be an output keyframe, but it is not the source sequence of frames in the video-summarization task.",
        "Sound can help locate important video segments, but audio alone does not contain the visual frames to extract.",
        "Document content calls for a different summarization task; even if a document embeds a video, the direct source of frames remains video."
      ]
    },
    theory: "index.html#tac-vu-ngon-ngu"
  },
  {
    id: 181,
    prompt: "Every word is a row, every word is a column, the number isthe number of times the two words occur in the same context",
    options: ["CountVector could also be a", "What are some examples of co-occurence matrix technologies?", "Two types of word embeddings", "What does a co-occurence matrix look like?"],
    sourceKey: "B", topic: "representations", type: "single", answers: [3], status: "corrected",
    explanation: {
      vi: "Mô tả hàng là từ, cột là từ và ô là số lần cùng xuất hiện chính là cấu trúc ma trận đồng xuất hiện từ-từ. Vì vậy D khớp nội dung mô tả, còn B hỏi ví dụ về kỹ thuật chứ không hỏi hình dạng ma trận. Ví dụ thực tế: nếu trong đánh giá quán ăn, 'phở' và 'ngon' cùng nằm trong cửa sổ ngữ cảnh ba lần, ô hàng phở/cột ngon ghi 3 theo quy ước đếm đã chọn; nếu đổi độ rộng cửa sổ, số đếm có thể thay đổi.",
      en: "Rows and columns indexed by words with entries counting shared contexts describe a word-word co-occurrence matrix. D matches that description, whereas B asks for example techniques rather than the matrix's structure. Practical example: if noodles and delicious occur in the same context window three times in restaurant reviews, the noodles-row/delicious-column entry is 3 under the chosen counting convention; changing the window can change the count."
    },
    optionExplanations: {
      vi: [
        "'CountVector could also be a' là mảnh câu chưa đầy đủ. Một biểu diễn đếm có liên quan, nhưng riêng cụm này không hỏi cấu trúc hàng-từ, cột-từ được mô tả; ma trận tài liệu-từ cũng khác ma trận từ-từ.",
        "Câu hỏi này cần tên kỹ thuật xử lý ma trận, như SVD, trong khi stem đang giải thích các ô đếm có nghĩa gì. Vì thế khóa nguồn B không khớp nội dung.",
        "Hai loại word embeddings cần mô tả hoặc phân loại cách tạo embedding; stem không phân chia hai nhóm mà chỉ mô tả một ma trận đếm.",
        "Đây là câu hỏi phù hợp: ma trận đồng xuất hiện có hàng và cột là từ, mỗi ô chứa số lần hai từ cùng xuất hiện theo định nghĩa ngữ cảnh đã chọn."
      ],
      en: [
        "'CountVector could also be a' is an incomplete fragment. Count representations are related, but this fragment does not ask about the stated word-row/word-column structure; document-word and word-word matrices also differ.",
        "This question calls for matrix-processing techniques, such as SVD, whereas the stem explains the meaning of count entries. Source key B therefore does not match the content.",
        "Two types of word embeddings calls for a classification of embedding methods; the stem instead describes one count matrix rather than dividing methods into two groups.",
        "This question matches: a co-occurrence matrix has words as rows and columns, with each entry counting their shared occurrence under the chosen context definition."
      ]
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
      vi: "Lemmatization chuyển các dạng biến đổi của từ về lemma chuẩn trong từ điển. Các lựa chọn còn lại lần lượt liên quan đến mã hóa âm, so sánh vector và chuỗi token, nên A là đáp án đúng. Ví dụ thực tế: khi tìm công thức có 'eggs', hệ thống có thể chuẩn hóa về egg để khớp công thức chỉ ghi 'egg'; việc chuẩn hóa dạng từ khác với tìm các từ có phát âm hoặc ngữ cảnh giống nhau.",
      en: "Lemmatization converts word variants to their dictionary lemma. The other choices concern phonetic coding, vector comparison, and token sequences, so A is correct. Practical example: a recipe search can normalize eggs to egg to match recipes using the singular form; word-form normalization differs from finding similar pronunciations or contexts."
    },
    optionExplanations: {
      vi: [
        "Lemmatization trả dạng mục từ như egg từ eggs, nên thực hiện chính thao tác chuẩn hóa từ khóa về dạng cơ sở.",
        "Soundex gom hoặc mã hóa tên có cách đọc gần nhau để hỗ trợ tìm kiếm theo âm; nó không có mục tiêu đưa eggs về lemma egg.",
        "Cosine Similarity cho một số biểu thị độ gần về hướng giữa các vector; nó so sánh biểu diễn thay vì biến đổi dạng ngữ pháp của từ khóa.",
        "N-grams tạo chuỗi liên tiếp như 'boiled eggs'; chuỗi này vẫn chứa dạng eggs nên việc tạo n-gram không thay thế lemmatization."
      ],
      en: [
        "Lemmatization returns a dictionary form such as egg from eggs, performing the requested normalization to a base form.",
        "Soundex groups or encodes similarly pronounced names for phonetic lookup; it does not aim to derive the lemma egg from eggs.",
        "Cosine Similarity returns a number describing directional similarity between vectors; it compares representations rather than changing a keyword's grammatical form.",
        "N-grams form consecutive sequences such as 'boiled eggs'; eggs remains inflected, so creating an n-gram does not replace lemmatization."
      ]
    },
    theory: "index.html#corpus-pipeline"
  },
  {
    id: 183,
    prompt: "What is corpus?",
    options: ["A corpus is collection of Parameters and arguments", "Corpus is a large collection of written text belonging to a particular language", "It refers to a situation where the context of a phrase gives it multiple interpretation", "All of the others."],
    sourceKey: "B", topic: "preprocessing", type: "single", answers: [1], status: "conditional",
    explanation: {
      vi: "B mô tả một loại corpus phổ biến là tập văn bản được thu thập cho nghiên cứu hoặc xử lý ngôn ngữ. Định nghĩa tổng quát rộng hơn vì corpus cũng có thể gồm tiếng nói, bản phiên âm hoặc dữ liệu nhiều ngôn ngữ. Ví dụ thực tế: tập các đánh giá sản phẩm do khách gửi có thể làm corpus để học phân tích cảm xúc; tập ghi âm cuộc gọi chăm sóc khách hàng và bản chép lời cũng có thể là corpus, không chỉ sách hoặc bài báo viết.",
      en: "B describes a common kind of corpus: a text collection assembled for language study or processing. The general definition is broader because a corpus may also include speech, transcripts, or multiple languages. Practical example: collected product reviews form a corpus for sentiment analysis; customer-service call recordings and transcripts can also form a corpus, not just written books or articles."
    },
    optionExplanations: {
      vi: [
        "Parameters và arguments là khái niệm về tham số mô hình hoặc hàm; tập hợp chúng không phải định nghĩa của một bộ sưu tập dữ liệu ngôn ngữ.",
        "Đây là mô tả gần đúng nhất vì corpus thường là tập văn bản được thu thập. Tuy nhiên 'large', 'written' và 'a particular language' không phải ba ràng buộc bắt buộc của mọi corpus.",
        "Tình huống một cụm có nhiều cách hiểu mô tả mơ hồ ngôn ngữ, không phải tập dữ liệu được thu thập để nghiên cứu ngôn ngữ.",
        "Không chọn tất cả vì tập tham số và hiện tượng mơ hồ không phải hai định nghĩa khác của corpus; chỉ B nêu đúng loại tài nguyên được hỏi."
      ],
      en: [
        "Parameters and arguments concern model parameters or functions; their collection does not define a collection of language data.",
        "This is the closest description because a corpus is often an assembled text collection. However, large, written, and single-language are not mandatory properties of every corpus.",
        "A phrase permitting multiple interpretations describes linguistic ambiguity rather than a dataset collected for language study.",
        "All is unsuitable because parameter collections and ambiguity are not alternative definitions of a corpus; only B identifies the relevant resource type."
      ]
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
    sourceKey: "A", topic: "preprocessing", type: "single", answers: [0], status: "conditional",
    explanation: {
      vi: "Biểu thức nguyên văn Ib(one|two|three)lb* hợp lệ về cú pháp nhưng yêu cầu các chữ I, b, l thực sự, nên không khớp lựa chọn nào đã cho. Chỉ khi giả định lỗi OCR và thay bằng \\b(?:one|two|three)\\b thì 'one' mới là đáp án dự kiến; đó là giả định sửa đề chứ không phải mẫu gốc. Ví dụ thực tế: khi lọc tin nhắn đặt vé, mẫu giả định đã sửa có thể tìm one trong 'one ticket', còn mẫu nguyên văn lại tìm chuỗi như 'Ibonel'. Cần phân biệt chữ l với ký hiệu ranh giới từ \\b trước khi đánh giá kết quả.",
      en: "The literal expression Ib(one|two|three)lb* is syntactically valid but requires actual I, b, and l characters, so none of the supplied choices matches. Only an assumed OCR repair to \\b(?:one|two|three)\\b makes 'one' the intended answer; that is a repair assumption rather than the original pattern. Practical example: when filtering booking messages, the hypothetically repaired pattern can find one in 'one ticket', whereas the literal pattern looks for strings such as 'Ibonel'. The letter l must be distinguished from the word-boundary notation \\b before judging matches."
    },
    optionExplanations: {
      vi: [
        "Với mẫu nguyên văn, chuỗi one thiếu tiền tố Ib và chữ l bắt buộc. Với giả định sửa thành \\b(?:one|two|three)\\b, nó khớp và giải thích khóa A; đây là hai mẫu khác nhau nên không chấm tự động.",
        "onetwo không có phần Ib...l của mẫu gốc. Với mẫu ranh giới từ giả định, giữa one và two cũng không có ranh giới vì cả hai phía đều là chữ, nên không khớp theo cách đọc đó.",
        "TWO thiếu các chữ bắt buộc của mẫu nguyên văn. Với mẫu giả định đã sửa, nó chỉ khớp nếu còn bật chế độ không phân biệt hoa thường; đề chưa nêu cờ này, ngoài việc dấu nháy trong lựa chọn cũng không nhất quán.",
        "Onetwothree không chứa cấu trúc Ib...l của mẫu gốc. Với mẫu giả định dùng ranh giới từ, toàn chuỗi là một từ dài, không phải một từ one, two hoặc three đứng riêng; thêm cờ bỏ qua hoa thường cũng không tạo ranh giới bên trong."
      ],
      en: [
        "Under the literal pattern, one lacks the required Ib prefix and l. Under the hypothetical repair \\b(?:one|two|three)\\b, it matches and explains source key A; these are different patterns, so grading is withheld.",
        "onetwo lacks the original Ib...l structure. Under the hypothetical word-boundary pattern, there is also no boundary between one and two because both sides are letters, so it does not match under that reading.",
        "TWO lacks the original pattern's required literal letters. Under the repaired pattern it would match only with case-insensitive matching, which is unspecified; the option's quotation marks are also inconsistent.",
        "Onetwothree lacks the original Ib...l structure. Under the hypothetical boundary pattern it is one long word rather than a standalone one, two, or three; case-insensitive matching would not create internal word boundaries."
      ]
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
      vi: "Biểu thức chính quy là ký pháp mô tả một tập chuỗi và thường được gọi là một mẫu. Tập chuỗi được mô tả có thể hữu hạn hoặc vô hạn, nên câu về liệt kê tập hữu hạn không giới hạn khái niệm này. Ví dụ thực tế: mẫu tea|coffee mô tả hai lựa chọn đồ uống, còn a* mô tả chuỗi rỗng, a, aa và các chuỗi dài hơn không có giới hạn; cả hai đều là biểu thức chính quy.",
      en: "A regular expression is notation describing a set of strings and is often called a pattern. The described set may be finite or infinite, so the remark about listing finite sets does not limit the concept. Practical example: tea|coffee describes two drink choices, while a* describes the empty string, a, aa, and arbitrarily longer repetitions; both are regular expressions."
    },
    optionExplanations: {
      vi: [
        "Regular Expression là tên ký pháp thường gọi là pattern để mô tả chuỗi cần nhận dạng, như tea|coffee; nó có thể mô tả tập hữu hạn hoặc vô hạn.",
        "Non regular Expression không phải tên khái niệm được định nghĩa bởi mô tả về một pattern này; câu cũng không nêu một ngôn ngữ vượt khả năng biểu diễn chính quy cổ điển.",
        "Finite Automata là mô hình máy nhận dạng ngôn ngữ chính quy và có quan hệ tương đương về khả năng biểu diễn với regex cổ điển, nhưng không phải tên của ký pháp pattern mà đề đang định nghĩa.",
        "Không chọn None vì Regular Expression đã khớp mô tả; câu nhắc tập hữu hạn chỉ đưa một cách liệt kê ví dụ, không làm đáp án A mất hiệu lực."
      ],
      en: [
        "Regular Expression names the notation commonly called a pattern for specifying strings, such as tea|coffee; it can describe finite or infinite sets.",
        "Non regular Expression is not the concept defined by this description of a pattern, and the stem does not identify a language beyond classical regular-expression power.",
        "Finite Automata are machines recognizing regular languages and are equivalent in expressive power to classical regexes, but do not name the pattern notation being defined.",
        "None is unsuitable because Regular Expression already matches; mentioning finite-set enumeration does not invalidate A."
      ]
    },
    theory: "index.html#regex-automata"
  },
  {
    id: 186,
    prompt: "____are created by removing the suffixes or prefixes used with a word. This process is called as",
    options: ["Stems, Stemming", "Lemma, Lemmatization", "Corpus", "Suffix stripping"],
    sourceKey: "A", topic: "preprocessing", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Loại hoặc rút gọn phụ tố để thu được thân từ là cách stemming thường hoạt động. A điền đúng cả sản phẩm là stems lẫn tên quá trình là stemming. Ví dụ thực tế: chỉ mục tìm kiếm có thể rút connected và connecting về connect để gom kết quả; thuật toán cụ thể quyết định phụ tố nào bị xử lý và không bảo đảm mọi thân từ thu được đều là từ hoàn chỉnh trong từ điển.",
      en: "Removing or reducing affixes to obtain stems is how stemming commonly operates. A supplies both the result, stems, and the process, stemming. Practical example: a search index can reduce connected and connecting to connect to group results; the particular algorithm determines which affixes it handles and need not always produce a complete dictionary word."
    },
    optionExplanations: {
      vi: [
        "Stems là sản phẩm thân từ, còn Stemming là tên quá trình rút gọn phụ tố; cặp này trả lời đủ cả hai chỗ trống và khớp mô tả cơ chế.",
        "Lemma là dạng mục từ chuẩn, còn lemmatization có thể cần từ điển và thông tin ngữ pháp thay vì chỉ bỏ phụ tố. Mô tả cắt phụ tố trong đề nhắm đến stemming.",
        "Corpus là tập dữ liệu ngôn ngữ, không phải thân của một từ và cũng không phải tên quá trình loại phụ tố.",
        "Suffix stripping là một cơ chế có thể dùng trong stemming, nhưng chỉ nói đến hậu tố, không trả đủ cặp sản phẩm - quá trình và không bao quát phần tiền tố mà đề nhắc."
      ],
      en: [
        "Stems names the output and Stemming the affix-reduction process; this pair fills both blanks and matches the described mechanism.",
        "A lemma is a standard dictionary form, and lemmatization may require lexical and grammatical information rather than affix removal alone. The affix-stripping description targets stemming.",
        "A corpus is a language-data collection, not a word's stem or the process of removing affixes.",
        "Suffix stripping can be a stemming mechanism, but it mentions only suffixes, does not supply the output/process pair, and does not cover the prompt's reference to prefixes."
      ]
    },
    theory: "index.html#hinh-thai-mo-rong"
  },
  {
    id: 187,
    prompt: "The words are transformed into the structure to show how the words are related to each other. This process is called as_____",
    options: ["Syntax Analysis", "Semantic Analysis", "Lexical Analysis", "Pragmatic Analysis"],
    sourceKey: "A", topic: "syntax", type: "single", answers: [0], status: "standard",
    explanation: {
      vi: "Phân tích cú pháp xây dựng cấu trúc cho thấy quan hệ ngữ pháp giữa các từ trong câu. Vì đề nhấn mạnh cấu trúc và quan hệ giữa từ, A phù hợp hơn phân tích nghĩa hoặc ngữ dụng. Ví dụ thực tế: với đơn hàng 'Lan đặt phở nóng', parser có thể nối Lan với đặt bằng quan hệ chủ ngữ, phở với đặt bằng quan hệ tân ngữ và nóng với phở bằng quan hệ bổ nghĩa.",
      en: "Syntactic analysis builds structures showing grammatical relationships between words in a sentence. Because the prompt emphasizes structure and word relations, A fits better than semantic or pragmatic analysis. Practical example: for 'Lan orders hot noodles', a parser can link Lan to orders as subject, noodles to orders as object, and hot to noodles as a modifier."
    },
    optionExplanations: {
      vi: [
        "Syntax Analysis đúng vì xây dựng cây hoặc các quan hệ phụ thuộc cho thấy từ nào làm chủ ngữ, tân ngữ và bổ nghĩa cho từ nào.",
        "Semantic Analysis xét nghĩa như người đặt hàng và món được đặt; nó có thể dựa vào cấu trúc cú pháp nhưng không phải tên trực tiếp của bước tổ chức quan hệ ngữ pháp được mô tả.",
        "Lexical Analysis làm việc với token và thông tin từ vựng, như nhận diện từng từ trong đơn; việc nối các từ thành cấu trúc câu thuộc cú pháp.",
        "Pragmatic Analysis xét câu đó là yêu cầu đặt món, lời thuật lại hay điều khác trong tình huống; nó không trực tiếp gọi tên bước xây quan hệ ngữ pháp giữa từ."
      ],
      en: [
        "Syntax Analysis is correct because it builds trees or dependency relations showing subjects, objects, and modifiers.",
        "Semantic Analysis concerns meaning, such as the orderer and ordered dish; it may use syntax but does not directly name the described construction of grammatical relations.",
        "Lexical Analysis handles tokens and lexical information, such as recognizing the individual words in an order; connecting them into sentence structure is syntactic analysis.",
        "Pragmatic Analysis considers whether the utterance is an order, a report, or something else in context; it does not directly name grammatical relation building."
      ]
    },
    theory: "index.html#tac-vu-ngon-ngu"
  },
  {
    id: 188,
    prompt: "Which of the following is an advantage of normalizing a word?",
    options: ["It quarantees word to be inconsistent", "It helps in reducing the randomness in the word", "It increases the false negatives", "It increases the dimensionality of the input"],
    sourceKey: "B", topic: "preprocessing", type: "single", answers: [1], status: "conditional",
    explanation: {
      vi: "Chuẩn hóa có thể gộp các biến thể bề mặt của từ, giảm độ phân tán không cần thiết trong biểu diễn. B gần với lợi ích đó nếu 'randomness' được hiểu không chính thức là sự biến thiên dạng từ, chứ không phải bảo đảm giảm một đại lượng ngẫu nhiên cụ thể. Ví dụ thực tế: cửa hàng có thể viết thường Phone và đưa phones về lemma phone để gom về một khóa tìm kiếm; nhưng viết thường mọi thứ có thể xóa khác biệt giữa tên Apple và danh từ apple nên cần chọn phép chuẩn hóa theo tác vụ.",
      en: "Normalization can merge surface variants and reduce unnecessary variation in representations. B approximates that benefit if 'randomness' informally means word-form variation, not a guarantee about a particular statistical randomness measure. Practical example: a shop can lowercase Phone and lemmatize phones to phone to share an index key; indiscriminate lowercasing can also erase the difference between the company Apple and the noun apple, so normalization must fit the task."
    },
    optionExplanations: {
      vi: [
        "Làm từ thiếu nhất quán trái với mục tiêu gom các biến thể về biểu diễn thống nhất; chuẩn hóa phù hợp giúp Phone và phone không bị tách vô ích.",
        "Đây là lợi ích dự kiến nếu 'reducing randomness' chỉ việc giảm biến thiên bề mặt, như gộp phone/phones. Không nên hiểu thành một bảo đảm giảm entropy trong mọi bài toán.",
        "Tăng false negatives nghĩa là bỏ sót nhiều kết quả đúng hơn, nên không phải lợi ích được hỏi. Chuẩn hóa phù hợp có thể giảm bỏ sót do khác dạng từ, dù chuẩn hóa quá mức vẫn gây lỗi khác.",
        "Gộp biến thể trong biểu diễn từ vựng đếm thường làm số đặc trưng khác nhau giảm hoặc giữ nguyên, không tăng. Với embedding có số chiều cố định, chuẩn hóa cũng không mặc nhiên tăng số chiều."
      ],
      en: [
        "Making words inconsistent opposes the goal of merging variants into a consistent representation; suitable normalization avoids needlessly separating Phone and phone.",
        "This is the intended benefit if 'reducing randomness' means reducing surface variation, such as merging phone/phones. It is not a guarantee of lower entropy in every task.",
        "Increasing false negatives means missing more correct results and is not the requested advantage. Suitable normalization can reduce misses caused by form variation, although excessive normalization can cause other errors.",
        "Merging variants in count-based vocabulary representations generally reduces or preserves the number of distinct features rather than increasing it. Fixed-dimensional embeddings also do not automatically gain dimensions from normalization."
      ]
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
      vi: "Precision đo độ đúng của các thực thể dự đoán, recall đo khả năng tìm đủ thực thể và F-measure kết hợp hai đại lượng này. Cả ba đều dùng để đánh giá NER với quy tắc khớp thực thể được xác định, nên D đúng. Ví dụ thực tế: bộ trích tên từ hóa đơn dự đoán 8 thực thể, đúng 6 trong tổng 10 thực thể chuẩn; precision = 6/8 = 75%, recall = 6/10 = 60% và F1 xấp xỉ 66,7%. Phải xác định có yêu cầu khớp cả ranh giới và loại thực thể hay không.",
      en: "Precision measures the correctness of predicted entities, recall measures coverage of gold entities, and F-measure combines the two. All three evaluate NER under a specified entity-matching convention, so D is correct. Practical example: an invoice entity extractor predicts 8 entities, with 6 correct out of 10 gold entities; precision is 6/8 = 75%, recall is 6/10 = 60%, and F1 is about 66.7%. The evaluation must specify whether both entity boundaries and types must match."
    },
    optionExplanations: {
      vi: [
        "Precision = số thực thể dự đoán đúng / số thực thể dự đoán, đo mức đáng tin của đầu ra. Chỉ số này hữu ích nhưng một mình nó không cho biết còn bỏ sót bao nhiêu thực thể.",
        "Recall = số thực thể dự đoán đúng / số thực thể chuẩn, đo mức tìm đủ. Đây cũng là chỉ số đánh giá NER chứ không loại trừ precision.",
        "F-measure kết hợp precision và recall; dạng F1 là trung bình điều hòa 2PR/(P+R), nên cũng đánh giá chất lượng nhận diện thay vì là một tác vụ khác.",
        "Tất cả đúng vì ba chỉ số bổ sung cho nhau: độ đúng, độ bao phủ và mức cân bằng; cần dùng cùng quy tắc khớp và cách tổng hợp khi so hệ thống."
      ],
      en: [
        "Precision is correct predicted entities divided by all predicted entities, measuring output reliability. It is useful but alone does not reveal how many entities were missed.",
        "Recall is correct predicted entities divided by all gold entities, measuring coverage. It also evaluates NER rather than excluding precision.",
        "F-measure combines precision and recall; F1 is their harmonic mean, 2PR/(P+R), so it is another recognition-quality measure rather than a separate task.",
        "All is correct because the measures complement one another: correctness, coverage, and their balance. Comparisons require consistent matching and aggregation conventions."
      ]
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
      vi: "Nếu tập ngữ liệu quá hẹp so với miền cần áp dụng, xác suất học được sẽ khái quát hóa kém ra các cách diễn đạt hoặc ngữ cảnh khác. D nêu hệ quả chung được dự kiến, còn A còn phụ thuộc việc tập ngữ liệu có phù hợp với tác vụ cụ thể hay không. Ví dụ thực tế: bàn phím chỉ học từ đánh giá quán phở có thể gợi 'ngon' rất tốt sau tên món nhưng dự đoán kém khi người dùng nhắn về đặt vé máy bay; dữ liệu có thể phù hợp tác vụ đánh giá món ăn mà vẫn quá hẹp cho nhắn tin tổng quát.",
      en: "If the corpus is too narrow for the target domain, learned probabilities will generalize poorly to other wordings or contexts. D states the intended general consequence, while A additionally depends on whether the corpus matches the particular task. Practical example: a keyboard trained only on noodle-shop reviews may predict delicious well after dish names but struggle with flight-booking messages; the data can fit food-review tasks while remaining too narrow for general messaging."
    },
    optionExplanations: {
      vi: [
        "Xác suất có thể không phản ánh tác vụ nếu corpus lệch miền, nhưng corpus hẹp vẫn có thể phù hợp một tác vụ chuyên biệt. Vì vậy A không luôn theo sau từ điều kiện 'hẹp' như hệ quả khái quát hóa ở D.",
        "Một corpus quá hẹp không bao phủ mọi cách diễn đạt có thể có; ước lượng tần suất của nó không tự cung cấp xác suất phù hợp cho toàn bộ ngôn ngữ.",
        "Xác suất học từ dữ liệu phản ánh phân bố quan sát và mô hình ước lượng, không có bảo đảm phản ánh trực giác của người dùng ở miền khác.",
        "D là hệ quả dự kiến khi đích sử dụng rộng hơn miền huấn luyện: xác suất khó chuyển tốt sang các chủ đề và cách diễn đạt chưa được đại diện, chứ không phải mô hình hoàn toàn vô dụng trong mọi ngữ cảnh."
      ],
      en: [
        "Probabilities may fail to reflect the task when the corpus is mismatched, but a narrow corpus can suit a specialized task. A therefore does not follow from narrowness as generally as the generalization issue in D.",
        "An overly narrow corpus does not cover all possible wordings; its frequency estimates cannot automatically provide suitable probabilities for the whole language.",
        "Learned probabilities reflect the observed distribution and estimator, with no guarantee of matching users' intuition in a different domain.",
        "D is intended when deployment is broader than training: probabilities transfer poorly to underrepresented topics and expressions, not that the model becomes useless in every context."
      ]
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
    sourceKey: "D", topic: "applications", type: "single", answers: [3], status: "conditional",
    explanation: {
      vi: "D có vẻ là đáp án giáo trình dự kiến vì phân giải nghĩa từ thường là một tác vụ thành phần chứ không phải một họ phương pháp học tổng quát. Tuy nhiên cách tiếp cận dựa trên tri thức ở C cũng không nhất thiết là một phương pháp học, nên từ 'learning' khiến phân loại này không có đáp án duy nhất chắc chắn. Ví dụ thực tế: hệ hỏi đáp giờ mở cửa có thể học từ cặp hỏi-đáp đã gán nhãn hoặc tra cơ sở tri thức của cửa hàng; bước phân biệt bank là ngân hàng hay bờ sông có thể hỗ trợ hiểu câu hỏi, nhưng không tự xác định hệ học theo kiểu nào.",
      en: "D appears to be the intended course answer because word-sense disambiguation is usually a component task rather than a general learning paradigm. However, the knowledge-based approach in C is not necessarily a learning method either, so the word 'learning' prevents a securely unique answer. Practical example: a shop-hours QA system may learn from labeled question-answer pairs or query a store knowledge base; distinguishing the financial and river senses of bank can support question interpretation without specifying the system's learning paradigm."
    },
    optionExplanations: {
      vi: [
        "Unsupervised approach là một kiểu học từ dữ liệu không có nhãn mục tiêu cho bước học đó và có thể hỗ trợ thành phần QA. Tính phù hợp cụ thể tùy hệ hỏi đáp mà giáo trình xét.",
        "Supervised approach là phương pháp học từ ví dụ có nhãn, như câu hỏi kèm câu trả lời chuẩn, nên là ứng viên rõ cho một phân loại theo phương pháp học.",
        "Knowledge based approach mô tả hệ dựa vào tri thức có cấu trúc hoặc luật; nó có thể kết hợp học máy nhưng không nhất thiết có bước học. Vì vậy C cũng gây vấn đề nếu learning được hiểu chặt.",
        "Sense disambiguation thường là tác vụ chọn nghĩa phù hợp của từ và có thể dùng nhiều kiểu học khác nhau. Điều này giải thích khóa nguồn D, nhưng không loại được sự không tương thích về cấp phân loại ở C nên câu không chấm điểm."
      ],
      en: [
        "An unsupervised approach learns without target labels for that learning step and can support QA components. Its specific relevance depends on the QA system considered in the course.",
        "A supervised approach learns from labeled examples, such as questions paired with gold answers, making it a clear candidate in a learning-paradigm taxonomy.",
        "A knowledge-based approach relies on structured knowledge or rules; it can incorporate machine learning but need not involve learning. C is therefore also problematic under a strict reading of learning.",
        "Sense disambiguation usually names the task of selecting a word's intended sense and can use different learning paradigms. This explains source key D but leaves C's classification issue unresolved, so the question remains ungraded."
      ]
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
      vi: "Tách token, xử lý mơ hồ câu và gán nhãn từ loại đều có thể khó do ngôn ngữ và ngữ cảnh. Vì cả ba đều là thách thức thực tế của NLP, D là đáp án bao quát. Ví dụ thực tế: khi xử lý tin nhắn 'Tôi học ở thành phố Hồ Chí Minh', hệ thống cần quy ước tách các đơn vị nhiều âm tiết; với câu tiếng Anh chứa duck, nó còn phải dùng ngữ cảnh để chọn danh từ hay động từ. Một bước có vẻ đơn giản trong ngôn ngữ này có thể khó trong ngôn ngữ khác.",
      en: "Tokenization, sentence ambiguity, and POS tagging can all be difficult because of language-specific behavior and context. All three are practical NLP challenges, so D is the inclusive answer. Practical example: processing a Vietnamese message mentioning Ho Chi Minh City requires a convention for multi-syllable units; an English sentence with duck also requires context to choose a noun or verb tag. A step that looks simple in one language may be difficult in another."
    },
    optionExplanations: {
      vi: [
        "Tokenization có thể khó với từ ghép tiếng Việt, chữ viết không dùng khoảng trắng hoặc tin nhắn có emoji; đây là thách thức thật nhưng không phải duy nhất trong danh sách.",
        "Mơ hồ câu có thể cho nhiều nghĩa hoặc nhiều cấu trúc hợp lý; hệ thống cần ngữ cảnh để chọn cách hiểu, nên đây cũng là thách thức NLP.",
        "POS-tagging khó khi cùng từ như duck có thể là danh từ hoặc động từ tùy câu; từ điển liệt kê các nhãn có thể có chưa đủ để chọn nhãn đang dùng.",
        "Tất cả đúng vì phân đoạn, chọn cách hiểu và gán nhãn từ loại đều có tình huống khó; không có lựa chọn đầu nào làm hai lựa chọn kia hết là thách thức."
      ],
      en: [
        "Tokenization can be difficult with Vietnamese compounds, scripts without spaces, or messages containing emoji; this is a real challenge but not the only one listed.",
        "Sentence ambiguity permits multiple plausible meanings or structures, requiring context to choose an interpretation, so it is also an NLP challenge.",
        "POS tagging is difficult when a word such as duck can be a noun or verb depending on the sentence; listing possible dictionary tags does not select the contextual tag.",
        "All is correct because segmentation, interpretation, and POS assignment all have difficult cases; choosing one of the first three does not eliminate the others as challenges."
      ]
    },
    theory: "index.html#mo-ho-ngu-canh"
  },
  {
    id: 193,
    prompt: "History of Natural Language Processing does not include",
    options: ["Automata Theory", "Compression Algorithms", "CFG by Chomsky", "Predicate and First Order Logic"],
    sourceKey: "B", topic: "foundations", type: "single", answers: [1], status: "conditional",
    explanation: {
      vi: "Một bài giảng lịch sử cụ thể có thể liệt kê automata, CFG và logic mà không đưa thuật toán nén vào danh sách. Tuy nhiên nén dữ liệu có liên hệ với lý thuyết thông tin và mô hình ngôn ngữ, nên không thể loại B khỏi toàn bộ lịch sử NLP nếu thiếu phạm vi tài liệu lớp. Ví dụ thực tế: khi nén kho tin nhắn, một bộ mã dựa trên xác suất có thể dùng mã ngắn cho những từ hoặc chuỗi thường gặp; việc dự đoán tốt chuỗi ngôn ngữ vì thế có liên hệ với hiệu quả nén, dù giáo trình nhập môn có thể không dành một mục lịch sử riêng cho nó.",
      en: "A particular history lecture may list automata, CFGs, and logic while omitting compression algorithms. Compression is nevertheless connected to information theory and language modeling, so B cannot be excluded from all NLP history without the course's scope. Practical example: when compressing message archives, a probability-based code can assign shorter codes to frequent words or sequences; effective language prediction is therefore linked to compression efficiency, even if an introductory lecture gives compression no separate historical section."
    },
    optionExplanations: {
      vi: [
        "Automata Theory có liên hệ với nhận dạng chuỗi và ngôn ngữ hình thức, nên thường xuất hiện trong nền tảng của NLP; việc nó có nằm trong bài lịch sử cụ thể vẫn cần đối chiếu tài liệu lớp.",
        "Compression Algorithms có thể bị bỏ qua trong danh sách mốc của một bài giảng, giải thích khóa B, nhưng có liên hệ thực chất với lý thuyết thông tin và mô hình ngôn ngữ. Không thể diễn giải sự vắng mặt trong bài thành không thuộc lịch sử NLP nói chung.",
        "CFG của Chomsky liên quan mô hình hóa cấu trúc cú pháp và parsing, nên là ứng viên hợp lý cho phần nền tảng lịch sử; đề chưa cung cấp danh sách mốc chính thức để chấm loại trừ.",
        "Predicate và First Order Logic có vai trò trong biểu diễn nghĩa và suy luận; logic vị từ bậc nhất là một trường hợp cụ thể của logic vị từ. Phạm vi trình bày lịch sử vẫn do tài liệu quyết định, không tạo ra đáp án duy nhất chỉ từ câu này."
      ],
      en: [
        "Automata Theory connects to string recognition and formal languages and often appears among NLP foundations; inclusion in a particular history lecture still requires the course material.",
        "Compression Algorithms may be omitted from one lecture's milestone list, explaining key B, but are substantively connected to information theory and language modeling. Lecture omission cannot be treated as exclusion from NLP history as a whole.",
        "Chomsky's CFGs connect to syntactic structure and parsing, making them plausible historical foundations; the question supplies no official milestone list for an exclusion-based grade.",
        "Predicate logic and First Order Logic support meaning representation and reasoning; first-order logic is a specific form of predicate logic. The historical scope remains course-dependent, so the wording alone does not establish a unique exclusion."
      ]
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
      vi: "Biểu thức chính quy cổ điển được xây dựng từ ký hiệu cùng các phép hợp, nối và sao Kleene. Phép hội không phải toán tử nguyên thủy trong định nghĩa đó, nên D phù hợp, dù một số hệ mở rộng có thể hỗ trợ giao hoặc điều kiện tương đương. Ví dụ thực tế: mẫu ab* mô tả mã gồm a rồi không hoặc nhiều chữ b, như a, ab và abb; chữ a là đơn vị cơ sở, việc đặt cạnh nhau là nối và b* dùng sao Kleene. Yêu cầu đồng thời thỏa hai mẫu không phải một toán tử nguyên thủy trong cách xây dựng cổ điển này.",
      en: "Classical regular expressions are built from symbols with union, concatenation, and Kleene star. Conjunction is not a primitive operator in that definition, so D fits, although some extended systems support intersection or equivalent constraints. Practical example: ab* describes codes beginning with a followed by zero or more b characters, including a, ab, and abb; a is a base unit, adjacency is concatenation, and b* uses Kleene star. Requiring two patterns simultaneously is not a primitive operator in this classical construction."
    },
    optionExplanations: {
      vi: [
        "Ký tự là đơn vị cơ sở và chuỗi chữ cố định có thể tạo bằng cách nối các ký tự, như abc; vì vậy đây là thành phần hợp lệ chứ không phải lựa chọn incorrect.",
        "Concatenation là phép nối hai biểu thức theo thứ tự, như a nối b tạo ab; đây là một phép xây dựng chuẩn của regex cổ điển.",
        "Kleen star trong nguồn chỉ sao Kleene: b* cho phép không hoặc nhiều lần lặp b. Lỗi chính tả được giữ nguyên nhưng khái niệm là phép toán hợp lệ.",
        "Conjunction là đáp án theo định nghĩa cổ điển vì phép hội/giao không nằm trong bộ toán tử nguyên thủy. Ngôn ngữ chính quy vẫn đóng dưới phép giao, nên không được suy ra rằng kết quả giao không thể biểu diễn bằng regex cổ điển."
      ],
      en: [
        "A character is a base unit, and a literal string such as abc can be built by concatenating characters, making this a valid component rather than the requested incorrect unit.",
        "Concatenation joins two expressions in order, as a followed by b gives ab; it is a standard classical regex operation.",
        "The source's Kleen star means Kleene star: b* allows zero or more repetitions of b. The spelling is preserved, but the concept is a valid operation.",
        "Conjunction is intended because intersection is not among the classical primitive operators. Regular languages are still closed under intersection, so its result is not thereby inexpressible by a classical regex."
      ]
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
      vi: "Tóm tắt văn bản xử lý nội dung ngôn ngữ để tạo một bản ngắn hơn, nên D là ứng dụng NLP rõ ràng. Phát hiện vật thể và nhận diện khuôn mặt thuộc thị giác máy tính, còn sinh trắc tiếng nói chủ yếu xác định người nói từ tín hiệu âm thanh. Ví dụ thực tế: điện thoại rút email lịch họp dài thành hai câu nêu thời gian và địa điểm đang thực hiện NLP; mở khóa bằng khuôn mặt hoặc xác minh danh tính bằng giọng nói là các chức năng nhận dạng khác dù có thể cùng nằm trong một ứng dụng.",
      en: "Text summarization processes linguistic content to produce a shorter version, making D a clear NLP application. Object detection and facial recognition concern computer vision, while speech biometrics primarily identifies speakers from acoustic signals. Practical example: a phone shortening a meeting email to two sentences with the time and place performs NLP; face unlocking and speaker-based identity verification are other recognition functions even if included in the same app."
    },
    optionExplanations: {
      vi: [
        "Phát hiện vật thể trong ảnh xác định và định vị các đối tượng thị giác, như xe hoặc chiếc cốc; nếu chỉ thực hiện tác vụ này thì không cần phân tích nội dung ngôn ngữ.",
        "Facial Recognition nhận diện hoặc xác minh người qua khuôn mặt, như mở khóa điện thoại; đây không phải tác vụ hiểu hay tạo ngôn ngữ mà câu hỏi yêu cầu.",
        "Speech Biometric nhận diện người nói dựa vào đặc trưng giọng, không đồng nghĩa với nhận dạng lời nói thành chữ hoặc hiểu câu nói. Một hệ có thể kết hợp cả hai, nhưng tác vụ sinh trắc riêng không phải ví dụ NLP trực tiếp nhất.",
        "Text Summarization cần xử lý nội dung văn bản để chọn hoặc tạo bản rút gọn, như lấy thông tin họp từ email, nên là ứng dụng NLP rõ ràng trong các lựa chọn."
      ],
      en: [
        "Object detection identifies and locates visual objects, such as cars or cups; this task alone does not require analyzing linguistic content.",
        "Facial Recognition identifies or verifies people from their faces, as in phone unlocking; it is not the language-understanding or generation task requested.",
        "Speech Biometric identifies a speaker from voice characteristics rather than transcribing or understanding the words. A system can combine these functions, but biometrics alone is not the most direct NLP example.",
        "Text Summarization processes textual content to select or generate a shorter version, such as extracting meeting information from an email, making it the clear NLP use case listed."
      ]
    },
    theory: "index.html#tac-vu-ngon-ngu"
  }
]});
