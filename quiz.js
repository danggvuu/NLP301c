(() => {
  'use strict';

  const storageKey = 'nlp301c_quiz_v1';
  const bankVersion = '2026-12-02-1';
  const letters = 'ABCDE';
  const element = id => document.getElementById(id);
  const language = () => window.NLPi18n?.getLanguage() || document.documentElement.lang;
  const t = (vi, en) => language() === 'en' ? en : vi;
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const topics = {
    foundations: ['Tổng quan NLP', 'NLP foundations'],
    preprocessing: ['Corpus và tiền xử lý', 'Corpora and preprocessing'],
    morphology: ['Hình thái học', 'Morphology'],
    syntax: ['Cú pháp và parsing', 'Syntax and parsing'],
    semantics: ['Ngữ nghĩa và WordNet', 'Semantics and WordNet'],
    discourse: ['Diễn ngôn và pragmatics', 'Discourse and pragmatics'],
    probability: ['Xác suất và N-gram', 'Probability and N-grams'],
    representations: ['Vector và embeddings', 'Vectors and embeddings'],
    models: ['HMM và học máy', 'HMMs and machine learning'],
    applications: ['Các tác vụ NLP', 'NLP applications'],
    other: ['Bối cảnh khác', 'Other contexts']
  };
  const statusLabels = {
    standard: ['Kiến thức cơ bản', 'Core concept'],
    corrected: ['Đã đính chính key', 'Corrected source key'],
    conditional: ['Cần đọc điều kiện', 'Check the assumptions'],
    incomplete: ['Bản sao thiếu dữ kiện', 'Incomplete source'],
    outside: ['Ngoài phạm vi NLP AI', 'Outside AI NLP']
  };

  function init() {
    const app = element('quiz-app');
    let bank;
    try {
      const parts = window.NLP_QUIZ_PARTS;
      if (!Array.isArray(parts) || parts.length !== 3) throw new Error('Missing question data');
      const sourceBank = parts.flatMap(part => part.questions).sort((a, b) => a.id - b.id);
      if (sourceBank.length !== Number(app.dataset.questionCount)) throw new Error('Incomplete question bank');
      for (const [index, question] of sourceBank.entries()) {
        if (question.id !== index + 1 || !question.prompt || !Array.isArray(question.options) || question.options.length < 2 || question.options.length > 5) throw new Error('Invalid question');
        if (!['single', 'multiple'].includes(question.type) || !Array.isArray(question.answers) || !question.answers.length) throw new Error('Missing graded answer');
        if (question.type === 'single' && question.answers.length !== 1) throw new Error('Invalid single answer');
        if (question.answers.some(answer => !Number.isInteger(answer) || answer < 0 || answer >= question.options.length)) throw new Error('Invalid answer index');
        if (!question.explanation?.vi || !question.explanation?.en) throw new Error('Missing explanation');
        if (!question.optionExplanations || ['vi', 'en'].some(language =>
          !Array.isArray(question.optionExplanations[language]) || question.optionExplanations[language].length !== question.options.length || question.optionExplanations[language].some(text => typeof text !== 'string' || !text.trim())
        )) throw new Error('Invalid option explanations');
      }
      bank = sourceBank.filter(question => question.status !== 'outside');
      if (!bank.length) throw new Error('No syllabus questions');
    } catch (error) {
      element('quiz-loading').textContent = t('Chưa nạp đủ bộ câu hỏi. Hãy tải lại trang; các bài lý thuyết vẫn mở được từ menu.', 'The question bank did not load completely. Reload this page; the theory pages remain available from the menu.');
      console.error('NLP quiz:', error.message);
      return;
    }

    const byID = new Map(bank.map(question => [question.id, question]));
    const originalOrder = bank.map(question => question.id);
    const searchIndex = new Map(bank.map(question => [question.id, normalize([
      `Q${String(question.id).padStart(3, '0')}`, question.prompt, ...question.options,
      ...(topics[question.topic] || topics.other), question.explanation.vi, question.explanation.en
    ].join(' '))]));
    let storageAvailable = true;
    let saved = {};
    try {
      const parsed = JSON.parse(localStorage.getItem(storageKey) || '{}');
      if (parsed?.bankVersion === bankVersion && typeof parsed === 'object') saved = parsed;
    } catch (_) {
      // A malformed save starts a fresh quiz; other study progress is untouched.
    }
    const answers = {};
    if (saved.answers && typeof saved.answers === 'object') {
      for (const [id, record] of Object.entries(saved.answers)) {
        const question = byID.get(Number(id));
        if (!question || !record || !Array.isArray(record.selection)) continue;
        const selection = [...new Set(record.selection)];
        if (selection.some(choice => !Number.isInteger(choice) || choice < 0 || choice >= question.options.length)) continue;
        if (question.type !== 'multiple' && selection.length > 1) continue;
        answers[id] = { selection, checked: record.checked === true && selection.length > 0, revealed: record.revealed === true };
        if (answers[id].checked) answers[id].revealed = true;
      }
    }
    let order = Array.isArray(saved.order) && saved.order.length === bank.length && new Set(saved.order).size === bank.length && saved.order.every(id => byID.has(id)) ? saved.order : [...originalOrder];
    let currentID = byID.has(saved.currentID) ? saved.currentID : order[0];
    let activeRange = Number.isInteger(saved.range?.start) && Number.isInteger(saved.range?.end) && byID.has(saved.range.start) && byID.has(saved.range.end) && saved.range.start <= saved.range.end
      ? { start: saved.range.start, end: saved.range.end }
      : null;
    let viewIDs = [...order];
    let activeTopic = 'all';
    let activeFilter = 'all';
    let query = '';
    let panelMode = null;
    const panel = element('quiz-panel');
    const controls = element('quiz-controls');
    const desktop = window.matchMedia('(min-width: 1024px)');
    const languageSwitcher = document.querySelector('.language-switcher');
    if (languageSwitcher) element('quiz-language-slot').append(languageSwitcher);

    const getRecord = question => answers[question.id] || { selection: [], checked: false, revealed: false };
    const isCorrect = (question, selection) => selection.length === question.answers.length && question.answers.every(answer => selection.includes(answer));
    const result = question => {
      const record = getRecord(question);
      if (!record.revealed) return 'unseen';
      if (question.type === 'review') return 'review';
      if (!record.checked) return 'revealed';
      return isCorrect(question, record.selection) ? 'correct' : 'incorrect';
    };

    function measureControls() {
      requestAnimationFrame(() => document.documentElement.style.setProperty('--quiz-controls-height', `${Math.ceil(controls.getBoundingClientRect().height)}px`));
    }

    function syncControls() {
      const question = byID.get(currentID);
      const record = question ? getRecord(question) : null;
      const canCheck = !panelMode && question?.type === 'multiple' && !record.revealed && record.selection.length > 0;
      element('quiz-check').hidden = !canCheck;
      element('quiz-check').disabled = !canCheck;
      element('quiz-reveal').hidden = Boolean(canCheck);
      element('quiz-reveal').textContent = panelMode ? t('Đề bài', 'Question') : record?.revealed ? t('Lời giải', 'Explanation') : t('Xem lời giải', 'Show answer');
      element('quiz-reveal').setAttribute('aria-expanded', String(Boolean(panelMode) || desktop.matches && Boolean(record?.revealed)));
      element('quiz-reveal').setAttribute('aria-controls', desktop.matches && !panelMode ? 'quiz-explanation-panel' : 'quiz-panel');
      element('quiz-open-settings').setAttribute('aria-expanded', String(panelMode === 'settings'));
      element('quiz-open-settings').setAttribute('aria-controls', 'quiz-panel');
      element('quiz-panel-title').textContent = panelMode === 'settings' ? t('Tùy chọn', 'Settings') : t('Lời giải', 'Explanation');
      element('quiz-settings').hidden = panelMode !== 'settings';
      element('quiz-retry').hidden = !record?.revealed || !desktop.matches && panelMode !== 'feedback';
      element('quiz-feedback').hidden = !record?.revealed || !desktop.matches && panelMode !== 'feedback';
      element('quiz-explanation-empty').hidden = Boolean(record?.revealed);
      element('quiz-explanation-panel').hidden = !desktop.matches || !question || !viewIDs.length;
      measureControls();
    }

    function closePanel(refocus = true) {
      const previousMode = panelMode;
      panelMode = null;
      element('quiz-controls-home').append(controls);
      document.body.classList.remove('quiz-panel-open');
      if (panel.open) panel.close();
      syncControls();
      if (refocus) (previousMode === 'settings' ? element('quiz-open-settings') : element('quiz-check').hidden ? element('quiz-reveal') : element('quiz-check')).focus({ preventScroll: true });
    }

    function openPanel(mode) {
      if (mode === 'settings' && !activeRange && !element('quiz-range-start').value && !element('quiz-range-end').value) {
        element('quiz-range-start').value = currentID || 1;
        element('quiz-range-end').value = currentID || 1;
      }
      if (mode === 'feedback' && desktop.matches) {
        if (panelMode) closePanel(false);
        syncControls();
        element('quiz-explanation-body').scrollTop = 0;
        element('quiz-feedback').focus({ preventScroll: true });
        return;
      }
      panelMode = mode;
      element('quiz-panel-controls').append(controls);
      document.body.classList.add('quiz-panel-open');
      syncControls();
      if (!panel.open) panel.showModal();
      element('quiz-panel-body').scrollTop = 0;
      (mode === 'feedback' ? element('quiz-feedback') : element('quiz-close-panel')).focus({ preventScroll: true });
      measureControls();
    }

    function placeFeedback() {
      const feedback = element('quiz-feedback');
      const focusedFeedback = feedback.contains(document.activeElement) || document.activeElement === element('quiz-retry');
      const closedFeedback = desktop.matches && panelMode === 'feedback';
      if (closedFeedback) closePanel(false);
      (desktop.matches ? element('quiz-explanation-body') : element('quiz-panel-body')).prepend(feedback);
      (desktop.matches ? element('quiz-desktop-actions') : document.querySelector('.quiz-panel-header-actions')).prepend(element('quiz-retry'));
      syncControls();
      if (closedFeedback || focusedFeedback) (desktop.matches ? feedback : element('quiz-reveal')).focus({ preventScroll: true });
    }

    function save() {
      try {
        localStorage.setItem(storageKey, JSON.stringify({ bankVersion, currentID, order, answers, range: activeRange }));
        storageAvailable = true;
      } catch (_) {
        storageAvailable = false;
      }
      element('quiz-storage-note').hidden = storageAvailable;
      element('quiz-storage-note').textContent = t('Trình duyệt không cho lưu tiến độ. Bạn vẫn làm bài được trong lượt đang mở.', 'Browser storage is unavailable. You can still practise in this open tab.');
    }

    function updateLabels() {
      const labels = {
        'quiz-title': ['Trắc nghiệm FE', 'FE practice quiz'],
        'quiz-home-link': ['Trang chủ', 'Home'],
        'quiz-exit': ['Trang chủ', 'Home'],
        'quiz-desktop-title': ['Lời giải', 'Explanation'],
        'quiz-choice-explanations-title': ['Giải thích từng lựa chọn', 'Why each option is right or wrong'],
        'quiz-explanation-empty': ['Chọn đáp án bên trái để đọc giải thích tại đây.', 'Choose an answer on the left to read its explanation here.'],
        'quiz-open-settings': ['Tùy chọn', 'Settings'],
        'quiz-close-panel': ['Đóng', 'Close'],
        'label-answer-details': ['Đáp án đầy đủ và nguồn', 'Full answer and sources'],
        'quiz-help': ['Chọn đáp án để đọc lời giải: bên cạnh đề trên máy tính, trong bảng lời giải trên điện thoại. Thanh dưới cùng có nút chuyển câu, đổi ngôn ngữ và về trang chủ; tiến độ được lưu tự động.', 'Choose an answer to read its explanation beside the question on desktop or in the answer panel on mobile. Use the bottom bar to navigate, switch language, or go home; progress is saved automatically.'],
        'quiz-nav-home': ['Trang chủ & FE', 'Home & FE theory'],
        'quiz-nav-roadmap': ['Lộ trình A–Z', 'A–Z learning roadmap'],
        'quiz-nav-exams': ['Kho đề PE / FE', 'PE / FE exam guide'],
        'quiz-nav-quiz': ['Trắc nghiệm FE', 'FE practice quiz'],
        'quiz-corrections-link': ['Đọc các đính chính của bộ thẻ', 'Read the flashcard corrections'],
        'quiz-save-help': ['Tiến độ chỉ lưu trên trình duyệt đang dùng, không đồng bộ giữa các thiết bị.', 'Progress is saved in this browser only and does not sync between devices.'],
        'label-seen': ['Đã xem', 'Reviewed'],
        'label-correct': ['Đúng / đã chấm', 'Correct / graded'],
        'label-unseen': ['Chưa xem', 'Not reviewed'],
        'label-tools': ['Tìm câu hỏi và lọc chủ đề', 'Search and filter questions'],
        'label-search': ['Tìm kiếm', 'Search'],
        'label-topic': ['Chủ đề', 'Topic'],
        'label-filter': ['Nhóm câu', 'Question group'],
        'quiz-shuffle': ['Xáo câu hỏi', 'Shuffle questions'],
        'quiz-source-order': ['Thứ tự gốc', 'Source order'],
        'quiz-reset': ['Làm lại toàn bộ', 'Reset this quiz'],
        'label-range': ['Làm lại một khoảng câu', 'Redo a question range'],
        'label-range-start': ['Từ câu', 'From question'],
        'label-range-end': ['Đến câu', 'Through question'],
        'quiz-range-run': ['Làm lại đoạn này', 'Redo this range'],
        'quiz-range-clear': ['Thoát khoảng câu', 'Exit range'],
        'quiz-range-help': ['Nhập số Q theo thứ tự gốc (1–195). Tiến độ trong khoảng sẽ bị xóa; các câu ngoài khoảng vẫn giữ nguyên.', 'Enter Q numbers in source order (1–195). Progress in this range will be cleared; questions outside it stay unchanged.'],
        'label-answers': ['Các lựa chọn', 'Answer choices'],
        'quiz-check': ['Kiểm tra', 'Check'],
        'quiz-reveal': ['Xem đáp án và giải thích', 'Show answer and explanation'],
        'quiz-retry': ['Làm lại', 'Retry'],
        'quiz-theory': ['Ôn phần lý thuyết', 'Review the theory'],
        'quiz-previous': ['Trước', 'Previous'],
        'quiz-next': ['Tiếp', 'Next'],
        'label-navigator': ['Đến câu bất kỳ', 'Jump to a question'],
        'label-source': ['Về bộ câu hỏi và cách chấm', 'About this bank and grading'],
        'quiz-grid-legend': ['Chọn một số để mở câu. Xanh: đúng; đỏ: sai; vàng: đã xem hoặc cần đối chiếu. Nhãn của từng nút cũng ghi kết quả.', 'Choose a number to open a question. Green: correct; red: incorrect; amber: revealed or needs review. Each button also has a result label.']
      };
      for (const [id, values] of Object.entries(labels)) element(id).textContent = t(...values);
      app.setAttribute('aria-label', t('Bài luyện trắc nghiệm', 'Multiple-choice practice'));
      document.querySelector('.quiz-stats').setAttribute('aria-label', t('Tiến độ luyện tập', 'Practice progress'));
      element('quiz-pagination').setAttribute('aria-label', t('Chuyển câu hỏi', 'Question navigation'));
      element('quiz-previous').setAttribute('aria-label', t('Câu trước', 'Previous question'));
      element('quiz-next').setAttribute('aria-label', t('Câu tiếp', 'Next question'));
      element('quiz-retry').setAttribute('aria-label', t('Làm lại câu này', 'Retry this question'));
      document.querySelector('.portal-nav').setAttribute('aria-label', t('Các trang học NLP', 'NLP study pages'));
      element('quiz-search').placeholder = t('Tìm từ khóa hoặc mã Q009', 'Search a keyword or ID such as Q009');
      const option = (value, label) => { const node = document.createElement('option'); node.value = value; node.textContent = label; return node; };
      element('quiz-topic').replaceChildren(option('all', t('Tất cả chủ đề', 'All topics')), ...Object.entries(topics).filter(([key]) => bank.some(question => question.topic === key)).map(([key, values]) => option(key, t(...values))));
      element('quiz-topic').value = activeTopic;
      element('quiz-range-start').min = originalOrder[0];
      element('quiz-range-end').min = originalOrder[0];
      element('quiz-range-start').max = originalOrder.at(-1);
      element('quiz-range-end').max = originalOrder.at(-1);
      element('quiz-range-clear').hidden = !activeRange;
      if (activeRange) {
        element('quiz-range-start').value = activeRange.start;
        element('quiz-range-end').value = activeRange.end;
      }
      element('quiz-filter').replaceChildren(...[
        ['all', 'Tất cả câu trong phạm vi môn', 'All in-syllabus questions'], ['unseen', 'Chưa xem đáp án', 'Not yet reviewed'],
        ['wrong', 'Đã trả lời sai', 'Answered incorrectly'], ['flagged', 'Có đính chính / lưu ý', 'Corrections and caveats']
      ].map(([value, vi, en]) => option(value, t(vi, en))));
      element('quiz-filter').value = activeFilter;
      element('quiz-source-description').textContent = t(`Đã lọc ${bank.length} câu theo chủ đề và kỹ năng trong đề cương NLP301c; câu ngoài phạm vi được bỏ khỏi lượt luyện. Đây là bộ ôn tập theo môn, không phải đáp án chính thức của hội đồng thi.`, `${bank.length} questions are filtered to the topics and skills in the NLP301c syllabus; out-of-scope items are omitted. This is a course-aligned practice set, not an official exam key.`);
      element('quiz-grading-description').textContent = t(`Cả ${bank.length} câu trong bộ luyện đều có đáp án để chấm. Các giả định được ghi ngay trong lời giải; câu nhiều đáp án cần chọn đủ và đúng toàn bộ lựa chọn. Xem lời giải trước khi trả lời không cộng vào số câu đã chấm.`, `All ${bank.length} questions in this practice set are graded. Assumptions are stated in the explanations; multiple-answer questions require the complete correct set. Revealing an answer before submitting does not count as a graded attempt.`);
      element('quiz-language-description').textContent = t('Câu hỏi và lựa chọn giữ tiếng Anh để luyện đề. Nút VI / EN đổi giao diện và phần giải thích. Xáo câu không xóa tiến độ; làm lại toàn bộ chỉ đặt lại bài quiz này.', 'Questions and choices stay in English for exam practice. VI / EN switches the interface and explanations. Shuffling preserves progress; resetting affects this quiz only.');
      element('quiz-empty').textContent = t('Không có câu phù hợp. Đổi từ khóa, chủ đề hoặc nhóm câu để tiếp tục.', 'No matching questions. Change the search, topic, or question group to continue.');
    }

    function renderStats() {
      const seen = bank.filter(question => getRecord(question).revealed).length;
      const graded = bank.filter(question => getRecord(question).checked);
      const correct = graded.filter(question => isCorrect(question, getRecord(question).selection)).length;
      element('stat-seen').textContent = `${seen}/${bank.length}`;
      element('stat-correct').textContent = `${correct}/${graded.length}`;
      element('stat-unseen').textContent = bank.length - seen;
      element('quiz-session-summary').textContent = `${seen}/${bank.length} ${t('đã xem', 'reviewed')}`;
      element('quiz-progress').max = bank.length;
      element('quiz-progress').value = seen;
      element('quiz-progress').setAttribute('aria-label', t(`Đã xem ${seen} trên ${bank.length} câu`, `Reviewed ${seen} of ${bank.length} questions`));
    }

    function renderNavigator() {
      const names = { unseen: ['chưa xem', 'not reviewed'], correct: ['đúng', 'correct'], incorrect: ['sai', 'incorrect'], review: ['cần đối chiếu', 'needs review'], revealed: ['đã xem đáp án', 'answer revealed'] };
      element('quiz-jump-grid').replaceChildren(...viewIDs.map(id => {
        const button = document.createElement('button');
        const outcome = result(byID.get(id));
        button.type = 'button';
        button.dataset.questionId = id;
        button.dataset.result = outcome;
        button.textContent = id;
        button.setAttribute('aria-label', `Q${String(id).padStart(3, '0')}, ${t(...names[outcome])}`);
        if (id === currentID) button.setAttribute('aria-current', 'true');
        return button;
      }));
    }

    function renderQuestion() {
      const question = byID.get(currentID);
      const empty = !question || !viewIDs.length;
      element('quiz-range-clear').hidden = !activeRange;
      element('quiz-card').hidden = empty;
      element('quiz-pagination').hidden = empty;
      element('quiz-empty').hidden = !empty;
      element('quiz-matches').textContent = t(`${viewIDs.length} câu phù hợp`, `${viewIDs.length} matching questions`);
      if (empty) {
        element('quiz-page-count').textContent = '0 / 0';
        syncControls();
        return;
      }
      const record = getRecord(question);
      const index = viewIDs.indexOf(currentID);
      const outcome = result(question);
      element('quiz-position').textContent = `${t('Câu', 'Question')} ${index + 1}/${viewIDs.length} · Q${String(question.id).padStart(3, '0')}`;
      element('quiz-matches').textContent = activeRange
        ? t(`Đang làm lại Q${String(activeRange.start).padStart(3, '0')}–Q${String(activeRange.end).padStart(3, '0')} · ${viewIDs.length} câu`, `Redoing Q${String(activeRange.start).padStart(3, '0')}–Q${String(activeRange.end).padStart(3, '0')} · ${viewIDs.length} questions`)
        : t(`${viewIDs.length} câu phù hợp`, `${viewIDs.length} matching questions`);
      element('quiz-status').textContent = t(...(statusLabels[question.status] || statusLabels.standard));
      element('quiz-status').dataset.status = question.status;
      element('quiz-topic-label').textContent = t(...(topics[question.topic] || topics.other));
      element('quiz-question').textContent = question.prompt;
      element('quiz-instruction').textContent = question.type === 'multiple'
        ? t(`Chọn ${question.answers.length} đáp án, rồi bấm Kiểm tra.`, `Select ${question.answers.length} answers, then choose Check answers.`)
        : question.type === 'review'
          ? t('Câu cần đối chiếu: bấm một lựa chọn để đọc giải thích, không tính đúng/sai.', 'Needs review: choose an option to read the explanation; this question is not scored.')
          : t('Chọn một đáp án.', 'Choose one answer.');
      element('quiz-shortcuts').textContent = t(
        'Phím tắt: A–E hoặc 1–5 chọn đáp án · Enter kiểm tra / xem lời giải / sang câu tiếp · ← câu trước · → câu tiếp.',
        'Shortcuts: A–E or 1–5 select answers · Enter checks / reveals / advances · ← previous question · → next question.'
      );
      element('quiz-options').replaceChildren(...question.options.map((choice, choiceIndex) => {
        const selected = record.selection.includes(choiceIndex);
        const correct = record.revealed && question.type !== 'review' && question.answers.includes(choiceIndex);
        const wrong = record.revealed && question.type !== 'review' && selected && !correct;
        const node = document.createElement(question.type === 'multiple' ? 'label' : 'button');
        node.className = `quiz-option${selected ? ' is-selected' : ''}${correct ? ' is-correct' : ''}${wrong ? ' is-wrong' : ''}${record.revealed ? ' is-locked' : ''}`;
        if (question.type === 'multiple') {
          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          checkbox.checked = selected;
          checkbox.disabled = record.revealed;
          checkbox.dataset.choice = choiceIndex;
          checkbox.addEventListener('change', () => choose(choiceIndex));
          node.append(checkbox);
        } else {
          node.type = 'button';
          node.disabled = record.revealed;
          node.dataset.choice = choiceIndex;
          node.setAttribute('aria-pressed', String(selected));
          node.addEventListener('click', () => choose(choiceIndex));
        }
        const letter = document.createElement('span');
        letter.className = 'quiz-option-letter';
        letter.textContent = letters[choiceIndex];
        const body = document.createElement('span');
        body.className = 'quiz-option-body';
        body.textContent = choice;
        if (correct || wrong) {
          const flag = document.createElement('span');
          flag.className = 'quiz-option-flag';
          flag.lang = language();
          flag.textContent = correct ? t('Đáp án đúng', 'Correct answer') : t('Bạn đã chọn', 'Your choice');
          body.append(flag);
        }
        node.append(letter, body);
        return node;
      }));
      element('quiz-draft-note').textContent = question.type === 'multiple' && !record.revealed && record.selection.length
        ? t(`Đã chọn ${record.selection.length}/${question.answers.length} đáp án.`, `${record.selection.length}/${question.answers.length} answers selected.`) : '';
      element('quiz-feedback').hidden = !record.revealed;
      if (record.revealed) {
        const titles = { correct: ['Chính xác', 'Correct'], incorrect: ['Chưa đúng, xem lời giải bên dưới', 'Not quite; review the explanation below'], review: ['Cần đối chiếu, không chấm điểm', 'Needs review; not scored'], revealed: ['Đã hiện đáp án, không chấm điểm', 'Answer revealed; not scored'] };
        element('quiz-feedback').dataset.result = outcome;
        element('quiz-feedback').lang = language();
        element('quiz-feedback-title').textContent = t(...titles[outcome]);
        element('quiz-short-answer').textContent = question.type === 'review'
          ? t('Không chấm điểm câu này.', 'This question is not scored.')
          : t('Đáp án: ', 'Answer: ') + question.answers.map(answer => letters[answer]).join(', ');
        element('quiz-answer').textContent = question.type === 'review'
          ? t('Chưa đặt đáp án để chấm tự động cho câu này.', 'No automatically graded answer is assigned to this question.')
          : t('Đáp án học tập: ', 'Study answer: ') + question.answers.map(answer => `${letters[answer]}. ${question.options[answer]}`).join('\n');
        element('quiz-source-key').textContent = t('Key trong bản gốc: ', 'Original source key: ') + [...question.sourceKey].join(', ');
        element('quiz-caution').hidden = !question.note;
        element('quiz-caution').textContent = question.note ? question.note[language()] || question.note.vi : '';
        element('quiz-explanation').textContent = question.explanation[language()] || question.explanation.vi;
        const choiceExplanations = question.optionExplanations?.[language()] || question.optionExplanations?.vi || [];
        const choiceList = element('quiz-choice-explanations-list');
        choiceList.replaceChildren(...choiceExplanations.map((text, index) => {
          const item = document.createElement('li');
          const heading = document.createElement('strong');
          const detail = document.createElement('p');
          heading.textContent = `${letters[index]}. ${question.options[index]}`;
          detail.textContent = text;
          item.append(heading, detail);
          return item;
        }));
        element('quiz-choice-explanations').hidden = choiceExplanations.length !== question.options.length;
        element('quiz-theory').href = typeof question.theory === 'string' && question.theory.startsWith('index.html#') ? question.theory : 'index.html#ly-thuyet-fe';
        const references = [];
        for (const value of question.references || []) {
          try {
            const url = new URL(value);
            if (url.protocol !== 'https:') continue;
            const link = document.createElement('a');
            link.href = url.href;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = `${t('Nguồn', 'Source')} ${references.length + 1}: ${url.hostname.replace(/^www\./, '')}`;
            references.push(link);
          } catch (_) { /* Ignore a malformed optional reference. */ }
        }
        element('quiz-references').replaceChildren(...references);
      }
      element('quiz-page-count').textContent = `${index + 1} / ${viewIDs.length}`;
      element('quiz-previous').disabled = index <= 0;
      element('quiz-next').disabled = index >= viewIDs.length - 1;
      syncControls();
    }

    function refreshView() {
      viewIDs = order.filter(id => {
        const question = byID.get(id);
        if (activeRange && (id < activeRange.start || id > activeRange.end)) return false;
        if (activeTopic !== 'all' && question.topic !== activeTopic) return false;
        if (query && !searchIndex.get(id).includes(query)) return false;
        if (activeFilter === 'unseen' && getRecord(question).revealed) return false;
        if (activeFilter === 'wrong' && result(question) !== 'incorrect') return false;
        return activeFilter !== 'flagged' || question.status !== 'standard';
      });
      if (!viewIDs.includes(currentID)) currentID = viewIDs[0] || null;
      renderQuestion();
      renderNavigator();
      save();
    }

    function refreshAnswer(showFeedback) {
      renderQuestion();
      renderStats();
      renderNavigator();
      save();
      if (showFeedback) openPanel('feedback');
    }

    function choose(choice) {
      const question = byID.get(currentID);
      const record = getRecord(question);
      if (record.revealed) return;
      const selection = question.type === 'multiple'
        ? record.selection.includes(choice) ? record.selection.filter(value => value !== choice) : [...record.selection, choice]
        : [choice];
      answers[question.id] = { selection, checked: question.type === 'single', revealed: question.type !== 'multiple' };
      refreshAnswer(question.type !== 'multiple');
      if (question.type === 'multiple') element('quiz-options').querySelector(`[data-choice="${choice}"]`).focus({ preventScroll: true });
    }

    function goTo(id) {
      if (!viewIDs.includes(id)) return;
      closePanel(false);
      currentID = id;
      element('quiz-answer-details').open = false;
      element('quiz-explanation-body').scrollTop = 0;
      renderQuestion();
      renderNavigator();
      save();
      element('quiz-card').focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    element('quiz-search').addEventListener('input', event => { query = normalize(event.target.value.trim()); refreshView(); });
    element('quiz-topic').addEventListener('change', event => { activeTopic = event.target.value; refreshView(); });
    element('quiz-filter').addEventListener('change', event => { activeFilter = event.target.value; refreshView(); });
    for (const id of ['quiz-range-start', 'quiz-range-end']) {
      element(id).addEventListener('input', event => event.target.setCustomValidity(''));
    }
    element('quiz-range-run').addEventListener('click', () => {
      const start = Number(element('quiz-range-start').value);
      const end = Number(element('quiz-range-end').value);
      const startInput = element('quiz-range-start');
      const endInput = element('quiz-range-end');
      startInput.setCustomValidity('');
      endInput.setCustomValidity('');
      if (!Number.isInteger(start) || !byID.has(start)) {
        startInput.setCustomValidity(t('Chọn số Q thuộc bộ câu hỏi trong phạm vi môn.', 'Choose a Q number included in the in-syllabus question set.'));
        startInput.reportValidity();
        return;
      }
      if (!Number.isInteger(end) || !byID.has(end) || end < start) {
        endInput.setCustomValidity(t(`Câu cuối phải thuộc bộ câu hỏi và không nhỏ hơn ${start}.`, `The final question must be included in the question set and no earlier than ${start}.`));
        endInput.reportValidity();
        return;
      }
      if (!window.confirm(t(`Làm lại Q${String(start).padStart(3, '0')}–Q${String(end).padStart(3, '0')}? Tiến độ của các câu trong khoảng sẽ bị xóa; tiến độ các câu khác được giữ nguyên.`, `Redo Q${String(start).padStart(3, '0')}–Q${String(end).padStart(3, '0')}? Progress in this range will be cleared; all other question progress will be kept.`))) return;

      for (let id = start; id <= end; id++) delete answers[id];
      activeRange = { start, end };
      order = [...originalOrder];
      activeTopic = 'all';
      activeFilter = 'all';
      query = '';
      element('quiz-search').value = '';
      updateLabels();
      currentID = start;
      refreshView();
      goTo(start);
    });
    element('quiz-range-clear').addEventListener('click', () => {
      activeRange = null;
      refreshView();
    });
    element('quiz-check').addEventListener('click', () => {
      const question = byID.get(currentID);
      const record = getRecord(question);
      if (question.type !== 'multiple' || record.revealed || !record.selection.length) return;
      answers[question.id] = { selection: [...record.selection], checked: true, revealed: true };
      refreshAnswer(true);
    });
    element('quiz-reveal').addEventListener('click', () => {
      if (panel.open) { closePanel(); return; }
      const question = byID.get(currentID);
      if (!question) return;
      if (getRecord(question).revealed) { openPanel('feedback'); return; }
      answers[question.id] = { selection: [...getRecord(question).selection], checked: false, revealed: true };
      refreshAnswer(true);
    });
    element('quiz-retry').addEventListener('click', () => {
      closePanel(false);
      delete answers[currentID];
      element('quiz-answer-details').open = false;
      refreshAnswer(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
      element('quiz-options').querySelector('[data-choice]')?.focus({ preventScroll: true });
    });
    element('quiz-previous').addEventListener('click', () => goTo(viewIDs[viewIDs.indexOf(currentID) - 1]));
    element('quiz-next').addEventListener('click', () => goTo(viewIDs[viewIDs.indexOf(currentID) + 1]));
    document.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.isComposing) return;
      if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (panelMode === 'settings') return;

      const question = byID.get(currentID);
      if (!question) return;

      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        const index = viewIDs.indexOf(currentID);
        goTo(viewIDs[index + (event.key === 'ArrowRight' ? 1 : -1)]);
        return;
      }

      if (event.key === 'Enter') {
        if (event.target.closest('button, a, summary')) return;
        event.preventDefault();
        const record = getRecord(question);
        if (question.type === 'multiple' && !record.revealed && record.selection.length) {
          element('quiz-check').click();
        } else if (record.revealed) {
          goTo(viewIDs[viewIDs.indexOf(currentID) + 1]);
        } else {
          element('quiz-reveal').click();
        }
        return;
      }

      const answerIndex = /^[a-e1-5]$/i.test(event.key)
        ? /[1-5]/.test(event.key) ? Number(event.key) - 1 : event.key.toLowerCase().charCodeAt(0) - 97
        : -1;
      if (answerIndex >= 0 && answerIndex < question.options.length && !getRecord(question).revealed) {
        event.preventDefault();
        choose(answerIndex);
      }
    });
    element('quiz-jump-grid').addEventListener('click', event => {
      const button = event.target.closest('button[data-question-id]');
      if (button) goTo(Number(button.dataset.questionId));
    });
    element('quiz-shuffle').addEventListener('click', () => {
      order = [...originalOrder];
      for (let index = order.length - 1; index > 0; index--) {
        const other = Math.floor(Math.random() * (index + 1));
        [order[index], order[other]] = [order[other], order[index]];
      }
      currentID = null;
      refreshView();
      goTo(currentID);
    });
    element('quiz-source-order').addEventListener('click', () => { order = [...originalOrder]; currentID = null; refreshView(); goTo(currentID); });
    element('quiz-reset').addEventListener('click', () => {
      if (!window.confirm(t('Xóa toàn bộ câu trả lời đã lưu của bài quiz này? Tiến độ lộ trình học không bị ảnh hưởng.', 'Reset all saved answers for this quiz? Your learning-roadmap progress will be kept.'))) return;
      for (const id of Object.keys(answers)) delete answers[id];
      order = [...originalOrder];
      currentID = order[0];
      activeRange = null;
      activeTopic = 'all';
      activeFilter = 'all';
      query = '';
      element('quiz-search').value = '';
      updateLabels();
      renderStats();
      refreshView();
      goTo(currentID);
    });
    element('quiz-open-settings').addEventListener('click', () => panelMode === 'settings' ? closePanel() : openPanel('settings'));
    element('quiz-close-panel').addEventListener('click', () => closePanel());
    panel.addEventListener('cancel', event => { event.preventDefault(); closePanel(); });
    panel.addEventListener('close', () => { if (!panel.open && panelMode) closePanel(false); });
    panel.addEventListener('click', event => {
      if (event.target !== panel) return;
      const bounds = panel.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closePanel();
    });
    window.addEventListener('resize', measureControls, { passive: true });
    desktop.addEventListener('change', placeFeedback);
    document.addEventListener('nlp:languagechange', () => {
      updateLabels();
      renderQuestion();
      renderStats();
      renderNavigator();
      element('quiz-storage-note').textContent = t('Trình duyệt không cho lưu tiến độ. Bạn vẫn làm bài được trong lượt đang mở.', 'Browser storage is unavailable. You can still practise in this open tab.');
    });

    element('quiz-loading').hidden = true;
    element('quiz-workspace').hidden = false;
    updateLabels();
    renderStats();
    placeFeedback();
    refreshView();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
