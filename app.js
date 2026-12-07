(function () {
  "use strict";

  const DATA = window.HSK3_DATA;
  const LEGACY_KEYS = ["hsk3_v2_review_state_v1", "hsk3_v2_modular_review_v1"];

  const MODULE_ORDER = [
    ...DATA.sections.map((s) => s.id),
    "cheatsheet"
  ];

  // Fresh session on every page load — no localStorage persistence
  const state = {
    activeModule: DATA.sections[0].id,
    answers: {},           // mcq/image/tf: string, order: number[] (indices into q.words), hanzi-input: string
    revealedQuestions: {},
    checkedSections: {},
    fontScale: 1
  };

  const audioInstances = new Map();

  function clearLegacyStorage() {
    try {
      LEGACY_KEYS.forEach((k) => localStorage.removeItem(k));
    } catch (_) {
      // Ignore storage errors
    }
  }

  // ---------- Helpers ----------
  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function pauseAllAudio(exceptId) {
    audioInstances.forEach((audio, id) => {
      if (id !== exceptId && !audio.paused) {
        audio.pause();
      }
    });
  }

  function getSectionQuestions(sectionId) {
    return DATA.questions.filter((q) => q.section === sectionId);
  }

  function hasAnswer(q) {
    const val = state.answers[q.id];
    if (q.type === "order") return Array.isArray(val) && val.length > 0;
    if (q.type === "hanzi-input") return typeof val === "string" && val.trim().length > 0;
    return Boolean(val);
  }

  function isAnswerCorrect(q) {
    const val = state.answers[q.id];
    if (q.type === "order") {
      if (!Array.isArray(val) || val.length !== q.words.length) return false;
      const built = val.map((idx) => q.words[idx]).join("");
      return built === q.answer;
    }
    if (q.type === "hanzi-input") {
      return typeof val === "string" && val.trim() === q.answer;
    }
    return val === q.answer;
  }

  function isSectionAllRevealed(sectionId) {
    const qs = getSectionQuestions(sectionId);
    return qs.length > 0 && qs.every((q) => Boolean(state.revealedQuestions[q.id]));
  }

  function updateStickyOffset() {
    const topbar = document.getElementById("topbar");
    if (topbar) {
      document.documentElement.style.setProperty("--sticky-top", `${topbar.offsetHeight + 8}px`);
    }
  }

  // ---------- Topbar & Module Tabs ----------
  function renderModuleTabs() {
    const container = document.getElementById("moduleTabs");
    const items = DATA.sections.map((sec) => {
      const qs = getSectionQuestions(sec.id);
      const answeredCount = qs.filter((q) => hasAnswer(q)).length;
      const isChecked = Boolean(state.checkedSections[sec.id]);
      const correctCount = qs.filter((q) => isAnswerCorrect(q)).length;
      const badgeText = isChecked ? `✓ ${correctCount}/${qs.length}` : `${answeredCount}/${qs.length}`;
      const activeCls = state.activeModule === sec.id ? " active" : "";
      const checkedCls = isChecked ? " part-checked" : "";
      return `
        <button type="button" class="module-tab${activeCls}${checkedCls}" data-module="${sec.id}" role="tab" aria-selected="${state.activeModule === sec.id}">
          <span>${sec.tabLabel}</span>
          <span class="tab-count">${badgeText}</span>
        </button>
      `;
    });

    const isCheatActive = state.activeModule === "cheatsheet";
    items.push(`
      <button type="button" class="module-tab${isCheatActive ? " active" : ""}" data-module="cheatsheet" role="tab" aria-selected="${isCheatActive}">
        <span>复习总结</span>
      </button>
    `);

    container.innerHTML = items.join("");

    container.querySelectorAll(".module-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchModule(btn.dataset.module);
      });
    });

    const totalAnswered = DATA.questions.filter((q) => hasAnswer(q)).length;
    document.getElementById("progressBadge").innerHTML = `已答：<strong>${totalAnswered}</strong> / ${DATA.questions.length}`;

    const teacherBtn = document.getElementById("btnTeacherMode");
    if (state.activeModule === "cheatsheet") {
      teacherBtn.classList.add("hidden");
    } else {
      teacherBtn.classList.remove("hidden");
      const allOpen = isSectionAllRevealed(state.activeModule);
      teacherBtn.classList.toggle("active", allOpen);
      teacherBtn.setAttribute("aria-pressed", String(allOpen));
      teacherBtn.textContent = allOpen ? "隐藏本部分答案" : "查看本部分答案";
    }
  }

  function switchModule(moduleId) {
    pauseAllAudio(null);
    state.activeModule = moduleId;
    renderActiveModule();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Audio Player ----------
  function createAudioPlayerElement(q) {
    const wrap = document.createElement("div");
    wrap.className = "audio-player";

    wrap.innerHTML = `
      <button type="button" class="audio-play-btn" aria-label="播放第 ${q.id} 题录音">▶</button>
      <button type="button" class="audio-rewind-btn" title="后退 3 秒">-3s</button>
      <div class="audio-track-wrap">
        <input type="range" class="audio-range" min="0" max="100" step="0.1" value="0" aria-label="第 ${q.id} 题录音进度条" />
        <div class="audio-time">
          <span class="time-cur">0:00</span>
          <span class="time-dur">--:--</span>
        </div>
      </div>
    `;

    const audio = new Audio();
    audio.preload = "metadata";
    audio.src = q.audio;

    const playBtn = wrap.querySelector(".audio-play-btn");
    const rewindBtn = wrap.querySelector(".audio-rewind-btn");
    const range = wrap.querySelector(".audio-range");
    const curEl = wrap.querySelector(".time-cur");
    const durEl = wrap.querySelector(".time-dur");

    audio.addEventListener("loadedmetadata", () => {
      durEl.textContent = formatTime(audio.duration);
    });

    audio.addEventListener("timeupdate", () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        range.value = String((audio.currentTime / audio.duration) * 100);
        curEl.textContent = formatTime(audio.currentTime);
      }
    });

    audio.addEventListener("play", () => {
      playBtn.textContent = "❚❚";
      playBtn.classList.add("playing");
    });

    audio.addEventListener("pause", () => {
      playBtn.textContent = "▶";
      playBtn.classList.remove("playing");
    });

    audio.addEventListener("ended", () => {
      playBtn.textContent = "▶";
      playBtn.classList.remove("playing");
      range.value = "0";
      curEl.textContent = "0:00";
    });

    playBtn.addEventListener("click", () => {
      if (audio.paused) {
        pauseAllAudio(q.id);
        audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    });

    rewindBtn.addEventListener("click", () => {
      audio.currentTime = Math.max(0, audio.currentTime - 3);
      if (audio.paused) {
        pauseAllAudio(q.id);
        audio.play().catch(() => {});
      }
    });

    range.addEventListener("input", () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = (Number(range.value) / 100) * audio.duration;
      }
    });

    audioInstances.set(q.id, audio);
    return wrap;
  }

  // ---------- Sticky Part I Image Reference Strip ----------
  function createStickyPart1Gallery() {
    const wrap = document.createElement("div");
    wrap.className = "image-gallery-sticky";
    wrap.innerHTML = `
      <div class="gallery-head">
        <p class="gallery-hint"><strong>图片 A–E</strong>（滚动时固定显示 · 点击图片可放大）</p>
      </div>
      <div class="gallery-grid">
        ${DATA.part1Images
          .map(
            (img) => `
          <div class="gallery-card" data-lightbox-src="${img.src}" data-lightbox-cap="图片 ${img.id}">
            <span class="gallery-letter">${img.id}</span>
            <img src="${img.src}" alt="${img.alt}" />
          </div>
        `
          )
          .join("")}
      </div>
    `;

    wrap.querySelectorAll(".gallery-card").forEach((card) => {
      card.addEventListener("click", () => {
        openLightbox(card.dataset.lightboxSrc, card.dataset.lightboxCap);
      });
    });

    return wrap;
  }

  // ---------- Writing Controls Builders ----------
  function createOrderQuestionBody(q) {
    const wrap = document.createElement("div");
    wrap.className = "order-wrap";

    const trayWrap = document.createElement("div");
    trayWrap.className = "order-tray-wrap";
    trayWrap.id = `order-tray-wrap-${q.id}`;

    const tray = document.createElement("div");
    tray.className = "order-tray";
    tray.id = `order-tray-${q.id}`;

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "order-clear-btn";
    clearBtn.textContent = "清空";
    clearBtn.addEventListener("click", () => {
      state.answers[q.id] = [];
      syncActiveModuleUI();
    });

    trayWrap.appendChild(tray);
    trayWrap.appendChild(clearBtn);

    const bank = document.createElement("div");
    bank.className = "order-bank";
    bank.id = `order-bank-${q.id}`;

    q.words.forEach((word, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "word-chip";
      chip.dataset.idx = String(idx);
      chip.textContent = word;
      chip.addEventListener("click", () => {
        const current = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : [];
        if (current.includes(idx)) return;
        current.push(idx);
        state.answers[q.id] = current;
        syncActiveModuleUI();
      });
      bank.appendChild(chip);
    });

    wrap.appendChild(trayWrap);
    wrap.appendChild(bank);
    return wrap;
  }

  function createHanziInputBody(q) {
    const line = document.createElement("div");
    line.className = "hanzi-line";

    const beforeSpan = document.createElement("span");
    beforeSpan.textContent = q.before;

    const slot = document.createElement("span");
    slot.className = "hanzi-slot";

    const hintSpan = document.createElement("span");
    hintSpan.className = "hanzi-hint";
    hintSpan.textContent = q.hint;

    const input = document.createElement("input");
    input.type = "text";
    input.className = "hanzi-input";
    input.id = `hanzi-input-${q.id}`;
    input.maxLength = 2;
    input.autocomplete = "off";
    input.spellcheck = false;
    input.setAttribute("aria-label", `第 ${q.id} 题汉字输入框`);
    input.value = typeof state.answers[q.id] === "string" ? state.answers[q.id] : "";

    input.addEventListener("input", () => {
      state.answers[q.id] = input.value;
      syncActiveModuleUI();
    });

    slot.appendChild(hintSpan);
    slot.appendChild(input);

    const afterSpan = document.createElement("span");
    afterSpan.textContent = q.after;

    line.appendChild(beforeSpan);
    line.appendChild(slot);
    line.appendChild(afterSpan);
    return line;
  }

  // ---------- Render Active Module ----------
  function renderActiveModule() {
    const stage = document.getElementById("moduleStage");
    const cheatView = document.getElementById("cheatsheetView");

    pauseAllAudio(null);
    audioInstances.clear();

    if (state.activeModule === "cheatsheet") {
      stage.classList.add("hidden");
      stage.innerHTML = "";
      cheatView.classList.remove("hidden");
      renderModuleTabs();
      updateStickyOffset();
      return;
    }

    cheatView.classList.add("hidden");
    stage.classList.remove("hidden");
    stage.innerHTML = "";

    const sec = DATA.sections.find((s) => s.id === state.activeModule);
    const qs = getSectionQuestions(sec.id);

    const headerCard = document.createElement("section");
    headerCard.className = "section-header-card";
    headerCard.innerHTML = `
      <div>
        <span class="section-badge">${sec.badge}</span>
        <h1>${sec.title}</h1>
        <p>${sec.description}</p>
      </div>
      <div class="section-score-pill hidden" id="sectionScorePill"></div>
    `;
    stage.appendChild(headerCard);

    if (sec.id === "listening-p1") {
      stage.appendChild(createStickyPart1Gallery());
    }

    let lastSubpart = null;
    qs.forEach((q) => {
      if ((sec.id === "vocab" || sec.id === "grammar" || sec.id === "writing") && q.subpart !== lastSubpart) {
        const div = document.createElement("div");
        div.className = "subpart-divider";
        div.textContent = q.subpart;
        stage.appendChild(div);
        lastSubpart = q.subpart;
      }

      const card = document.createElement("article");
      card.className = "question-card";
      card.id = `q-card-${q.id}`;

      const header = document.createElement("div");
      header.className = "q-header";
      header.innerHTML = `
        <div class="q-num-wrap">
          <span class="q-num">第 ${q.id} 题</span>
        </div>
        <div class="q-header-right">
          <span class="q-status-pill hidden" id="q-status-${q.id}"></span>
          <button type="button" class="q-check-btn" id="q-check-${q.id}" data-qid="${q.id}">
            查看解析
          </button>
        </div>
      `;
      card.appendChild(header);

      header.querySelector(".q-check-btn").addEventListener("click", () => {
        toggleRevealQuestion(q.id);
      });

      if (q.audio) {
        card.appendChild(createAudioPlayerElement(q));
      }

      if (q.passage) {
        const passageEl = document.createElement("div");
        passageEl.className = "q-passage";
        passageEl.textContent = q.passage;
        card.appendChild(passageEl);
      }

      if (q.type === "order") {
        const promptEl = document.createElement("div");
        promptEl.className = "q-prompt zh-prompt";
        promptEl.textContent = q.prompt;
        card.appendChild(promptEl);
        card.appendChild(createOrderQuestionBody(q));
      } else if (q.type === "hanzi-input") {
        card.appendChild(createHanziInputBody(q));
      } else {
        const promptEl = document.createElement("div");
        promptEl.className = "q-prompt zh-prompt";
        promptEl.textContent = q.prompt;
        card.appendChild(promptEl);

        const optGrid = document.createElement("div");
        let gridCls = "options-grid";
        if (q.type === "image-match") gridCls += " cols-5";
        else if (q.options.length === 3) gridCls += " cols-3";
        else if (q.options.some((o) => o.text.length > 10)) gridCls += " cols-1";
        optGrid.className = gridCls;

        q.options.forEach((opt) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "option-btn";
          btn.dataset.qid = q.id;
          btn.dataset.key = opt.key;
          btn.innerHTML = `
            <span class="option-key">${opt.key === "T" ? "√" : opt.key === "F" ? "×" : opt.key}</span>
            <span class="option-text">${opt.text}</span>
          `;
          btn.addEventListener("click", () => handleSelectOption(q.id, opt.key));
          optGrid.appendChild(btn);
        });
        card.appendChild(optGrid);
      }

      const explainBox = document.createElement("div");
      explainBox.className = "explain-box hidden";
      explainBox.id = `q-explain-${q.id}`;

      let answerDisplay = q.answer;
      if (q.type === "order") {
        answerDisplay = `${q.answer}${q.punctuation || ""}`;
      } else if (q.type === "hanzi-input") {
        answerDisplay = `${q.answer}（${q.fullSentence}）`;
      } else if (q.options) {
        const answerLabel = q.options.find((o) => o.key === q.answer);
        if (answerLabel) {
          answerDisplay =
            q.answer === "T"
              ? "√ 对"
              : q.answer === "F"
              ? "× 错"
              : `${q.answer}（${answerLabel.text}）`;
        }
      }

      let transcriptHTML = "";
      if (q.transcript && q.transcript.length) {
        transcriptHTML = `
          <div class="transcript-box">
            <div class="transcript-title">听力原文</div>
            <div class="transcript-zh">${q.transcript.map((line) => `<div>${line}</div>`).join("")}</div>
          </div>
        `;
      }

      explainBox.innerHTML = `
        <div class="explain-answer-line">✓ 正确答案：${answerDisplay}</div>
        ${transcriptHTML}
        <div class="explain-body">${q.explanation}</div>
      `;
      card.appendChild(explainBox);

      stage.appendChild(card);
    });

    const curIdx = MODULE_ORDER.indexOf(sec.id);
    const prevId = curIdx > 0 ? MODULE_ORDER[curIdx - 1] : null;
    const nextId = curIdx < MODULE_ORDER.length - 1 ? MODULE_ORDER[curIdx + 1] : null;

    const footerBar = document.createElement("div");
    footerBar.className = "module-footer-bar";
    footerBar.innerHTML = `
      <div class="module-footer-group">
        <button type="button" class="btn btn-ghost" id="btnResetSection">重做本部分</button>
        <button type="button" class="btn btn-jade" id="btnCheckSection">核对本部分答案</button>
      </div>
      <div class="module-footer-group">
        ${prevId ? `<button type="button" class="btn btn-ghost" id="btnPrevModule">← 上一部分</button>` : ""}
        ${nextId ? `<button type="button" class="btn btn-primary" id="btnNextModule">${nextId === "cheatsheet" ? "查看复习总结 →" : "下一部分 →"}</button>` : ""}
      </div>
    `;
    stage.appendChild(footerBar);

    footerBar.querySelector("#btnResetSection").addEventListener("click", () => resetSection(sec.id));
    footerBar.querySelector("#btnCheckSection").addEventListener("click", () => checkSection(sec.id));
    if (prevId) footerBar.querySelector("#btnPrevModule").addEventListener("click", () => switchModule(prevId));
    if (nextId) footerBar.querySelector("#btnNextModule").addEventListener("click", () => switchModule(nextId));

    syncActiveModuleUI();
    updateStickyOffset();
  }

  // ---------- Interactions & Sync ----------
  function handleSelectOption(qid, key) {
    state.answers[qid] = key;
    syncActiveModuleUI();
  }

  function toggleRevealQuestion(qid) {
    if (state.revealedQuestions[qid]) {
      delete state.revealedQuestions[qid];
    } else {
      state.revealedQuestions[qid] = true;
    }
    syncActiveModuleUI();
  }

  function checkSection(sectionId) {
    const qs = getSectionQuestions(sectionId);
    qs.forEach((q) => {
      state.revealedQuestions[q.id] = true;
    });
    state.checkedSections[sectionId] = true;
    syncActiveModuleUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleRevealWholeSection() {
    const sectionId = state.activeModule;
    if (sectionId === "cheatsheet") return;
    const qs = getSectionQuestions(sectionId);
    const allOpen = isSectionAllRevealed(sectionId);
    if (allOpen) {
      qs.forEach((q) => delete state.revealedQuestions[q.id]);
      delete state.checkedSections[sectionId];
    } else {
      qs.forEach((q) => {
        state.revealedQuestions[q.id] = true;
      });
      state.checkedSections[sectionId] = true;
    }
    syncActiveModuleUI();
  }

  function resetSection(sectionId) {
    const qs = getSectionQuestions(sectionId);
    qs.forEach((q) => {
      delete state.answers[q.id];
      delete state.revealedQuestions[q.id];
      if (q.type === "hanzi-input") {
        const inp = document.getElementById(`hanzi-input-${q.id}`);
        if (inp) inp.value = "";
      }
    });
    delete state.checkedSections[sectionId];
    pauseAllAudio(null);
    syncActiveModuleUI();
  }

  function syncActiveModuleUI() {
    renderModuleTabs();
    if (state.activeModule === "cheatsheet") return;

    const secId = state.activeModule;
    const qs = getSectionQuestions(secId);

    const scorePill = document.getElementById("sectionScorePill");
    if (scorePill) {
      if (state.checkedSections[secId]) {
        const correct = qs.filter((q) => isAnswerCorrect(q)).length;
        scorePill.innerHTML = `
          <div class="section-score-num">${correct} / ${qs.length} 正确</div>
          <div class="section-score-label">本部分成绩</div>
        `;
        scorePill.classList.remove("hidden");
      } else {
        scorePill.classList.add("hidden");
      }
    }

    qs.forEach((q) => {
      const card = document.getElementById(`q-card-${q.id}`);
      if (!card) return;
      const statusEl = document.getElementById(`q-status-${q.id}`);
      const checkBtn = document.getElementById(`q-check-${q.id}`);
      const explainEl = document.getElementById(`q-explain-${q.id}`);

      const answered = hasAnswer(q);
      const revealed = Boolean(state.revealedQuestions[q.id]);
      const isCorrect = isAnswerCorrect(q);

      card.classList.remove("state-correct", "state-wrong");

      if (revealed) {
        if (answered) {
          card.classList.add(isCorrect ? "state-correct" : "state-wrong");
          statusEl.className = `q-status-pill ${isCorrect ? "ok" : "err"}`;
          statusEl.textContent = isCorrect ? "✓ 正确" : "✕ 错误";
        } else {
          statusEl.className = "q-status-pill info";
          statusEl.textContent =
            q.type === "order"
              ? "已显示答案"
              : `答案：${q.answer === "T" ? "√ 对" : q.answer === "F" ? "× 错" : q.answer}`;
        }
        checkBtn.classList.add("active");
        checkBtn.textContent = "隐藏解析";
      } else {
        statusEl.className = "q-status-pill hidden";
        checkBtn.classList.remove("active");
        checkBtn.textContent = "查看解析";
      }

      if (q.type === "order") {
        const placed = Array.isArray(state.answers[q.id]) ? state.answers[q.id] : [];
        const trayWrap = document.getElementById(`order-tray-wrap-${q.id}`);
        const tray = document.getElementById(`order-tray-${q.id}`);
        const bank = document.getElementById(`order-bank-${q.id}`);

        trayWrap.classList.remove("tray-correct", "tray-wrong");
        if (revealed && answered) {
          trayWrap.classList.add(isCorrect ? "tray-correct" : "tray-wrong");
        }

        tray.innerHTML = "";
        if (placed.length === 0) {
          const ph = document.createElement("span");
          ph.className = "order-placeholder";
          ph.textContent = "请按顺序点击下方词语……";
          tray.appendChild(ph);
        } else {
          placed.forEach((wordIdx, pos) => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "word-chip placed";
            chip.textContent = q.words[wordIdx];
            chip.title = "点击移回词库";
            chip.addEventListener("click", () => {
              const next = placed.filter((_, i) => i !== pos);
              state.answers[q.id] = next;
              syncActiveModuleUI();
            });
            tray.appendChild(chip);
          });
          const punct = document.createElement("span");
          punct.className = "order-punct";
          punct.textContent = q.punctuation || "。";
          tray.appendChild(punct);
        }

        bank.querySelectorAll(".word-chip").forEach((btn) => {
          const idx = Number(btn.dataset.idx);
          const isUsed = placed.includes(idx);
          btn.classList.toggle("used", isUsed);
          btn.disabled = isUsed;
        });
      } else if (q.type === "hanzi-input") {
        const inp = document.getElementById(`hanzi-input-${q.id}`);
        if (inp) {
          inp.classList.remove("input-correct", "input-wrong");
          if (revealed && answered) {
            inp.classList.add(isCorrect ? "input-correct" : "input-wrong");
          }
        }
      } else {
        const userAns = state.answers[q.id];
        card.querySelectorAll(".option-btn").forEach((btn) => {
          const key = btn.dataset.key;
          btn.classList.remove("selected", "opt-correct", "opt-wrong");

          if (!revealed && userAns === key) {
            btn.classList.add("selected");
          } else if (revealed) {
            if (key === q.answer) btn.classList.add("opt-correct");
            if (userAns === key && key !== q.answer) btn.classList.add("opt-wrong");
          }
        });
      }

      explainEl.classList.toggle("hidden", !revealed);
    });
  }

  // ---------- Cheat Sheet ----------
  function renderCheatSheet() {
    const gPanel = document.getElementById("cheatGrammarPanel");
    gPanel.innerHTML = `
      <div class="cheat-grid">
        ${DATA.cheatSheet.grammar
          .map(
            (item) => `
          <div class="cheat-card">
            <h3>${item.title}</h3>
            <div class="cheat-formula">${item.formula}</div>
            <div class="cheat-example"><strong>Ví dụ:</strong> ${item.example}</div>
            ${item.meaning ? `<div class="cheat-meaning">${item.meaning}</div>` : ""}
            <div class="cheat-trap"><strong>Lưu ý bẫy:</strong> ${item.trap}</div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    const vPanel = document.getElementById("cheatVocabPanel");
    vPanel.innerHTML = `
      <div class="vocab-table-wrap">
        ${DATA.cheatSheet.vocabPairs
          .map(
            (item) => `
          <div class="vocab-pair-card">
            <div class="vocab-pair-head">
              <span class="vocab-pair-zh">${item.pair}</span>
            </div>
            <div class="vocab-pair-diff">${item.diff}</div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    document.querySelectorAll(".cheat-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;
        document.querySelectorAll(".cheat-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        gPanel.classList.toggle("hidden", target !== "grammar");
        vPanel.classList.toggle("hidden", target !== "vocab");
      });
    });
  }

  // ---------- Lightbox ----------
  function openLightbox(src, caption) {
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxCaption").textContent = caption;
    document.getElementById("lightbox").classList.remove("hidden");
  }

  function closeLightbox() {
    document.getElementById("lightbox").classList.add("hidden");
  }

  // ---------- Font Zoom ----------
  function adjustFont(delta) {
    state.fontScale = Math.min(1.3, Math.max(0.9, Number((state.fontScale + delta).toFixed(2))));
    document.documentElement.style.setProperty("--font-scale", String(state.fontScale));
    requestAnimationFrame(updateStickyOffset);
  }

  // ---------- Init ----------
  function bindEvents() {
    document.getElementById("btnTeacherMode").addEventListener("click", toggleRevealWholeSection);
    document.getElementById("btnFontUp").addEventListener("click", () => adjustFont(0.1));
    document.getElementById("btnFontDown").addEventListener("click", () => adjustFont(-0.1));

    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    window.addEventListener("resize", updateStickyOffset);
  }

  function init() {
    clearLegacyStorage();
    renderCheatSheet();
    bindEvents();
    renderActiveModule();
    updateStickyOffset();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
