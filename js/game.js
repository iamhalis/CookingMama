/**
 * GameController - Quản lý State Machine (MENU -> QUIZ -> COOKING_ACTION -> RESULT),
 * tính điểm, combo, lưu Sổ tay món ăn & Sửa bộ câu hỏi vào localStorage.
 */
(() => {
  const COOKBOOK_KEY = "cooking_quiz_cookbook_v1";
  const CUSTOM_Q_KEY = "cooking_quiz_custom_questions_v1";
  const FIREBASE_QUESTIONS_URL = "https://cookinghaha-a7e1f-default-rtdb.asia-southeast1.firebasedatabase.app/questions.json";
  const DEFAULT_QUESTIONS = JSON.parse(JSON.stringify(window.QUESTIONS_DATA));

  // ==================== STATE ====================
  const state = {
    screen: "MENU", // MENU | QUIZ | COOKING_ACTION | RESULT
    currentDish: null,
    stepIndex: 0,
    score: 0,
    firstTryCount: 0,
    combo: 0,
    maxCombo: 0,
    stepHadWrong: false,
    questions: {}
  };

  // ==================== DOM REFS ====================
  const screens = {
    MENU: document.getElementById("screen-menu"),
    GAMEPLAY: document.getElementById("screen-gameplay"),
    RESULT: document.getElementById("screen-result")
  };

  const dom = {
    dishGrid: document.getElementById("dish-grid"),
    menuChefPreview: document.getElementById("menu-chef-preview"),
    cookbookBadgeCount: document.getElementById("cookbook-badge-count"),
    btnSoundMenu: document.getElementById("btn-sound-menu"),
    btnSoundGame: document.getElementById("btn-sound-game"),
    btnCookbook: document.getElementById("btn-cookbook"),
    btnEditQuestions: document.getElementById("btn-edit-questions"),
    btnBackMenu: document.getElementById("btn-back-menu"),

    hudDishEmoji: document.getElementById("hud-dish-emoji"),
    hudDishName: document.getElementById("hud-dish-name"),
    hudStepsTrack: document.getElementById("hud-steps-track"),
    hudStepLabel: document.getElementById("hud-step-label"),
    hudFirstTry: document.getElementById("hud-first-try"),
    hudScore: document.getElementById("hud-score"),
    hudComboChip: document.getElementById("hud-combo-chip"),
    hudCombo: document.getElementById("hud-combo"),

    stageGroupTag: document.getElementById("stage-group-tag"),
    actionInstruction: document.getElementById("action-instruction"),
    kitchenStage: document.getElementById("kitchen-stage"),
    actionFooter: document.getElementById("action-footer"),
    actionProgressFill: document.getElementById("action-progress-fill"),
    actionProgressText: document.getElementById("action-progress-text"),
    btnAutoAction: document.getElementById("btn-auto-action"),

    gameChefAvatar: document.getElementById("game-chef-avatar"),
    chefSpeechBubble: document.getElementById("chef-speech-bubble"),

    quizCard: document.getElementById("quiz-card"),
    quizCategoryBadge: document.getElementById("quiz-category-badge"),
    quizStepCounter: document.getElementById("quiz-step-counter"),
    quizQuestionText: document.getElementById("quiz-question-text"),
    quizOptions: document.getElementById("quiz-options"),
    quizFeedback: document.getElementById("quiz-feedback"),
    quizFeedbackTitle: document.getElementById("quiz-feedback-title"),
    quizFeedbackText: document.getElementById("quiz-feedback-text"),
    btnRetryQuiz: document.getElementById("btn-retry-quiz"),

    resultDishShowcase: document.getElementById("result-dish-showcase"),
    resultCloche: document.getElementById("result-cloche"),
    resultStarsRow: document.getElementById("result-stars-row"),
    resultMedalBadge: document.getElementById("result-medal-badge"),
    resultDishTitle: document.getElementById("result-dish-title"),
    resultChefAvatar: document.getElementById("result-chef-avatar"),
    resultChefQuote: document.getElementById("result-chef-quote"),
    resultScore: document.getElementById("result-score"),
    resultFirstTry: document.getElementById("result-first-try"),
    resultMaxCombo: document.getElementById("result-max-combo"),
    btnReplayDish: document.getElementById("btn-replay-dish"),
    btnChooseOther: document.getElementById("btn-choose-other"),

    modalCookbook: document.getElementById("modal-cookbook"),
    cookbookGrid: document.getElementById("cookbook-grid"),
    modalEditor: document.getElementById("modal-editor"),
    editorDishSelect: document.getElementById("editor-dish-select"),
    editorList: document.getElementById("editor-list"),
    btnEditorSave: document.getElementById("btn-editor-save"),
    btnEditorReset: document.getElementById("btn-editor-reset")
  };

  // ==================== STORAGE HELPERS ====================
  function loadCookbook() {
    try {
      return JSON.parse(localStorage.getItem(COOKBOOK_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveCookbookEntry(dishId, stars, score, firstTryCount) {
    const book = loadCookbook();
    const prev = book[dishId] || { stars: 0, bestScore: 0, bestFirstTry: 0, plays: 0 };
    book[dishId] = {
      stars: Math.max(prev.stars, stars),
      bestScore: Math.max(prev.bestScore, score),
      bestFirstTry: Math.max(prev.bestFirstTry, firstTryCount),
      plays: prev.plays + 1
    };
    localStorage.setItem(COOKBOOK_KEY, JSON.stringify(book));
  }

  function loadQuestions() {
    try {
      const saved = JSON.parse(localStorage.getItem(CUSTOM_Q_KEY) || "null");
      if (saved && typeof saved === "object") {
        return { ...JSON.parse(JSON.stringify(DEFAULT_QUESTIONS)), ...saved };
      }
    } catch {
      // ignore invalid JSON
    }
    return JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));
  }

  async function fetchQuestionsFromCloud() {
    try {
      const res = await fetch(FIREBASE_QUESTIONS_URL, { cache: "no-store" });
      if (!res.ok) return;
      const cloudData = await res.json();
      if (cloudData && typeof cloudData === "object") {
        const merged = { ...JSON.parse(JSON.stringify(DEFAULT_QUESTIONS)), ...cloudData };
        state.questions = merged;
        localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(merged));
        if (!dom.modalEditor.classList.contains("hidden") && dom.editorDishSelect.value) {
          renderEditorList(dom.editorDishSelect.value);
        }
      }
    } catch {
      // Offline or blocked: keep local/default questions silently
    }
  }

  async function saveCustomQuestions(allQuestions) {
    localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(allQuestions));
    state.questions = allQuestions;
    try {
      const res = await fetch(FIREBASE_QUESTIONS_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(allQuestions)
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err };
    }
  }

  // ==================== SOUND UI SYNC ====================
  function syncSoundUI() {
    const on = window.AudioEngine.isEnabled();
    if (dom.btnSoundMenu) {
      dom.btnSoundMenu.setAttribute("aria-pressed", String(on));
      dom.btnSoundMenu.querySelector(".sound-icon").textContent = on ? "🔊" : "🔇";
      dom.btnSoundMenu.querySelector(".sound-label").textContent = on ? "Âm thanh: Bật" : "Âm thanh: Tắt";
    }
    if (dom.btnSoundGame) {
      dom.btnSoundGame.textContent = on ? "🔊" : "🔇";
    }
  }

  // ==================== SCREEN SWITCHER ====================
  function showScreen(targetKey) {
    Object.values(screens).forEach((s) => s.classList.remove("screen--active"));
    screens[targetKey].classList.add("screen--active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== MENU RENDERING ====================
  function renderMenu() {
    state.screen = "MENU";
    window.Renderer.clearStageHandlers();
    dom.menuChefPreview.innerHTML = window.Renderer.renderChefSVG("cheer");

    const cookbook = loadCookbook();
    const unlockedCount = window.DISHES_DATA.filter((d) => cookbook[d.id]).length;
    dom.cookbookBadgeCount.textContent = `${unlockedCount}/${window.DISHES_DATA.length}`;

    dom.dishGrid.innerHTML = window.DISHES_DATA.map((dish) => {
      const saved = cookbook[dish.id];
      const starsStr = saved ? "★".repeat(saved.stars) + "☆".repeat(3 - saved.stars) : "";
      const statusHtml = saved
        ? `<span class="dish-status dish-status--done">Đã hoàn thành • ${starsStr}</span>`
        : `<span class="dish-status dish-status--new">Món mới</span>`;

      return `
        <article class="dish-card" role="listitem">
          <div class="dish-card-top">
            <span class="dish-difficulty">${dish.difficultyLabel}</span>
            ${statusHtml}
          </div>
          <div class="dish-art">
            ${window.Renderer.renderDishIllustrationSVG(dish.id)}
          </div>
          <h3 class="dish-title">${dish.emoji} ${dish.name}</h3>
          <p class="dish-desc">${dish.description}</p>
          <div class="dish-meta-row">
            <span>⏱️ ${dish.timeLabel}</span>
            <span>${saved ? `Kỷ lục: ${saved.bestScore}đ` : "10 câu hỏi"}</span>
          </div>
          <button class="btn-cartoon btn-cartoon--peach btn-start-dish" data-dish-id="${dish.id}" type="button">
            👩‍🍳 Bắt đầu nấu ngay
          </button>
        </article>
      `;
    }).join("");

    dom.dishGrid.querySelectorAll(".btn-start-dish").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.AudioEngine.playClick();
        startDish(btn.dataset.dishId);
      });
    });

    showScreen("MENU");
  }

  // ==================== GAMEPLAY FLOW ====================
  function startDish(dishId) {
    const dish = window.DISHES_DATA.find((d) => d.id === dishId);
    if (!dish) return;

    state.currentDish = dish;
    state.stepIndex = 0;
    state.score = 0;
    state.firstTryCount = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.stepHadWrong = false;

    dom.hudDishEmoji.textContent = dish.emoji;
    dom.hudDishName.textContent = dish.name;

    showScreen("GAMEPLAY");
    renderCurrentStep();
  }

  function updateHUD() {
    const step = state.currentDish.steps[state.stepIndex];
    const group = window.STAGE_GROUPS[step.groupIndex];

    dom.hudFirstTry.textContent = `${state.firstTryCount}/10`;
    dom.hudScore.textContent = String(state.score);
    dom.hudCombo.textContent = `x${state.combo}`;
    dom.hudComboChip.classList.toggle("combo-hot", state.combo >= 3);

    dom.hudStepLabel.textContent = `Bước ${state.stepIndex + 1}/10 • ${group.name}: ${step.title}`;

    dom.hudStepsTrack.innerHTML = state.currentDish.steps
      .map((s, idx) => {
        const g = window.STAGE_GROUPS[s.groupIndex];
        let cls = "step-node";
        if (idx < state.stepIndex) cls += " step-node--done";
        else if (idx === state.stepIndex) cls += " step-node--active";
        return `<span class="${cls}" title="Bước ${idx + 1}: ${s.title}">${idx < state.stepIndex ? "✓" : g.icon}</span>`;
      })
      .join("");
  }

  function setChef(mood, message) {
    dom.gameChefAvatar.innerHTML = window.Renderer.renderChefSVG(mood);
    dom.chefSpeechBubble.textContent = message;
  }

  function renderCurrentStep() {
    state.screen = "QUIZ";
    state.stepHadWrong = false;

    const dish = state.currentDish;
    const step = dish.steps[state.stepIndex];
    const group = window.STAGE_GROUPS[step.groupIndex];
    const qList = state.questions[dish.id] || DEFAULT_QUESTIONS[dish.id];
    const q = qList[state.stepIndex];

    updateHUD();

    dom.stageGroupTag.textContent = `Công đoạn ${step.groupIndex + 1}/5: ${group.icon} ${group.name}`;
    dom.actionInstruction.textContent = "🔒 Trả lời câu hỏi để mở khóa thao tác bếp!";
    dom.actionFooter.classList.add("hidden");
    dom.actionProgressFill.style.width = "0%";
    dom.actionProgressText.textContent = "0%";

    setChef("happy", `Bước ${state.stepIndex + 1}: "${step.title}". Cùng trả lời câu hỏi nhỏ nhé!`);

    // Render locked kitchen stage preview
    window.Renderer.renderKitchenStage(dom.kitchenStage, dish, step, false, {});

    // Render Quiz Card with slide animation
    dom.quizCard.style.animation = "none";
    void dom.quizCard.offsetWidth;
    dom.quizCard.style.animation = "";

    dom.quizCategoryBadge.textContent = q.category || group.name;
    dom.quizStepCounter.textContent = `Câu ${state.stepIndex + 1} / 10`;
    dom.quizQuestionText.textContent = q.question;

    dom.quizFeedback.classList.add("hidden");
    dom.quizFeedback.classList.remove("quiz-feedback--wrong", "quiz-feedback--correct");
    dom.btnRetryQuiz.classList.add("hidden");

    const letters = ["A", "B", "C", "D"];
    dom.quizOptions.innerHTML = q.options
      .map(
        (opt, idx) => `
        <button class="quiz-option-btn" data-opt-index="${idx}" type="button">
          <span class="option-letter">${letters[idx]}</span>
          <span>${opt}</span>
        </button>
      `
      )
      .join("");

    dom.quizOptions.querySelectorAll(".quiz-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleAnswer(Number(btn.dataset.optIndex), btn, q));
    });
  }

  function handleAnswer(selectedIdx, btnEl, questionObj) {
    if (state.screen !== "QUIZ") return;

    const isCorrect = selectedIdx === questionObj.correctIndex;
    if (isCorrect) {
      window.AudioEngine.playCorrect();
      btnEl.classList.add("quiz-option-btn--correct");

      // Disable all options
      dom.quizOptions.querySelectorAll(".quiz-option-btn").forEach((b) => {
        b.disabled = true;
      });

      const rect = btnEl.getBoundingClientRect();
      window.Renderer.burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);

      // Score calculation
      let gained = 0;
      let bonusText = "";
      if (!state.stepHadWrong) {
        gained = 100;
        state.firstTryCount++;
        state.combo++;
        state.maxCombo = Math.max(state.maxCombo, state.combo);
        if (state.combo >= 3) {
          gained += 20;
          bonusText = ` (gồm +20đ Combo 🔥 x${state.combo}!)`;
        }
      } else {
        gained = 50;
      }
      state.score += gained;
      updateHUD();

      dom.quizFeedback.classList.remove("hidden", "quiz-feedback--wrong");
      dom.quizFeedback.classList.add("quiz-feedback--correct");
      dom.btnRetryQuiz.classList.add("hidden");
      dom.quizFeedbackTitle.textContent = `🎉 Chính xác! +${gained} điểm${bonusText}`;
      dom.quizFeedbackText.textContent = `${questionObj.explanation} 👉 Thực hiện thao tác trên bàn bếp ngay nào!`;

      setChef("cheer", "Tuyệt vời! Giờ mình cùng bắt tay vào thực hành bước này nhé!");
      unlockCookingAction();
    } else {
      window.AudioEngine.playWrong();
      state.stepHadWrong = true;
      state.combo = 0;
      updateHUD();

      btnEl.classList.remove("quiz-option-btn--wrong");
      void btnEl.offsetWidth;
      btnEl.classList.add("quiz-option-btn--wrong");
      btnEl.disabled = true;

      dom.quizFeedback.classList.remove("hidden", "quiz-feedback--correct");
      dom.quizFeedback.classList.add("quiz-feedback--wrong");
      dom.quizFeedbackTitle.textContent = "💡 Ôi chưa đúng rồi, mình thử lại nhé!";
      dom.quizFeedbackText.textContent = questionObj.explanation;
      dom.btnRetryQuiz.classList.remove("hidden");

      setChef("encourage", "Không sao đâu! Đọc gợi ý nhỏ rồi chọn lại đáp án khác nhé!");
    }
  }

  dom.btnRetryQuiz.addEventListener("click", () => {
    window.AudioEngine.playClick();
    dom.quizFeedback.classList.add("hidden");
    dom.btnRetryQuiz.classList.add("hidden");
  });

  function unlockCookingAction() {
    state.screen = "COOKING_ACTION";
    const dish = state.currentDish;
    const step = dish.steps[state.stepIndex];

    dom.actionInstruction.textContent = `👉 ${step.actionPrompt}`;
    dom.actionFooter.classList.remove("hidden");
    dom.actionProgressFill.style.width = "0%";
    dom.actionProgressText.textContent = "Hãy thao tác trên bàn bếp!";

    window.Renderer.renderKitchenStage(dom.kitchenStage, dish, step, true, {
      onProgress(pct, label) {
        dom.actionProgressFill.style.width = `${pct}%`;
        dom.actionProgressText.textContent = label || `${pct}%`;
      },
      onHint(msg) {
        setChef("encourage", msg);
      },
      onComplete() {
        completeCookingAction();
      }
    });
  }

  function completeCookingAction() {
    if (state.screen !== "COOKING_ACTION") return;
    state.screen = "TRANSITION";
    window.Renderer.clearStageHandlers();

    // Mini-action bonus: +20 points
    state.score += 20;
    updateHUD();

    dom.actionProgressFill.style.width = "100%";
    dom.actionProgressText.textContent = "✨ Hoàn thành thao tác (+20đ)!";
    window.AudioEngine.playSparkle();

    const center = window.Renderer.getStageClientCenter(dom.kitchenStage);
    window.Renderer.burstSparkle(center.x, center.y, 16);
    setChef("cheer", "Đẹp mắt quá! Tiếp tục bước tiếp theo thôi nào!");

    setTimeout(() => {
      if (state.stepIndex < state.currentDish.steps.length - 1) {
        state.stepIndex++;
        renderCurrentStep();
      } else {
        showResultScreen();
      }
    }, 680);
  }

  dom.btnAutoAction.addEventListener("click", () => {
    if (state.screen === "COOKING_ACTION") {
      window.AudioEngine.playClick();
      completeCookingAction();
    }
  });

  // ==================== COMPLETION SCREEN ====================
  function showResultScreen() {
    state.screen = "RESULT";
    window.Renderer.clearStageHandlers();
    const dish = state.currentDish;

    // Benchmark max base = 10 * 100 + 10 * 20 = 1200 (combo adds bonus on top)
    const pct = Math.min(100, Math.round((state.score / 1200) * 100));
    let stars = 1;
    let medal = "🥉 Huy chương Đồng • Đầu bếp Tập Sự";
    let quote = "\"Hoan hô! Bạn đã hoàn thành món ăn rồi! Thử nấu lại để săn 3 sao vàng nhé!\"";
    let replayText = "🔄 Nấu lại để đạt 3 sao";

    if (pct >= 85 && state.firstTryCount >= 8) {
      stars = 3;
      medal = "🥇 Huy chương Vàng • Đầu bếp Siêu Hạng";
      quote = "\"Xuất sắc luôn! Hương thơm bay khắp căn bếp, bạn đúng chuẩn Siêu Đầu Bếp Nhí!\"";
      replayText = "🔄 Nấu lại món này";
    } else if (pct >= 60) {
      stars = 2;
      medal = "🥈 Huy chương Bạc • Đầu bếp Khéo Léo";
      quote = "\"Khéo tay lắm đó! Chỉ thêm một chút nữa thôi là đạt Huy chương Vàng rồi!\"";
    }

    saveCookbookEntry(dish.id, stars, state.score, state.firstTryCount);

    dom.resultDishShowcase.innerHTML = window.Renderer.renderDishIllustrationSVG(dish.id);
    dom.resultCloche.innerHTML = window.Renderer.renderClocheSVG();
    dom.resultCloche.classList.remove("result-cloche--open");

    dom.resultMedalBadge.textContent = medal;
    dom.resultDishTitle.textContent = `${dish.emoji} ${dish.name} Hoàn Thành!`;
    dom.resultChefAvatar.innerHTML = window.Renderer.renderChefSVG("proud");
    dom.resultChefQuote.textContent = quote;
    dom.resultScore.textContent = String(state.score);
    dom.resultFirstTry.textContent = `${state.firstTryCount}/10 (${state.firstTryCount * 10}%)`;
    dom.resultMaxCombo.textContent = `🔥 ${state.maxCombo}`;
    dom.btnReplayDish.textContent = replayText;

    // Reset stars before flying animation
    const starEls = dom.resultStarsRow.querySelectorAll(".result-star");
    starEls.forEach((s) => s.classList.remove("result-star--earned"));

    showScreen("RESULT");

    // Cloche reveal + confetti + stars fly in
    setTimeout(() => {
      dom.resultCloche.classList.add("result-cloche--open");
      window.AudioEngine.playVictory();
      const c = window.Renderer.getStageClientCenter(dom.resultDishShowcase);
      window.Renderer.burstConfetti(c.x, c.y, 48);
      window.Renderer.emitSteam(c.x, c.y - 10);
      window.Renderer.emitSteam(c.x - 16, c.y - 16);

      for (let i = 0; i < stars; i++) {
        setTimeout(() => {
          starEls[i].classList.add("result-star--earned");
          window.AudioEngine.playSparkle();
        }, 320 + i * 260);
      }
    }, 350);
  }

  // ==================== COOKBOOK MODAL ====================
  function openCookbook() {
    window.AudioEngine.playClick();
    const book = loadCookbook();
    dom.cookbookGrid.innerHTML = window.DISHES_DATA.map((dish) => {
      const entry = book[dish.id];
      const unlocked = Boolean(entry);
      const stars = unlocked ? "★".repeat(entry.stars) + "☆".repeat(3 - entry.stars) : "☆☆☆";
      return `
        <div class="cookbook-item ${unlocked ? "" : "cookbook-item--locked"}">
          <div class="cookbook-thumb">
            ${window.Renderer.renderDishIllustrationSVG(dish.id)}
          </div>
          <strong>${dish.emoji} ${dish.name}</strong>
          <div style="color:#E69D00;font-size:1.25rem;letter-spacing:2px;">${stars}</div>
          <small style="color:var(--text-muted);font-weight:700;">
            ${unlocked ? `Điểm cao nhất: ${entry.bestScore} • Đúng lần đầu: ${entry.bestFirstTry}/10` : "Chưa mở khóa — Hãy nấu món này!"}
          </small>
        </div>
      `;
    }).join("");
    dom.modalCookbook.classList.remove("hidden");
  }

  // ==================== QUESTION EDITOR MODAL ====================
  function renderEditorList(dishId) {
    const qList = state.questions[dishId] || DEFAULT_QUESTIONS[dishId];
    dom.editorList.innerHTML = qList
      .map(
        (q, i) => `
        <div class="editor-q-card" data-q-index="${i}">
          <label>Câu ${i + 1} (${q.category})</label>
          <input type="text" class="ed-question" value="${escapeHtml(q.question)}" />
          <div class="editor-options-grid">
            ${q.options
              .map(
                (opt, oi) => `
              <div>
                <label>Đáp án ${["A", "B", "C", "D"][oi]}</label>
                <input type="text" class="ed-opt" data-oi="${oi}" value="${escapeHtml(opt)}" />
              </div>
            `
              )
              .join("")}
          </div>
          <div class="editor-options-grid">
            <div>
              <label>Đáp án đúng</label>
              <select class="ed-correct">
                ${[0, 1, 2, 3]
                  .map((oi) => `<option value="${oi}" ${q.correctIndex === oi ? "selected" : ""}>Đáp án ${["A", "B", "C", "D"][oi]}</option>`)
                  .join("")}
              </select>
            </div>
            <div>
              <label>Giải thích ngắn khi sai</label>
              <input type="text" class="ed-explain" value="${escapeHtml(q.explanation)}" />
            </div>
          </div>
        </div>
      `
      )
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function openEditor() {
    window.AudioEngine.playClick();
    dom.editorDishSelect.innerHTML = window.DISHES_DATA.map(
      (d) => `<option value="${d.id}">${d.emoji} ${d.name}</option>`
    ).join("");
    renderEditorList(dom.editorDishSelect.value);
    dom.modalEditor.classList.remove("hidden");
    fetchQuestionsFromCloud();
  }

  dom.editorDishSelect.addEventListener("change", () => {
    renderEditorList(dom.editorDishSelect.value);
  });

  dom.btnEditorSave.addEventListener("click", async () => {
    const dishId = dom.editorDishSelect.value;
    const baseList = state.questions[dishId] || DEFAULT_QUESTIONS[dishId];
    const updated = [];
    dom.editorList.querySelectorAll(".editor-q-card").forEach((card, idx) => {
      const qText = card.querySelector(".ed-question").value.trim() || baseList[idx].question;
      const opts = Array.from(card.querySelectorAll(".ed-opt")).map(
        (inp, oi) => inp.value.trim() || baseList[idx].options[oi]
      );
      const correctIndex = Number(card.querySelector(".ed-correct").value);
      const explanation = card.querySelector(".ed-explain").value.trim() || baseList[idx].explanation;
      updated.push({
        category: baseList[idx].category,
        question: qText,
        options: opts,
        correctIndex,
        explanation
      });
    });

    const originalLabel = dom.btnEditorSave.textContent;
    dom.btnEditorSave.disabled = true;
    dom.btnEditorSave.textContent = "⏳ Đang đồng bộ...";

    const nextAll = { ...state.questions, [dishId]: updated };
    const result = await saveCustomQuestions(nextAll);

    dom.btnEditorSave.disabled = false;
    dom.btnEditorSave.textContent = originalLabel;

    if (result.ok) {
      window.AudioEngine.playCorrect();
      dom.modalEditor.classList.add("hidden");
      alert("✅ Đã lưu và đồng bộ bộ câu hỏi cho tất cả mọi người!");
    } else {
      window.AudioEngine.playWrong?.();
      alert("⚠️ Đã lưu tạm trên máy này, nhưng chưa đồng bộ được lên Firebase (kiểm tra mạng hoặc Quy tắc trên Firebase).");
    }
  });

  dom.btnEditorReset.addEventListener("click", async () => {
    const dishId = dom.editorDishSelect.value;
    const nextAll = {
      ...state.questions,
      [dishId]: JSON.parse(JSON.stringify(DEFAULT_QUESTIONS[dishId]))
    };
    const originalLabel = dom.btnEditorReset.textContent;
    dom.btnEditorReset.disabled = true;
    dom.btnEditorReset.textContent = "⏳ Đang khôi phục...";

    const result = await saveCustomQuestions(nextAll);
    renderEditorList(dishId);

    dom.btnEditorReset.disabled = false;
    dom.btnEditorReset.textContent = originalLabel;
    window.AudioEngine.playClick();

    if (!result.ok) {
      alert("⚠️ Đã khôi phục tạm trên máy này, nhưng chưa đồng bộ được lên Firebase.");
    }
  });

  // ==================== GLOBAL LISTENERS ====================
  [dom.btnSoundMenu, dom.btnSoundGame].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener("click", () => {
      window.AudioEngine.toggle();
      syncSoundUI();
      if (window.AudioEngine.isEnabled()) window.AudioEngine.playClick();
    });
  });

  dom.btnBackMenu.addEventListener("click", () => {
    window.AudioEngine.playClick();
    renderMenu();
  });

  dom.btnCookbook.addEventListener("click", openCookbook);
  dom.btnEditQuestions.addEventListener("click", openEditor);

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.AudioEngine.playClick();
      document.getElementById(btn.dataset.closeModal).classList.add("hidden");
    });
  });

  dom.btnReplayDish.addEventListener("click", () => {
    window.AudioEngine.playClick();
    if (state.currentDish) startDish(state.currentDish.id);
  });

  dom.btnChooseOther.addEventListener("click", () => {
    window.AudioEngine.playClick();
    renderMenu();
  });

  // ==================== BOOT ====================
  state.questions = loadQuestions();
  syncSoundUI();
  renderMenu();
  fetchQuestionsFromCloud();
})();
