// Lexicon 12K Arena — Full PvP/Friend Battle, Self-Quiz, Records, Bookmarks, Mistakes & Study PWA
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);

  const APP_BUILD_VERSION = '2027.01.02-v13';
  const OFFLINE_CACHE_NAME = 'lexicon-arena-v13';
  const OFFLINE_PACK_ASSETS = [
    './',
    './index.html',
    `./styles.css?v=${APP_BUILD_VERSION}`,
    `./themes.js?v=${APP_BUILD_VERSION}`,
    `./firebase-service.js?v=${APP_BUILD_VERSION}`,
    `./app.js?v=${APP_BUILD_VERSION}`,
    './manifest.json',
    './icon.svg',
    `./data/test-bank.js?v=${APP_BUILD_VERSION}`,
    './data/curriculum-data.js',
    './data/band-7k-8k.js',
    './data/band-8k-10k.js',
    './data/band-7k-10k-generated.js'
  ];

  const STORAGE_KEYS = {
    user: 'lexicon_arena_user_v1',
    theme: 'lexicon_arena_theme_v1',
    accent: 'lexicon_arena_accent_v1',
    bookmarks: 'lexicon_arena_bookmarks_v1',
    mistakes: 'lexicon_arena_mistakes_v1',
    mastered: 'lexicon_arena_mastered_v1',
    lastEstimate: 'lexicon_arena_last_est_v1',
    navState: 'lexicon_arena_nav_state_v1'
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
    return escapeHtml(sentence || '').replace(/_{3,}/g, '<span class="blank-focus" aria-label="空格">&nbsp;</span>');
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
  const WORD_TEXT_MAP = new Map();
  const DIAG_BANK_MAP = new Map();
  const WORDS_BY_LEVEL = { 'lvl-1': [], 'lvl-2': [], 'lvl-3': [], 'lvl-4': [], 'lvl-5': [], 'lvl-6': [] };
  const CHAPTER_MAP = new Map();

  function lookupWordEntryByText(optText, preferredWordId = null) {
    if (preferredWordId && WORD_MAP.has(preferredWordId)) {
      return WORD_MAP.get(preferredWordId);
    }
    const clean = String(optText || '').trim().toLowerCase();
    if (!clean) return null;
    if (WORD_TEXT_MAP.has(clean)) return WORD_TEXT_MAP.get(clean);

    // Lightweight morphological fallback for legacy saved records with inflected cloze answers
    const candidates = [];
    if (clean.endsWith('ies') && clean.length > 4) candidates.push(clean.slice(0, -3) + 'y');
    if (clean.endsWith('ied') && clean.length > 4) candidates.push(clean.slice(0, -3) + 'y');
    if (clean.endsWith('ing') && clean.length > 5) {
      const stem = clean.slice(0, -3);
      candidates.push(stem, stem + 'e');
      if (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2]) candidates.push(stem.slice(0, -1));
    }
    if (clean.endsWith('ed') && clean.length > 4) {
      const stem = clean.slice(0, -2);
      candidates.push(stem, stem + 'e');
      if (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2]) candidates.push(stem.slice(0, -1));
    }
    if (clean.endsWith('es') && clean.length > 4) candidates.push(clean.slice(0, -2), clean.slice(0, -1));
    if (clean.endsWith('s') && clean.length > 3) candidates.push(clean.slice(0, -1));
    for (const c of candidates) {
      if (WORD_TEXT_MAP.has(c)) return WORD_TEXT_MAP.get(c);
    }
    return null;
  }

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

          const baseKey = String(entry.word).trim().toLowerCase();
          if (baseKey) WORD_TEXT_MAP.set(baseKey, entry);
        }
      }
    }

    // Secondary index for inflected cloze.answer forms (without overwriting exact base words)
    for (const entry of ALL_WORDS) {
      const clozeAns = entry.cloze && entry.cloze.answer ? String(entry.cloze.answer).trim().toLowerCase() : '';
      if (clozeAns && !WORD_TEXT_MAP.has(clozeAns)) {
        WORD_TEXT_MAP.set(clozeAns, entry);
      }
    }

    // Index 40-item diagnostic bank for deferred & historical review lookups
    const diagBank = window.DIAGNOSTIC_TEST_BANK || window.VOCAB_TEST_BANK || [];
    for (const q of diagBank) {
      if (!q) continue;
      if (q.id) DIAG_BANK_MAP.set(q.id, q);
      if (q.word) DIAG_BANK_MAP.set(String(q.word).trim().toLowerCase(), q);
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

    // Navigation & Reading Memory
    mainTab: 'study',
    studySubTab: 'vocab',
    recordsSubTab: 'battle',
    openLevelAccordions: ['lvl-1'],
    lastWordId: null,
    scrollPositions: {},
    isRestoringNav: false,
    ignoreScrollUntil: 0,

    // Study UI
    vocabLevel: 'all',
    vocabSearch: '',
    vocabMask: false,
    vocabExpanded: false,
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
    battleCategory: 'all',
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
    quizLevel: 'all',
    quizType: 'mixed',
    quizCount: 20,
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

  // ==================== REAL US/UK PRONUNCIATION AUDIO ENGINE ====================
  const SPEAKER_SVG = `<svg class="svg-icon" viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`;
  const audioPlayer = typeof Audio !== 'undefined' ? new Audio() : null;
  if (audioPlayer) {
    audioPlayer.preload = 'auto';
  }
  const dictAudioCache = new Map();
  let activeSpeakBtn = null;
  let speakSeq = 0;

  // Pre-warm speechSynthesis voices list for offline fallback
  if (typeof window !== 'undefined' && window.speechSynthesis && window.speechSynthesis.getVoices) {
    window.speechSynthesis.getVoices();
    if ('onvoiceschanged' in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = () => {
        try { window.speechSynthesis.getVoices(); } catch {}
      };
    }
  }

  function clearPlayingIndicator(seq) {
    if (seq !== undefined && seq !== speakSeq) return;
    if (activeSpeakBtn) {
      activeSpeakBtn.classList.remove('is-playing');
      activeSpeakBtn = null;
    }
  }

  function speakWithSpeechSynthesis(cleanWord, seq) {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      clearPlayingIndicator(seq);
      showToast('此裝置不支援離線語音朗讀，請連線後再試');
      return;
    }
    try {
      const doSpeak = () => {
        if (seq !== speakSeq) return;
        const u = new SpeechSynthesisUtterance(cleanWord);
        u.lang = state.accent;
        u.rate = 0.92;
        const voices = window.speechSynthesis.getVoices() || [];
        const targetLang = state.accent.toLowerCase();
        const exactVoice = voices.find((v) => v.lang && v.lang.toLowerCase() === targetLang && /natural|samantha|daniel|google|serena|enhanced/i.test(v.name))
          || voices.find((v) => v.lang && v.lang.toLowerCase() === targetLang)
          || voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
        if (exactVoice) u.voice = exactVoice;
        u.onend = () => clearPlayingIndicator(seq);
        u.onerror = () => clearPlayingIndicator(seq);
        window.speechSynthesis.speak(u);
      };
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
        setTimeout(doSpeak, 45);
      } else {
        doSpeak();
      }
    } catch {
      clearPlayingIndicator(seq);
    }
  }

  async function tryDictionaryApiAudio(cleanWord, accent, seq) {
    const cacheKey = `${cleanWord.toLowerCase()}|${accent}`;
    try {
      let audioUrl = dictAudioCache.get(cacheKey);
      if (audioUrl === undefined) {
        const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleanWord)}`);
        if (res.ok) {
          const data = await res.json();
          const phonetics = [];
          (Array.isArray(data) ? data : []).forEach((item) => {
            (item.phonetics || []).forEach((p) => {
              if (p && p.audio) phonetics.push(p.audio);
            });
          });
          const preferSuffix = accent === 'en-GB' ? /-uk\.mp3/i : /-us\.mp3/i;
          audioUrl = phonetics.find((u) => preferSuffix.test(u)) || phonetics[0] || '';
        } else {
          audioUrl = '';
        }
        dictAudioCache.set(cacheKey, audioUrl);
      }
      if (seq !== speakSeq) return false;
      if (!audioUrl || !audioPlayer) return false;
      return await new Promise((resolve) => {
        audioPlayer.onended = () => { clearPlayingIndicator(seq); resolve(true); };
        audioPlayer.onerror = () => resolve(false);
        audioPlayer.src = audioUrl;
        const p = audioPlayer.play();
        if (p && typeof p.catch === 'function') p.catch(() => resolve(false));
      });
    } catch {
      return false;
    }
  }

  function speakWord(word, btnEl = null) {
    const clean = String(word || '').trim();
    if (!clean) return;

    speakSeq++;
    const seq = speakSeq;
    clearPlayingIndicator();
    if (btnEl) {
      activeSpeakBtn = btnEl;
      btnEl.classList.add('is-playing');
    }

    // Stop any current playback
    if (audioPlayer) {
      try { audioPlayer.pause(); } catch {}
    }
    if (window.speechSynthesis && window.speechSynthesis.speaking) {
      try { window.speechSynthesis.cancel(); } catch {}
    }

    // Tier 1: Direct synchronous US/UK MP3 stream (passes iOS Safari user-gesture lock)
    if (audioPlayer && navigator.onLine !== false) {
      const type = state.accent === 'en-GB' ? '1' : '2';
      const primaryUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&type=${type}`;
      let fallbackTriggered = false;

      const triggerFallback = async () => {
        if (fallbackTriggered || seq !== speakSeq) return;
        fallbackTriggered = true;
        const ok = await tryDictionaryApiAudio(clean, state.accent, seq);
        if (!ok && seq === speakSeq) {
          speakWithSpeechSynthesis(clean, seq);
        }
      };

      audioPlayer.onended = () => clearPlayingIndicator(seq);
      audioPlayer.onerror = () => { triggerFallback(); };
      audioPlayer.src = primaryUrl;
      try {
        const playPromise = audioPlayer.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => { triggerFallback(); });
        }
        return;
      } catch {
        triggerFallback();
        return;
      }
    }

    // Offline directly -> Web Speech API fallback
    speakWithSpeechSynthesis(clean, seq);
  }

  // ==================== READING POSITION MEMORY & RESTORE ====================
  let cloudNavSyncTimer = null;
  let scrollSaveTimer = null;

  function getActiveScrollKey() {
    if (state.mainTab === 'study') {
      if (state.studySubTab === 'vocab') return `study:vocab:${state.vocabLevel}`;
      if (state.studySubTab === 'chapters') return state.activeChapterId ? `study:ch:${state.activeChapterId}` : `study:chapters:${state.chapterLevel}`;
      if (state.studySubTab === 'bookmarks') return `study:bookmarks:${state.bookmarkLevel}`;
      if (state.studySubTab === 'mistakes') return `study:mistakes:${state.mistakeLevel}`;
    }
    if (state.mainTab === 'records') return `records:${state.recordsSubTab}`;
    return state.mainTab || 'study';
  }

  function buildNavStateSnapshot() {
    return {
      mainTab: state.mainTab,
      studySubTab: state.studySubTab,
      recordsSubTab: state.recordsSubTab,
      vocabLevel: state.vocabLevel,
      vocabSearch: state.vocabSearch,
      vocabMask: state.vocabMask,
      vocabExpanded: state.vocabExpanded,
      vocabPageSize: state.vocabPageSize,
      chapterLevel: state.chapterLevel,
      openLevelAccordions: state.openLevelAccordions,
      activeChapterId: state.activeChapterId,
      bookmarkLevel: state.bookmarkLevel,
      mistakeLevel: state.mistakeLevel,
      battleMode: state.battleMode,
      battleRule: state.battleRule,
      battleQType: state.battleQType,
      battleCount: state.battleCount,
      battleTime: state.battleTime,
      battleCategory: state.battleCategory,
      aiLevel: state.aiLevel,
      quizLevel: state.quizLevel,
      quizType: state.quizType,
      quizCount: state.quizCount,
      lastWordId: state.lastWordId,
      scrollPositions: state.scrollPositions,
      savedAt: Date.now()
    };
  }

  function captureCurrentReadingAnchor() {
    if (state.isRestoringNav || Date.now() < state.ignoreScrollUntil) return;
    const key = getActiveScrollKey();
    state.scrollPositions[key] = Math.max(0, Math.round(window.scrollY || 0));

    if (state.mainTab === 'study') {
      let container = null;
      if (state.studySubTab === 'vocab') container = $('vocabListContainer');
      else if (state.studySubTab === 'chapters' && state.activeChapterId) container = $('chapterListContainer');
      else if (state.studySubTab === 'bookmarks') container = $('bookmarkListContainer');
      else if (state.studySubTab === 'mistakes') container = $('mistakeListContainer');

      if (container) {
        const cards = container.querySelectorAll('.vocab-card-rich[data-word-id]');
        let bestId = null;
        let bestDist = Infinity;
        for (const card of cards) {
          const rect = card.getBoundingClientRect();
          if (rect.bottom < 64) continue;
          const dist = Math.abs(rect.top - 84);
          if (dist < bestDist) {
            bestDist = dist;
            bestId = card.dataset.wordId;
          }
          if (rect.top > window.innerHeight * 0.65) break;
        }
        if (bestId) state.lastWordId = bestId;
      }
    }
  }

  function saveNavState(syncCloudSoon = true) {
    if (state.isRestoringNav) return;
    const snap = buildNavStateSnapshot();
    safeSet(STORAGE_KEYS.navState, JSON.stringify(snap));

    if (syncCloudSoon && state.user && state.user.uid) {
      clearTimeout(cloudNavSyncTimer);
      cloudNavSyncTimer = setTimeout(() => {
        if (state.user && state.user.uid) {
          ArenaCloud.syncStudyField(state.user.uid, 'readingState', buildNavStateSnapshot());
        }
      }, 6000);
    }
  }

  function applyStudySubTabUI(target) {
    state.studySubTab = target;
    $('studySubTabs').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x.dataset.stab === target));
    ['vocab', 'chapters', 'bookmarks', 'mistakes'].forEach((k) => {
      $('study-' + k).classList.toggle('hidden', k !== target);
    });
    if (target === 'vocab') renderVocabList();
    if (target === 'chapters') renderChaptersView();
    if (target === 'bookmarks') renderBookmarkList();
    if (target === 'mistakes') renderMistakeList();
  }

  function applyRecordsSubTabUI(target) {
    const safeTarget = target === 'quiz' ? 'quiz' : 'battle';
    state.recordsSubTab = safeTarget;
    $('recordsSubTabs').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x.dataset.rtab === safeTarget));
    ['battle', 'quiz'].forEach((k) => {
      const panel = $('records-' + k);
      if (panel) panel.classList.toggle('hidden', k !== safeTarget);
    });
  }

  function applySavedNavState(saved, shouldScroll = true) {
    if (!saved || typeof saved !== 'object') return;
    state.isRestoringNav = true;
    try {
      if (['battle', 'study', 'quiz', 'records'].includes(saved.mainTab)) state.mainTab = saved.mainTab;
      if (['vocab', 'chapters', 'bookmarks', 'mistakes'].includes(saved.studySubTab)) state.studySubTab = saved.studySubTab;
      if (['battle', 'quiz'].includes(saved.recordsSubTab)) state.recordsSubTab = saved.recordsSubTab;
      else state.recordsSubTab = 'battle';
      if (saved.vocabLevel) state.vocabLevel = saved.vocabLevel;
      if (typeof saved.vocabSearch === 'string') state.vocabSearch = saved.vocabSearch;
      if (typeof saved.vocabMask === 'boolean') state.vocabMask = saved.vocabMask;
      if (typeof saved.vocabExpanded === 'boolean') state.vocabExpanded = saved.vocabExpanded;
      if (Number(saved.vocabPageSize) >= 36) state.vocabPageSize = Math.min(Number(saved.vocabPageSize), 600);
      if (saved.chapterLevel) state.chapterLevel = saved.chapterLevel;
      if (Array.isArray(saved.openLevelAccordions)) state.openLevelAccordions = saved.openLevelAccordions;
      if (saved.activeChapterId && CHAPTER_MAP.has(saved.activeChapterId)) state.activeChapterId = saved.activeChapterId;
      else state.activeChapterId = null;
      if (saved.bookmarkLevel) state.bookmarkLevel = saved.bookmarkLevel;
      if (saved.mistakeLevel) state.mistakeLevel = saved.mistakeLevel;
      if (saved.lastWordId) state.lastWordId = saved.lastWordId;
      if (saved.scrollPositions && typeof saved.scrollPositions === 'object') {
        state.scrollPositions = { ...saved.scrollPositions };
      }

      // Restore Battle Setup
      if (['pvp', 'ai'].includes(saved.battleMode)) state.battleMode = saved.battleMode;
      if (['pressure', 'count_only'].includes(saved.battleRule)) state.battleRule = saved.battleRule;
      if (['mcq', 'spell', 'mixed'].includes(saved.battleQType)) state.battleQType = saved.battleQType;
      if ([5, 10, 15].includes(Number(saved.battleCount))) state.battleCount = Number(saved.battleCount);
      if ([0, 15, 20, 30].includes(Number(saved.battleTime))) state.battleTime = Number(saved.battleTime);
      if (saved.battleCategory) state.battleCategory = saved.battleCategory;
      if (['easy', 'medium', 'hard'].includes(saved.aiLevel)) state.aiLevel = saved.aiLevel;

      // Restore Quiz Setup
      if (saved.quizLevel) state.quizLevel = saved.quizLevel;
      if (saved.quizType) state.quizType = saved.quizType;
      if (Number(saved.quizCount)) state.quizCount = Number(saved.quizCount);

      syncBattleSetupControlsFromState();
      syncQuizSetupControlsFromState();
      syncStudyControlsFromState();
      applyRecordsSubTabUI(state.recordsSubTab);
      switchMainTab(state.mainTab, { skipScrollReset: true, skipSave: true });
      if (state.mainTab === 'study') applyStudySubTabUI(state.studySubTab);

      if (shouldScroll) {
        state.ignoreScrollUntil = Date.now() + 350;
        setTimeout(() => {
          restoreActiveScrollPosition();
        }, 30);
      }
    } finally {
      state.isRestoringNav = false;
    }
  }

  function restoreActiveScrollPosition() {
    const key = getActiveScrollKey();
    const savedY = state.scrollPositions[key];
    if (state.mainTab === 'study' && state.lastWordId) {
      let container = null;
      if (state.studySubTab === 'vocab') container = $('vocabListContainer');
      else if (state.studySubTab === 'chapters' && state.activeChapterId) container = $('chapterListContainer');
      else if (state.studySubTab === 'bookmarks') container = $('bookmarkListContainer');
      else if (state.studySubTab === 'mistakes') container = $('mistakeListContainer');

      if (container) {
        const targetCard = container.querySelector(`.vocab-card-rich[data-word-id="${CSS.escape ? CSS.escape(state.lastWordId) : state.lastWordId}"]`);
        if (targetCard) {
          const top = targetCard.getBoundingClientRect().top + window.scrollY - 76;
          window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
          return;
        }
      }
    }
    if (typeof savedY === 'number' && savedY > 0) {
      window.scrollTo({ top: savedY, behavior: 'instant' });
    }
  }

  function initReadingMemoryListeners() {
    window.addEventListener('scroll', () => {
      if (state.isRestoringNav) return;
      clearTimeout(scrollSaveTimer);
      scrollSaveTimer = setTimeout(() => {
        captureCurrentReadingAnchor();
        saveNavState(true);
      }, 260);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        captureCurrentReadingAnchor();
        saveNavState(false);
      }
    });

    window.addEventListener('pagehide', () => {
      captureCurrentReadingAnchor();
      saveNavState(false);
    });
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
        speakWord(btn.dataset.speakWord, btn);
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
        distractors.push({ text: candText, wordId: cand.id, isAns: false });
      }
    }
    const optionItems = shuffle([{ text: answerWord, wordId: entry.id, isAns: true }, ...distractors]);
    const options = optionItems.map((o) => o.text);
    const optionWordIds = optionItems.map((o) => o.wordId);
    const answerIdx = optionItems.findIndex((o) => o.isAns);
    return {
      wordId: entry.id,
      qtype: 'mcq',
      stem,
      zhCue,
      options,
      optionWordIds,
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
    const letters = ['A', 'B', 'C', 'D'];

    // Support Diagnostic items as well as Lexicon Word items
    if (item.isDiag) {
      const diagRef = (item.diagId && DIAG_BANK_MAP.get(item.diagId))
        || DIAG_BANK_MAP.get(String(item.word || '').trim().toLowerCase())
        || null;
      const ipaText = item.ipa || (diagRef && diagRef.ipa) || '';
      const posText = item.pos || (diagRef && diagRef.pos) || '';
      const contextZh = item.contextZh || (diagRef && diagRef.contextZh) || '';
      const noteText = item.note || item.collocation || (diagRef && diagRef.note) || '';

      const optsHtml = `<div class="review-opts">${(item.options || []).map((opt, i) => {
        const isAns = i === item.answerIdx;
        const isChosenWrong = i === item.chosenIdx && !isAns;
        const cls = isAns ? 'is-correct' : (isChosenWrong ? 'is-wrong' : 'is-distractor');
        const statusPill = isAns
          ? '<span class="review-opt-tag is-correct">正解</span>'
          : (isChosenWrong
            ? '<span class="review-opt-tag is-wrong">你的選擇</span>'
            : '<span class="review-opt-tag">錯誤選項</span>');

        let explainText = Array.isArray(item.optionExplains) ? item.optionExplains[i] : '';
        if (!explainText && diagRef && Array.isArray(diagRef.options) && Array.isArray(diagRef.optionNotes)) {
          const origIdx = diagRef.options.indexOf(opt);
          if (origIdx >= 0 && diagRef.optionNotes[origIdx]) explainText = diagRef.optionNotes[origIdx];
        }
        if (!explainText) {
          explainText = isAns
            ? `正解：符合 ${item.word} 在本句中的語意。`
            : `誤選項：與 ${item.word} 的詞義及本句語境不符。`;
        }

        return `
          <div class="review-opt ${cls}">
            <div class="review-opt-head">
              <div class="review-opt-main">
                <span class="review-opt-letter">(${letters[i] || i + 1})</span>
                <strong class="review-opt-word">${escapeHtml(opt)}</strong>
              </div>
              <div class="review-opt-actions">${statusPill}</div>
            </div>
            <div class="review-opt-detail">${escapeHtml(explainText)}</div>
          </div>
        `;
      }).join('')}</div>`;

      const statusLabel = item.isCorrect ? '正確' : (item.skipped ? '誠實跳過' : '錯誤');
      const statusCls = item.isCorrect ? 'badge-matcha' : 'badge-shu';
      return `
        <div class="explain-box stack-xs">
          <div class="row-between">
            <strong>#${idx + 1} · Band ${item.band} · ${escapeHtml(item.word)}</strong>
            <div class="row-wrap" style="gap:6px;">
              <button class="speak-mini-btn" data-speak-word="${escapeHtml(item.word)}" type="button">${SPEAKER_SVG}<span>發音</span></button>
              <span class="badge ${statusCls}">${statusLabel}</span>
            </div>
          </div>
          <div style="color:var(--text);">${escapeHtml(item.context || '')}</div>
          ${contextZh ? `<div class="stem-trans">翻譯：${escapeHtml(contextZh)}</div>` : ''}
          ${optsHtml}
          <div class="explain-word-head">
            <div class="row-wrap" style="gap:6px; align-items:baseline;">
              <span class="explain-word-title">${escapeHtml(item.word)}</span>
              ${ipaText ? `<span class="explain-ipa">${escapeHtml(ipaText)}</span>` : ''}
              ${posText ? `<span class="explain-pos">${escapeHtml(posText)}</span>` : ''}
            </div>
          </div>
          ${noteText ? `<div class="explain-nuance"><strong>用法與搭配：</strong>${escapeHtml(noteText)}</div>` : ''}
        </div>
      `;
    }

    const entry = WORD_MAP.get(item.wordId);
    if (!entry) return '';
    const statusLabel = item.isCorrect ? '正確' : (item.unanswered ? '未作答' : '錯誤');
    const statusCls = item.isCorrect ? 'badge-matcha' : 'badge-shu';
    const targetZh = item.zhCue || (entry.cloze && entry.cloze.zh) || entry.zh;

    let answerCompareHtml = '';
    if (item.qtype === 'mcq' && Array.isArray(item.options)) {
      answerCompareHtml = `<div class="review-opts">${item.options.map((opt, i) => {
        const isAns = i === item.answerIdx;
        const isChosenWrong = i === item.chosenIdx && !isAns;
        const cls = isAns ? 'is-correct' : (isChosenWrong ? 'is-wrong' : 'is-distractor');
        const statusPill = isAns
          ? '<span class="review-opt-tag is-correct">正解</span>'
          : (isChosenWrong
            ? '<span class="review-opt-tag is-wrong">你的選擇</span>'
            : '<span class="review-opt-tag">錯誤選項</span>');

        const optWordId = Array.isArray(item.optionWordIds) ? item.optionWordIds[i] : null;
        const optEntry = isAns ? entry : lookupWordEntryByText(opt, optWordId);
        const speakTarget = optEntry ? optEntry.word : opt;
        const showLemma = optEntry && optEntry.word.toLowerCase() !== String(opt || '').trim().toLowerCase();

        let detailHtml = '';
        if (isAns) {
          detailHtml = `<div class="review-opt-detail"><strong>${escapeHtml(entry.zh)}</strong><span class="review-opt-en"> — 符合本題語境，詳見下方完整解析</span></div>`;
        } else if (optEntry) {
          const colloc0 = Array.isArray(optEntry.collocations) && optEntry.collocations[0] ? optEntry.collocations[0] : null;
          const posDiffNote = (optEntry.pos && entry.pos && optEntry.pos !== entry.pos)
            ? `（詞性為 ${escapeHtml(optEntry.pos)}，本題正解為 ${escapeHtml(entry.pos)}）`
            : '';
          const whyLine = isChosenWrong
            ? `<div class="review-opt-why is-wrong-why">誤選解析：此字意指「${escapeHtml(optEntry.zh)}」${posDiffNote}，與題幹語意「${escapeHtml(targetZh)}」不符。</div>`
            : `<div class="review-opt-why">${colloc0 ? `常見搭配：<strong>${escapeHtml(colloc0.phrase)}</strong>（${escapeHtml(colloc0.zh)}）· ` : ''}語意與本題語境不符${posDiffNote}。</div>`;

          detailHtml = `
            <div class="review-opt-detail">
              <div class="review-opt-meaning">
                <strong>${escapeHtml(optEntry.zh)}</strong>${optEntry.en ? `<span class="review-opt-en"> — ${escapeHtml(optEntry.en)}</span>` : ''}
              </div>
              ${whyLine}
            </div>
          `;
        } else {
          detailHtml = `<div class="review-opt-detail"><div class="review-opt-why">此干擾選項語意與本題語境不符。</div></div>`;
        }

        return `
          <div class="review-opt ${cls}">
            <div class="review-opt-head">
              <div class="review-opt-main">
                <span class="review-opt-letter">(${letters[i] || i + 1})</span>
                <strong class="review-opt-word">${escapeHtml(opt)}</strong>
                ${showLemma ? `<span class="review-opt-lemma">原形 ${escapeHtml(optEntry.word)}</span>` : ''}
                ${optEntry && optEntry.pos ? `<span class="review-opt-pos">${escapeHtml(optEntry.pos)}</span>` : ''}
                ${optEntry && optEntry.ipa ? `<span class="review-opt-ipa">${escapeHtml(optEntry.ipa)}</span>` : ''}
              </div>
              <div class="review-opt-actions">
                ${!isAns ? `<button class="speak-mini-btn review-opt-speak" data-speak-word="${escapeHtml(speakTarget)}" type="button" title="播放此選項發音">${SPEAKER_SVG}</button>` : ''}
                ${statusPill}
              </div>
            </div>
            ${detailHtml}
          </div>
        `;
      }).join('')}</div>`;
    } else {
      const typed = (item.typed || '').trim();
      const typedEntry = (!item.isCorrect && typed) ? lookupWordEntryByText(typed) : null;
      const typedHintHtml = (typedEntry && typedEntry.id !== entry.id)
        ? `<div class="review-opt-detail">你拼成了另一個單字：<strong>${escapeHtml(typedEntry.word)}</strong> <span class="review-opt-pos">${escapeHtml(typedEntry.pos || '')}</span> — ${escapeHtml(typedEntry.zh)}</div>`
        : '';
      answerCompareHtml = `
        <div class="spell-compare">
          <div class="review-opt is-correct">正確拼字：<strong>${escapeHtml(item.answer || entry.word)}</strong></div>
          ${!item.isCorrect ? `<div class="review-opt is-wrong"><div>你的作答：<strong>${escapeHtml(typed || '（未作答）')}</strong></div>${typedHintHtml}</div>` : ''}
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
        <div class="stem-trans">翻譯：${escapeHtml(targetZh)}</div>
        ${answerCompareHtml}
        <div class="explain-word-head">
          <div class="row-wrap" style="gap:6px; align-items:baseline;">
            <span class="explain-word-title">${escapeHtml(entry.word)}</span>
            <span class="explain-ipa">${escapeHtml(entry.ipa || '')}</span>
            <span class="explain-pos">${escapeHtml(entry.pos || '')}</span>
          </div>
          <button class="speak-mini-btn" data-speak-word="${escapeHtml(entry.word)}" type="button">${SPEAKER_SVG}<span>朗讀</span></button>
        </div>
        <div style="font-size:13.5px; color:var(--text);"><strong>${escapeHtml(entry.zh)}</strong></div>
        <div style="font-size:12.5px; color:var(--muted);">${escapeHtml(entry.en || '')}</div>
        ${collocsHtml}
        ${examplesHtml}
        ${entry.nuance ? `<div class="explain-nuance"><strong>語感與辨析：</strong>${escapeHtml(entry.nuance)}</div>` : ''}
      </div>
    `;
  }

  // ==================== HAND-DRAWN THEME STUDIO & NAVIGATION ====================
  const CHECK_SVG = `<svg class="svg-icon" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`;

  function renderThemeCardHtml(t) {
    const isActive = t.id === state.theme;
    const swatchesHtml = (t.swatches || []).map((c) => `<span class="theme-swatch-dot" style="background:${c};"></span>`).join('');
    return `
      <button class="theme-card ${isActive ? 'active' : ''}" data-pick-theme="${escapeHtml(t.id)}" type="button">
        <div class="theme-card-preview">
          ${t.previewSvg || ''}
          ${isActive ? `<span class="theme-active-check" aria-hidden="true">${CHECK_SVG}</span>` : ''}
        </div>
        <div class="theme-card-meta">
          <div class="theme-card-title-row">
            <span class="theme-card-name">${escapeHtml(t.name)}</span>
            <span class="theme-swatches" aria-hidden="true">${swatchesHtml}</span>
          </div>
          <span class="theme-card-sub">${escapeHtml(t.subtitle)}</span>
        </div>
      </button>
    `;
  }

  function renderThemeStudio() {
    if (!window.LEXICON_THEMES) return;
    const all = window.LEXICON_THEMES.list || [];
    const hdGrid = $('themeHanddrawnGrid');
    const clGrid = $('themeClassicGrid');
    if (hdGrid) hdGrid.innerHTML = all.filter((t) => t.group === 'handdrawn').map(renderThemeCardHtml).join('');
    if (clGrid) clGrid.innerHTML = all.filter((t) => t.group === 'classic').map(renderThemeCardHtml).join('');

    const bindPick = (container) => {
      if (!container) return;
      container.querySelectorAll('[data-pick-theme]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.pickTheme;
          state.theme = id;
          safeSet(STORAGE_KEYS.theme, id);
          applyTheme(id);
          renderThemeStudio();
          const t = window.LEXICON_THEMES.get(id);
          showToast(`已切換主題：${t.name}`);
        });
      });
    };
    bindPick(hdGrid);
    bindPick(clGrid);
  }

  function initTheme() {
    applyTheme(state.theme);
    renderThemeStudio();

    const modal = $('themeModal');
    const openBtn = $('themeStudioBtn');
    const closeBtn = $('closeThemeModalBtn');

    if (openBtn && modal) {
      openBtn.addEventListener('click', () => {
        renderThemeStudio();
        modal.classList.remove('hidden');
      });
    }
    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    }
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
      });
    }
  }

  function applyTheme(themeId) {
    const theme = window.LEXICON_THEMES ? window.LEXICON_THEMES.get(themeId) : { id: themeId === 'dark' ? 'dark' : 'light', name: themeId === 'dark' ? '墨夜' : '和紙', group: 'classic', isDark: themeId === 'dark', metaColor: themeId === 'dark' ? '#111315' : '#F5F2EB', iconSvg: '', backdropSvg: '' };
    state.theme = theme.id;
    document.documentElement.setAttribute('data-theme', theme.id);
    document.documentElement.setAttribute('data-handdrawn', theme.group === 'handdrawn' ? 'true' : 'false');

    const meta = $('metaThemeColor');
    if (meta) meta.setAttribute('content', theme.metaColor || '#F5F2EB');

    const artLayer = $('themeArtLayer');
    if (artLayer) artLayer.innerHTML = theme.backdropSvg || '';

    const chipIcon = $('themeChipIcon');
    if (chipIcon && theme.iconSvg) chipIcon.innerHTML = theme.iconSvg;

    const chipName = $('themeChipName');
    if (chipName) chipName.textContent = theme.name;
  }

  function switchMainTab(tabName, opts = {}) {
    if (!opts.skipSave) captureCurrentReadingAnchor();
    state.mainTab = tabName;
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabName));
    document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === 'view-' + tabName));
    if (tabName === 'records') refreshRecordsTab();
    if (tabName === 'study') {
      if (state.studySubTab === 'vocab') renderVocabList();
      else if (state.studySubTab === 'chapters') renderChaptersView();
      else if (state.studySubTab === 'bookmarks') renderBookmarkList();
      else if (state.studySubTab === 'mistakes') renderMistakeList();
    }
    if (!opts.skipScrollReset) {
      const savedY = state.scrollPositions[getActiveScrollKey()];
      window.scrollTo({ top: typeof savedY === 'number' ? savedY : 0, behavior: 'instant' });
    }
    if (!opts.skipSave) saveNavState(true);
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
      // Restore reading position from cloud if this device has no local nav state yet
      const localNav = safeJsonGet(STORAGE_KEYS.navState, null);
      if (!localNav && cloudData.readingState) {
        safeSet(STORAGE_KEYS.navState, JSON.stringify(cloudData.readingState));
        applySavedNavState(cloudData.readingState, true);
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
    $('settingsModal').addEventListener('click', (e) => {
      if (e.target === $('settingsModal')) $('settingsModal').classList.add('hidden');
    });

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

    if ($('settingsAddFriendBtn') && $('settingsAddFriendInput')) {
      $('settingsAddFriendBtn').addEventListener('click', () => handleAddFriendByInput($('settingsAddFriendInput')));
      $('settingsAddFriendInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleAddFriendByInput($('settingsAddFriendInput'));
      });
    }

    initFriendsModal();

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
  async function handleAddFriendByInput(inputEl) {
    if (!state.user) { $('loginModal').classList.remove('hidden'); return; }
    const raw = inputEl ? inputEl.value.trim() : '';
    try {
      const f = await ArenaCloud.addFriendByCode(state.user, raw);
      if (inputEl) inputEl.value = '';
      showToast(`已加入好友：${f.name}`);
    } catch (err) {
      showToast(err.message || '加入好友失敗');
    }
  }

  function renderFriendsIntoContainer(box, emptyHint) {
    if (!box) return;
    if (!state.friends.length) {
      box.innerHTML = `<p class="body-muted">${emptyHint}</p>`;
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

  function renderFriendsList() {
    const count = state.friends.length;
    const topBadge = $('topFriendsCount');
    if (topBadge) {
      topBadge.textContent = String(count);
      topBadge.classList.toggle('hidden', count === 0);
    }
    const modalBadge = $('friendsModalCountBadge');
    if (modalBadge) modalBadge.textContent = `${count} 位`;
    const modalCode = $('friendsModalMyCode');
    if (modalCode) modalCode.textContent = (state.user && state.user.code) ? state.user.code : '------';

    renderFriendsIntoContainer(
      $('friendsListContainer'),
      '尚未新增好友。點擊上方「複製好友碼」傳給朋友，或輸入對方代碼加入。'
    );
    renderFriendsIntoContainer(
      $('friendsModalList'),
      '尚未新增好友。複製好友碼傳給朋友，或在上方輸入對方代碼加入。'
    );
  }

  function openFriendsModal() {
    if (!state.user) {
      $('loginModal').classList.remove('hidden');
      return;
    }
    renderFriendsList();
    const modal = $('friendsModal');
    if (modal) modal.classList.remove('hidden');
  }

  function initFriendsModal() {
    const openBtn = $('friendsModalBtn');
    const modal = $('friendsModal');
    const closeBtn = $('closeFriendsModalBtn');
    const copyBtn = $('friendsModalCopyCodeBtn');
    const addInput = $('friendsModalAddInput');
    const addBtn = $('friendsModalAddBtn');

    if (openBtn) openBtn.addEventListener('click', openFriendsModal);
    if (closeBtn && modal) closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (state.user && state.user.code) copyText(state.user.code, `已複製 6 碼好友代碼：${state.user.code}`);
      });
    }
    if (addBtn && addInput) {
      addBtn.addEventListener('click', () => handleAddFriendByInput(addInput));
      addInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleAddFriendByInput(addInput);
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
        modal.classList.add('hidden');
      }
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
    if ($('friendsModal')) $('friendsModal').classList.add('hidden');
    if (state.mainTab !== 'battle') switchMainTab('battle');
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
          optionWordIds: a.optionWordIds || null,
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

  function updateBattleConfigSummary() {
    const el = $('battleConfigSummary');
    if (!el) return;
    const s = getBattleSettingsObj();
    const ruleLabel = s.rule === 'count_only' ? '純題數' : '壓力賽';
    const timeLabel = s.timeLimit ? `${s.timeLimit}s/題` : '不限時';
    el.innerHTML = `
      <span class="badge badge-accent">${escapeHtml(s.scopeLabel)}</span>
      <span class="badge">${s.count} 題</span>
      <span class="badge">${escapeHtml(s.qtypeLabel)}</span>
      <span class="badge">${ruleLabel} · ${timeLabel}</span>
    `;
  }

  function syncBattleSetupControlsFromState() {
    $('battleModeGroup').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x.dataset.bmode === state.battleMode));
    $('aiActionBox').classList.toggle('hidden', state.battleMode !== 'ai');
    $('pvpActionBox').classList.toggle('hidden', state.battleMode !== 'pvp');

    $('battleRuleGroup').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x.dataset.brule === state.battleRule));
    $('battleTimeUnlimitedBtn').classList.toggle('hidden', state.battleRule !== 'count_only');

    $('battleQTypeGroup').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x.dataset.bqtype === state.battleQType));
    $('battleCountGroup').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', Number(x.dataset.bcount) === state.battleCount));
    $('battleTimeGroup').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', Number(x.dataset.btime) === state.battleTime));
    $('aiLevelGroup').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x.dataset.ailevel === state.aiLevel));
    if ($('battleCategorySelect')) $('battleCategorySelect').value = state.battleCategory || 'all';
    updateBattleConfigSummary();
  }

  function initBattleSetup() {
    $('battleModeGroup').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.battleMode = b.dataset.bmode;
        syncBattleSetupControlsFromState();
        saveNavState(true);
      });
    });

    $('battleRuleGroup').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.battleRule = b.dataset.brule;
        if (state.battleRule === 'pressure' && state.battleTime === 0) state.battleTime = 20;
        syncBattleSetupControlsFromState();
        saveNavState(true);
      });
    });

    $('battleQTypeGroup').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.battleQType = b.dataset.bqtype;
        syncBattleSetupControlsFromState();
        saveNavState(true);
      });
    });

    $('battleCountGroup').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.battleCount = Number(b.dataset.bcount);
        syncBattleSetupControlsFromState();
        saveNavState(true);
      });
    });

    $('battleTimeGroup').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.battleTime = Number(b.dataset.btime);
        syncBattleSetupControlsFromState();
        saveNavState(true);
      });
    });

    $('battleCategorySelect').addEventListener('change', (e) => {
      state.battleCategory = e.target.value;
      updateBattleConfigSummary();
      saveNavState(true);
    });

    $('aiLevelGroup').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.aiLevel = b.dataset.ailevel;
        syncBattleSetupControlsFromState();
        saveNavState(true);
      });
    });

    updateBattleConfigSummary();

    $('startAiBattleBtn').addEventListener('click', startAiBattle);
    $('createRoomBtn').addEventListener('click', () => createPvpRoom(null));
    $('joinRoomBtn').addEventListener('click', () => joinPvpRoomByCode($('joinRoomInput').value.trim()));

    $('copyMyCodeQuickBtn').addEventListener('click', () => {
      if (!state.user) { $('loginModal').classList.remove('hidden'); return; }
      copyText(state.user.code, `已複製我的 6 碼好友碼：${state.user.code}`);
    });

    $('addFriendBtn').addEventListener('click', () => handleAddFriendByInput($('addFriendCodeInput')));
    $('addFriendCodeInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleAddFriendByInput($('addFriendCodeInput'));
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
  const CHEVRON_SM_SVG = `<svg class="svg-icon" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>`;
  const LEVEL_LABELS = {
    all: '全部等級',
    'lvl-1': 'L1 B1 (2k–4k)',
    'lvl-2': 'L2 B2 (4k–6k)',
    'lvl-3': 'L3 C1 (6k–8k)',
    'lvl-4': 'L4 C1+ (8k–10k)',
    'lvl-5': 'L5 C2 (10k–12k)',
    'lvl-6': 'L6 Native+ (12k+)',
    mastered: '已熟記單字'
  };

  function renderVocabCard(entry) {
    const isMastered = state.mastered.has(entry.id);
    const maskCls = state.vocabMask ? 'masked-text' : '';
    const collocs = (entry.collocations || []).slice(0, 4).map((c) =>
      `<span class="explain-colloc-chip"><strong>${escapeHtml(c.phrase)}</strong><span class="${maskCls}">${escapeHtml(c.zh)}</span></span>`
    ).join('');
    const ex = (entry.examples || [])[0];
    const openAttr = state.vocabExpanded ? 'open' : '';
    return `
      <div class="vocab-card-rich" data-word-id="${escapeHtml(entry.id)}">
        <div class="row-between">
          <div class="row-wrap" style="gap:6px; align-items:baseline; min-width:0;">
            <span class="vocab-word-lg">${escapeHtml(entry.word)}</span>
            <span class="explain-ipa">${escapeHtml(entry.ipa || '')}</span>
            <span class="explain-pos">${escapeHtml(entry.pos || '')}</span>
          </div>
          <div class="row-wrap" style="gap:6px; flex-shrink:0;">
            <button class="speak-mini-btn" data-speak-word="${escapeHtml(entry.word)}" type="button" title="播放發音">${SPEAKER_SVG}<span>發音</span></button>
            ${renderBookmarkBtnHtml(entry.id)}
          </div>
        </div>
        <div class="row-between" style="gap:8px; align-items:flex-start;">
          <div style="min-width:0; flex:1;">
            <div class="${maskCls}" style="font-size:14.5px; font-weight:600; color:var(--text);">${escapeHtml(entry.zh)}</div>
            <div style="font-size:12.5px; color:var(--muted); margin-top:2px;">${escapeHtml(entry.en || '')}</div>
          </div>
          <button class="btn btn-sm ${isMastered ? 'btn-matcha' : 'btn-secondary'}" style="min-height:28px; padding:2px 9px; font-size:11.5px; flex-shrink:0;" data-master-id="${escapeHtml(entry.id)}" type="button">${isMastered ? '已熟記' : '熟記'}</button>
        </div>
        <details class="vocab-deep-details" ${openAttr}>
          <summary class="vocab-deep-summary">
            <span>搭配詞・例句・語感（${escapeHtml(entry.band || entry.cefr)}）</span>
            ${CHEVRON_SM_SVG}
          </summary>
          <div class="vocab-deep-body">
            ${collocs ? `<div class="explain-colloc-list">${collocs}</div>` : ''}
            ${ex ? `<div class="explain-examples"><div class="explain-example-en">${ex.en}</div><div class="explain-example-zh ${maskCls}">${escapeHtml(ex.zh)}</div></div>` : ''}
            ${entry.nuance ? `<div class="explain-nuance ${maskCls}"><strong>語感：</strong>${escapeHtml(entry.nuance)}</div>` : ''}
            <div class="body-muted" style="font-size:11.5px;">Ch ${escapeHtml(entry.chapterCode)} · ${escapeHtml(entry.chapterTitle)}</div>
          </div>
        </details>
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
          btn.textContent = '熟記';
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
    const statusEl = $('vocabFilterStatus');
    if (statusEl) {
      const lbl = LEVEL_LABELS[state.vocabLevel] || state.vocabLevel;
      statusEl.textContent = `${lbl} · 共 ${list.length.toLocaleString()} 字`;
    }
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
      $('chapterSelectedStat').textContent = `共 6 個等級 · ${CHAPTER_MAP.size} 章 · ${ALL_WORDS.length.toLocaleString()} 字`;
      const openSet = new Set(Array.isArray(state.openLevelAccordions) ? state.openLevelAccordions : ['lvl-1']);
      box.innerHTML = orderedLevels.map((lvl) => {
        const chs = (lvl.chapters || []).slice().sort((a, b) => parseChapterOrder(a.code) - parseChapterOrder(b.code));
        const wordTotal = (WORDS_BY_LEVEL[lvl.id] || []).length;
        return `
          <details class="level-accordion surface-card" data-lvl-acc="${escapeHtml(lvl.id)}" ${openSet.has(lvl.id) ? 'open' : ''}>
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

      box.querySelectorAll('details[data-lvl-acc]').forEach((det) => {
        det.addEventListener('toggle', () => {
          const openIds = Array.from(box.querySelectorAll('details[data-lvl-acc][open]')).map((d) => d.dataset.lvlAcc);
          state.openLevelAccordions = openIds;
          saveNavState(true);
        });
      });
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
        state.lastWordId = null;
        renderChaptersView();
        window.scrollTo({ top: 0, behavior: 'instant' });
        saveNavState(true);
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

  function syncStudyControlsFromState() {
    $('vocabLevelChips').querySelectorAll('.chip').forEach((x) => x.classList.toggle('active', x.dataset.vlevel === state.vocabLevel));
    $('chapterLevelChips').querySelectorAll('.chip').forEach((x) => x.classList.toggle('active', x.dataset.clevel === state.chapterLevel));
    $('bookmarkLevelChips').querySelectorAll('.chip').forEach((x) => x.classList.toggle('active', x.dataset.blevel === state.bookmarkLevel));
    $('mistakeLevelChips').querySelectorAll('.chip').forEach((x) => x.classList.toggle('active', x.dataset.mlevel === state.mistakeLevel));

    const searchInput = $('vocabSearchInput');
    if (searchInput) searchInput.value = state.vocabSearch || '';
    const clearBtn = $('clearSearchBtn');
    if (clearBtn) clearBtn.classList.toggle('hidden', !(state.vocabSearch || '').trim());

    const maskLbl = $('maskBtnLabel');
    if (maskLbl) maskLbl.textContent = state.vocabMask ? '顯示' : '遮蔽';
    $('toggleMaskBtn').classList.toggle('is-active', state.vocabMask);

    const densLbl = $('densityBtnLabel');
    if (densLbl) densLbl.textContent = state.vocabExpanded ? '展開' : '精簡';
    if ($('toggleDensityBtn')) $('toggleDensityBtn').classList.toggle('is-active', state.vocabExpanded);

    // Scroll active level chip into horizontal view smoothly
    const activeChip = $('vocabLevelChips').querySelector('.chip.active');
    if (activeChip && activeChip.scrollIntoView) {
      try { activeChip.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch {}
    }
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
        captureCurrentReadingAnchor();
        applyStudySubTabUI(b.dataset.stab);
        const savedY = state.scrollPositions[getActiveScrollKey()];
        window.scrollTo({ top: typeof savedY === 'number' ? savedY : 0, behavior: 'instant' });
        saveNavState(true);
      });
    });

    $('vocabLevelChips').querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        captureCurrentReadingAnchor();
        state.vocabLevel = c.dataset.vlevel;
        state.vocabPageSize = 36;
        state.lastWordId = null;
        syncStudyControlsFromState();
        renderVocabList();
        const savedY = state.scrollPositions[getActiveScrollKey()];
        window.scrollTo({ top: typeof savedY === 'number' ? savedY : 0, behavior: 'instant' });
        saveNavState(true);
      });
    });

    $('vocabSearchInput').addEventListener('input', (e) => {
      state.vocabSearch = e.target.value;
      state.vocabPageSize = 36;
      state.lastWordId = null;
      const clearBtn = $('clearSearchBtn');
      if (clearBtn) clearBtn.classList.toggle('hidden', !state.vocabSearch.trim());
      renderVocabList();
      saveNavState(true);
    });

    if ($('clearSearchBtn')) {
      $('clearSearchBtn').addEventListener('click', () => {
        state.vocabSearch = '';
        state.vocabPageSize = 36;
        state.lastWordId = null;
        $('vocabSearchInput').value = '';
        $('clearSearchBtn').classList.add('hidden');
        renderVocabList();
        saveNavState(true);
      });
    }

    $('toggleMaskBtn').addEventListener('click', () => {
      state.vocabMask = !state.vocabMask;
      syncStudyControlsFromState();
      if (state.studySubTab === 'vocab') renderVocabList();
      else if (state.studySubTab === 'chapters' && state.activeChapterId) renderChaptersView();
      else if (state.studySubTab === 'bookmarks') renderBookmarkList();
      else if (state.studySubTab === 'mistakes') renderMistakeList();
      saveNavState(true);
    });

    if ($('toggleDensityBtn')) {
      $('toggleDensityBtn').addEventListener('click', () => {
        state.vocabExpanded = !state.vocabExpanded;
        syncStudyControlsFromState();
        document.querySelectorAll('.vocab-deep-details').forEach((d) => { d.open = state.vocabExpanded; });
        showToast(state.vocabExpanded ? '已切換為展開詳解卡片' : '已切換為精簡掃讀卡片');
        saveNavState(true);
      });
    }

    $('vocabLoadMoreBtn').addEventListener('click', () => {
      state.vocabPageSize += 40;
      renderVocabList();
      saveNavState(true);
    });

    $('chapterLevelChips').querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        state.chapterLevel = c.dataset.clevel;
        state.activeChapterId = null;
        state.lastWordId = null;
        syncStudyControlsFromState();
        renderChaptersView();
        saveNavState(true);
      });
    });

    $('backToChaptersBtn').addEventListener('click', () => {
      state.activeChapterId = null;
      state.lastWordId = null;
      renderChaptersView();
      saveNavState(true);
    });

    const openChapterQuizModal = () => {
      if (!state.activeChapterId) return;
      const ch = CHAPTER_MAP.get(state.activeChapterId);
      if (!ch) return;
      const count = (ch.words || []).length;
      if (!count) {
        showToast('本章節目前沒有可測驗的單字');
        return;
      }
      const infoEl = $('chapterQuizModalInfo');
      if (infoEl) {
        infoEl.innerHTML = `
          <strong>Ch ${escapeHtml(ch.code)} · ${escapeHtml(ch.title)}</strong>
          <span class="badge badge-accent" style="flex-shrink:0;">共 ${count} 題</span>
        `;
      }
      const modal = $('chapterQuizModal');
      if (modal) modal.classList.remove('hidden');
    };

    const closeChapterQuizModal = () => {
      const modal = $('chapterQuizModal');
      if (modal) modal.classList.add('hidden');
    };

    const startActiveChapterQuiz = (qtypeMode) => {
      if (!state.activeChapterId) return;
      const ch = CHAPTER_MAP.get(state.activeChapterId);
      if (!ch) return;
      const specs = generateChapterQuestionSpecs(state.activeChapterId, qtypeMode);
      closeChapterQuizModal();
      if (!specs.length) {
        showToast('本章節目前沒有可測驗的單字');
        return;
      }
      const modeLabel = qtypeMode === 'mcq' ? '選擇' : (qtypeMode === 'spell' ? '拼字' : '混合');
      switchMainTab('quiz');
      startQuizSession(specs, `章節測驗（${modeLabel}）· Ch ${ch.code} ${ch.title}`, 'custom');
    };

    $('quizThisChapterBtn').addEventListener('click', openChapterQuizModal);

    if ($('closeChapterQuizModalBtn')) {
      $('closeChapterQuizModalBtn').addEventListener('click', closeChapterQuizModal);
    }
    if ($('chapterQuizModal')) {
      $('chapterQuizModal').addEventListener('click', (e) => {
        if (e.target === $('chapterQuizModal')) closeChapterQuizModal();
      });
    }
    if ($('chapterQuizModeList')) {
      $('chapterQuizModeList').querySelectorAll('[data-ch-qtype]').forEach((btn) => {
        btn.addEventListener('click', () => startActiveChapterQuiz(btn.dataset.chQtype || 'mixed'));
      });
    }
    document.addEventListener('keydown', (e) => {
      const modal = $('chapterQuizModal');
      if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
        closeChapterQuizModal();
      }
    });

    $('bookmarkLevelChips').querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        state.bookmarkLevel = c.dataset.blevel;
        syncStudyControlsFromState();
        renderBookmarkList();
        saveNavState(true);
      });
    });

    $('mistakeLevelChips').querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        state.mistakeLevel = c.dataset.mlevel;
        syncStudyControlsFromState();
        renderMistakeList();
        saveNavState(true);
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
    const bank = window.DIAGNOSTIC_TEST_BANK || window.VOCAB_TEST_BANK || [];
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
      const notes = Array.isArray(q.optionNotes) ? q.optionNotes : [];
      const indexed = q.options.map((text, i) => ({
        text,
        explain: notes[i] || '',
        isAns: i === q.answer
      }));
      const shuffled = shuffle(indexed);
      return {
        isDiag: true,
        diagId: q.id || '',
        qtype: 'mcq',
        band: q.band,
        word: q.word,
        ipa: q.ipa || '', // ONLY shown AFTER finishing in deferred review!
        pos: q.pos, // ONLY shown AFTER finishing in deferred review!
        context: q.context,
        contextZh: q.contextZh || '', // ONLY shown AFTER finishing in deferred review!
        note: q.note || q.collocation || '',
        collocation: q.note || q.collocation || '',
        options: shuffled.map((x) => x.text),
        optionExplains: shuffled.map((x) => x.explain),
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

  function syncQuizSetupControlsFromState() {
    if ($('quizLevelSelect')) $('quizLevelSelect').value = state.quizLevel || 'all';
    if ($('quizTypeSelect')) $('quizTypeSelect').value = state.quizType || 'mixed';
    if ($('quizCountSelect')) $('quizCountSelect').value = String(state.quizCount || 20);
  }

  function initQuizTab() {
    $('quizLevelSelect').addEventListener('change', (e) => { state.quizLevel = e.target.value; saveNavState(true); });
    $('quizTypeSelect').addEventListener('change', (e) => { state.quizType = e.target.value; saveNavState(true); });
    $('quizCountSelect').addEventListener('change', (e) => { state.quizCount = Number(e.target.value) || 20; saveNavState(true); });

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
    const [matches, quizzes] = await Promise.all([
      ArenaCloud.fetchHistory(uid),
      ArenaCloud.fetchQuizHistory(uid)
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
  }

  function initRecordsSubTabs() {
    $('recordsSubTabs').querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        applyRecordsSubTabUI(b.dataset.rtab);
        saveNavState(true);
      });
    });
    $('closeHistoryReviewBtn').addEventListener('click', () => $('historyReviewModal').classList.add('hidden'));
    $('historyReviewModal').addEventListener('click', (e) => {
      if (e.target === $('historyReviewModal')) $('historyReviewModal').classList.add('hidden');
    });
    $('historySaveWrongBtn').addEventListener('click', () => {
      const n = addMistakes(state.activeHistoryWrongIds);
      showToast(n > 0 ? `已收入 ${n} 個錯題至錯題本` : '所有錯題皆已在錯題本中');
    });
  }

  // ==================== PWA UPDATE DETECTOR & FLOATING SAVE-AND-UPDATE BUTTON ====================
  let swRegistration = null;
  let waitingWorker = null;
  let remoteVersionFound = false;
  let remoteVersionStr = '';
  let updateReloading = false;
  let updateDismissedOnce = false;

  function showUpdateFloat(labelText = '發現更新・儲存進度並更新') {
    if (updateDismissedOnce || updateReloading) return;
    const wrap = $('updateFloatWrap');
    const txt = $('updateFloatText');
    if (txt) txt.textContent = labelText;
    if (wrap) wrap.classList.remove('hidden');
  }

  function hardReloadWithCacheBust() {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('_u', String(Date.now()));
      window.location.replace(url.toString());
    } catch {
      window.location.reload();
    }
  }

  async function saveAllProgressBeforeUpdate() {
    captureCurrentReadingAnchor();
    const navSnap = buildNavStateSnapshot();
    safeSet(STORAGE_KEYS.navState, JSON.stringify(navSnap));
    safeSet(STORAGE_KEYS.theme, state.theme);
    safeSet(STORAGE_KEYS.accent, state.accent);
    safeSet(STORAGE_KEYS.bookmarks, JSON.stringify(Array.from(state.bookmarks)));
    safeSet(STORAGE_KEYS.mistakes, JSON.stringify(Array.from(state.mistakes)));
    safeSet(STORAGE_KEYS.mastered, JSON.stringify(Array.from(state.mastered)));
    if (state.lastEstimate) safeSet(STORAGE_KEYS.lastEstimate, JSON.stringify(state.lastEstimate));

    if (state.user && state.user.uid && window.ArenaCloud && ArenaCloud.flushAllStudyProgress) {
      const flushPromise = ArenaCloud.flushAllStudyProgress(state.user, {
        bookmarks: Array.from(state.bookmarks),
        mistakes: Array.from(state.mistakes),
        masteredVocab: Array.from(state.mastered),
        lastEstimate: state.lastEstimate,
        readingState: navSnap
      });
      // Safety 3.2s timeout so offline or slow networks never stall the update
      await Promise.race([flushPromise, new Promise((resolve) => setTimeout(resolve, 3200))]);
    }
  }

  async function waitForInstallingWorker(reg, timeoutMs = 2500) {
    const installing = reg && reg.installing;
    if (!installing) return reg ? reg.waiting : null;
    return await new Promise((resolve) => {
      const timer = setTimeout(() => resolve(reg.waiting || null), timeoutMs);
      installing.addEventListener('statechange', () => {
        if (installing.state === 'installed' || installing.state === 'redundant') {
          clearTimeout(timer);
          resolve(reg.waiting || (installing.state === 'installed' ? installing : null));
        }
      });
    });
  }

  async function performSaveAndUpdate() {
    if (updateReloading) return;
    updateReloading = true;
    const btn = $('updateSaveReloadBtn');
    const txt = $('updateFloatText');
    if (btn) {
      btn.disabled = true;
      btn.classList.add('is-saving');
    }
    if (txt) txt.textContent = '正在儲存進度…';

    try {
      await saveAllProgressBeforeUpdate();
    } catch {}

    if (txt) txt.textContent = '進度已儲存，套用更新中…';

    // Track update attempts in sessionStorage to detect and break any stale SW loop
    let prevAttemptCount = 0;
    try {
      const prev = JSON.parse(sessionStorage.getItem('lexicon_update_attempt_v1') || 'null');
      if (prev && prev.target && prev.target === (remoteVersionStr || 'sw')) {
        prevAttemptCount = Number(prev.count) || 0;
      }
      sessionStorage.setItem('lexicon_update_attempt_v1', JSON.stringify({
        target: remoteVersionStr || 'sw',
        from: APP_BUILD_VERSION,
        count: prevAttemptCount + 1,
        ts: Date.now()
      }));
    } catch {}

    // Always clear outdated caches so reload can never pull stale app shell
    try {
      if (window.caches) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
    } catch {}

    // If a previous attempt didn't advance the version, force unregister SW to guarantee clean fetch
    if (prevAttemptCount >= 1 && 'serviceWorker' in navigator) {
      try {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      } catch {}
      hardReloadWithCacheBust();
      return;
    }

    // Check for latest SW & wait briefly if currently installing
    if (swRegistration && swRegistration.update) {
      try { await Promise.race([swRegistration.update(), new Promise((r) => setTimeout(r, 1500))]); } catch {}
    }
    let targetWorker = waitingWorker || (swRegistration && swRegistration.waiting);
    if (!targetWorker && swRegistration && swRegistration.installing) {
      targetWorker = await waitForInstallingWorker(swRegistration, 2500);
    }

    if (targetWorker) {
      let reloaded = false;
      const doReload = () => {
        if (reloaded) return;
        reloaded = true;
        hardReloadWithCacheBust();
      };
      const fallbackTimer = setTimeout(doReload, 1800);
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          clearTimeout(fallbackTimer);
          doReload();
        }, { once: true });
      }
      try { targetWorker.postMessage({ type: 'SKIP_WAITING' }); } catch { doReload(); }
      return;
    }

    // No waiting SW (e.g. direct HTTP update or first SW update) — force fresh reload with cache-buster
    if ('serviceWorker' in navigator && remoteVersionFound) {
      try {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      } catch {}
    }
    hardReloadWithCacheBust();
  }

  async function checkRemoteVersionJson() {
    if (navigator.onLine === false) return;
    try {
      const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.version && data.version !== APP_BUILD_VERSION) {
        remoteVersionFound = true;
        remoteVersionStr = String(data.version);
        if (swRegistration && swRegistration.update) {
          swRegistration.update().catch(() => {});
        }
        showUpdateFloat('發現新版本・儲存進度並更新');
      } else {
        // Version matches — clear any pending update marker
        try {
          const prev = JSON.parse(sessionStorage.getItem('lexicon_update_attempt_v1') || 'null');
          if (prev && prev.from && prev.from !== APP_BUILD_VERSION) {
            sessionStorage.removeItem('lexicon_update_attempt_v1');
            showToast(`已成功更新至最新版本（${APP_BUILD_VERSION}）`);
          }
        } catch {}
      }
    } catch {}
  }

  function initPwaUpdater() {
    // Strip one-time cache-busting query param from URL bar cleanly
    try {
      const curUrl = new URL(window.location.href);
      if (curUrl.searchParams.has('_u')) {
        curUrl.searchParams.delete('_u');
        window.history.replaceState(null, '', curUrl.pathname + curUrl.search + curUrl.hash);
      }
    } catch {}

    const saveBtn = $('updateSaveReloadBtn');
    const closeBtn = $('dismissUpdateFloatBtn');
    if (saveBtn) saveBtn.addEventListener('click', performSaveAndUpdate);
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        updateDismissedOnce = true;
        $('updateFloatWrap').classList.add('hidden');
      });
    }

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
        swRegistration = reg;

        if (reg.waiting && navigator.serviceWorker.controller) {
          waitingWorker = reg.waiting;
          showUpdateFloat('發現新版本・儲存進度並更新');
        }

        reg.addEventListener('updatefound', () => {
          const installing = reg.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed' && navigator.serviceWorker.controller) {
              waitingWorker = installing;
              updateDismissedOnce = false;
              showUpdateFloat('發現新版本・儲存進度並更新');
            }
          });
        });
      }).catch(() => {});
    }

    // Check version on startup (delayed), when returning to app, and every 15 minutes
    setTimeout(checkRemoteVersionJson, 3500);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        if (swRegistration && swRegistration.update) swRegistration.update().catch(() => {});
        checkRemoteVersionJson();
      }
    });
    setInterval(() => {
      if (swRegistration && swRegistration.update) swRegistration.update().catch(() => {});
      checkRemoteVersionJson();
    }, 15 * 60 * 1000);
  }

  // ==================== OFFLINE VOCABULARY PACK DOWNLOADER ====================
  let offlineDownloading = false;
  let offlineReady = false;

  const OFFLINE_ICONS = {
    download: '<svg class="svg-icon" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    spinner: '<svg class="svg-icon" viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>',
    ready: '<svg class="svg-icon" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
  };

  function setOfflineBtnUI(mode, labelText) {
    const btn = $('offlineDownloadBtn');
    const icon = $('offlineBtnIcon');
    const lbl = $('offlineBtnLabel');
    if (!btn) return;
    btn.classList.toggle('is-downloading', mode === 'downloading');
    btn.classList.toggle('is-offline-ready', mode === 'ready');
    btn.disabled = mode === 'downloading';
    if (icon) icon.innerHTML = OFFLINE_ICONS[mode === 'downloading' ? 'spinner' : (mode === 'ready' ? 'ready' : 'download')];
    if (lbl) lbl.textContent = labelText;
  }

  async function checkOfflinePackStatus() {
    if (!('caches' in window)) return false;
    try {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      const matches = await Promise.all(
        OFFLINE_PACK_ASSETS.map((asset) => cache.match(asset, { ignoreSearch: false }).then((r) => r || cache.match(asset, { ignoreSearch: true })))
      );
      offlineReady = matches.every(Boolean);
      if (offlineReady) {
        setOfflineBtnUI('ready', '已離線');
      } else {
        setOfflineBtnUI('idle', '離線下載');
      }
      return offlineReady;
    } catch {
      return false;
    }
  }

  async function fetchAndCacheWithProgress(cache, asset, onFraction) {
    const res = await fetch(new Request(asset, { cache: 'reload' }));
    if (!res || !res.ok) throw new Error('HTTP ' + (res ? res.status : 'ERR') + ' for ' + asset);

    const contentLength = Number(res.headers.get('content-length') || 0);
    if (contentLength > 200000 && res.body && res.body.getReader) {
      const reader = res.body.getReader();
      const chunks = [];
      let received = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          received += value.byteLength;
          if (onFraction) onFraction(Math.min(1, received / contentLength));
        }
      }
      const ctype = res.headers.get('content-type') || 'application/javascript; charset=utf-8';
      const blob = new Blob(chunks, { type: ctype });
      const cleanRes = new Response(blob, {
        status: 200,
        statusText: 'OK',
        headers: new Headers({ 'Content-Type': ctype })
      });
      await cache.put(asset, cleanRes);
    } else {
      await cache.put(asset, res.clone());
      if (onFraction) onFraction(1);
    }
  }

  async function downloadOfflinePack() {
    if (offlineDownloading) return;
    if (!('caches' in window)) {
      showToast('此瀏覽器環境不支援離線快取儲存');
      return;
    }
    if (navigator.onLine === false) {
      showToast(offlineReady
        ? `目前已有完整離線詞庫（${ALL_WORDS.length.toLocaleString()} 字），離線可直接學習與測驗`
        : '目前處於離線狀態，請先連上網路再下載離線詞庫');
      return;
    }

    offlineDownloading = true;
    const wasReady = offlineReady;
    setOfflineBtnUI('downloading', '下載中 0%');

    try {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      // Weight the large 23MB generated vocab file as 70% of progress, remaining 12 files as 30%
      const smallAssets = OFFLINE_PACK_ASSETS.filter((a) => !a.includes('band-7k-10k-generated.js'));
      const bigAsset = OFFLINE_PACK_ASSETS.find((a) => a.includes('band-7k-10k-generated.js'));

      let doneSmall = 0;
      for (const asset of smallAssets) {
        await fetchAndCacheWithProgress(cache, asset);
        doneSmall++;
        const pct = Math.round((doneSmall / smallAssets.length) * 30);
        setOfflineBtnUI('downloading', `下載中 ${pct}%`);
      }

      if (bigAsset) {
        await fetchAndCacheWithProgress(cache, bigAsset, (frac) => {
          const pct = Math.min(99, 30 + Math.round(frac * 70));
          setOfflineBtnUI('downloading', `下載中 ${pct}%`);
        });
      }

      offlineReady = true;
      setOfflineBtnUI('ready', '已離線');
      showToast(wasReady
        ? `離線詞庫已更新完成（${ALL_WORDS.length.toLocaleString()} 字）`
        : `離線詞庫已下載完成（${ALL_WORDS.length.toLocaleString()} 字），無網路也能學習、測驗與 AI 對戰`);
    } catch (err) {
      console.warn('Offline pack download failed:', err);
      setOfflineBtnUI(offlineReady ? 'ready' : 'idle', offlineReady ? '已離線' : '離線下載');
      showToast('離線下載未完成，請確認網路連線後再試一次');
    } finally {
      offlineDownloading = false;
    }
  }

  function initOfflineDownload() {
    const btn = $('offlineDownloadBtn');
    if (btn) btn.addEventListener('click', downloadOfflinePack);
    checkOfflinePackStatus();
  }

  // ==================== BOOTSTRAP ====================
  document.addEventListener('DOMContentLoaded', () => {
    initDataBank();
    initTheme();
    initNav();
    initBattleSetup();
    initStudyTab();
    initQuizTab();
    initRecordsSubTabs();
    initReadingMemoryListeners();
    updateStudyBadges();

    // Restore exact last reading position / tab / level (e.g. C1) before rendering default
    const savedNav = safeJsonGet(STORAGE_KEYS.navState, null);
    if (savedNav) {
      applySavedNavState(savedNav, true);
    } else {
      syncStudyControlsFromState();
      renderVocabList();
    }

    initAuth();
    initPwaUpdater();
    initOfflineDownload();
  });
})();
