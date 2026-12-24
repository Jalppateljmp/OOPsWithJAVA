/* =====================================================================
   localStorage Persistence Manager
   Stores studied theory topics, completed practicals, bookmarks,
   quiz answers/scores, personal notes, theme preference, and last view.
   ===================================================================== */
(function () {
  const KEY = "ceue203_java_oop_hub_v1";

  function defaultState() {
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    return {
      theme: prefersDark ? "dark" : "light",
      studied: {},            // { [topicId]: true }
      completedPracticals: {},// { [pracId]: true }
      bookmarkedTopics: {},   // { [topicId]: true }
      bookmarkedPracticals: {},// { [pracId]: true }
      quizAnswers: {},        // { [topicId]: { [qIdx]: selectedOptionIdx } }
      topicNotes: {},         // { [topicId]: string }
      pracNotes: {},          // { [pracId]: string }
      lastTopicId: null,
      lastPracId: null,
      sidebarCollapsed: false
    };
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (_) {
      return defaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (_) {
      // Storage quota or private browsing fallback
    }
  }

  window.HubStore = {
    get: () => state,
    getTheme: () => state.theme,
    setTheme(theme) {
      state.theme = theme;
      save();
    },
    isStudied: (id) => Boolean(state.studied[id]),
    setStudied(id, val) {
      if (val) state.studied[id] = true;
      else delete state.studied[id];
      save();
    },
    isPracDone: (id) => Boolean(state.completedPracticals[id]),
    setPracDone(id, val) {
      if (val) state.completedPracticals[id] = true;
      else delete state.completedPracticals[id];
      save();
    },
    isTopicBookmarked: (id) => Boolean(state.bookmarkedTopics[id]),
    toggleTopicBookmark(id) {
      if (state.bookmarkedTopics[id]) delete state.bookmarkedTopics[id];
      else state.bookmarkedTopics[id] = true;
      save();
      return Boolean(state.bookmarkedTopics[id]);
    },
    isPracBookmarked: (id) => Boolean(state.bookmarkedPracticals[id]),
    togglePracBookmark(id) {
      if (state.bookmarkedPracticals[id]) delete state.bookmarkedPracticals[id];
      else state.bookmarkedPracticals[id] = true;
      save();
      return Boolean(state.bookmarkedPracticals[id]);
    },
    getQuizAnswer(topicId, qIdx) {
      const map = state.quizAnswers[topicId];
      return map && map[qIdx] !== undefined ? map[qIdx] : null;
    },
    setQuizAnswer(topicId, qIdx, optIdx) {
      if (!state.quizAnswers[topicId]) state.quizAnswers[topicId] = {};
      state.quizAnswers[topicId][qIdx] = optIdx;
      save();
    },
    resetTopicQuiz(topicId) {
      delete state.quizAnswers[topicId];
      save();
    },
    getTopicNote: (id) => state.topicNotes[id] || "",
    setTopicNote(id, text) {
      if (text && text.trim()) state.topicNotes[id] = text;
      else delete state.topicNotes[id];
      save();
    },
    getPracNote: (id) => state.pracNotes[id] || "",
    setPracNote(id, text) {
      if (text && text.trim()) state.pracNotes[id] = text;
      else delete state.pracNotes[id];
      save();
    },
    setLastTopic(id) {
      state.lastTopicId = id;
      save();
    },
    setLastPrac(id) {
      state.lastPracId = id;
      save();
    },
    setSidebarCollapsed(val) {
      state.sidebarCollapsed = Boolean(val);
      save();
    },
    exportJSON() {
      return JSON.stringify(state, null, 2);
    },
    importJSON(jsonStr) {
      if (typeof jsonStr !== "string" || jsonStr.length > 500000) {
        throw new Error("Invalid backup file size");
      }
      const parsed = JSON.parse(jsonStr);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Backup must be a JSON object");
      }
      const isPlainObj = (v) => v && typeof v === "object" && !Array.isArray(v);
      const isSafeKey = (k) =>
        typeof k === "string" &&
        k.length > 0 &&
        k.length <= 64 &&
        k !== "__proto__" &&
        k !== "constructor" &&
        k !== "prototype";
      const pickBoolMap = (src) => {
        const out = {};
        if (!isPlainObj(src)) return out;
        Object.keys(src).slice(0, 500).forEach((k) => {
          if (isSafeKey(k) && src[k] === true) out[k] = true;
        });
        return out;
      };
      const pickNoteMap = (src) => {
        const out = {};
        if (!isPlainObj(src)) return out;
        Object.keys(src).slice(0, 500).forEach((k) => {
          if (isSafeKey(k) && typeof src[k] === "string") {
            const trimmed = src[k].slice(0, 10000);
            if (trimmed.trim()) out[k] = trimmed;
          }
        });
        return out;
      };
      const pickQuizMap = (src) => {
        const out = {};
        if (!isPlainObj(src)) return out;
        Object.keys(src).slice(0, 500).forEach((tid) => {
          if (!isSafeKey(tid) || !isPlainObj(src[tid])) return;
          const inner = {};
          Object.keys(src[tid]).slice(0, 50).forEach((qi) => {
            const val = src[tid][qi];
            if (/^\d+$/.test(qi) && Number.isInteger(val) && val >= 0 && val <= 10) {
              inner[qi] = val;
            }
          });
          if (Object.keys(inner).length) out[tid] = inner;
        });
        return out;
      };
      const next = defaultState();
      if (parsed.theme === "light" || parsed.theme === "dark") next.theme = parsed.theme;
      next.studied = pickBoolMap(parsed.studied);
      next.completedPracticals = pickBoolMap(parsed.completedPracticals);
      next.bookmarkedTopics = pickBoolMap(parsed.bookmarkedTopics);
      next.bookmarkedPracticals = pickBoolMap(parsed.bookmarkedPracticals);
      next.quizAnswers = pickQuizMap(parsed.quizAnswers);
      next.topicNotes = pickNoteMap(parsed.topicNotes);
      next.pracNotes = pickNoteMap(parsed.pracNotes);
      next.lastTopicId = isSafeKey(parsed.lastTopicId) ? parsed.lastTopicId : null;
      next.lastPracId = isSafeKey(parsed.lastPracId) ? parsed.lastPracId : null;
      next.sidebarCollapsed = Boolean(parsed.sidebarCollapsed);
      state = next;
      save();
      return state;
    },
    resetAll() {
      const theme = state.theme;
      state = defaultState();
      state.theme = theme;
      save();
    }
  };
})();
