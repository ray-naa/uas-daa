(function () {
  const STORAGE_KEY = "daa_study_state_v1";

  const defaultState = () => ({
    understoodModules: [],
    moduleQuizBest: {},
    bestExamPct: null,
    wrongQuestionIds: [],
    theme: "dark",
    streak: 0
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let currentView = { type: "home", moduleId: 1 };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Abaikan jika storage penuh/diblokir
    }
    updateSidebarStats();
  }

  // =========================================================
  // KaTeX Renderer
  // =========================================================
  function renderMath(rootEl) {
    if (!rootEl || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(rootEl, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    } catch {
      // Aman jika ada karakter khusus
    }
  }

  // =========================================================
  // Confetti & Toast Celebrations
  // =========================================================
  function launchConfetti(intensity = 90) {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#6366f1", "#10b981", "#f59e0b", "#ec4899", "#38bdf8"];
    const particles = Array.from({ length: intensity }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height * 0.4,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 5,
      vy: 3 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.rot += p.vRot;
        if (p.y < canvas.height + 30) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (alive && frame < 190) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  function showToast(msg) {
    const box = document.getElementById("toast-container");
    if (!box) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.3s ease";
      setTimeout(() => el.remove(), 320);
    }, 3000);
  }

  function recordQuestionResult(qId, isCorrect) {
    if (isCorrect) {
      state.streak += 1;
      state.wrongQuestionIds = state.wrongQuestionIds.filter((id) => id !== qId);
      if (state.streak > 0 && state.streak % 3 === 0) {
        launchConfetti(60);
        showToast(`🔥 ${state.streak}x Benar Beruntun!`);
      }
    } else {
      state.streak = 0;
      if (!state.wrongQuestionIds.includes(qId)) {
        state.wrongQuestionIds.push(qId);
      }
    }
    saveState();
  }

  // =========================================================
  // Theme & Sidebar Navigation
  // =========================================================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const icon = document.getElementById("theme-icon");
    const label = document.getElementById("theme-label");
    if (icon && label) {
      if (state.theme === "dark") {
        icon.textContent = "☀️";
        label.textContent = "Terang";
      } else {
        icon.textContent = "🌙";
        label.textContent = "Gelap";
      }
    }
  }

  function renderNavGroup(mods) {
    return mods
      .map((m) => {
        const isDone = state.understoodModules.includes(m.id);
        const isActive = currentView.type === "module" && currentView.moduleId === m.id;
        return `
          <button class="nav-item ${isActive ? "active" : ""}" data-module-id="${m.id}">
            <span class="nav-chip">0${m.id}</span>
            <span class="nav-text">${m.shortTitle}</span>
            ${isDone ? `<span class="nav-done-check" title="Sudah dipahami">✓</span>` : ""}
          </button>
        `;
      })
      .join("");
  }

  function updateSidebarStats() {
    const doneCount = state.understoodModules.length;
    const total = window.DAA_MODULES.length;
    const pct = Math.round((doneCount / total) * 100);

    const progText = document.getElementById("overall-progress-text");
    const progFill = document.getElementById("overall-progress-fill");

    if (progText) progText.textContent = `${doneCount}/${total} selesai`;
    if (progFill) progFill.style.width = `${pct}%`;

    const navList = document.getElementById("module-nav-list");
    if (navList) {
      const pascaMods = [4, 5, 6, 3].map((id) => window.DAA_MODULES.find((m) => m.id === id)).filter(Boolean);
      const praMods = [1, 2].map((id) => window.DAA_MODULES.find((m) => m.id === id)).filter(Boolean);

      navList.innerHTML = `
        <div class="nav-section-label">Prioritas (Pasca-UTS)</div>
        ${renderNavGroup(pascaMods)}
        <div class="nav-section-label">Pra-UTS (Kisi-Kisi)</div>
        ${renderNavGroup(praMods)}
      `;

      navList.querySelectorAll("[data-module-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          navigateTo("module", parseInt(btn.dataset.moduleId, 10));
          closeMobileSidebar();
        });
      });
    }

    document.getElementById("nav-home")?.classList.toggle("active", currentView.type === "home");
    document.getElementById("nav-hafalan")?.classList.toggle("active", currentView.type === "hafalan");
    document.getElementById("nav-mock-exam")?.classList.toggle("active", currentView.type === "mock-exam");
  }

  function navigateTo(type, moduleId = 1) {
    currentView = { type, moduleId };
    updateSidebarStats();
    const container = document.getElementById("view-container");
    if (!container) return;

    if (type === "home") {
      renderHome(container);
    } else if (type === "hafalan") {
      renderHafalan(container);
    } else if (type === "module") {
      renderModule(container, moduleId);
    } else if (type === "mock-exam") {
      renderMockExamSetup(container);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================
  // Home Dashboard (High Signal-to-Noise Ratio)
  // =========================================================
  function renderModuleCards(ids) {
    return ids
      .map((id) => window.DAA_MODULES.find((m) => m.id === id))
      .filter(Boolean)
      .map((m) => {
        const isDone = state.understoodModules.includes(m.id);
        const bestQ = state.moduleQuizBest[m.id];
        const tagCls = m.id === 6 ? "rose" : m.kisiGroup === "pasca" ? "emerald" : "sky";
        return `
          <div class="module-card" data-open-module="${m.id}">
            <div>
              <div class="module-card-top">
                <span class="tag ${tagCls}">${m.kisiTag}</span>
                <span class="muted-sm">${isDone ? "✓ Paham" : m.estTime}</span>
              </div>
              <h3>${m.title}</h3>
              <p>${m.summary}</p>
            </div>
            <div class="module-card-footer">
              <span>${bestQ !== undefined ? `Kuis: <strong>${bestQ}%</strong>` : "Belum kuis"}</span>
              <strong style="color:var(--primary-hover)">Buka →</strong>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderHome(container) {
    const wrongCount = state.wrongQuestionIds.length;

    container.innerHTML = String.raw`
      <div class="hero-card">
        <div class="eyebrow">Kisi-Kisi UAS • Pilgan 30/40 Soal</div>
        <h1>Fokus Materi &amp; Latihan UAS DAA</h1>
        <p style="margin:0;color:var(--text-soft)">
          Materi diringkas agar cepat dipahami, lengkap dengan Halaman Hafalan rumus dan 40 soal latihan dengan pembahasan instan.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" id="home-exam-btn">Latihan 40 Soal</button>
          <button class="btn btn-emerald" id="home-hafalan-btn">Buka Halaman Hafalan</button>
          ${wrongCount > 0 ? `<button class="btn btn-outline" id="home-review-wrong-btn">Review ${wrongCount} Soal Salah</button>` : ""}
        </div>
      </div>

      <div class="home-group-title">Prioritas Utama — Pasca-UTS</div>
      <div class="module-grid">
        ${renderModuleCards([6, 4, 5, 3])}
      </div>

      <div class="home-group-title">Pra-UTS — Sesuai Kisi-Kisi</div>
      <div class="module-grid">
        ${renderModuleCards([1, 2])}
      </div>
    `;

    container.querySelector("#home-exam-btn")?.addEventListener("click", () => {
      currentView = { type: "mock-exam", moduleId: 1 };
      updateSidebarStats();
      runExamSession(container, window.DAA_MOCK_EXAM, "practice", "Latihan UAS 40 Soal");
    });
    container.querySelector("#home-hafalan-btn")?.addEventListener("click", () => navigateTo("hafalan"));
    container.querySelector("#home-review-wrong-btn")?.addEventListener("click", () => startWrongReview(container));
    container.querySelectorAll("[data-open-module]").forEach((card) => {
      card.addEventListener("click", () => navigateTo("module", parseInt(card.dataset.openModule, 10)));
    });

    renderMath(container);
  }

  // =========================================================
  // Halaman Hafalan (Single-Column, Scannable, Zero Clutter)
  // =========================================================
  function renderHafalan(container) {
    let activeCat = "all";
    let blurMode = false;

    const cats = [
      { id: "all", label: `Semua (${window.DAA_HAFALAN.length})` },
      { id: "operasi", label: "Operasi & Kasus" },
      { id: "asimtotik", label: "Asimtotik & Rekurensi" },
      { id: "dnc", label: "Divide & Conquer" },
      { id: "greedy-graf", label: "Greedy & Graf" },
      { id: "dp-hmm", label: "DP & HMM" },
      { id: "tabel-jebakan", label: "Top 10 Jebakan" }
    ];

    function draw() {
      const items =
        activeCat === "all"
          ? window.DAA_HAFALAN
          : window.DAA_HAFALAN.filter((x) => x.cat === activeCat);

      container.innerHTML = `
        <div class="module-header">
          <div class="eyebrow">Halaman Hafalan Cepat</div>
          <h1>Rumus Wajib, Kompleksitas &amp; Jebakan</h1>
          <p class="muted" style="margin:0 0 16px">
            Ringkas dan lengkap untuk review sebelum ujian. Aktifkan mode blur jika ingin mengetes ingatanmu.
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button id="toggle-blur-btn" class="btn btn-sm ${blurMode ? "btn-primary" : "btn-emerald"}">
              ${blurMode ? "Matikan Mode Blur" : "Mode Uji Hafalan (Blur)"}
            </button>
            ${
              blurMode
                ? `<button id="reveal-all-btn" class="btn btn-outline btn-sm">Buka Semua Kartu</button>`
                : ""
            }
          </div>
        </div>

        <div class="tab-row">
          ${cats
            .map(
              (c) =>
                `<button class="tab-btn ${activeCat === c.id ? "active" : ""}" data-hcat="${c.id}">${c.label}</button>`
            )
            .join("")}
        </div>

        <div class="hafalan-stack ${blurMode ? "blur-mode" : ""}">
          ${items
            .map(
              (item) => `
            <div class="hafalan-card" data-hcard="${item.id}">
              <div class="hafalan-card-top">
                <h3 class="hafalan-card-title">${item.title}</h3>
                <span class="tag">${item.catLabel}</span>
              </div>
              <div class="hafalan-hint">Klik area terblur untuk membuka hafalan</div>
              <div class="hafalan-secret">${item.formula}</div>
            </div>
          `
            )
            .join("")}
        </div>
      `;

      container.querySelectorAll("[data-hcat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.dataset.hcat;
          draw();
        });
      });

      container.querySelector("#toggle-blur-btn")?.addEventListener("click", () => {
        blurMode = !blurMode;
        draw();
      });

      container.querySelector("#reveal-all-btn")?.addEventListener("click", () => {
        container.querySelectorAll(".hafalan-secret").forEach((el) => el.classList.add("revealed"));
        container.querySelectorAll(".hafalan-card").forEach((el) => el.classList.add("is-revealed"));
      });

      if (blurMode) {
        container.querySelectorAll(".hafalan-secret").forEach((sec) => {
          sec.addEventListener("click", () => {
            sec.classList.toggle("revealed");
            sec.closest(".hafalan-card")?.classList.toggle("is-revealed", sec.classList.contains("revealed"));
          });
        });
      }

      renderMath(container);
    }

    draw();
  }

  // =========================================================
  // Module View (Clean Editorial Flow — No Nested Boxes)
  // =========================================================
  function renderModule(container, moduleId) {
    const mod = window.DAA_MODULES.find((m) => m.id === moduleId);
    if (!mod) return;
    const isDone = state.understoodModules.includes(mod.id);

    container.innerHTML = `
      <div class="module-header">
        <div class="eyebrow" id="mod-eyebrow">
          MODUL ${mod.id} • ${mod.kisiTag.toUpperCase()} • ${mod.estTime.toUpperCase()}${isDone ? " • ✓ SUDAH PAHAM" : ""}
        </div>
        <h1>${mod.title}</h1>
        <p class="muted" style="margin:0">${mod.summary}</p>
      </div>

      <div id="module-sections">
        ${mod.sections
          .map(
            (s) => `
          <section class="module-section">
            <h2>${s.title}</h2>
            ${s.html}
          </section>
        `
          )
          .join("")}
      </div>

      <div id="module-simulator-mount"></div>
      <div id="module-quiz-mount"></div>

      <div class="module-action-bar">
        <button id="mark-understood-btn" class="btn ${isDone ? "btn-outline" : "btn-emerald"}">
          ${isDone ? "✓ Sudah Ditandai Paham" : "Tandai Modul Paham"}
        </button>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          ${mod.id > 1 ? `<button id="prev-mod-btn" class="btn btn-outline">← Modul ${mod.id - 1}</button>` : ""}
          ${
            mod.id < 6
              ? `<button id="next-mod-btn" class="btn btn-primary">Modul ${mod.id + 1} →</button>`
              : `<button id="go-final-exam-btn" class="btn btn-primary">Latihan 40 Soal →</button>`
          }
        </div>
      </div>
    `;

    renderMath(container);

    const simMount = container.querySelector("#module-simulator-mount");
    window.DAA_SIMULATORS.renderForModule(mod.id, simMount, renderMath);

    const quizMount = container.querySelector("#module-quiz-mount");
    mountMiniQuiz(mod.id, quizMount);

    container.querySelector("#mark-understood-btn")?.addEventListener("click", (e) => {
      if (!state.understoodModules.includes(mod.id)) {
        state.understoodModules.push(mod.id);
        saveState();
        launchConfetti(100);
        showToast(`🎉 Modul ${mod.id} selesai dipahami!`);
        const btn = e.currentTarget;
        btn.className = "btn btn-outline";
        btn.textContent = "✓ Sudah Ditandai Paham";
        const eyebrow = container.querySelector("#mod-eyebrow");
        if (eyebrow && !eyebrow.textContent.includes("SUDAH PAHAM")) {
          eyebrow.textContent += " • ✓ SUDAH PAHAM";
        }
      } else {
        showToast("Modul ini sudah ditandai paham 👍");
      }
    });

    container.querySelector("#prev-mod-btn")?.addEventListener("click", () => navigateTo("module", mod.id - 1));
    container.querySelector("#next-mod-btn")?.addEventListener("click", () => navigateTo("module", mod.id + 1));
    container.querySelector("#go-final-exam-btn")?.addEventListener("click", () => navigateTo("mock-exam"));
  }

  function mountMiniQuiz(moduleId, mountEl) {
    const questions = window.DAA_MODULE_QUIZZES[moduleId] || [];
    let qIdx = 0;
    let answers = new Array(questions.length).fill(null);
    let peeked = new Array(questions.length).fill(false);
    let finished = false;

    function draw() {
      if (finished) {
        const correctCount = questions.reduce((acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0), 0);
        const pct = Math.round((correctCount / questions.length) * 100);
        const prevBest = state.moduleQuizBest[moduleId] ?? 0;
        if (pct > prevBest) {
          state.moduleQuizBest[moduleId] = pct;
          saveState();
        }
        if (pct >= 80) launchConfetti(110);

        mountEl.innerHTML = `
          <div class="quiz-card">
            <div class="quiz-top-bar">
              <h3 style="margin:0">Hasil Mini-Quiz Modul ${moduleId}</h3>
              <span class="tag ${pct >= 80 ? "emerald" : "amber"}">${correctCount} / ${questions.length} (${pct}%)</span>
            </div>
            <p style="margin-bottom:16px">${
              pct >= 80
                ? "Mantap! Pemahamanmu di modul ini sudah kuat."
                : "Masih ada beberapa nomor yang keliru. Yuk cek lagi pembahasannya atau ulangi."
            }</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              <button id="mq-retry" class="btn btn-primary btn-sm">Ulangi Mini-Quiz</button>
              <button id="mq-review" class="btn btn-outline btn-sm">Lihat Pembahasan</button>
            </div>
          </div>
        `;
        mountEl.querySelector("#mq-retry")?.addEventListener("click", () => {
          qIdx = 0;
          answers = new Array(questions.length).fill(null);
          peeked = new Array(questions.length).fill(false);
          finished = false;
          draw();
        });
        mountEl.querySelector("#mq-review")?.addEventListener("click", () => {
          qIdx = 0;
          finished = false;
          draw();
        });
        renderMath(mountEl);
        return;
      }

      const q = questions[qIdx];
      const chosen = answers[qIdx];
      const hasAnswered = chosen !== null;
      const showFeedback = hasAnswered || peeked[qIdx];
      const isOk = chosen === q.correctIndex;
      const letters = ["A", "B", "C", "D"];
      const progPct = Math.round(((qIdx + 1) / questions.length) * 100);

      mountEl.innerHTML = `
        <div class="quiz-card">
          <div class="quiz-top-bar">
            <strong>Mini-Quiz (${qIdx + 1}/${questions.length})</strong>
            <span class="tag">${q.category}</span>
          </div>
          <div class="quiz-progress-line">
            <div class="quiz-progress-fill" style="width:${progPct}%"></div>
          </div>

          <div class="quiz-q-text">${q.question}</div>

          <div class="options-list">
            ${q.options
              .map((opt, idx) => {
                let cls = "option-btn";
                if (showFeedback) {
                  if (idx === q.correctIndex) cls += " correct";
                  else if (idx === chosen) cls += " wrong";
                }
                return `
                  <button class="${cls}" data-opt="${idx}" ${hasAnswered ? "disabled" : ""}>
                    <span class="option-letter">${letters[idx]}</span>
                    <span>${opt}</span>
                  </button>
                `;
              })
              .join("")}
          </div>

          ${
            showFeedback
              ? `
            <div class="feedback-panel ${hasAnswered ? (isOk ? "ok" : "nope") : "ok"}">
              <div class="feedback-title">${
                !hasAnswered
                  ? "Kunci &amp; Pembahasan"
                  : isOk
                  ? "🎉 Tepat sekali!"
                  : "Belum tepat — ini pembahasannya:"
              }</div>
              <div>${q.explanation}</div>
            </div>
          `
              : ""
          }

          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;gap:10px;flex-wrap:wrap">
            <div style="display:flex;gap:8px">
              <button id="mq-prev" class="btn btn-outline btn-sm" ${qIdx === 0 ? "disabled" : ""}>← Sebelumnya</button>
              ${
                !showFeedback
                  ? `<button id="mq-peek" class="btn btn-outline btn-sm">Intip Pembahasan</button>`
                  : ""
              }
            </div>
            <div>
              ${
                qIdx < questions.length - 1
                  ? `<button id="mq-next" class="btn btn-primary btn-sm">Berikutnya →</button>`
                  : `<button id="mq-finish" class="btn btn-emerald btn-sm" ${answers.some((a) => a === null) ? "disabled" : ""}>Lihat Skor →</button>`
              }
            </div>
          </div>
        </div>
      `;

      mountEl.querySelectorAll("[data-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = parseInt(btn.dataset.opt, 10);
          answers[qIdx] = picked;
          recordQuestionResult(q.id, picked === q.correctIndex);
          draw();
        });
      });

      mountEl.querySelector("#mq-peek")?.addEventListener("click", () => {
        peeked[qIdx] = true;
        draw();
      });
      mountEl.querySelector("#mq-prev")?.addEventListener("click", () => {
        if (qIdx > 0) { qIdx--; draw(); }
      });
      mountEl.querySelector("#mq-next")?.addEventListener("click", () => {
        if (qIdx < questions.length - 1) { qIdx++; draw(); }
      });
      mountEl.querySelector("#mq-finish")?.addEventListener("click", () => {
        finished = true;
        draw();
      });

      renderMath(mountEl);
    }

    draw();
  }

  // =========================================================
  // Latihan & Simulasi UAS (Collapsible Navigator + Calm Flow)
  // =========================================================
  function pick30Proportional(all40) {
    const take = (modId, n) => all40.filter((q) => q.moduleId === modId).slice(0, n);
    return [
      ...take(1, 5),
      ...take(2, 3),
      ...take(3, 6),
      ...take(4, 4),
      ...take(5, 4),
      ...take(6, 8)
    ];
  }

  function renderMockExamSetup(container) {
    const wrongCount = state.wrongQuestionIds.length;
    container.innerHTML = String.raw`
      <div class="module-header">
        <div class="eyebrow">Evaluasi UAS • Feedback Langsung</div>
        <h1>Latihan &amp; Simulasi UAS</h1>
        <p class="muted" style="margin:0">
          Soal disusun sesuai bobot kisi-kisi (DP/HMM terbanyak, Greedy &amp; Graf, Divide &amp; Conquer, serta Operasi Elementer &amp; Pra-UTS).
        </p>
      </div>

      <div class="module-grid">
        <div class="section-card" style="margin:0">
          <h2>Latihan Feedback Langsung</h2>
          <p>Setiap klik jawaban langsung memunculkan benar/salah dan pembahasan lengkapnya.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button id="start-practice-40-btn" class="btn btn-primary">Mulai 40 Soal</button>
            <button id="start-practice-30-btn" class="btn btn-outline">Mulai 30 Soal</button>
          </div>
        </div>

        <div class="section-card" style="margin:0">
          <h2>Exam Mode (Timer 60 Menit)</h2>
          <p>Simulasi ujian tanpa bocoran kunci di tengah jalan; pembahasan muncul setelah dikumpulkan.</p>
          <button id="start-exam-40-btn" class="btn btn-emerald">Mulai Exam Mode (40 Soal)</button>
        </div>
      </div>

      ${
        wrongCount > 0
          ? `
        <div class="section-card" style="margin-top:18px">
          <h2>Review Soal Salah (${wrongCount} Tersimpan)</h2>
          <p>Ulangi khusus soal yang sempat keliru sampai semuanya paham.</p>
          <button id="start-wrong-btn" class="btn btn-outline">Latih Ulang ${wrongCount} Soal</button>
        </div>
      `
          : ""
      }
    `;

    container.querySelector("#start-practice-40-btn")?.addEventListener("click", () =>
      runExamSession(container, window.DAA_MOCK_EXAM, "practice", "Latihan UAS 40 Soal")
    );
    container.querySelector("#start-practice-30-btn")?.addEventListener("click", () =>
      runExamSession(container, pick30Proportional(window.DAA_MOCK_EXAM), "practice", "Latihan UAS 30 Soal")
    );
    container.querySelector("#start-exam-40-btn")?.addEventListener("click", () =>
      runExamSession(container, window.DAA_MOCK_EXAM, "exam", "Exam Mode (40 Soal)")
    );
    container.querySelector("#start-wrong-btn")?.addEventListener("click", () => startWrongReview(container));
    renderMath(container);
  }

  function startWrongReview(container) {
    const allQ = [
      ...Object.values(window.DAA_MODULE_QUIZZES).flat(),
      ...window.DAA_MOCK_EXAM
    ];
    const filtered = allQ.filter((q) => state.wrongQuestionIds.includes(q.id));
    if (filtered.length === 0) {
      showToast("Semua soal salah sudah beres! 🎉");
      renderMockExamSetup(container);
      return;
    }
    runExamSession(container, filtered, "practice", `Review Soal Salah (${filtered.length} Soal)`);
  }

  function runExamSession(container, questions, mode, title) {
    let idx = 0;
    const answers = new Array(questions.length).fill(null);
    const peeked = new Array(questions.length).fill(false);
    const flagged = new Array(questions.length).fill(false);
    let navOpen = false;
    let submitted = false;
    let secondsLeft = mode === "exam" ? 60 * 60 : null;
    let timerHandle = null;

    if (mode === "exam") {
      timerHandle = setInterval(() => {
        if (submitted || currentView.type !== "mock-exam") {
          clearInterval(timerHandle);
          return;
        }
        secondsLeft--;
        const tEl = document.getElementById("exam-timer");
        if (tEl) {
          const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
          const s = String(secondsLeft % 60).padStart(2, "0");
          tEl.textContent = `⏱ ${m}:${s}`;
        }
        if (secondsLeft <= 0) {
          clearInterval(timerHandle);
          finalize();
        }
      }, 1000);
    }

    function finalize() {
      submitted = true;
      if (timerHandle) clearInterval(timerHandle);
      questions.forEach((q, i) => {
        if (answers[i] !== null) {
          recordQuestionResult(q.id, answers[i] === q.correctIndex);
        } else if (!state.wrongQuestionIds.includes(q.id)) {
          state.wrongQuestionIds.push(q.id);
        }
      });

      const correct = questions.reduce((acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0), 0);
      const pct = Math.round((correct / questions.length) * 100);
      if (questions.length >= 30) {
        if (state.bestExamPct === null || pct > state.bestExamPct) {
          state.bestExamPct = pct;
        }
      }
      saveState();
      if (pct >= 80) launchConfetti(140);
      drawResults(correct, pct);
    }

    function drawResults(correct, pct) {
      const breakdown = window.DAA_MODULES.map((m) => {
        const qs = questions.map((q, i) => ({ q, i })).filter((x) => x.q.moduleId === m.id);
        if (qs.length === 0) return "";
        const ok = qs.filter((x) => answers[x.i] === x.q.correctIndex).length;
        return `<tr><td>Modul ${m.id}: ${m.shortTitle}</td><td>${ok} / ${qs.length}</td><td>${Math.round((ok / qs.length) * 100)}%</td></tr>`;
      }).join("");

      container.innerHTML = `
        <div class="module-header">
          <div class="eyebrow">Hasil Evaluasi • ${correct} dari ${questions.length} Benar (${pct}%)</div>
          <h1>${pct >= 80 ? "🎉 Mantap! Kamu Siap UAS!" : "Ringkasan Hasil Latihan"}</h1>
          <p class="muted" style="margin:0 0 16px">${
            pct >= 80
              ? "Skor tembus 80%+. Tinggal buka Halaman Hafalan untuk review akhir."
              : "Cek rincian per modul di bawah untuk melihat topik yang perlu dibaca ulang."
          }</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button id="res-back-setup" class="btn btn-primary btn-sm">Kembali ke Menu</button>
            ${state.wrongQuestionIds.length > 0 ? `<button id="res-retry-wrong" class="btn btn-outline btn-sm">Review ${state.wrongQuestionIds.length} Soal Salah</button>` : ""}
          </div>
        </div>

        <section class="module-section">
          <h2>Rincian per Modul</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Modul</th><th>Benar</th><th>Persentase</th></tr></thead>
              <tbody>${breakdown}</tbody>
            </table>
          </div>
        </section>

        <section class="module-section">
          <h2>Pembahasan Soal</h2>
          ${questions
            .map((q, i) => {
              const userAns = answers[i];
              const isOk = userAns === q.correctIndex;
              const letters = ["A", "B", "C", "D"];
              return `
                <div class="feedback-panel ${isOk ? "ok" : "nope"}" style="margin-bottom:14px">
                  <div class="feedback-title">
                    Soal ${i + 1} (Modul ${q.moduleId} • ${q.category}) — ${isOk ? "Benar" : "Belum Tepat"}
                  </div>
                  <div style="margin-bottom:8px">${q.question}</div>
                  <div style="font-size:0.87rem;margin-bottom:8px">
                    Jawabanmu: <strong>${userAns !== null ? `${letters[userAns]}. ${q.options[userAns]}` : "Tidak dijawab"}</strong><br>
                    Kunci Benar: <strong>${letters[q.correctIndex]}. ${q.options[q.correctIndex]}</strong>
                  </div>
                  <div style="font-size:0.89rem">${q.explanation}</div>
                </div>
              `;
            })
            .join("")}
        </section>
      `;

      container.querySelector("#res-back-setup")?.addEventListener("click", () => renderMockExamSetup(container));
      container.querySelector("#res-retry-wrong")?.addEventListener("click", () => startWrongReview(container));
      renderMath(container);
    }

    function drawQuestion() {
      const q = questions[idx];
      const chosen = answers[idx];
      const showImmediate = mode === "practice" && (chosen !== null || peeked[idx]);
      const letters = ["A", "B", "C", "D"];
      const mStr = secondsLeft !== null ? `${String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:${String(secondsLeft % 60).padStart(2, "0")}` : "";
      const progPct = Math.round(((idx + 1) / questions.length) * 100);

      container.innerHTML = `
        <div class="quiz-card" style="margin-top:0">
          <div class="quiz-top-bar">
            <div>
              <strong>${title}</strong>
              <span class="tag" style="margin-left:8px">Modul ${q.moduleId} • ${q.category}</span>
            </div>
            <div style="display:flex;gap:8px;align-items:center">
              ${mode === "exam" ? `<span id="exam-timer" class="tag amber">⏱ ${mStr}</span>` : ""}
              <button id="ex-toggle-nav" class="btn btn-outline btn-sm">Soal ${idx + 1}/${questions.length} ${navOpen ? "▴" : "▾"}</button>
              <button id="ex-quit" class="btn btn-outline btn-sm">Keluar</button>
            </div>
          </div>

          <div class="quiz-progress-line">
            <div class="quiz-progress-fill" style="width:${progPct}%"></div>
          </div>

          ${
            navOpen
              ? `
            <div class="exam-nav-grid">
              ${questions
                .map((_, i) => {
                  let cls = "exam-num-btn";
                  if (i === idx) cls += " current";
                  if (flagged[i]) cls += " flagged";
                  else if (answers[i] !== null) {
                    if (mode === "practice") {
                      cls += answers[i] === questions[i].correctIndex ? " res-ok" : " res-wrong";
                    } else {
                      cls += " answered";
                    }
                  }
                  return `<button class="${cls}" data-jump="${i}">${i + 1}</button>`;
                })
                .join("")}
            </div>
          `
              : ""
          }

          <div class="quiz-q-text"><strong>${idx + 1}.</strong> ${q.question}</div>

          <div class="options-list">
            ${q.options
              .map((opt, optIdx) => {
                let cls = "option-btn";
                if (showImmediate) {
                  if (optIdx === q.correctIndex) cls += " correct";
                  else if (optIdx === chosen) cls += " wrong";
                } else if (chosen === optIdx) {
                  cls += " selected";
                }
                return `
                  <button class="${cls}" data-exopt="${optIdx}" ${chosen !== null && mode === "practice" ? "disabled" : ""}>
                    <span class="option-letter">${letters[optIdx]}</span>
                    <span>${opt}</span>
                  </button>
                `;
              })
              .join("")}
          </div>

          ${
            showImmediate
              ? `
            <div class="feedback-panel ${chosen !== null ? (chosen === q.correctIndex ? "ok" : "nope") : "ok"}">
              <div class="feedback-title">${
                chosen === null
                  ? "Kunci &amp; Pembahasan"
                  : chosen === q.correctIndex
                  ? "🎉 Tepat sekali!"
                  : "Belum tepat — ini pembahasannya:"
              }</div>
              <div>${q.explanation}</div>
            </div>
          `
              : ""
          }

          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;gap:10px;flex-wrap:wrap">
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button id="ex-prev" class="btn btn-outline btn-sm" ${idx === 0 ? "disabled" : ""}>← Sebelumnya</button>
              <button id="ex-flag" class="btn btn-outline btn-sm">${flagged[idx] ? "★ Ragu" : "☆ Tandai"}</button>
              ${
                mode === "practice" && !showImmediate
                  ? `<button id="ex-peek" class="btn btn-outline btn-sm">Intip Pembahasan</button>`
                  : ""
              }
            </div>
            <div style="display:flex;gap:8px">
              ${idx < questions.length - 1 ? `<button id="ex-next" class="btn btn-primary btn-sm">Berikutnya →</button>` : ""}
              <button id="ex-submit" class="btn btn-emerald btn-sm">Nilai (${answers.filter((a) => a !== null).length}/${questions.length})</button>
            </div>
          </div>
        </div>
      `;

      container.querySelector("#ex-toggle-nav")?.addEventListener("click", () => {
        navOpen = !navOpen;
        drawQuestion();
      });

      container.querySelectorAll("[data-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          idx = parseInt(btn.dataset.jump, 10);
          drawQuestion();
        });
      });

      container.querySelectorAll("[data-exopt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = parseInt(btn.dataset.exopt, 10);
          answers[idx] = picked;
          if (mode === "practice") {
            recordQuestionResult(q.id, picked === q.correctIndex);
          }
          drawQuestion();
        });
      });

      container.querySelector("#ex-peek")?.addEventListener("click", () => {
        peeked[idx] = true;
        drawQuestion();
      });
      container.querySelector("#ex-prev")?.addEventListener("click", () => { if (idx > 0) { idx--; drawQuestion(); } });
      container.querySelector("#ex-next")?.addEventListener("click", () => { if (idx < questions.length - 1) { idx++; drawQuestion(); } });
      container.querySelector("#ex-flag")?.addEventListener("click", () => { flagged[idx] = !flagged[idx]; drawQuestion(); });
      container.querySelector("#ex-quit")?.addEventListener("click", () => {
        if (timerHandle) clearInterval(timerHandle);
        renderMockExamSetup(container);
      });
      container.querySelector("#ex-submit")?.addEventListener("click", finalize);

      renderMath(container);
    }

    drawQuestion();
  }

  // =========================================================
  // Mobile Sidebar
  // =========================================================
  function openMobileSidebar() {
    document.getElementById("sidebar")?.classList.add("open");
    document.getElementById("sidebar-backdrop")?.classList.remove("hidden");
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar")?.classList.remove("open");
    document.getElementById("sidebar-backdrop")?.classList.add("hidden");
  }

  // =========================================================
  // Bootstrap
  // =========================================================
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    updateSidebarStats();

    document.getElementById("nav-home")?.addEventListener("click", () => {
      navigateTo("home");
      closeMobileSidebar();
    });
    document.getElementById("nav-hafalan")?.addEventListener("click", () => {
      navigateTo("hafalan");
      closeMobileSidebar();
    });
    document.getElementById("nav-mock-exam")?.addEventListener("click", () => {
      navigateTo("mock-exam");
      closeMobileSidebar();
    });
    document.getElementById("mobile-hafalan-btn")?.addEventListener("click", () => {
      navigateTo("hafalan");
      closeMobileSidebar();
    });

    document.getElementById("menu-toggle-btn")?.addEventListener("click", openMobileSidebar);
    document.getElementById("sidebar-backdrop")?.addEventListener("click", closeMobileSidebar);

    document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });

    document.getElementById("reset-progress-btn")?.addEventListener("click", () => {
      if (confirm("Reset seluruh progres modul, skor kuis, dan soal salah?")) {
        const curTheme = state.theme;
        state = { ...defaultState(), theme: curTheme };
        saveState();
        navigateTo("home");
        showToast("Progres belajar telah direset.");
      }
    });

    renderMath(document.querySelector(".brand-logo"));
    navigateTo("home");
  });
})();
