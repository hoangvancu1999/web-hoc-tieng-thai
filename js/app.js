(() => {
  const DATA = window.THAI_DATA;
  const STORAGE_KEY = "sawasdee_thai_state_v1";

  const VIEW_META = {
    home: {
      title: "Tổng quan lộ trình",
      subtitle: "Bắt đầu từ những bước cơ bản nhất để đọc, nghe và nói tiếng Thái tự tin."
    },
    alphabet: {
      title: "Bảng chữ cái & Thanh điệu",
      subtitle: "Làm quen 3 nhóm phụ âm (Trung, Cao, Thấp), nguyên âm và 5 thanh điệu tiếng Thái."
    },
    vocabulary: {
      title: "Từ vựng & Flashcard",
      subtitle: "Học từ vựng theo chủ đề, lật thẻ ghi nhớ và đánh dấu từ đã thuộc."
    },
    phrases: {
      title: "Giao tiếp thực tế",
      subtitle: "Mẫu câu thông dụng khi chào hỏi, gọi món, mua sắm và đi lại tại Thái Lan."
    },
    quiz: {
      title: "Luyện tập & Kiểm tra",
      subtitle: "Củng cố mặt chữ, từ vựng và kỹ năng nghe qua bài trắc nghiệm nhanh."
    }
  };

  let state = loadState();
  let currentConsonantClass = "all";
  let currentTopic = DATA.vocabTopics[0].id;
  let currentVMode = "list";
  let fcIndex = 0;
  let currentPhraseCat = DATA.phraseCategories[0].id;

  // Quiz state
  let quizQuestions = [];
  let quizIndex = 0;
  let quizScore = 0;
  let quizType = "vocab";

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        xp: saved.xp || 0,
        mastered: Array.isArray(saved.mastered) ? saved.mastered : [],
        dark: Boolean(saved.dark)
      };
    } catch {
      return { xp: 0, mastered: [], dark: false };
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 3000);
  }

  function addXP(amount) {
    state.xp += amount;
    saveState();
    renderStats();
  }

  function renderStats() {
    document.getElementById("xpCount").textContent = state.xp;
    document.getElementById("mobileXp").textContent = `${state.xp} XP`;
    document.getElementById("masteredCount").textContent = state.mastered.length;
  }

  function speak(text) {
    window.ThaiSpeech.speak(text, showToast);
  }

  // Navigation
  function switchView(viewId) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.getElementById(`view-${viewId}`).classList.add("active");

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewId);
    });

    const meta = VIEW_META[viewId];
    if (meta) {
      document.getElementById("pageTitle").textContent = meta.title;
      document.getElementById("pageSubtitle").textContent = meta.subtitle;
    }

    document.getElementById("sidebar").classList.remove("open");
  }

  // Theme
  function applyTheme() {
    document.body.classList.toggle("dark", state.dark);
    document.getElementById("themeIcon").textContent = state.dark ? "☀️" : "🌙";
    document.getElementById("themeLabel").textContent = state.dark ? "Chế độ sáng" : "Chế độ tối";
  }

  // Alphabet rendering
  function renderConsonants() {
    const grid = document.getElementById("consonantGrid");
    const list =
      currentConsonantClass === "all"
        ? DATA.consonants
        : DATA.consonants.filter((c) => c.cls === currentConsonantClass);

    const classLabel = { mid: "Trung", high: "Cao", low: "Thấp" };

    grid.innerHTML = list
      .map(
        (c) => `
      <article class="char-card" data-speak="${c.name}">
        <div class="char-top">
          <div class="char-glyph">${c.char}</div>
          <span class="class-tag ${c.cls}">${classLabel[c.cls]}</span>
        </div>
        <div class="char-name">${c.name} (${c.phonetic})</div>
        <div class="char-sound">Âm: ${c.sound}</div>
        <div class="char-example">${c.example}</div>
      </article>
    `
      )
      .join("");
  }

  function renderVowels() {
    const grid = document.getElementById("vowelGrid");
    grid.innerHTML = DATA.vowels
      .map(
        (v) => `
      <article class="char-card" data-speak="${v.example.split("(")[0].trim()}">
        <div class="char-top">
          <div class="char-glyph" style="font-size: 28px;">${v.char}</div>
        </div>
        <div class="char-name">${v.name}</div>
        <div class="char-sound">Âm: ${v.phonetic}</div>
        <div class="char-example">${v.pos} • ${v.example}</div>
      </article>
    `
      )
      .join("");
  }

  function renderTones() {
    const grid = document.getElementById("toneGrid");
    grid.innerHTML = DATA.tones
      .map(
        (t) => `
      <article class="tone-card">
        <div class="tone-header">
          <div class="tone-name">${t.name}</div>
          <span class="tone-mark">${t.mark}</span>
        </div>
        <p class="tone-pitch">${t.pitch}</p>
        <div class="tone-example-box">
          <div>
            <div class="tone-thai">${t.exampleThai}</div>
            <div style="font-size: 13px; color: var(--primary); font-weight: 600;">
              ${t.examplePhonetic} — ${t.exampleMeaning}
            </div>
          </div>
          <button class="btn-audio-pill" data-speak="${t.exampleThai}">🔊 Nghe</button>
        </div>
      </article>
    `
      )
      .join("");
  }

  // Vocabulary & Flashcards
  function getTopicVocab() {
    return DATA.vocabulary.filter((v) => v.topic === currentTopic);
  }

  function renderTopicPills() {
    const container = document.getElementById("topicPills");
    container.innerHTML = DATA.vocabTopics
      .map(
        (t) => `
      <button class="topic-pill ${t.id === currentTopic ? "active" : ""}" data-topic="${t.id}">
        ${t.icon} ${t.name}
      </button>
    `
      )
      .join("");
  }

  function renderVocabList() {
    const grid = document.getElementById("vocabGrid");
    const items = getTopicVocab();
    grid.innerHTML = items
      .map((item) => {
        const isDone = state.mastered.includes(item.id);
        return `
        <article class="vocab-card ${isDone ? "mastered" : ""}">
          <div class="vocab-top">
            <div class="vocab-thai">${item.thai}</div>
            <button class="btn-audio-pill" data-speak="${item.thai}">🔊</button>
          </div>
          <div class="vocab-phonetic">${item.phonetic}</div>
          <div class="vocab-visual">${window.ThaiVisuals.get(item.id)}</div>
          <div class="vocab-actions">
            <button class="master-toggle ${isDone ? "done" : ""}" data-master="${item.id}">
              ${isDone ? "✅ Đã thuộc" : "Đánh dấu thuộc"}
            </button>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function renderFlashcard() {
    const items = getTopicVocab();
    if (!items.length) return;
    if (fcIndex >= items.length) fcIndex = 0;
    if (fcIndex < 0) fcIndex = items.length - 1;

    const item = items[fcIndex];
    const topicObj = DATA.vocabTopics.find((t) => t.id === currentTopic);

    document.getElementById("fcCounter").textContent = `Thẻ ${fcIndex + 1} / ${items.length}`;
    document.getElementById("fcTopicBadge").textContent = `${topicObj.icon} ${topicObj.name}`;
    document.getElementById("fcThai").textContent = item.thai;
    document.getElementById("fcVisual").innerHTML = window.ThaiVisuals.get(item.id);
    document.getElementById("fcPhonetic").textContent = item.phonetic;

    const isDone = state.mastered.includes(item.id);
    const masterBtn = document.getElementById("fcMaster");
    masterBtn.textContent = isDone ? "✅ Đã thuộc (Bỏ)" : "✅ Đánh dấu đã thuộc";
    masterBtn.dataset.id = item.id;

    document.getElementById("flashcard").classList.remove("flipped");
  }

  function toggleMastered(id) {
    const idx = state.mastered.indexOf(id);
    if (idx >= 0) {
      state.mastered.splice(idx, 1);
    } else {
      state.mastered.push(id);
      addXP(10);
      showToast("+10 XP! Đã thêm vào danh sách từ đã thuộc.");
    }
    saveState();
    renderStats();
    renderVocabList();
    renderFlashcard();
  }

  // Phrases
  function renderPhrases() {
    const catContainer = document.getElementById("phraseCategories");
    catContainer.innerHTML = DATA.phraseCategories
      .map(
        (cat) => `
      <button class="phrase-cat-btn ${cat.id === currentPhraseCat ? "active" : ""}" data-pcat="${cat.id}">
        <span>${cat.icon}</span>
        <span>${cat.title}</span>
      </button>
    `
      )
      .join("");

    const activeCat = DATA.phraseCategories.find((c) => c.id === currentPhraseCat);
    const listContainer = document.getElementById("phraseList");
    listContainer.innerHTML = activeCat.items
      .map(
        (p) => `
      <article class="phrase-card">
        <div style="flex: 1;">
          <div class="phrase-thai">${p.thai}</div>
          <div class="phrase-phonetic">${p.phonetic}</div>
          <div class="phrase-meaning">${p.meaning}</div>
          <div class="phrase-tip">💡 ${p.tip}</div>
        </div>
        <button class="btn-audio-pill" data-speak="${p.thai}">🔊 Nghe</button>
      </article>
    `
      )
      .join("");
  }

  // Quiz Engine
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startQuiz(type) {
    quizType = type;
    quizIndex = 0;
    quizScore = 0;
    quizQuestions = [];

    if (type === "vocab" || type === "listening") {
      const pool = shuffle(DATA.vocabulary).slice(0, 8);
      quizQuestions = pool.map((item) => {
        const distractors = shuffle(DATA.vocabulary.filter((v) => v.id !== item.id))
          .slice(0, 3)
          .map((d) => ({ value: d.id, html: window.ThaiVisuals.get(d.id) }));
        const options = shuffle([
          { value: item.id, html: window.ThaiVisuals.get(item.id) },
          ...distractors
        ]);
        return {
          promptLabel: type === "listening" ? "Nghe phát âm và chọn hình ảnh đúng" : "Chọn hình ảnh mô tả từ tiếng Thái sau",
          question: type === "listening" ? "🎧 Bấm nghe để trả lời" : item.thai,
          sub: type === "listening" ? "" : `Phiên âm: ${item.phonetic}`,
          speakText: item.thai,
          correct: item.id,
          isVisual: true,
          options,
          explain: `${item.thai} (${item.phonetic})`
        };
      });
    } else if (type === "alphabet") {
      const pool = shuffle(DATA.consonants).slice(0, 8);
      const classMap = { mid: "Nhóm Trung", high: "Nhóm Cao", low: "Nhóm Thấp" };
      quizQuestions = pool.map((c) => {
        const correctLabel = `${c.phonetic} (${classMap[c.cls]})`;
        const distractors = shuffle(DATA.consonants.filter((x) => x.char !== c.char))
          .slice(0, 3)
          .map((d) => ({ value: `${d.phonetic} (${classMap[d.cls]})`, text: `${d.phonetic} (${classMap[d.cls]})` }));
        return {
          promptLabel: "Chọn cách đọc và nhóm của phụ âm sau",
          question: c.char,
          sub: `Ví dụ: ${c.example}`,
          speakText: c.name,
          correct: correctLabel,
          isVisual: false,
          options: shuffle([{ value: correctLabel, text: correctLabel }, ...distractors]),
          explain: `${c.name} đọc là ${c.phonetic}, thuộc ${classMap[c.cls]}.`
        };
      });
    }

    document.getElementById("quizSetup").classList.add("hidden");
    document.getElementById("quizResult").classList.add("hidden");
    document.getElementById("quizActive").classList.remove("hidden");
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const q = quizQuestions[quizIndex];
    const total = quizQuestions.length;

    document.getElementById("quizProgressText").textContent = `Câu ${quizIndex + 1} / ${total}`;
    document.getElementById("quizProgressFill").style.width = `${(quizIndex / total) * 100}%`;
    document.getElementById("quizScoreText").textContent = `Điểm: ${quizScore}`;

    document.getElementById("quizPromptLabel").textContent = q.promptLabel;
    document.getElementById("quizQuestion").textContent = q.question;
    document.getElementById("quizSub").textContent = q.sub;
    document.getElementById("quizAudioBtn").dataset.speak = q.speakText;

    const feedback = document.getElementById("quizFeedback");
    feedback.classList.add("hidden");
    feedback.textContent = "";
    document.getElementById("quizNext").classList.add("hidden");

    const optionsEl = document.getElementById("quizOptions");
    optionsEl.innerHTML = q.options
      .map((opt) =>
        q.isVisual
          ? `<button class="quiz-option quiz-option-visual" data-opt="${opt.value}">${opt.html}</button>`
          : `<button class="quiz-option" data-opt="${opt.value.replace(/"/g, "&quot;")}">${opt.text}</button>`
      )
      .join("");

    if (quizType === "listening") {
      speak(q.speakText);
    }
  }

  function handleQuizAnswer(btn) {
    const q = quizQuestions[quizIndex];
    const chosen = btn.dataset.opt;
    const allBtns = document.querySelectorAll(".quiz-option");
    allBtns.forEach((b) => {
      b.disabled = true;
      if (b.dataset.opt === q.correct) b.classList.add("correct");
    });

    const feedback = document.getElementById("quizFeedback");
    feedback.classList.remove("hidden");

    if (chosen === q.correct) {
      quizScore += 1;
      feedback.textContent = `✅ Chính xác! ${q.explain}`;
    } else {
      btn.classList.add("wrong");
      feedback.textContent = `❌ Chưa đúng. Đáp án: ${q.explain}`;
    }

    document.getElementById("quizScoreText").textContent = `Điểm: ${quizScore}`;
    document.getElementById("quizNext").classList.remove("hidden");
  }

  function finishQuiz() {
    const total = quizQuestions.length;
    const earned = quizScore * 10;
    if (earned > 0) addXP(earned);

    document.getElementById("quizActive").classList.add("hidden");
    document.getElementById("quizResult").classList.remove("hidden");

    const ratio = quizScore / total;
    document.getElementById("resultEmoji").textContent = ratio >= 0.75 ? "🎉" : ratio >= 0.5 ? "👍" : "💪";
    document.getElementById("resultTitle").textContent =
      ratio >= 0.75 ? "Xuất sắc lắm!" : ratio >= 0.5 ? "Làm tốt rồi!" : "Cố gắng thêm nhé!";
    document.getElementById("resultSummary").textContent =
      `Bạn trả lời đúng ${quizScore}/${total} câu và nhận được +${earned} XP.`;
  }

  // Event bindings
  function bindEvents() {
    // Sidebar nav
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Quick goto buttons
    document.addEventListener("click", (e) => {
      const gotoEl = e.target.closest("[data-goto]");
      if (gotoEl) switchView(gotoEl.dataset.goto);

      const speakEl = e.target.closest("[data-speak]");
      if (speakEl) {
        e.stopPropagation();
        speak(speakEl.dataset.speak);
      }
    });

    // Mobile menu
    document.getElementById("menuToggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    // Speech source
    document.querySelectorAll(".voice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".voice-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const src = btn.dataset.vsrc;
        window.ThaiSpeech.setSource(src);
        const statusEl = document.getElementById("voiceStatus");
        if (statusEl) {
          statusEl.textContent =
            src === "online"
              ? "Đang dùng giọng Thái Online"
              : window.ThaiSpeech.hasSystemThaiVoice()
              ? "Máy có sẵn giọng Thái (th-TH)"
              : "Máy chưa cài giọng Thái — nên dùng Online";
        }
        speak("สวัสดี");
      });
    });

    // Speech speed
    document.querySelectorAll(".speed-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".speed-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        window.ThaiSpeech.setRate(btn.dataset.rate);
      });
    });

    // Theme toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
      state.dark = !state.dark;
      saveState();
      applyTheme();
    });

    // Alphabet subtabs
    document.querySelectorAll(".subtab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".subtab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".subview").forEach((v) => v.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById(`subview-${tab.dataset.subtab}`).classList.add("active");
      });
    });

    // Consonant filter
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        currentConsonantClass = pill.dataset.class;
        renderConsonants();
      });
    });

    // Topic pills
    document.getElementById("topicPills").addEventListener("click", (e) => {
      const pill = e.target.closest(".topic-pill");
      if (!pill) return;
      currentTopic = pill.dataset.topic;
      fcIndex = 0;
      renderTopicPills();
      renderVocabList();
      renderFlashcard();
    });

    // Vocab mode switch
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentVMode = btn.dataset.vmode;
        document.getElementById("vocabListMode").classList.toggle("hidden", currentVMode !== "list");
        document.getElementById("vocabFlashcardMode").classList.toggle("hidden", currentVMode !== "flashcard");
        if (currentVMode === "flashcard") renderFlashcard();
      });
    });

    // Mastered toggle in list
    document.getElementById("vocabGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-master]");
      if (btn) toggleMastered(btn.dataset.master);
    });

    // Flashcard interactions
    const fc = document.getElementById("flashcard");
    fc.addEventListener("click", (e) => {
      if (e.target.closest("#fcSpeakBtn")) return;
      fc.classList.toggle("flipped");
    });
    fc.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        fc.classList.toggle("flipped");
      }
    });

    document.getElementById("fcSpeakBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      speak(document.getElementById("fcThai").textContent);
    });
    document.getElementById("fcPrev").addEventListener("click", () => {
      fcIndex -= 1;
      renderFlashcard();
    });
    document.getElementById("fcNext").addEventListener("click", () => {
      fcIndex += 1;
      renderFlashcard();
    });
    document.getElementById("fcMaster").addEventListener("click", (e) => {
      const id = e.currentTarget.dataset.id;
      if (id) toggleMastered(id);
    });

    // Phrase categories
    document.getElementById("phraseCategories").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pcat]");
      if (!btn) return;
      currentPhraseCat = btn.dataset.pcat;
      renderPhrases();
    });

    // Quiz
    document.querySelectorAll(".quiz-mode-card").forEach((card) => {
      card.addEventListener("click", () => startQuiz(card.dataset.qtype));
    });

    document.getElementById("quizOptions").addEventListener("click", (e) => {
      const opt = e.target.closest(".quiz-option");
      if (opt && !opt.disabled) handleQuizAnswer(opt);
    });

    document.getElementById("quizNext").addEventListener("click", () => {
      quizIndex += 1;
      if (quizIndex >= quizQuestions.length) {
        finishQuiz();
      } else {
        renderQuizQuestion();
      }
    });

    document.getElementById("quizQuit").addEventListener("click", () => {
      document.getElementById("quizActive").classList.add("hidden");
      document.getElementById("quizSetup").classList.remove("hidden");
    });

    document.getElementById("quizRetry").addEventListener("click", () => startQuiz(quizType));
    document.getElementById("quizBack").addEventListener("click", () => {
      document.getElementById("quizResult").classList.add("hidden");
      document.getElementById("quizSetup").classList.remove("hidden");
    });
  }

  // Idol Photocard Gallery
  function renderIdolGallery() {
    const el = document.getElementById("idolGallery");
    if (!el || !window.ThaiVisuals || !window.ThaiVisuals.IDOL_GALLERY) return;
    el.innerHTML = window.ThaiVisuals.IDOL_GALLERY.map(
      (item) => `
      <article class="photocard" data-speak="${item.thai}" title="Bấm để nghe phát âm">
        <img src="${item.src}" alt="${item.thai}" loading="lazy" />
        <div class="photocard-cap">
          <div class="photocard-thai">${item.thai}</div>
          <div class="photocard-phonetic">${item.phonetic}</div>
        </div>
      </article>
    `
    ).join("");
  }

  // Init
  applyTheme();
  renderStats();
  renderIdolGallery();
  renderConsonants();
  renderVowels();
  renderTones();
  renderTopicPills();
  renderVocabList();
  renderFlashcard();
  renderPhrases();
  bindEvents();
})();
