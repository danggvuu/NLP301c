(() => {
  'use strict';

  const storageKey = 'nlp301c_language';
  const english = Object.assign({
    'Các trang học NLP': 'NLP study pages',
    'Trang chủ & FE': 'Home & FE theory',
    'Lộ trình A–Z': 'A–Z learning roadmap',
    'Kho đề PE / FE': 'PE / FE exam guide',
    'Tự học NLP301c trên điện thoại: lý thuyết FE, ví dụ, câu hỏi tự kiểm tra, lộ trình 8 buổi và tài liệu PE.': 'Study NLP301c on your phone: FE theory, worked examples, self-check questions, an 8-lesson roadmap and PE resources.',
    'hoàn thành': 'completed',
    '▼ Thu gọn': '▼ Collapse',
    '▶ Xem chi tiết': '▶ View details',
    '✅ Đã chép!': '✅ Copied!',
    'Đã copy!': 'Copied!',
    '✅ Đã hoàn thành một mục tiêu!': '✅ One learning goal completed!',
    '🔄 Đã đặt lại toàn bộ tiến độ về 0%': '🔄 All progress has been reset to 0%',
    'Đã sao chép lệnh:': 'Command copied:',
    'Không thể sao chép tự động:': 'Could not copy automatically:',
    'Bạn có chắc chắn muốn đặt lại toàn bộ tiến độ học và luyện tập không?': 'Reset all your study and practice progress?'
  }, window.NLP_EN || {});
  const originalNodes = new WeakMap();
  const originalAttributes = new WeakMap();
  const vietnamese = new Map();
  const attributeExcluded = 'script, style, pre, code, svg, math, .katex, .language-switcher, [translate="no"], [data-no-translate]';
  const excluded = `${attributeExcluded}, textarea, input, select`;
  const attributes = ['aria-label', 'title', 'placeholder', 'alt'];
  const normalize = text => text.replace(/\s+/g, ' ').trim();
  let language = 'vi';
  let initialized = false;
  let switcher;

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'en' || saved === 'vi') language = saved;
  } catch (_) {
    // Reading still works when browser storage is unavailable.
  }

  for (const [source, translated] of Object.entries(english)) {
    if (!vietnamese.has(normalize(translated))) vietnamese.set(normalize(translated), source);
  }

  function translate(text) {
    if (language === 'vi') return text;
    const match = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const key = normalize(text);
    const translated = Object.hasOwn(english, key) ? english[key] : undefined;
    if (translated !== undefined) return match[1] + translated + match[3];
    const parts = text.split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/g);
    return parts.length > 1 ? parts.map((part, index) => index % 2 ? part : translate(part)).join('') : text;
  }

  function translateNode(node, dynamic) {
    if (!node.parentElement || node.parentElement.closest(excluded) || !node.data.trim()) return;
    let saved = originalNodes.get(node);
    if (!saved || node.data !== saved.applied) {
      let source = node.data;
      if (dynamic && !Object.hasOwn(english, normalize(source)) && vietnamese.has(normalize(source))) {
        const spacing = source.match(/^(\s*)([\s\S]*?)(\s*)$/);
        source = spacing[1] + vietnamese.get(normalize(source)) + spacing[3];
      }
      saved = { source, applied: node.data };
      originalNodes.set(node, saved);
    }
    const value = translate(saved.source);
    saved.applied = value;
    if (node.data !== value) node.data = value;
  }

  function translateAttributes(element) {
    if (element.closest(attributeExcluded)) return;
    let saved = originalAttributes.get(element);
    if (!saved) {
      saved = new Map();
      originalAttributes.set(element, saved);
    }
    for (const attribute of attributes) {
      if (!element.hasAttribute(attribute)) continue;
      const current = element.getAttribute(attribute);
      let entry = saved.get(attribute);
      if (!entry || current !== entry.applied) {
        entry = { source: current, applied: current };
        saved.set(attribute, entry);
      }
      const value = translate(entry.source);
      entry.applied = value;
      if (current !== value) element.setAttribute(attribute, value);
    }
  }

  function translateTree(root, dynamic = false) {
    if (root.nodeType === Node.TEXT_NODE) {
      translateNode(root, dynamic);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE || root.closest(attributeExcluded)) return;
    translateAttributes(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateNode(node, dynamic);
    root.querySelectorAll('[aria-label], [title], [placeholder], [alt]').forEach(translateAttributes);
  }

  const originalTitle = document.title;
  const description = document.querySelector('meta[name="description"]');
  const originalDescription = description?.content;

  function setLanguage(next, persist = true) {
    if (next !== 'en' && next !== 'vi') return;
    const readingBlock = initialized ? Array.from(document.querySelectorAll('.topic, .checkpoint-item, .fe-topic-card, .question-card, .quiz-card, #dinh-chinh-the .self-check')).find(element => {
      const bounds = element.getBoundingClientRect();
      return bounds.top < 160 && bounds.bottom > 160;
    }) : null;
    const previousTop = readingBlock?.getBoundingClientRect().top;
    language = next;
    document.documentElement.lang = language;
    document.title = translate(originalTitle);
    if (description) description.content = translate(originalDescription);
    translateTree(document.body);
    switcher.setAttribute('aria-label', language === 'en' ? 'Reading language' : 'Ngôn ngữ đọc');
    switcher.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
    if (persist) {
      try {
        localStorage.setItem(storageKey, language);
      } catch (_) {
        // Keep the in-page selection even if it cannot be saved.
      }
    }
    document.dispatchEvent(new CustomEvent('nlp:languagechange', { detail: { language } }));
    if (readingBlock) window.scrollBy(0, readingBlock.getBoundingClientRect().top - previousTop);
  }

  function init() {
    switcher = document.createElement('div');
    switcher.className = 'language-switcher';
    switcher.setAttribute('role', 'group');
    for (const [value, label, title] of [['vi', 'VI', 'Đọc bằng tiếng Việt'], ['en', 'EN', 'Read in English']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.language = value;
      button.textContent = label;
      button.title = title;
      button.setAttribute('aria-label', title);
      button.addEventListener('click', () => setLanguage(value));
      switcher.append(button);
    }
    document.body.append(switcher);
    document.body.classList.add('has-language-switcher');
    setLanguage(language, false);
    initialized = true;

    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData') translateNode(record.target, true);
        else if (record.type === 'attributes') translateAttributes(record.target);
        else record.addedNodes.forEach(node => translateTree(node, true));
      }
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attributes });
  }

  window.NLPi18n = Object.freeze({ t: translate, setLanguage, getLanguage: () => language });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
