// Lexicon 12K Arena — Full PvP/Friend Battle, Self-Quiz, Records, Bookmarks, Mistakes & Study PWA
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);

  const STORAGE_KEYS = {
    user: 'lexicon_arena_user_v1',
    theme: 'lexicon_arena_theme_v1',
    accent: 'lexicon_arena_accent_v1',
    bookmarks: 'lexicon_arena_bookmarks_v1',
    mistakes: 'lexicon_arena_mistakes_v1',
    mastered: 'lexicon_arena_mastered_v1',
    lastEstimate: 'lexicon_arena_last_est_v1'
  };

  function safeGet(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch { return fallback; }
  }

  function safeSet(key, val) {
    try { localStorage.setItem(key, val); } catch {}
  }

  function safeJsonGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch { return fallback; }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Strip any accidental part-of-speech clues from hints so quizzes never leak POS
  function sanitizeHintNoPos(raw) {
    if (!raw) return '';
    return String(raw)
      .replace(/\b(adj|adv|n|v|vt|vi|prep|conj|pron|interj|det|aux)\.\s*/gi, '')
      .replace(/(名詞|動詞|形容詞|副詞|介系詞|連接詞|單數|複數|過去式|過去分詞|現在分詞)/g, '')
      .replace(/[（(]\s*[)）]/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function formatBlankSentence(sentence) {
    return escapeHtml(sentence || '').replace(/_{3,}/g, '<span class="blank-focus">_____</span>');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function formatDateTime(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    return `${mm}/${dd} ${hh}:${mi}`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => showToast(`內容：${text}`)
      );
    } else {
      showToast(`內容：${text}`);
    }
  }

  // ==================== BUILD UNIFIED VOCABULARY DATABASE ====================
  const LEVELS = [];
  const ALL_WORDS = [];
  const WORD_MAP = new Map();
  const WORDS_BY_LEVEL = { 'lvl-1': [], 'lvl-2': [], 'lvl-3': [], 'lvl-4': [], 'lvl-5': [], 'lvl-6': [] };
  const CHAPTER_MAP = new Map();

  function initDataBank() {
    const baseLevels = (window.LEXICON_LEVELS || []).map((lvl) => ({
      ...lvl,
      chapters: (lvl.chapters || []).map((ch) => ({ ...ch, words: (ch.words || []).slice() }))
    }));
    const levelById = {};
    baseLevels.forEach((lvl) => {
      levelById[lvl.id] = lvl;
      LEVELS.push(lvl);
    });

    for (const extra of (window.EXTRA_CHAPTERS || [])) {
      const target = levelById[extra.levelId];
      if (target) target.chapters.push(extra);
    }

    for (const lvl of LEVELS) {
      for (const ch of lvl.chapters) {
        const chMeta = { ...ch, levelId: lvl.id, levelCode: lvl.code, cefr: lvl.cefr };
        CHAPTER_MAP.set(ch.id, chMeta);
        for (const w of (ch.words || [])) {
          if (!w || !w.word) continue;
          const id = w.id || ('w_' + String(w.word).toLowerCase().replace(/[^a-z0-9]/g, '_'));
          if (WORD_MAP.has(id)) continue;
          const entry = {
            ...w,
            id,
            levelId: lvl.id,
            levelCode: lvl.code,
            cefr: lvl.cefr,
            chapterId: ch.id,
            chapterCode: ch.code,
            chapterTitle: ch.title
          };
          WORD_MAP.set(id, entry);
          ALL_WORDS.push(entry);
          if (WORDS_BY_LEVEL[lvl.id]) WORDS_BY_LEVEL[lvl.id].push(entry);
        }
      }
    }

    const brandSub = $('brandSubText');
    if (brandSub) brandSub.textContent = `${ALL_WORDS.length.toLocaleString()} 字 · 2k–15k 母語級單字對戰`;
  }

  // ==================== GLOBAL STATE ====================
  const state = {
    user: safeJsonGet(STORAGE_KEYS.user, null),
    theme: safeGet(STORAGE_KEYS.theme, 'light'),
    accent: safeGet(STORAGE_KEYS.accent, 'en-US'),
    bookmarks: new Set(safeJsonGet(STORAGE_KEYS.bookmarks, [])),
    mistakes: new Set(safeJsonGet(STORAGE_KEYS.mistakes, [])),
    mastered: new Set(safeJsonGet(STORAGE_KEYS.mastered, [])),
    lastEstimate: safeJsonGet(STORAGE_KEYS.lastEstimate, null),

    // Study UI
    vocabLevel: 'all',
    vocabSearch: '',
    vocabMask: false,
    vocabPageSize: 36,
    chapterLevel: 'all',
    activeChapterId: null,
    bookmarkLevel: 'all',
    mistakeLevel: 'all',

    // Battle setup & active
    battleMode: 'pvp',
    battleRule: 'pressure',
    battleQType: 'mcq',
    battleCount: 10,
    battleTime: 20,
    aiLevel: 'medium',
    friends: [],
    unwatchFriends: null,
    unwatchInvites: null,
    unwatchRoom: null,

    roomCode: null,
    roomRole: null,
    roomData: null,
    battleSpecs: [],
    battleIdx: 0,
    battleScore: 0,
    battleCorrect: 0,
    battleCombo: 0,
    battleAnswers: [],
    battleTimer: null,
    battleTimeLeft: 20,
    battleStartTs: 0,
    battleDurationSec: 0,
    battleLocked: false,
    battleSpellReveals: 0,
    battleFinished: false,
    aiOpp: { name: 'C1 進階對手', score: 0, progress: 0, correct: 0, finished: false },
    aiTimer: null,

    // Quiz active
    quizMode: 'custom', // 'custom' | 'diag'
    quizSpecs: [],
    quizIdx: 0,
    quizAnswers: {}, // idx -> { chosenIdx, typed, skipped, reveals }
    quizStartTs: 0,
    quizTimer: null,
    quizTitle: '',
    lastQuizWrongIds: [],

    // Records
    battleHistory: [],
    quizHistory: [],
    activeHistoryWrongIds: []
  };

  function speakWord(word) {
    if (!word || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(word);
      u.lang = state.accent;
      u.rate = 0.94;
      window.speechSynthesis.speak(u);
    } catch {}
  }

  // ==================== BOOKMARKS / MISTAKES / MASTERED SYNC ====================
  function persistBookmarks() {
    const arr = Array.from(state.bookmarks);
    safeSet(STORAGE_KEYS.bookmarks, JSON.stringify(arr));
    if (state.user && state.user.uid) ArenaCloud.syncStudyField(state.user.uid, 'bookmarks', arr);
    updateStudyBadges();
  }

  function persistMistakes() {
    const arr = Array.from(state.mistakes);
    safeSet(STORAGE_KEYS.mistakes, JSON.stringify(arr));
    if (state.user && state.user.uid) ArenaCloud.syncStudyField(state.user.uid, 'mistakes', arr);
    updateStudyBadges();
  }

  function persistMastered() {
    const arr = Array.from(state.mastered);
    safeSet(STORAGE_KEYS.mastered, JSON.stringify(arr));
    if (state.user && state.user.uid) ArenaCloud.syncStudyField(state.user.uid, 'masteredVocab', arr);
    updateStudyBadges();
  }

  function toggleBookmark(wordId) {
    if (!wordId) return false;
    if (state.bookmarks.has(wordId)) {
      state.bookmarks.delete(wordId);
      persistBookmarks();
      showToast('已移出收藏');
      return false;
    } else {
      state.bookmarks.add(wordId);
      persistBookmarks();
      showToast('已加入收藏');
      return true;
    }
  }

  function addMistakes(wordIds) {
    let added = 0;
    for (const id of wordIds) {
      if (id && WORD_MAP.has(id) && !state.mistakes.has(id)) {
        state.mistakes.add(id);
        added++;
      }
    }
    if (added > 0) persistMistakes();
    return added;
  }

  function updateStudyBadges() {
    const vc = $('vocabCountLabel');
    if (vc) vc.textContent = `${ALL_WORDS.length} 字`;
    const cc = $('chapterCountLabel');
    if (cc) cc.textContent = `${CHAPTER_MAP.size} 章`;
    const bc = $('bookmarkCountLabel');
    if (bc) bc.textContent = `${state.bookmarks.size} 字`;
    const mc = $('mistakeCountLabel');
    if (mc) mc.textContent = `${state.mistakes.size} 字`;
    const vm = $('vocabMasteredStat');
    if (vm) vm.textContent = `已熟記 ${state.mastered.size} / ${ALL_WORDS.length}`;
    const le = $('lastEstimateInline');
    if (le) le.textContent = state.lastEstimate ? `${state.lastEstimate.estimate.toLocaleString()} 字 (${state.lastEstimate.cefr})` : '尚未檢測';
  }

  function renderBookmarkBtnHtml(wordId) {
    const saved = state.bookmarks.has(wordId);
    return `<button class="bookmark-btn ${saved ? 'active' : ''}" data-bm-id="${escapeHtml(wordId)}" type="button">
      <svg class="svg-icon" viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
      <span>${saved ? '已收藏' : '收藏'}</span>
    </button>`;
  }

  function bindBookmarkButtons(container) {
    if (!container) return;
    container.querySelectorAll('[data-bm-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.bmId;
        const nowSaved = toggleBookmark(id);
        container.querySelectorAll(`[data-bm-id="${id}"]`).forEach((el) => {
          el.classList.toggle('active', nowSaved);
          const sp = el.querySelector('span');
          if (sp) sp.textContent = nowSaved ? '已收藏' : '收藏';
        });
      });
    });
    container.querySelectorAll('[data-speak-word]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        speakWord(btn.dataset.speakWord);
      });
    });
  }

  // ==================== QUESTION GENERATOR (STRICT NO-POS) ====================
  function getPoolByScope(scope) {
    if (scope === 'bookmarks') {
      return Array.from(state.bookmarks).map((id) => WORD_MAP.get(id)).filter(Boolean);
    }
    if (scope === 'mistakes') {
      return Array.from(state.mistakes).map((id) => WORD_MAP.get(id)).filter(Boolean);
    }
    if (WORDS_BY_LEVEL[scope] && WORDS_BY_LEVEL[scope].length) {
      return WORDS_BY_LEVEL[scope];
    }
    return ALL_WORDS;
  }

  function buildHeadTailPattern(answer, revealCount = 0) {
    const clean = String(answer || '').trim();
    if (clean.length <= 2) return clean;
    const chars = clean.split('');
    return chars.map((ch, idx) => {
      if (idx === 0 || idx === chars.length - 1 || ch === '-' || ch === ' ') return ch;
      if (idx <= revealCount) return ch;
      return '_';
    }).join(' ');
  }

  function buildQuestionSpec(entry, qtype) {
    const answerWord = (entry.cloze && entry.cloze.answer) ? String(entry.cloze.answer).trim() : entry.word;
    const stem = (entry.cloze && entry.cloze.sentence)
      ? entry.cloze.sentence
      : `Choose the word that best fits: "${entry.zh}" — _____.`;
    const zhCue = (entry.cloze && entry.cloze.zh) ? entry.cloze.zh : entry.zh;

    if (qtype === 'spell') {
      return {
        wordId: entry.id,
        qtype: 'spell',
        stem,
        zhCue,
        answer: answerWord
      };
    }

    // Build 3 distractors from same level (or all words) without revealing POS
    const samePool = (WORDS_BY_LEVEL[entry.levelId] && WORDS_BY_LEVEL[entry.levelId].length >= 10)
      ? WORDS_BY_LEVEL[entry.levelId]
      : ALL_WORDS;
    const distractors = [];
    const used = new Set([answerWord.toLowerCase(), entry.word.toLowerCase()]);
    let tries = 0;
    while (distractors.length < 3 && tries < 80) {
      tries++;
      const cand = samePool[Math.floor(Math.random() * samePool.length)];
      if (!cand) continue;
      const candText = (cand.cloze && cand.cloze.answer) ? String(cand.cloze.answer).trim() : cand.word;
      const key = candText.toLowerCase();
      if (!used.has(key) && /^[a-zA-Z-]+$/.test(candText)) {
        used.add(key);
        distractors.push(candText);
      }
    }
    const options = shuffle([answerWord, ...distractors]);
    const answerIdx = options.indexOf(answerWord);
    return {
      wordId: entry.id,
      qtype: 'mcq',
      stem,
      zhCue,
      options,
      answerIdx,
      answer: answerWord
    };
  }

  function generateQuestionSpecs(scope, qtypeMode, count) {
    let pool = getPoolByScope(scope);
    if (!pool.length) return [];
    const chosen = shuffle(pool).slice(0, Math.min(count, pool.length));
    return chosen.map((entry, idx) => {
      const qt = qtypeMode === 'mixed' ? (idx % 2 === 0 ? 'mcq' : 'spell') : qtypeMode;
      return buildQuestionSpec(entry, qt);
    });
  }

  function generateChapterQuestionSpecs(chapterId, qtypeMode = 'mixed') {
    const ch = CHAPTER_MAP.get(chapterId);
    if (!ch || !ch.words || !ch.words.length) return [];
    const entries = ch.words.map((w) => {
      const id = w.id || ('w_' + String(w.word).toLowerCase().replace(/[^a-z0-9]/g, '_'));
      return WORD_MAP.get(id);
    }).filter(Boolean);
    return shuffle(entries).map((entry, idx) => {
      const qt = qtypeMode === 'mixed' ? (idx % 2 === 0 ? 'mcq' : 'spell') : qtypeMode;
      return buildQuestionSpec(entry, qt);
    });
  }

  // ==================== DEFERRED FULL EXPLANATION RENDERER (ntu-english-arena spec + Lexicon depth) ====================
  function renderDeferredReviewCard(item, idx) {
    // Support Diagnostic items as well as Lexicon Word items
    if (item.isDiag) {
      const letters = ['A', 'B', 'C', 'D'];
      const optsHtml = `<div class="review-opts">${item.options.map((opt, i) => {
        const isAns = i === item.answerIdx;
        const isChosenWrong = i === item.chosenIdx && !isAns;
        const cls = isAns ? 'is-correct' : (isChosenWrong ? 'is-wrong' : '');
        const tag = isAns ? '（正解）' : (isChosenWrong ? '（你的選擇）' : '');
        return `<div class="review-opt ${cls}">(${letters[i]}) ${escapeHtml(opt)}${tag}</div>`;
      }).join('')}</div>`;
      const statusLabel = item.isCorrect ? '正確' : (item.skipped ? '誠實跳過' : '錯誤');
      const statusCls = item.isCorrect ? 'badge-matcha' : 'badge-shu';
      return `
        <div class="explain-box stack-xs">
          <div class="row-between">
            <strong>#${idx + 1} · Band ${item.band} · ${escapeHtml(item.word)}</strong>
            <div class="row-wrap" style="gap:6px;">
              <button class="speak-mini-btn" data-speak-word="${escapeHtml(item.word)}" type="button">發音</button>
              <span class="badge ${statusCls}">${statusLabel}</span>
            </div>
          </div>
          <div style="color:var(--text);">${escapeHtml(item.context || '')}</div>
          ${optsHtml}
          <div class="explain-word-head">
            <div><span class="explain-word-title">${escapeHtml(item.word)}</span> <span class="explain-pos">${escapeHtml(item.pos || '')}</span></div>
          </div>
          ${item.collocation ? `<div class="explain-nuance">常見搭配：${escapeHtml(item.collocation)}</div>` : ''}
        </div>
      `;
    }

    const entry = WORD_MAP.get(item.wordId);
    if (!entry) return '';
    const statusLabel = item.isCorrect ? '正確' : (item.unanswered ? '未作答' : '錯誤');
    const statusCls = item.isCorrect ? 'badge-matcha' : 'badge-shu';

    let answerCompareHtml = '';
    if (item.qtype === 'mcq' && Array.isArray(item.options)) {
      const letters = ['A', 'B', 'C', 'D'];
      answerCompareHtml = `<div class="review-opts">${item.options.map((opt, i) => {
        const isAns = i === item.answerIdx;
        const isChosenWrong = i === item.chosenIdx && !isAns;
        const cls = isAns ? 'is-correct' : (isChosenWrong ? 'is-wrong' : '');
        const tag = isAns ? '（正解）' : (isChosenWrong ? '（你的選擇）' : '');
        return `<div class="review-opt ${cls}">(${letters[i]}) ${escapeHtml(opt)}${tag}</div>`;
      }).join('')}</div>`;
    } else {
      const typed = (item.typed || '').trim();
      answerCompareHtml = `
        <div class="spell-compare">
          <div class="review-opt is-correct">正確拼字：${escapeHtml(item.answer || entry.word)}</div>
          ${!item.isCorrect ? `<div class="review-opt is-wrong">你的作答：${escapeHtml(typed || '（未作答）')}</div>` : ''}
        </div>
      `;
    }

    const collocsHtml = (entry.collocations || []).length
      ? `<div class="explain-colloc-list">${entry.collocations.map((c) => `<span class="explain-colloc-chip"><strong>${escapeHtml(c.phrase)}</strong><span>${escapeHtml(c.zh)}</span></span>`).join('')}</div>`
      : '';

    const examplesHtml = (entry.examples || []).length
      ? `<div class="explain-examples">${entry.examples.map((ex) => `<div><div class="explain-example-en">${ex.en}</div><div class="explain-example-zh">${escapeHtml(ex.zh)}</div></div>`).join('')}</div>`
      : '';

    return `
      <div class="explain-box stack-xs">
        <div class="row-between">
          <strong>#${idx + 1} · ${escapeHtml(entry.band || entry.cefr)} · ${item.qtype === 'spell' ? '頭尾拼字' : '語境選擇'}</strong>
          <div class="row-wrap" style="gap:6px;">
            ${renderBookmarkBtnHtml(entry.id)}
            <span class="badge ${statusCls}">${statusLabel}</span>
          </div>
        </div>
        <div style="color:var(--text);">${formatBlankSentence(item.stem || (entry.cloze && entry.cloze.sentence) || '')}</div>
        <div class="stem-trans">翻譯：${escapeHtml(item.zhCue || (entry.cloze && entry.cloze.zh) || entry.zh)}</div>
        ${answerCompareHtml}
        <div class="explain-word-head">
          <div class="row-wrap" style="gap:6px; align-items:baseline;">
            <span class="explain-word-title">${escapeHtml(entry.word)}</span>
            <span class="explain-ipa">${escapeHtml(entry.ipa || '')}</span>
            <span class="explain-pos">${escapeHtml(entry.pos || '')}</span>
          </div>
          <button class="speak-mini-btn" data-speak-word="${escapeHtml(entry.word)}" type="button">朗讀</button>
        </div>
        <div style="font-size:13.5px; color:var(--text);"><strong>${escapeHtml(entry.zh)}</strong></div>
        <div style="font-size:12.5px; color:var(--muted);">${escapeHtml(entry.en || '')}</div>
        ${collocsHtml}
        ${examplesHtml}
        ${entry.nuance ? `<div class="explain-nuance"><strong>語感與辨析：</strong>${escapeHtml(entry.nuance)}</div>` : ''}
      </div>
    `;
  }

  // ==================== THEME & NAVIGATION ====================
  function initTheme() {
    applyTheme(state.theme);
    $('themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      safeSet(STORAGE_KEYS.theme, state.theme);
      applyTheme(state.theme);
    });
  }

  function applyTheme(mode) {
    document.documentElement.setAttribute('data-theme', mode);
    const meta = $('metaThemeColor');
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#111315' : '#F5F2EB');
    $('themeIconSun').classList.toggle('hidden', mode !== 'dark');
    $('themeIconMoon').classList.toggle('hidden', mode === 'dark');
  }

  function switchMainTab(tabName) {
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabName));
    document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === 'view-' + tabName));
    if (tabName === 'records') refreshRecordsTab();
    if (tabName === 'study') {
      renderVocabList();
      renderBookmarkList();
      renderMistakeList();
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function initNav() {
    document.querySelectorAll('.nav-btn').forEach((b) => {
      b.addEventListener('click', () => switchMainTab(b.dataset.tab));
    });
  }

  // ==================== AUTH, PROFILE & MAGIC LINKS ====================
  function updateTopUserUI() {
    if (!state.user) return;
    $('topUserSeal').textContent = state.user.seal || '詞';
    $('topUserName').textContent = state.user.name || '玩家';
  }

  async function afterUserReady() {
    updateTopUserUI();
    state.user = await ArenaCloud.ensureBackupCode(state.user);
    safeSet(STORAGE_KEYS.user, JSON.stringify(state.user));
    ArenaCloud.syncUserProfile(state.user);

    // Merge cloud study fields
    const cloudData = await ArenaCloud.fetchUserCloudData(state.user.uid);
    if (cloudData) {
      if (Array.isArray(cloudData.bookmarks)) {
        cloudData.bookmarks.forEach((id) => state.bookmarks.add(id));
        safeSet(STORAGE_KEYS.bookmarks, JSON.stringify(Array.from(state.bookmarks)));
      }
      if (Array.isArray(cloudData.mistakes)) {
        cloudData.mistakes.forEach((id) => state.mistakes.add(id));
        safeSet(STORAGE_KEYS.mistakes, JSON.stringify(Array.from(state.mistakes)));
      }
      if (Array.isArray(cloudData.masteredVocab)) {
        cloudData.masteredVocab.forEach((id) => state.mastered.add(id));
        safeSet(STORAGE_KEYS.mastered, JSON.stringify(Array.from(state.mastered)));
      }
      if (cloudData.lastEstimate && !state.lastEstimate) {
        state.lastEstimate = cloudData.lastEstimate;
        safeSet(STORAGE_KEYS.lastEstimate, JSON.stringify(state.lastEstimate));
      }
    }
    updateStudyBadges();

    if (state.unwatchFriends) state.unwatchFriends();
    state.unwatchFriends = ArenaCloud.watchFriends(state.user.uid, (list) => {
      state.friends = list;
      renderFriendsList();
    });

    if (state.unwatchInvites) state.unwatchInvites();
    state.unwatchInvites = ArenaCloud.watchInvites(state.user.uid, renderLiveInvites);

    // Check URL ?room=123456
    const params = new URLSearchParams(window.location.search);
    const roomParam = params.get('room');
    if (roomParam && /^\d{6}$/.test(roomParam)) {
      history.replaceState({}, '', window.location.pathname);
      joinPvpRoomByCode(roomParam);
    }
  }

  function initAuth() {
    let selectedSeal = '詞';
    $('sealGrid').querySelectorAll('.seal-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSeal = btn.dataset.seal;
        $('sealGrid').querySelectorAll('.seal-opt').forEach((x) => x.classList.toggle('active', x === btn));
      });
    });

    $('authModeTabs').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const mode = b.dataset.amode;
        $('authModeTabs').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
        $('authNewPanel').classList.toggle('hidden', mode !== 'new');
        $('authRecoverPanel').classList.toggle('hidden', mode !== 'recover');
      });
    });

    $('createProfileBtn').addEventListener('click', async () => {
      const name = $('loginNickname').value.trim();
      if (!name) { showToast('請先輸入玩家暱稱'); return; }
      $('createProfileBtn').disabled = true;
      try {
        const profile = await ArenaCloud.registerNewUser(name, selectedSeal);
        state.user = profile;
        safeSet(STORAGE_KEYS.user, JSON.stringify(profile));
        $('loginModal').classList.add('hidden');
        showToast(`檔案建立成功！好友碼：${profile.code}`);
        await afterUserReady();
      } catch (err) {
        showToast(err.message || '建立失敗，請再試');
      } finally {
        $('createProfileBtn').disabled = false;
      }
    });

    $('recoverProfileBtn').addEventListener('click', async () => {
      const code = $('recoverCodeInput').value.trim();
      $('recoverProfileBtn').disabled = true;
      try {
        const profile = await ArenaCloud.loginByBackupCode(code);
        applyRecoveredProfile(profile);
        $('loginModal').classList.add('hidden');
        showToast(`歡迎回來，${profile.name}！`);
        await afterUserReady();
      } catch (err) {
        showToast(err.message || '備份碼驗證失敗');
      } finally {
        $('recoverProfileBtn').disabled = false;
      }
    });

    // Settings modal
    const openSettings = () => {
      if (!state.user) { $('loginModal').classList.remove('hidden'); return; }
      $('settingsMyCode').textContent = state.user.code || '------';
      $('settingsBackupCode').textContent = '••••-••••';
      $('toggleBackupVisibilityBtn').textContent = '顯示';
      $('settingsNickname').value = state.user.name || '';
      $('settingsSealGrid').querySelectorAll('.seal-opt').forEach((x) => {
        x.classList.toggle('active', x.dataset.seal === (state.user.seal || '詞'));
      });
      $('settingsModal').classList.remove('hidden');
    };

    $('userProfileBtn').addEventListener('click', openSettings);
    $('openSettingsFromRecordsBtn').addEventListener('click', openSettings);
    $('closeSettingsBtn').addEventListener('click', () => $('settingsModal').classList.add('hidden'));

    $('settingsSealGrid').querySelectorAll('.seal-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        $('settingsSealGrid').querySelectorAll('.seal-opt').forEach((x) => x.classList.toggle('active', x === btn));
      });
    });

    $('toggleBackupVisibilityBtn').addEventListener('click', () => {
      const el = $('settingsBackupCode');
      const btn = $('toggleBackupVisibilityBtn');
      const raw = (state.user && state.user.backupCode) || '';
      if (btn.textContent === '顯示') {
        el.textContent = raw ? `${raw.slice(0, 4)}-${raw.slice(4)}` : '尚未配發';
        btn.textContent = '隱藏';
      } else {
        el.textContent = '••••-••••';
        btn.textContent = '顯示';
      }
    });

    $('settingsCopyCodeBtn').addEventListener('click', () => {
      if (state.user && state.user.code) copyText(state.user.code, `已複製 6 碼好友代碼：${state.user.code}`);
    });

    $('settingsCopyBackupBtn').addEventListener('click', () => {
      if (state.user && state.user.backupCode) copyText(state.user.backupCode, '已複製 8 碼私密備份碼');
    });

    $('settingsCopyMagicLinkBtn').addEventListener('click', () => {
      if (!state.user || !state.user.backupCode) return;
      const url = `${location.origin}${location.pathname}?backup=${state.user.backupCode}`;
      copyText(url, '已複製專屬快速登入網址');
    });

    $('saveSettingsBtn').addEventListener('click', async () => {
      const name = $('settingsNickname').value.trim();
      if (!name) { showToast('暱稱不可為空'); return; }
      const activeSeal = $('settingsSealGrid').querySelector('.seal-opt.active');
      state.user.name = name;
      if (activeSeal) state.user.seal = activeSeal.dataset.seal;
      safeSet(STORAGE_KEYS.user, JSON.stringify(state.user));
      updateTopUserUI();
      await ArenaCloud.syncUserProfile(state.user);
      $('settingsModal').classList.add('hidden');
      showToast('個人資料已更新');
    });

    $('switchCodeBtn').addEventListener('click', async () => {
      const code = $('switchCodeInput').value.trim();
      try {
        const profile = await ArenaCloud.loginByBackupCode(code);
        applyRecoveredProfile(profile);
        $('settingsModal').classList.add('hidden');
        showToast(`已切換帳號：${profile.name}`);
        await afterUserReady();
      } catch (err) {
        showToast(err.message || '切換失敗');
      }
    });

    // Auto-login via ?backup=XXXXXXXX magic link
    const params = new URLSearchParams(window.location.search);
    const backupParam = params.get('backup');
    if (backupParam && backupParam.length >= 8) {
      history.replaceState({}, '', window.location.pathname);
      ArenaCloud.loginByBackupCode(backupParam)
        .then((profile) => {
          applyRecoveredProfile(profile);
          showToast(`已透過快速連結還原帳號：${profile.name}`);
          return afterUserReady();
        })
        .catch((err) => {
          showToast(err.message || '快速登入連結無效');
          if (!state.user) $('loginModal').classList.remove('hidden');
          else afterUserReady();
        });
    } else if (!state.user) {
      $('loginModal').classList.remove('hidden');
    } else {
      afterUserReady();
    }
  }

  function applyRecoveredProfile(profile) {
    state.user = {
      uid: profile.uid,
      code: profile.code,
      backupCode: profile.backupCode,
      name: profile.name,
      seal: profile.seal
    };
    safeSet(STORAGE_KEYS.user, JSON.stringify(state.user));
    if (Array.isArray(profile.bookmarks)) {
      state.bookmarks = new Set(profile.bookmarks);
      safeSet(STORAGE_KEYS.bookmarks, JSON.stringify(profile.bookmarks));
    }
    if (Array.isArray(profile.mistakes)) {
      state.mistakes = new Set(profile.mistakes);
      safeSet(STORAGE_KEYS.mistakes, JSON.stringify(profile.mistakes));
    }
    if (Array.isArray(profile.masteredVocab)) {
      state.mastered = new Set(profile.masteredVocab);
      safeSet(STORAGE_KEYS.mastered, JSON.stringify(profile.masteredVocab));
    }
    if (profile.lastEstimate) {
      state.lastEstimate = profile.lastEstimate;
      safeSet(STORAGE_KEYS.lastEstimate, JSON.stringify(profile.lastEstimate));
    }
  }

  // ==================== TAB 1: BATTLE (PVP + FRIENDS + AI) ====================
  function renderFriendsList() {
    const box = $('friendsListContainer');
    if (!state.friends.length) {
      box.innerHTML = `<p class="body-muted">尚未新增好友。點擊上方「複製好友碼」傳給朋友，或輸入對方代碼加入。</p>`;
      return;
    }
    box.innerHTML = state.friends.map((f) => `
      <div class="friend-row">
        <div class="row-wrap" style="gap:10px; align-items:center;">
          <span class="hanko-seal sm">${escapeHtml(f.seal || '友')}</span>
          <div>
            <div style="font-weight:600; font-size:14px;">${escapeHtml(f.name)}</div>
            <div class="body-muted" style="font-size:11.5px;">${f.online ? '在線' : '離線'} · ${escapeHtml(f.code || '')}</div>
          </div>
        </div>
        <div class="row-wrap" style="gap:6px;">
          <button class="btn btn-primary btn-sm" data-invite-uid="${escapeHtml(f.uid)}" data-invite-name="${escapeHtml(f.name)}" type="button">邀請對戰</button>
          <button class="btn btn-secondary btn-sm" data-rm-friend="${escapeHtml(f.uid)}" type="button">移除</button>
        </div>
      </div>
    `).join('');

    box.querySelectorAll('[data-invite-uid]').forEach((btn) => {
      btn.addEventListener('click', () => inviteFriendToBattle(btn.dataset.inviteUid, btn.dataset.inviteName));
    });
    box.querySelectorAll('[data-rm-friend]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!state.user) return;
        await ArenaCloud.removeFriend(state.user.uid, btn.dataset.rmFriend);
        showToast('已移除好友');
      });
    });
  }

  function renderLiveInvites(invites) {
    const banner = $('liveInviteBanner');
    if (!invites || !invites.length) {
      banner.classList.add('hidden');
      return;
    }
    const inv = invites[0];
    const s = inv.settings || {};
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div class="row-between" style="gap:10px;">
        <div class="row-wrap" style="gap:10px; align-items:center;">
          <span class="hanko-seal sm">${escapeHtml(inv.fromSeal || '友')}</span>
          <div>
            <div style="font-weight:700; font-size:14px;">${escapeHtml(inv.fromName)} 邀請你即時對戰</div>
            <div class="body-muted" style="font-size:12px;">${escapeHtml(s.scopeLabel || '全詞庫')} · ${s.count || 10} 題 · ${s.qtypeLabel || '選擇題'}</div>
          </div>
        </div>
        <div class="row-wrap" style="gap:6px;">
          <button id="acceptInviteBtn" class="btn btn-primary btn-sm" type="button">應戰</button>
          <button id="dismissInviteBtn" class="btn btn-secondary btn-sm" type="button">略過</button>
        </div>
      </div>
    `;
    $('acceptInviteBtn').addEventListener('click', async () => {
      await ArenaCloud.dismissInvite(state.user.uid, inv.roomCode);
      banner.classList.add('hidden');
      switchMainTab('battle');
      joinPvpRoomByCode(inv.roomCode);
    });
    $('dismissInviteBtn').addEventListener('click', async () => {
      await ArenaCloud.dismissInvite(state.user.uid, inv.roomCode);
      banner.classList.add('hidden');
    });
  }

  function getBattleSettingsObj() {
    const sel = $('battleCategorySelect');
    const scope = sel.value;
    const scopeLabel = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text.split('（')[0] : scope;
    const qtypeMap = { mcq: '語境選擇', spell: '頭尾拼字', mixed: '綜合混合' };
    return {
      rule: state.battleRule,
      qtype: state.battleQType,
      qtypeLabel: qtypeMap[state.battleQType] || '語境選擇',
      count: state.battleCount,
      timeLimit: state.battleTime,
      scope,
      scopeLabel
    };
  }

  async function createPvpRoom(inviteTarget = null) {
    if (!state.user) { $('loginModal').classList.remove('hidden'); return; }
    const settings = getBattleSettingsObj();
    const specs = generateQuestionSpecs(settings.scope, settings.qtype, settings.count);
    if (!specs.length) {
      showToast('所選詞庫範圍沒有足夠單字，請切換範圍');
      return;
    }
    try {
      const code = await ArenaCloud.createRoom(state.user, settings, specs);
      if (inviteTarget) {
        await ArenaCloud.sendBattleInvite(state.user, inviteTarget.uid, code, settings);
        showToast(`已送出對戰邀請給 ${inviteTarget.name}`);
      }
      enterLobby(code, 'host');
    } catch (err) {
      showToast(err.message || '建立房間失敗');
    }
  }

  async function inviteFriendToBattle(uid, name) {
    await createPvpRoom({ uid, name });
  }

  async function joinPvpRoomByCode(code) {
    if (!state.user) { $('loginModal').classList.remove('hidden'); return; }
    try {
      const res = await ArenaCloud.joinRoom(code, state.user);
      enterLobby(code, res.role);
    } catch (err) {
      showToast(err.message || '加入房間失敗');
    }
  }

  function showBattleScreen(which) {
    ['battle-setup', 'battle-lobby', 'battle-arena', 'battle-result'].forEach((id) => {
      $(id).classList.toggle('hidden', id !== which);
    });
  }

  function enterLobby(code, role) {
    state.roomCode = code;
    state.roomRole = role;
    state.battleMode = 'pvp';
    showBattleScreen('battle-lobby');
    $('lobbyRoomCode').textContent = code;
    $('hostStartBattleBtn').classList.toggle('hidden', role !== 'host');
    $('guestWaitMsg').classList.toggle('hidden', role !== 'guest');

    if (state.unwatchRoom) state.unwatchRoom();
    state.unwatchRoom = ArenaCloud.watchRoom(code, (room) => {
      if (!room || room.status === 'closed') {
        if (!state.battleFinished) {
          cleanupRoomWatcher();
          showBattleScreen('battle-setup');
          showToast('房間已關閉');
        }
        return;
      }
      state.roomData = room;
      const s = room.settings || {};
      $('lobbySettingsSummary').innerHTML = `
        <span class="badge badge-accent">${escapeHtml(s.scopeLabel || '全詞庫')}</span>
        <span class="badge">${s.count || 10} 題</span>
        <span class="badge">${escapeHtml(s.qtypeLabel || '語境選擇')}</span>
        <span class="badge">${s.timeLimit ? `${s.timeLimit} 秒/題` : '不限時'}</span>
      `;
      const players = [];
      if (room.host) players.push({ ...room.host, roleLabel: '房主' });
      if (room.guest) players.push({ ...room.guest, roleLabel: '挑戰者' });
      $('lobbyPlayersList').innerHTML = players.map((p) => `
        <div class="friend-row">
          <div class="row-wrap" style="gap:10px; align-items:center;">
            <span class="hanko-seal sm">${escapeHtml(p.seal || '詞')}</span>
            <strong>${escapeHtml(p.name)}</strong>
          </div>
          <span class="badge badge-matcha">${p.roleLabel}</span>
        </div>
      `).join('');

      if (role === 'host') {
        const ready = Boolean(room.guest);
        $('hostStartBattleBtn').disabled = !ready;
        $('hostStartBattleBtn').textContent = ready ? '雙方就緒・立即開戰' : '等待對手進入房間…';
      }

      // Sync opponent HUD while playing
      if (room.status === 'playing') {
        const opp = role === 'host' ? room.guest : room.host;
        if (opp) {
          $('hudOppName').textContent = opp.name || '對手';
          $('hudOppScore').textContent = opp.score || 0;
          $('hudOppMeta').textContent = opp.finished ? '已完成' : `第 ${Math.min((opp.progress || 0) + 1, (room.questionSpecs || []).length)} 題`;
        }
        if ($('battle-arena').classList.contains('hidden') && !state.battleFinished) {
          beginBattleExecution(room.questionSpecs || [], room.settings || {});
        }
        if (state.battleFinished && opp) {
          updateBattleResultOpponent(opp);
        }
      }
    });
  }

  function cleanupRoomWatcher() {
    if (state.unwatchRoom) { state.unwatchRoom(); state.unwatchRoom = null; }
    state.roomCode = null;
    state.roomRole = null;
    state.roomData = null;
  }

  function startAiBattle() {
    if (!state.user) { $('loginModal').classList.remove('hidden'); return; }
    const settings = getBattleSettingsObj();
    const specs = generateQuestionSpecs(settings.scope, settings.qtype, settings.count);
    if (!specs.length) {
      showToast('所選詞庫範圍沒有足夠單字，請切換範圍');
      return;
    }
    state.battleMode = 'ai';
    const aiNames = { easy: 'AI · B2 穩健', medium: 'AI · C1 進階', hard: 'AI · C2 母語' };
    state.aiOpp = { name: aiNames[state.aiLevel] || 'AI 對手', score: 0, progress: 0, correct: 0, finished: false };
    beginBattleExecution(specs, settings);
  }

  function beginBattleExecution(specs, settings) {
    state.battleSpecs = specs;
    state.battleIdx = 0;
    state.battleScore = 0;
    state.battleCorrect = 0;
    state.battleCombo = 0;
    state.battleAnswers = [];
    state.battleFinished = false;
    state.battleStartTs = Date.now();
    state.battleSettingsActive = settings;

    $('hudMyName').textContent = (state.user && state.user.name) || '我方';
    $('hudMyScore').textContent = '0';
    $('hudMyMeta').textContent = '連擊 0';

    if (state.battleMode === 'ai') {
      $('hudOppName').textContent = state.aiOpp.name;
      $('hudOppScore').textContent = '0';
      $('hudOppMeta').textContent = '作答中';
      runAiSimulation(specs.length, settings);
    }

    showBattleScreen('battle-arena');
    renderBattleQuestion();
  }

  function runAiSimulation(total, settings) {
    clearInterval(state.aiTimer);
    const accMap = { easy: 0.62, medium: 0.78, hard: 0.90 };
    const acc = accMap[state.aiLevel] || 0.78;
    const stepMs = Math.max(2800, ((settings.timeLimit || 18) * 1000) * 0.55);
    let combo = 0;
    state.aiTimer = setInterval(() => {
      if (state.aiOpp.progress >= total) {
        state.aiOpp.finished = true;
        clearInterval(state.aiTimer);
        $('hudOppMeta').textContent = '已完成';
        if (state.battleFinished) updateBattleResultOpponent(state.aiOpp);
        return;
      }
      state.aiOpp.progress++;
      const hit = Math.random() < acc;
      if (hit) {
        state.aiOpp.correct++;
        combo++;
        if (settings.rule === 'count_only') {
          state.aiOpp.score += 1;
        } else {
          const speedBonus = Math.round(20 + Math.random() * 45);
          state.aiOpp.score += 100 + speedBonus + Math.min(combo, 5) * 10;
        }
      } else {
        combo = 0;
      }
      $('hudOppScore').textContent = state.aiOpp.score;
      $('hudOppMeta').textContent = state.aiOpp.progress >= total ? '已完成' : `第 ${state.aiOpp.progress}/${total} 題`;
      if (state.aiOpp.progress >= total) {
        state.aiOpp.finished = true;
        clearInterval(state.aiTimer);
        if (state.battleFinished) updateBattleResultOpponent(state.aiOpp);
      }
    }, stepMs);
  }

  function renderBattleQuestion() {
    clearInterval(state.battleTimer);
    const spec = state.battleSpecs[state.battleIdx];
    if (!spec) { finishBattle(); return; }
    const entry = WORD_MAP.get(spec.wordId);
    const settings = state.battleSettingsActive || getBattleSettingsObj();

    state.battleLocked = false;
    state.battleSpellReveals = 0;

    $('hudProgress').textContent = `${state.battleIdx + 1} / ${state.battleSpecs.length}`;
    // Strict: NEVER show POS in battle badge or hints
    $('battleQMeta').textContent = `${entry ? (entry.band || entry.cefr) : 'Vocab'} · ${spec.qtype === 'spell' ? '頭尾拼字' : '語境選擇'}`;

    const bmBtn = $('battleBookmarkBtn');
    const saved = state.bookmarks.has(spec.wordId);
    bmBtn.classList.toggle('active', saved);
    bmBtn.querySelector('span').textContent = saved ? '已收藏' : '收藏';

    $('battleQuestionStem').innerHTML = formatBlankSentence(spec.stem);

    if (spec.qtype === 'mcq') {
      $('battleOptions').classList.remove('hidden');
      $('battleSpellBox').classList.add('hidden');
      const letters = ['A', 'B', 'C', 'D'];
      $('battleOptions').innerHTML = spec.options.map((opt, i) => `
        <button class="opt-btn" data-opt-idx="${i}" type="button">
          <span class="opt-letter">${letters[i]}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `).join('');
      $('battleOptions').querySelectorAll('.opt-btn').forEach((btn) => {
        btn.addEventListener('click', () => submitBattleMcq(Number(btn.dataset.optIdx)));
      });
    } else {
      $('battleOptions').classList.add('hidden');
      $('battleSpellBox').classList.remove('hidden');
      $('battleSpellPattern').textContent = buildHeadTailPattern(spec.answer, 0);
      $('battleSpellLen').textContent = `共 ${spec.answer.length} 個字母（不含詞性提示）`;
      $('battleSpellZh').textContent = `句意提示：${spec.zhCue}`;
      const inp = $('battleSpellInput');
      inp.value = '';
      setTimeout(() => inp.focus(), 50);
    }

    // Timer
    const limit = Number(settings.timeLimit || 0);
    if (limit > 0) {
      state.battleTimeLeft = limit;
      $('battleTimerText').textContent = `${limit}s`;
      $('battleTimerFill').style.width = '100%';
      const startMs = Date.now();
      state.battleTimer = setInterval(() => {
        const elapsed = (Date.now() - startMs) / 1000;
        const left = Math.max(0, limit - elapsed);
        state.battleTimeLeft = left;
        $('battleTimerText').textContent = `${Math.ceil(left)}s`;
        $('battleTimerFill').style.width = `${(left / limit) * 100}%`;
        if (left <= 0) {
          clearInterval(state.battleTimer);
          if (!state.battleLocked) {
            if (spec.qtype === 'mcq') submitBattleMcq(-1);
            else submitBattleSpell(true);
          }
        }
      }, 100);
    } else {
      $('battleTimerText').textContent = '不限時';
      $('battleTimerFill').style.width = '100%';
    }
  }

  function recordBattleStep(isCorrect, answerPayload) {
    state.battleLocked = true;
    clearInterval(state.battleTimer);
    const settings = state.battleSettingsActive || getBattleSettingsObj();
    const spec = state.battleSpecs[state.battleIdx];

    if (isCorrect) {
      state.battleCorrect++;
      state.battleCombo++;
      if (settings.rule === 'count_only') {
        state.battleScore += 1;
      } else {
        const limit = Math.max(1, Number(settings.timeLimit || 20));
        const speedBonus = Math.round((state.battleTimeLeft / limit) * 60);
        state.battleScore += 100 + speedBonus + Math.min(state.battleCombo, 5) * 10;
      }
    } else {
      state.battleCombo = 0;
      addMistakes([spec.wordId]);
    }

    state.battleAnswers.push({
      ...spec,
      ...answerPayload,
      isCorrect
    });

    $('hudMyScore').textContent = state.battleScore;
    $('hudMyMeta').textContent = `連擊 ${state.battleCombo}`;

    const isLast = state.battleIdx >= state.battleSpecs.length - 1;
    if (state.battleMode === 'pvp' && state.roomCode && state.roomRole) {
      ArenaCloud.updatePlayerProgress(state.roomCode, state.roomRole, {
        score: state.battleScore,
        progress: state.battleIdx + 1,
        correct: state.battleCorrect,
        combo: state.battleCombo,
        finished: isLast
      });
    }

    // Brief subtle lock then immediately advance — NO mid-battle explanation!
    setTimeout(() => {
      state.battleIdx++;
      if (state.battleIdx >= state.battleSpecs.length) finishBattle();
      else renderBattleQuestion();
    }, 260);
  }

  function submitBattleMcq(chosenIdx) {
    if (state.battleLocked) return;
    const spec = state.battleSpecs[state.battleIdx];
    const isCorrect = chosenIdx === spec.answerIdx;
    // Highlight chosen only (subtle) without leaking explanation
    const btns = $('battleOptions').querySelectorAll('.opt-btn');
    btns.forEach((b, i) => {
      b.disabled = true;
      if (i === chosenIdx) b.classList.add('selected');
    });
    recordBattleStep(isCorrect, { chosenIdx, unanswered: chosenIdx < 0 });
  }

  function submitBattleSpell(isTimeout = false) {
    if (state.battleLocked) return;
    const spec = state.battleSpecs[state.battleIdx];
    const typed = $('battleSpellInput').value.trim();
    const isCorrect = !isTimeout && typed.toLowerCase() === spec.answer.toLowerCase();
    recordBattleStep(isCorrect, { typed, unanswered: isTimeout || !typed });
  }

  function updateBattleResultOpponent(opp) {
    const total = state.battleSpecs.length || 1;
    const oppScore = opp.score || 0;
    const oppAcc = Math.round(((opp.correct || 0) / total) * 100);
    $('resOppName').textContent = opp.name || '對手';
    $('resOppScore').textContent = oppScore;
    $('resOppAcc').textContent = opp.finished ? `${oppAcc}% 正確率` : '對手作答中…';

    const badge = $('battleOutcomeBadge');
    const title = $('battleOutcomeTitle');
    if (state.battleScore > oppScore) {
      badge.textContent = '勝';
      badge.className = 'badge badge-matcha';
      title.textContent = '對戰勝利';
    } else if (state.battleScore < oppScore) {
      badge.textContent = '敗';
      badge.className = 'badge badge-shu';
      title.textContent = '惜敗再戰';
    } else {
      badge.textContent = '平';
      badge.className = 'badge badge-ochre';
      title.textContent = '勢均力敵';
    }
  }

  async function finishBattle() {
    clearInterval(state.battleTimer);
    state.battleFinished = true;
    state.battleDurationSec = Math.round((Date.now() - state.battleStartTs) / 1000);
    showBattleScreen('battle-result');

    const total = state.battleSpecs.length || 1;
    const myAcc = Math.round((state.battleCorrect / total) * 100);
    $('resMyName').textContent = (state.user && state.user.name) || '我方';
    $('resMyScore').textContent = state.battleScore;
    $('resMyAcc').textContent = `${myAcc}% 正確率`;

    let opp = state.aiOpp;
    if (state.battleMode === 'pvp' && state.roomData) {
      opp = state.roomRole === 'host' ? (state.roomData.guest || { name: '對手', score: 0, correct: 0 }) : (state.roomData.host || { name: '對手', score: 0, correct: 0 });
    }
    updateBattleResultOpponent(opp);

    // Render deferred full explanations NOW
    const listEl = $('battleReviewList');
    listEl.innerHTML = state.battleAnswers.map((item, idx) => renderDeferredReviewCard(item, idx)).join('');
    bindBookmarkButtons(listEl);

    const outcome = state.battleScore > (opp.score || 0) ? 'win' : (state.battleScore < (opp.score || 0) ? 'loss' : 'draw');
    const settings = state.battleSettingsActive || getBattleSettingsObj();
    if (state.user) {
      await ArenaCloud.recordMatch(state.user, {
        timestamp: Date.now(),
        mode: state.battleMode,
        rule: settings.rule || 'pressure',
        outcome,
        myScore: state.battleScore,
        oppScore: opp.score || 0,
        oppName: opp.name || '對手',
        myAcc,
        count: total,
        durationSec: state.battleDurationSec,
        categoryLabel: `${settings.scopeLabel || '全詞庫'} · ${settings.qtypeLabel || ''}`,
        items: state.battleAnswers.map((a) => ({
          wordId: a.wordId,
          qtype: a.qtype,
          stem: a.stem,
          zhCue: a.zhCue,
          options: a.options || null,
          answerIdx: a.answerIdx ?? null,
          chosenIdx: a.chosenIdx ?? null,
          answer: a.answer,
          typed: a.typed || '',
          unanswered: !!a.unanswered,
          isCorrect: !!a.isCorrect
        }))
      });
    }
  }

  function initBattleSetup() {
    $('battleModeGroup').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.battleMode = b.dataset.bmode;
        $('battleModeGroup').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
        $('aiActionBox').classList.toggle('hidden', state.battleMode !== 'ai');
        $('pvpActionBox').classList.toggle('hidden', state.battleMode !== 'pvp');
      });
    });

    $('battleRuleGroup').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.battleRule = b.dataset.brule;
        $('battleRuleGroup').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
        const unlimBtn = $('battleTimeUnlimitedBtn');
        unlimBtn.classList.toggle('hidden', state.battleRule !== 'count_only');
        if (state.battleRule === 'pressure' && state.battleTime === 0) {
          state.battleTime = 20;
          $('battleTimeGroup').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', Number(x.dataset.btime) === 20));
        }
      });
    });

    $('battleQTypeGroup').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.battleQType = b.dataset.bqtype;
        $('battleQTypeGroup').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
      });
    });

    $('battleCountGroup').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.battleCount = Number(b.dataset.bcount);
        $('battleCountGroup').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
      });
    });

    $('battleTimeGroup').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.battleTime = Number(b.dataset.btime);
        $('battleTimeGroup').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
      });
    });

    $('aiLevelGroup').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.aiLevel = b.dataset.ailevel;
        $('aiLevelGroup').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
      });
    });

    $('startAiBattleBtn').addEventListener('click', startAiBattle);
    $('createRoomBtn').addEventListener('click', () => createPvpRoom(null));
    $('joinRoomBtn').addEventListener('click', () => joinPvpRoomByCode($('joinRoomInput').value.trim()));

    $('copyMyCodeQuickBtn').addEventListener('click', () => {
      if (!state.user) { $('loginModal').classList.remove('hidden'); return; }
      copyText(state.user.code, `已複製我的 6 碼好友碼：${state.user.code}`);
    });

    $('addFriendBtn').addEventListener('click', async () => {
      if (!state.user) { $('loginModal').classList.remove('hidden'); return; }
      const raw = $('addFriendCodeInput').value.trim();
      try {
        const f = await ArenaCloud.addFriendByCode(state.user, raw);
        $('addFriendCodeInput').value = '';
        showToast(`已加入好友：${f.name}`);
      } catch (err) {
        showToast(err.message || '加入好友失敗');
      }
    });

    $('copyRoomLinkBtn').addEventListener('click', () => {
      if (!state.roomCode) return;
      const url = `${location.origin}${location.pathname}?room=${state.roomCode}`;
      copyText(url, `已複製房號 ${state.roomCode} 對戰邀請連結`);
    });

    $('leaveLobbyBtn').addEventListener('click', async () => {
      if (state.roomCode && state.roomRole) await ArenaCloud.leaveRoom(state.roomCode, state.roomRole);
      cleanupRoomWatcher();
      showBattleScreen('battle-setup');
    });

    $('hostStartBattleBtn').addEventListener('click', async () => {
      if (state.roomCode) await ArenaCloud.startRoom(state.roomCode);
    });

    $('battleBookmarkBtn').addEventListener('click', () => {
      const spec = state.battleSpecs[state.battleIdx];
      if (!spec) return;
      const nowSaved = toggleBookmark(spec.wordId);
      $('battleBookmarkBtn').classList.toggle('active', nowSaved);
      $('battleBookmarkBtn').querySelector('span').textContent = nowSaved ? '已收藏' : '收藏';
    });

    $('battleSpellRevealBtn').addEventListener('click', () => {
      const spec = state.battleSpecs[state.battleIdx];
      if (!spec) return;
      state.battleSpellReveals = Math.min(state.battleSpellReveals + 1, Math.max(1, spec.answer.length - 2));
      $('battleSpellPattern').textContent = buildHeadTailPattern(spec.answer, state.battleSpellReveals);
    });

    $('battleSpellSubmitBtn').addEventListener('click', () => submitBattleSpell(false));
    $('battleSpellInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); submitBattleSpell(false); }
    });

    $('saveAllWrongBtn').addEventListener('click', () => {
      const wrongIds = state.battleAnswers.filter((a) => !a.isCorrect).map((a) => a.wordId);
      const n = addMistakes(wrongIds);
      showToast(n > 0 ? `已將 ${n} 個錯題收入錯題本` : '所有錯題皆已在錯題本中');
    });

    $('battleAgainBtn').addEventListener('click', () => {
      clearInterval(state.aiTimer);
      cleanupRoomWatcher();
      if (state.battleMode === 'ai') startAiBattle();
      else createPvpRoom(null);
    });

    $('battleBackBtn').addEventListener('click', () => {
      clearInterval(state.aiTimer);
      cleanupRoomWatcher();
      showBattleScreen('battle-setup');
    });
  }

  // ==================== TAB 2: STUDY (VOCAB / CHAPTERS / BOOKMARKS / MISTAKES) ====================
  function renderVocabCard(entry) {
    const isMastered = state.mastered.has(entry.id);
    const maskCls = state.vocabMask ? 'masked-text' : '';
    const collocs = (entry.collocations || []).slice(0, 4).map((c) =>
      `<span class="explain-colloc-chip"><strong>${escapeHtml(c.phrase)}</strong><span class="${maskCls}">${escapeHtml(c.zh)}</span></span>`
    ).join('');
    const ex = (entry.examples || [])[0];
    return `
      <div class="vocab-card-rich">
        <div class="row-between">
          <div class="row-wrap" style="gap:6px; align-items:baseline;">
            <span class="vocab-word-lg">${escapeHtml(entry.word)}</span>
            <span class="explain-ipa">${escapeHtml(entry.ipa || '')}</span>
            <span class="explain-pos">${escapeHtml(entry.pos || '')}</span>
            <span class="badge">${escapeHtml(entry.band || entry.cefr)}</span>
          </div>
          <div class="row-wrap" style="gap:6px;">
            <button class="speak-mini-btn" data-speak-word="${escapeHtml(entry.word)}" type="button">發音</button>
            ${renderBookmarkBtnHtml(entry.id)}
          </div>
        </div>
        <div class="${maskCls}" style="font-size:14.5px; font-weight:600; color:var(--text);">${escapeHtml(entry.zh)}</div>
        <div style="font-size:12.5px; color:var(--muted);">${escapeHtml(entry.en || '')}</div>
        ${collocs ? `<div class="explain-colloc-list">${collocs}</div>` : ''}
        ${ex ? `<div class="explain-examples"><div class="explain-example-en">${ex.en}</div><div class="explain-example-zh ${maskCls}">${escapeHtml(ex.zh)}</div></div>` : ''}
        ${entry.nuance ? `<div class="explain-nuance ${maskCls}"><strong>語感：</strong>${escapeHtml(entry.nuance)}</div>` : ''}
        <div class="row-between" style="padding-top:4px;">
          <span class="body-muted" style="font-size:11.5px;">Ch ${escapeHtml(entry.chapterCode)} · ${escapeHtml(entry.chapterTitle)}</span>
          <button class="btn btn-sm ${isMastered ? 'btn-matcha' : 'btn-secondary'}" data-master-id="${escapeHtml(entry.id)}" type="button">${isMastered ? '已熟記' : '標記熟記'}</button>
        </div>
      </div>
    `;
  }

  function bindVocabCardActions(container) {
    bindBookmarkButtons(container);
    container.querySelectorAll('.masked-text').forEach((el) => {
      el.addEventListener('click', () => el.classList.toggle('revealed'));
    });
    container.querySelectorAll('[data-master-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.masterId;
        if (state.mastered.has(id)) {
          state.mastered.delete(id);
          btn.className = 'btn btn-sm btn-secondary';
          btn.textContent = '標記熟記';
        } else {
          state.mastered.add(id);
          btn.className = 'btn btn-sm btn-matcha';
          btn.textContent = '已熟記';
        }
        persistMastered();
      });
    });
  }

  function getFilteredVocab() {
    let list = state.vocabLevel === 'all'
      ? ALL_WORDS
      : state.vocabLevel === 'mastered'
        ? ALL_WORDS.filter((w) => state.mastered.has(w.id))
        : (WORDS_BY_LEVEL[state.vocabLevel] || []);
    const q = state.vocabSearch.trim().toLowerCase();
    if (q) {
      list = list.filter((w) =>
        w.word.toLowerCase().includes(q) ||
        (w.zh && w.zh.toLowerCase().includes(q)) ||
        (w.chapterTitle && w.chapterTitle.toLowerCase().includes(q)) ||
        (w.collocations && w.collocations.some((c) => c.phrase.toLowerCase().includes(q)))
      );
    }
    return list;
  }

  function renderVocabList() {
    const list = getFilteredVocab();
    const box = $('vocabListContainer');
    const wrap = $('vocabLoadMoreWrap');
    if (!list.length) {
      box.innerHTML = `<div class="surface-card"><p class="body-muted">找不到符合條件的單字。</p></div>`;
      wrap.classList.add('hidden');
      return;
    }
    const shown = list.slice(0, state.vocabPageSize);
    box.innerHTML = shown.map(renderVocabCard).join('');
    bindVocabCardActions(box);

    if (list.length > shown.length) {
      wrap.classList.remove('hidden');
      $('vocabLoadMoreBtn').textContent = `載入更多（已顯示 ${shown.length} / ${list.length} 字）`;
    } else {
      wrap.classList.add('hidden');
    }
  }

  function parseChapterOrder(code) {
    const parts = String(code || '0.0').split('.').map((n) => parseInt(n, 10) || 0);
    return (parts[0] || 0) * 10000 + (parts[1] || 0);
  }

  function renderChaptersView() {
    const box = $('chapterListContainer');
    const detailHeader = $('chapterDetailHeader');

    if (state.activeChapterId) {
      const ch = CHAPTER_MAP.get(state.activeChapterId);
      if (!ch) { state.activeChapterId = null; renderChaptersView(); return; }
      detailHeader.classList.remove('hidden');
      $('chapterDetailTitle').textContent = `Chapter ${ch.code} · ${ch.title}`;
      $('chapterDetailDesc').textContent = `${ch.subtitle || ''} — ${ch.description || ''}`;
      const entries = (ch.words || []).map((w) => {
        const id = w.id || ('w_' + String(w.word).toLowerCase().replace(/[^a-z0-9]/g, '_'));
        return WORD_MAP.get(id);
      }).filter(Boolean);
      box.innerHTML = entries.map(renderVocabCard).join('');
      bindVocabCardActions(box);
      return;
    }

    detailHeader.classList.add('hidden');
    const orderedLevels = ['lvl-1', 'lvl-2', 'lvl-3', 'lvl-4', 'lvl-5', 'lvl-6']
      .map((id) => LEVELS.find((l) => l.id === id))
      .filter(Boolean);

    if (state.chapterLevel === 'all') {
      $('chapterSelectedStat').textContent = `共 6 個等級 · ${CHAPTER_MAP.size} 章 · ${ALL_WORDS.length} 字`;
      box.innerHTML = orderedLevels.map((lvl) => {
        const chs = (lvl.chapters || []).slice().sort((a, b) => parseChapterOrder(a.code) - parseChapterOrder(b.code));
        const wordTotal = (WORDS_BY_LEVEL[lvl.id] || []).length;
        return `
          <details class="level-accordion surface-card" ${lvl.id === 'lvl-1' ? 'open' : ''}>
            <summary class="level-accordion-head">
              <div>
                <div class="row-wrap" style="gap:6px; align-items:center;">
                  <span class="badge badge-accent">${escapeHtml(lvl.code)} · ${escapeHtml(lvl.cefr)}</span>
                  <strong style="font-size:15px;">${escapeHtml(lvl.title)}</strong>
                </div>
                <div class="body-muted" style="font-size:12px; margin-top:3px;">${escapeHtml(lvl.range)} · 共 ${chs.length} 章 · ${wordTotal} 字</div>
              </div>
              <span class="level-chevron" aria-hidden="true">▾</span>
            </summary>
            <div class="stack-xs" style="margin-top:10px;">
              ${chs.map((ch) => `
                <div class="chapter-card" data-open-ch="${escapeHtml(ch.id)}">
                  <div style="min-width:0;">
                    <div style="font-weight:700; font-size:14px;">Ch ${escapeHtml(ch.code)} · ${escapeHtml(ch.title)}</div>
                    <div class="body-muted" style="font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(ch.subtitle || ch.description || '')}</div>
                  </div>
                  <span class="badge" style="flex-shrink:0;">${(ch.words || []).length} 字</span>
                </div>
              `).join('')}
            </div>
          </details>
        `;
      }).join('');
    } else {
      const lvl = orderedLevels.find((l) => l.id === state.chapterLevel) || orderedLevels[0];
      if (!lvl) return;
      const chs = (lvl.chapters || []).slice().sort((a, b) => parseChapterOrder(a.code) - parseChapterOrder(b.code));
      const wordTotal = (WORDS_BY_LEVEL[lvl.id] || []).length;
      $('chapterSelectedStat').textContent = `${lvl.code} (${lvl.cefr}) · 共 ${chs.length} 章 · ${wordTotal} 字`;
      box.innerHTML = `
        <div class="surface-card stack-xs" style="padding:12px 14px;">
          <div class="row-between">
            <strong>${escapeHtml(lvl.code)} · ${escapeHtml(lvl.cefr)} ${escapeHtml(lvl.title)}</strong>
            <span class="badge badge-accent">${escapeHtml(lvl.range)}</span>
          </div>
          <p class="body-muted" style="margin:0; font-size:12.5px;">${escapeHtml(lvl.description || '')}</p>
        </div>
        ${chs.map((ch) => `
          <div class="chapter-card" data-open-ch="${escapeHtml(ch.id)}">
            <div style="min-width:0;">
              <div style="font-weight:700; font-size:14.5px;">Chapter ${escapeHtml(ch.code)} · ${escapeHtml(ch.title)}</div>
              <div class="body-muted" style="font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(ch.subtitle || ch.description || '')}</div>
            </div>
            <span class="badge" style="flex-shrink:0;">${(ch.words || []).length} 字</span>
          </div>
        `).join('')}
      `;
    }

    box.querySelectorAll('[data-open-ch]').forEach((card) => {
      card.addEventListener('click', () => {
        state.activeChapterId = card.dataset.openCh;
        renderChaptersView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function renderBookmarkList() {
    const ids = Array.from(state.bookmarks);
    let entries = ids.map((id) => WORD_MAP.get(id)).filter(Boolean);
    if (state.bookmarkLevel !== 'all') entries = entries.filter((e) => e.levelId === state.bookmarkLevel);
    const box = $('bookmarkListContainer');
    if (!entries.length) {
      box.innerHTML = `<div class="surface-card"><p class="body-muted">尚無收藏單字。在學習、對戰或詳解頁點「收藏」即可加入。</p></div>`;
      return;
    }
    box.innerHTML = entries.map(renderVocabCard).join('');
    bindVocabCardActions(box);
  }

  function renderMistakeList() {
    const ids = Array.from(state.mistakes);
    let entries = ids.map((id) => WORD_MAP.get(id)).filter(Boolean);
    if (state.mistakeLevel !== 'all') entries = entries.filter((e) => e.levelId === state.mistakeLevel);
    const box = $('mistakeListContainer');
    if (!entries.length) {
      box.innerHTML = `<div class="surface-card"><p class="body-muted">目前錯題本是空的，太棒了！對戰或測驗答錯的單字會自動收錄於此。</p></div>`;
      return;
    }
    box.innerHTML = entries.map((entry) => `
      <div class="stack-xs">
        ${renderVocabCard(entry)}
        <div style="text-align:right; margin-top:-4px;">
          <button class="btn btn-secondary btn-sm" data-clear-mistake="${escapeHtml(entry.id)}" type="button">移出錯題本</button>
        </div>
      </div>
    `).join('');
    bindVocabCardActions(box);
    box.querySelectorAll('[data-clear-mistake]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mistakes.delete(btn.dataset.clearMistake);
        persistMistakes();
        renderMistakeList();
        showToast('已移出錯題本');
      });
    });
  }

  function initStudyTab() {
    $('accentLabel').textContent = state.accent === 'en-GB' ? 'UK' : 'US';
    $('accentToggleBtn').addEventListener('click', () => {
      state.accent = state.accent === 'en-US' ? 'en-GB' : 'en-US';
      safeSet(STORAGE_KEYS.accent, state.accent);
      $('accentLabel').textContent = state.accent === 'en-GB' ? 'UK' : 'US';
      showToast(`發音切換為${state.accent === 'en-GB' ? '英式 (UK)' : '美式 (US)'}`);
    });

    $('studySubTabs').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const target = b.dataset.stab;
        $('studySubTabs').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
        ['vocab', 'chapters', 'bookmarks', 'mistakes'].forEach((k) => {
          $('study-' + k).classList.toggle('hidden', k !== target);
        });
        if (target === 'chapters') renderChaptersView();
        if (target === 'bookmarks') renderBookmarkList();
        if (target === 'mistakes') renderMistakeList();
      });
    });

    $('vocabLevelChips').querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        state.vocabLevel = c.dataset.vlevel;
        state.vocabPageSize = 36;
        $('vocabLevelChips').querySelectorAll('.chip').forEach((x) => x.classList.toggle('active', x === c));
        renderVocabList();
      });
    });

    $('vocabSearchInput').addEventListener('input', (e) => {
      state.vocabSearch = e.target.value;
      state.vocabPageSize = 36;
      renderVocabList();
    });

    $('toggleMaskBtn').addEventListener('click', () => {
      state.vocabMask = !state.vocabMask;
      $('toggleMaskBtn').textContent = state.vocabMask ? '顯示中文' : '遮蔽中文';
      renderVocabList();
    });

    $('vocabLoadMoreBtn').addEventListener('click', () => {
      state.vocabPageSize += 40;
      renderVocabList();
    });

    $('chapterLevelChips').querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        state.chapterLevel = c.dataset.clevel;
        state.activeChapterId = null;
        $('chapterLevelChips').querySelectorAll('.chip').forEach((x) => x.classList.toggle('active', x === c));
        renderChaptersView();
      });
    });

    $('backToChaptersBtn').addEventListener('click', () => {
      state.activeChapterId = null;
      renderChaptersView();
    });

    $('quizThisChapterBtn').addEventListener('click', () => {
      if (!state.activeChapterId) return;
      const ch = CHAPTER_MAP.get(state.activeChapterId);
      const specs = generateChapterQuestionSpecs(state.activeChapterId, 'mixed');
      if (!specs.length) return;
      switchMainTab('quiz');
      startQuizSession(specs, `章節測驗 · Ch ${ch.code} ${ch.title}`, 'custom');
    });

    $('bookmarkLevelChips').querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        state.bookmarkLevel = c.dataset.blevel;
        $('bookmarkLevelChips').querySelectorAll('.chip').forEach((x) => x.classList.toggle('active', x === c));
        renderBookmarkList();
      });
    });

    $('mistakeLevelChips').querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        state.mistakeLevel = c.dataset.mlevel;
        $('mistakeLevelChips').querySelectorAll('.chip').forEach((x) => x.classList.toggle('active', x === c));
        renderMistakeList();
      });
    });

    $('drillBookmarksBtn').addEventListener('click', () => {
      const specs = generateQuestionSpecs('bookmarks', 'mixed', 30);
      if (!specs.length) { showToast('尚未收藏任何單字'); return; }
      switchMainTab('quiz');
      startQuizSession(specs, '我的收藏專攻測驗', 'custom');
    });

    $('drillMistakesBtn').addEventListener('click', () => {
      const specs = generateQuestionSpecs('mistakes', 'mixed', 30);
      if (!specs.length) { showToast('錯題本目前是空的'); return; }
      switchMainTab('quiz');
      startQuizSession(specs, '錯題本弱項清零測驗', 'custom');
    });
  }

  // ==================== TAB 3: SELF-QUIZ & DIAGNOSTIC (DEFERRED EXPLANATIONS, NO POS) ====================
  function showQuizScreen(which) {
    ['quiz-setup', 'quiz-runner', 'quiz-result'].forEach((id) => {
      $(id).classList.toggle('hidden', id !== which);
    });
  }

  function startQuizSession(specs, title, mode = 'custom') {
    state.quizMode = mode;
    state.quizSpecs = specs;
    state.quizIdx = 0;
    state.quizAnswers = {};
    state.quizTitle = title;
    state.quizStartTs = Date.now();
    clearInterval(state.quizTimer);

    $('quizTimerLabel').textContent = '00:00';
    state.quizTimer = setInterval(() => {
      $('quizTimerLabel').textContent = formatDuration((Date.now() - state.quizStartTs) / 1000);
    }, 500);

    showQuizScreen('quiz-runner');
    renderQuizQuestion();
  }

  function startDiagnosticQuiz(count) {
    const bank = window.DIAGNOSTIC_TEST_BANK || [];
    if (!bank.length) { showToast('診斷題庫載入失敗'); return; }
    let items = [];
    if (count >= 40) {
      items = bank.slice();
    } else {
      // Pick 2 per band (10 bands x 2 = 20)
      for (let b = 1; b <= 10; b++) {
        const bandItems = shuffle(bank.filter((x) => x.band === b)).slice(0, 2);
        items.push(...bandItems);
      }
    }
    const specs = items.map((q) => {
      const indexed = q.options.map((text, i) => ({ text, isAns: i === q.answer }));
      const shuffled = shuffle(indexed);
      return {
        isDiag: true,
        qtype: 'mcq',
        band: q.band,
        word: q.word,
        pos: q.pos, // ONLY shown AFTER finishing in deferred review!
        context: q.context,
        collocation: q.collocation,
        options: shuffled.map((x) => x.text),
        answerIdx: shuffled.findIndex((x) => x.isAns)
      };
    });
    startQuizSession(specs, `1k–20k 單字量診斷（${specs.length} 題）`, 'diag');
  }

  function renderQuizQuestion() {
    const spec = state.quizSpecs[state.quizIdx];
    if (!spec) return;
    const total = state.quizSpecs.length;
    const ans = state.quizAnswers[state.quizIdx] || {};

    $('quizProgressLabel').textContent = `${state.quizIdx + 1} / ${total}`;
    $('quizProgressFill').style.width = `${((state.quizIdx + 1) / total) * 100}%`;

    if (spec.isDiag) {
      // Strict: NEVER show POS during diagnostic test
      $('quizQTag').textContent = `Band ${spec.band} · 詞彙量診斷`;
      $('quizBookmarkBtn').classList.add('hidden');
      $('quizDontKnowBtn').classList.remove('hidden');
      $('quizQuestionStem').innerHTML = `<div style="font-family:var(--font-serif); font-size:26px; font-weight:700; color:var(--accent-text); margin-bottom:6px;">${escapeHtml(spec.word)}</div><div>${escapeHtml(spec.context || '')}</div>`;
    } else {
      const entry = WORD_MAP.get(spec.wordId);
      $('quizQTag').textContent = `${entry ? (entry.band || entry.cefr) : 'Vocab'} · ${spec.qtype === 'spell' ? '頭尾拼字' : '語境選擇'}`;
      $('quizBookmarkBtn').classList.remove('hidden');
      $('quizDontKnowBtn').classList.add('hidden');
      const saved = state.bookmarks.has(spec.wordId);
      $('quizBookmarkBtn').classList.toggle('active', saved);
      $('quizBookmarkBtn').querySelector('span').textContent = saved ? '已收藏' : '收藏';
      $('quizQuestionStem').innerHTML = formatBlankSentence(spec.stem);
    }

    if (spec.qtype === 'mcq') {
      $('quizOptions').classList.remove('hidden');
      $('quizSpellBox').classList.add('hidden');
      const letters = ['A', 'B', 'C', 'D'];
      $('quizOptions').innerHTML = spec.options.map((opt, i) => `
        <button class="opt-btn ${ans.chosenIdx === i ? 'selected' : ''}" data-qopt="${i}" type="button">
          <span class="opt-letter">${letters[i]}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `).join('');
      $('quizOptions').querySelectorAll('.opt-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.quizAnswers[state.quizIdx] = { chosenIdx: Number(btn.dataset.qopt), skipped: false };
          $('quizOptions').querySelectorAll('.opt-btn').forEach((x) => x.classList.toggle('selected', x === btn));
        });
      });
    } else {
      $('quizOptions').classList.add('hidden');
      $('quizSpellBox').classList.remove('hidden');
      const reveals = ans.reveals || 0;
      $('quizSpellPattern').textContent = buildHeadTailPattern(spec.answer, reveals);
      $('quizSpellLen').textContent = `共 ${spec.answer.length} 個字母（不含詞性提示）`;
      $('quizSpellZh').textContent = `句意提示：${spec.zhCue}`;
      const inp = $('quizSpellInput');
      inp.value = ans.typed || '';
      setTimeout(() => inp.focus(), 40);
    }

    $('quizPrevBtn').disabled = state.quizIdx === 0;
    $('quizNextBtn').textContent = state.quizIdx === total - 1 ? '交卷並查看詳解' : '下一題';
  }

  async function finishQuiz() {
    clearInterval(state.quizTimer);
    const durationSec = Math.round((Date.now() - state.quizStartTs) / 1000);
    const total = state.quizSpecs.length || 1;
    let correct = 0;
    const wrongIds = [];
    const graded = [];

    for (let i = 0; i < state.quizSpecs.length; i++) {
      const spec = state.quizSpecs[i];
      const ans = state.quizAnswers[i] || {};
      let isCorrect = false;
      if (spec.qtype === 'mcq') {
        isCorrect = !ans.skipped && ans.chosenIdx === spec.answerIdx;
      } else {
        isCorrect = Boolean(ans.typed && ans.typed.trim().toLowerCase() === spec.answer.toLowerCase());
      }
      if (isCorrect) correct++;
      else if (!spec.isDiag && spec.wordId) wrongIds.push(spec.wordId);

      graded.push({
        ...spec,
        chosenIdx: ans.chosenIdx ?? -1,
        typed: ans.typed || '',
        skipped: !!ans.skipped,
        unanswered: spec.qtype === 'mcq' ? (ans.chosenIdx === undefined || ans.chosenIdx < 0) : !(ans.typed && ans.typed.trim()),
        isCorrect
      });
    }

    state.lastQuizWrongIds = wrongIds;
    if (wrongIds.length) addMistakes(wrongIds);

    showQuizScreen('quiz-result');
    const pct = Math.round((correct / total) * 100);

    if (state.quizMode === 'diag') {
      // Calculate 1k–20k estimate
      const bandStats = {};
      for (let b = 1; b <= 10; b++) bandStats[b] = { total: 0, correct: 0 };
      graded.forEach((g) => {
        if (bandStats[g.band]) {
          bandStats[g.band].total++;
          if (g.isCorrect) bandStats[g.band].correct++;
        }
      });
      let estimate = 0;
      for (let b = 1; b <= 10; b++) {
        const s = bandStats[b];
        if (s.total > 0) estimate += (s.correct / s.total) * 2000;
      }
      estimate = Math.round(estimate / 100) * 100;
      const cefr = estimate >= 12000 ? 'Native+ (12k+)' : estimate >= 10000 ? 'C2 Mastery' : estimate >= 8000 ? 'C1+ Advanced' : estimate >= 6000 ? 'C1 Solid' : estimate >= 4000 ? 'B2 Upper-Int' : 'B1 Foundation';

      state.lastEstimate = { estimate, cefr, timestamp: Date.now() };
      safeSet(STORAGE_KEYS.lastEstimate, JSON.stringify(state.lastEstimate));
      if (state.user) ArenaCloud.syncStudyField(state.user.uid, 'lastEstimate', state.lastEstimate);
      updateStudyBadges();

      $('quizResultEyebrow').textContent = 'VOCABULARY DIAGNOSTIC REPORT';
      $('quizScoreBig').textContent = `${estimate.toLocaleString()} 字`;
      $('quizScoreSub').textContent = `${cefr} · 答對 ${correct} / ${total} 題 · 用時 ${formatDuration(durationSec)}`;
      $('quizDiagChartWrap').classList.remove('hidden');
      $('quizRetryWrongBtn').classList.add('hidden');
      $('quizSaveAllWrongBtn').classList.add('hidden');

      $('quizDiagBandChart').innerHTML = Object.entries(bandStats).map(([b, s]) => {
        const bp = s.total ? Math.round((s.correct / s.total) * 100) : 0;
        const cls = bp >= 75 ? 'high' : bp >= 40 ? 'mid' : 'low';
        return `<div class="band-row"><span>${(Number(b) - 1) * 2}k–${Number(b) * 2}k</span><div class="band-track"><div class="band-fill ${cls}" style="width:${bp}%"></div></div><span style="text-align:right; font-weight:600;">${bp}%</span></div>`;
      }).join('');
    } else {
      $('quizResultEyebrow').textContent = 'QUIZ REPORT';
      $('quizScoreBig').textContent = `${pct} 分`;
      $('quizScoreSub').textContent = `答對 ${correct} / ${total} 題 · 用時 ${formatDuration(durationSec)}`;
      $('quizDiagChartWrap').classList.add('hidden');
      $('quizRetryWrongBtn').classList.toggle('hidden', wrongIds.length === 0);
      $('quizSaveAllWrongBtn').classList.remove('hidden');
    }

    const revEl = $('quizReviewList');
    revEl.innerHTML = graded.map((item, idx) => renderDeferredReviewCard(item, idx)).join('');
    bindBookmarkButtons(revEl);

    if (state.user) {
      await ArenaCloud.recordQuiz(state.user, {
        timestamp: Date.now(),
        title: state.quizTitle,
        mode: state.quizMode,
        score: pct,
        correct,
        total,
        durationSec,
        items: graded
      });
    }
  }

  function initQuizTab() {
    $('startCustomQuizBtn').addEventListener('click', () => {
      const scope = $('quizLevelSelect').value;
      const qtype = $('quizTypeSelect').value;
      const count = Number($('quizCountSelect').value) || 20;
      const specs = generateQuestionSpecs(scope, qtype, count);
      if (!specs.length) {
        showToast('該詞庫範圍目前沒有單字，請切換範圍');
        return;
      }
      const sel = $('quizLevelSelect');
      const label = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text.split('（')[0] : scope;
      startQuizSession(specs, `自主測驗 · ${label}`, 'custom');
    });

    $('startDiag20Btn').addEventListener('click', () => startDiagnosticQuiz(20));
    $('startDiag40Btn').addEventListener('click', () => startDiagnosticQuiz(40));

    $('exitQuizBtn').addEventListener('click', () => {
      clearInterval(state.quizTimer);
      showQuizScreen('quiz-setup');
    });

    $('quizBookmarkBtn').addEventListener('click', () => {
      const spec = state.quizSpecs[state.quizIdx];
      if (!spec || !spec.wordId) return;
      const nowSaved = toggleBookmark(spec.wordId);
      $('quizBookmarkBtn').classList.toggle('active', nowSaved);
      $('quizBookmarkBtn').querySelector('span').textContent = nowSaved ? '已收藏' : '收藏';
    });

    $('quizSpellRevealBtn').addEventListener('click', () => {
      const spec = state.quizSpecs[state.quizIdx];
      if (!spec) return;
      const cur = state.quizAnswers[state.quizIdx] || {};
      cur.reveals = Math.min((cur.reveals || 0) + 1, Math.max(1, spec.answer.length - 2));
      state.quizAnswers[state.quizIdx] = cur;
      $('quizSpellPattern').textContent = buildHeadTailPattern(spec.answer, cur.reveals);
    });

    $('quizSpellInput').addEventListener('input', (e) => {
      const cur = state.quizAnswers[state.quizIdx] || {};
      cur.typed = e.target.value;
      state.quizAnswers[state.quizIdx] = cur;
    });

    $('quizSpellInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        $('quizNextBtn').click();
      }
    });

    $('quizDontKnowBtn').addEventListener('click', () => {
      state.quizAnswers[state.quizIdx] = { chosenIdx: -1, skipped: true };
      $('quizNextBtn').click();
    });

    $('quizPrevBtn').addEventListener('click', () => {
      if (state.quizIdx > 0) { state.quizIdx--; renderQuizQuestion(); }
    });

    $('quizNextBtn').addEventListener('click', () => {
      if (state.quizIdx < state.quizSpecs.length - 1) {
        state.quizIdx++;
        renderQuizQuestion();
      } else {
        finishQuiz();
      }
    });

    $('quizRetryWrongBtn').addEventListener('click', () => {
      const entries = state.lastQuizWrongIds.map((id) => WORD_MAP.get(id)).filter(Boolean);
      if (!entries.length) return;
      const specs = entries.map((e, i) => buildQuestionSpec(e, i % 2 === 0 ? 'mcq' : 'spell'));
      startQuizSession(specs, '錯題重練測驗', 'custom');
    });

    $('quizBackSetupBtn').addEventListener('click', () => showQuizScreen('quiz-setup'));
    $('quizSaveAllWrongBtn').addEventListener('click', () => {
      const n = addMistakes(state.lastQuizWrongIds);
      showToast(n > 0 ? `已收入 ${n} 個錯題` : '所有錯題皆已在錯題本中');
    });
  }

  // ==================== TAB 4: RECORDS & HISTORY REVIEW MODAL ====================
  function openHistoryReviewModal(record, isQuiz = false) {
    $('historyReviewEyebrow').textContent = isQuiz ? 'QUIZ ARCHIVE' : 'MATCH ARCHIVE';
    $('historyReviewTitle').textContent = isQuiz ? (record.title || '自主測驗回顧') : `對戰回顧 · vs ${record.oppName || '對手'}`;

    if (isQuiz) {
      $('historyReviewMeta').innerHTML = `
        <div><strong>${record.score || 0} 分</strong>（答對 ${record.correct || 0} / ${record.total || 0}）</div>
        <div class="body-muted" style="font-size:12px;">${formatDateTime(record.timestamp)} · ${formatDuration(record.durationSec)}</div>
      `;
    } else {
      const label = record.outcome === 'win' ? '勝' : record.outcome === 'loss' ? '敗' : '平';
      $('historyReviewMeta').innerHTML = `
        <div><strong>${label} · ${record.myScore || 0} : ${record.oppScore || 0}</strong>（正確率 ${record.myAcc || 0}%）</div>
        <div class="body-muted" style="font-size:12px;">${formatDateTime(record.timestamp)}</div>
      `;
    }

    const items = Array.isArray(record.items) ? record.items : [];
    state.activeHistoryWrongIds = items.filter((it) => !it.isCorrect && it.wordId).map((it) => it.wordId);
    const listEl = $('historyReviewList');
    if (!items.length) {
      listEl.innerHTML = `<div class="explain-box"><p class="body-muted">此筆紀錄無逐題明細。</p></div>`;
    } else {
      listEl.innerHTML = items.map((it, idx) => renderDeferredReviewCard(it, idx)).join('');
      bindBookmarkButtons(listEl);
    }
    $('historyReviewModal').classList.remove('hidden');
  }

  async function refreshRecordsTab() {
    const uid = state.user ? state.user.uid : 'guest';
    const [matches, quizzes, lb] = await Promise.all([
      ArenaCloud.fetchHistory(uid),
      ArenaCloud.fetchQuizHistory(uid),
      ArenaCloud.fetchLeaderboard()
    ]);

    state.battleHistory = matches || [];
    state.quizHistory = quizzes || [];

    const totalM = state.battleHistory.length;
    const wins = state.battleHistory.filter((m) => m.outcome === 'win').length;
    const best = state.battleHistory.reduce((acc, m) => Math.max(acc, m.myScore || 0), 0);
    $('statMatches').textContent = totalM;
    $('statWinRate').textContent = totalM ? `${Math.round((wins / totalM) * 100)}%` : '0%';
    $('statBestScore').textContent = best;

    const bhBox = $('battleHistoryList');
    if (!state.battleHistory.length) {
      bhBox.innerHTML = `<p class="body-muted">尚無對戰紀錄，快去對戰專區來一場吧！</p>`;
    } else {
      bhBox.innerHTML = state.battleHistory.map((m, idx) => {
        const bCls = m.outcome === 'win' ? 'badge-matcha' : m.outcome === 'loss' ? 'badge-shu' : 'badge-ochre';
        const bTxt = m.outcome === 'win' ? '勝' : m.outcome === 'loss' ? '敗' : '平';
        return `
          <div class="history-row" data-open-match="${idx}">
            <div class="row-wrap" style="gap:8px; align-items:center;">
              <span class="badge ${bCls}">${bTxt}</span>
              <div>
                <div style="font-weight:600; font-size:14px;">vs ${escapeHtml(m.oppName || '對手')} · ${m.myScore || 0} : ${m.oppScore || 0}</div>
                <div class="body-muted" style="font-size:12px;">${escapeHtml(m.categoryLabel || '')} · 正確率 ${m.myAcc || 0}% · ${formatDateTime(m.timestamp)}</div>
              </div>
            </div>
            <button class="btn btn-secondary btn-sm" data-del-match="${escapeHtml(m.id)}" type="button">刪除</button>
          </div>
        `;
      }).join('');
      bhBox.querySelectorAll('[data-open-match]').forEach((row) => {
        row.addEventListener('click', (e) => {
          if (e.target.closest('[data-del-match]')) return;
          openHistoryReviewModal(state.battleHistory[Number(row.dataset.openMatch)], false);
        });
      });
      bhBox.querySelectorAll('[data-del-match]').forEach((btn) => {
        btn.addEventListener('click', async (e) => {
          e.stopPropagation();
          await ArenaCloud.deleteMatch(uid, btn.dataset.delMatch);
          refreshRecordsTab();
          showToast('已刪除對戰紀錄');
        });
      });
    }

    $('quizHistoryCountBadge').textContent = `${state.quizHistory.length} 筆`;
    const qhBox = $('quizHistoryList');
    if (!state.quizHistory.length) {
      qhBox.innerHTML = `<p class="body-muted">尚無測驗紀錄，完成一次自主測驗或單字量診斷後即會自動保存。</p>`;
    } else {
      qhBox.innerHTML = state.quizHistory.map((q, idx) => `
        <div class="history-row" data-open-quiz="${idx}">
          <div>
            <div style="font-weight:600; font-size:14px;">${escapeHtml(q.title || '自主測驗')} · ${q.score || 0} 分</div>
            <div class="body-muted" style="font-size:12px;">答對 ${q.correct || 0}/${q.total || 0} · 用時 ${formatDuration(q.durationSec)} · ${formatDateTime(q.timestamp)}</div>
          </div>
          <button class="btn btn-secondary btn-sm" data-del-quiz="${escapeHtml(q.id)}" type="button">刪除</button>
        </div>
      `).join('');
      qhBox.querySelectorAll('[data-open-quiz]').forEach((row) => {
        row.addEventListener('click', (e) => {
          if (e.target.closest('[data-del-quiz]')) return;
          openHistoryReviewModal(state.quizHistory[Number(row.dataset.openQuiz)], true);
        });
      });
      qhBox.querySelectorAll('[data-del-quiz]').forEach((btn) => {
        btn.addEventListener('click', async (e) => {
          e.stopPropagation();
          await ArenaCloud.deleteQuiz(uid, btn.dataset.delQuiz);
          refreshRecordsTab();
          showToast('已刪除測驗紀錄');
        });
      });
    }

    const lbBox = $('leaderboardList');
    if (!lb || !lb.length) {
      lbBox.innerHTML = `<p class="body-muted">尚無排行資料，完成第一場對戰即可上榜！</p>`;
    } else {
      lbBox.innerHTML = lb.map((p, i) => `
        <div class="friend-row">
          <div class="row-wrap" style="gap:10px; align-items:center;">
            <strong style="width:22px; text-align:center; color:var(--accent-text);">#${i + 1}</strong>
            <span class="hanko-seal sm">${escapeHtml(p.seal || '詞')}</span>
            <div>
              <div style="font-weight:600; font-size:14px;">${escapeHtml(p.name || '玩家')}</div>
              <div class="body-muted" style="font-size:11.5px;">${p.wins || 0} 勝 / ${p.matches || 0} 場 · 最高 ${p.bestScore || 0} 分</div>
            </div>
          </div>
          <strong>${(p.totalPoints || 0).toLocaleString()} pts</strong>
        </div>
      `).join('');
    }
  }

  function initRecordsSubTabs() {
    $('recordsSubTabs').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const target = b.dataset.rtab;
        $('recordsSubTabs').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
        ['battle', 'quiz', 'rank'].forEach((k) => $('records-' + k).classList.toggle('hidden', k !== target));
      });
    });
    $('refreshLeaderboardBtn').addEventListener('click', refreshRecordsTab);
    $('closeHistoryReviewBtn').addEventListener('click', () => $('historyReviewModal').classList.add('hidden'));
    $('historySaveWrongBtn').addEventListener('click', () => {
      const n = addMistakes(state.activeHistoryWrongIds);
      showToast(n > 0 ? `已收入 ${n} 個錯題至錯題本` : '所有錯題皆已在錯題本中');
    });
  }

  // ==================== BOOTSTRAP ====================
  function registerPwa() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initDataBank();
    initTheme();
    initNav();
    initAuth();
    initBattleSetup();
    initStudyTab();
    initQuizTab();
    initRecordsSubTabs();
    updateStudyBadges();
    renderVocabList();
    registerPwa();
  });
})();
