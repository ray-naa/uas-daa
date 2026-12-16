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
    }, 3200);
  }

  function recordQuestionResult(qId, isCorrect) {
    if (isCorrect) {
      state.streak += 1;
      state.wrongQuestionIds = state.wrongQuestionIds.filter((id) => id !== qId);
      if (state.streak > 0 && state.streak % 3 === 0) {
        launchConfetti(60);
        showToast(`🔥 ${state.streak}x Jawaban Benar Beruntun! Mantap!`);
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
  // Theme & Navigation
  // =========================================================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const icon = document.getElementById("theme-icon");
    const label = document.getElementById("theme-label");
    if (icon && label) {
      if (state.theme === "dark") {
        icon.textContent = "☀️";
        label.textContent = "Mode Terang";
      } else {
        icon.textContent = "🌙";
        label.textContent = "Mode Gelap";
      }
    }
  }

  function updateSidebarStats() {
    const doneCount = state.understoodModules.length;
    const total = window.DAA_MODULES.length;
    const pct = Math.round((doneCount / total) * 100);

    const progText = document.getElementById("overall-progress-text");
    const progFill = document.getElementById("overall-progress-fill");
    const streakPill = document.getElementById("streak-pill");
    const bestExamPill = document.getElementById("best-exam-pill");

    if (progText) progText.textContent = `${doneCount} / ${total} Modul`;
    if (progFill) progFill.style.width = `${pct}%`;
    if (streakPill) streakPill.textContent = `🔥 Streak: ${state.streak}`;
    if (bestExamPill) {
      bestExamPill.textContent = state.bestExamPct !== null ? `UAS: ${state.bestExamPct}%` : "UAS: —";
    }

    const navList = document.getElementById("module-nav-list");
    if (navList) {
      navList.innerHTML = window.DAA_MODULES.map((m) => {
        const isDone = state.understoodModules.includes(m.id);
        const isActive = currentView.type === "module" && currentView.moduleId === m.id;
        return `
          <button class="nav-item ${isActive ? "active" : ""}" data-module-id="${m.id}">
            <span class="nav-icon">${m.id}️⃣</span>
            <span class="nav-text">${m.shortTitle}</span>
            <span class="status-dot ${isDone ? "done" : "todo"}">${isDone ? "✓" : "•"}</span>
          </button>
        `;
      }).join("");

      navList.querySelectorAll("[data-module-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          navigateTo("module", parseInt(btn.dataset.moduleId, 10));
          closeMobileSidebar();
        });
      });
    }

    document.getElementById("nav-home")?.classList.toggle("active", currentView.type === "home");
    document.getElementById("nav-mock-exam")?.classList.toggle("active", currentView.type === "mock-exam");
  }

  function navigateTo(type, moduleId = 1) {
    currentView = { type, moduleId };
    updateSidebarStats();
    const container = document.getElementById("view-container");
    if (!container) return;

    if (type === "home") {
      renderHome(container);
    } else if (type === "module") {
      renderModule(container, moduleId);
    } else if (type === "mock-exam") {
      renderMockExamSetup(container);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================
  // Home Dashboard
  // =========================================================
  function renderHome(container) {
    const done = state.understoodModules.length;
    const wrongCount = state.wrongQuestionIds.length;

    container.innerHTML = String.raw`
      <div class="hero-card">
        <span class="hero-badge">🚀 Persiapan UAS DAA — Kumulatif 1 Semester</span>
        <h1>Belajar Kilat 6 Modul + Simulasi 30 Soal Pilgan</h1>
        <p style="margin:0;color:var(--text-soft)">
          Dirancang khusus buat kamu yang lagi ngebut 1–2 malam sebelum ujian. Setiap modul dibahas dari dasar dengan bahasa tentor sebaya, rumus $\LaTeX$ lengkap dengan arti simbolnya, simulator interaktif, serta latihan soal mirip tugas &amp; teori UAS.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" id="home-start-btn">
            ${done === 0 ? "Mulai dari Modul 1 →" : `Lanjut Belajar (Modul ${Math.min(6, done + 1)}) →`}
          </button>
          <button class="btn btn-emerald" id="home-exam-btn">📝 Simulasi UAS 30 Soal</button>
          ${wrongCount > 0 ? `<button class="btn btn-outline" id="home-review-wrong-btn">🔁 Review ${wrongCount} Soal Salah</button>` : ""}
        </div>
      </div>

      <div class="section-card">
        <h2>🗓️ Strategi Kebut 2 Malam (Biar Nggak Keteteran)</h2>
        <ul>
          <li><strong>Malam Pertama — Pondasi Analisis (Modul 1–3, ~65 menit):</strong> Kuasai hierarki $O, \Omega, \Theta$ dan trik "fungsi menyamar", selesaikan rekurensi homogen/inhomogen + Master Theorem, lalu pahami prinsip Divide &amp; Conquer (Binary Search, Merge Sort, Quicksort, Karatsuba, Strassen).</li>
          <li><strong>Malam Kedua — Desain Algoritma &amp; Aplikasi (Modul 4–6, ~70 menit):</strong> Bedakan kapan Greedy menang vs gagal (plus kasus SPBU), hafalkan urutan Prim/Kruskal vs Dijkstra beserta kompleksitasnya, lalu tuntaskan DP (Knapsack, LIS, LCS, Matrix Chain) dan HMM (Viterbi vs Forward).</li>
          <li><strong>Final Check (30–45 menit):</strong> Kerjakan <strong>Simulasi UAS 30 Soal</strong>, pakai tombol <em>Review Soal Salah</em> untuk mengulang jebakan yang masih meleset, lalu baca cepat <strong>Cheat Sheet</strong> sebelum masuk ruang ujian.</li>
        </ul>
      </div>

      <div class="section-card">
        <h2>🏆 Lencana Pencapaian (<em>Badges</em>)</h2>
        <div class="badges-row">
          ${window.DAA_MODULES.map((m) => {
            const unlocked = state.understoodModules.includes(m.id);
            return `<span class="badge-chip ${unlocked ? "unlocked" : ""}">${unlocked ? "✅" : "🔒"} ${m.badge}</span>`;
          }).join("")}
          <span class="badge-chip ${state.bestExamPct !== null && state.bestExamPct >= 80 ? "unlocked" : ""}">
            ${state.bestExamPct !== null && state.bestExamPct >= 80 ? "✅" : "🔒"} Siap Tempur UAS (≥80%)
          </span>
        </div>
      </div>

      <h2 style="margin:22px 0 8px">📚 Peta 6 Modul Pembelajaran</h2>
      <div class="module-grid">
        ${window.DAA_MODULES.map((m) => {
          const isDone = state.understoodModules.includes(m.id);
          const bestQ = state.moduleQuizBest[m.id];
          return `
            <div class="module-card" data-open-module="${m.id}">
              <div>
                <div class="module-card-top">
                  <span class="module-num">Modul ${m.id}</span>
                  <span class="status-dot ${isDone ? "done" : "todo"}">${isDone ? "✓ Paham" : m.estTime}</span>
                </div>
                <h3>${m.title}</h3>
                <p>${m.summary}</p>
              </div>
              <div class="module-card-footer">
                <span>Mini-Quiz: ${bestQ !== undefined ? `<strong>${bestQ}%</strong>` : "Belum dicoba"}</span>
                <strong style="color:var(--primary-hover)">Buka Modul →</strong>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    container.querySelector("#home-start-btn")?.addEventListener("click", () => {
      const nextMod = window.DAA_MODULES.find((m) => !state.understoodModules.includes(m.id))?.id || 1;
      navigateTo("module", nextMod);
    });
    container.querySelector("#home-exam-btn")?.addEventListener("click", () => navigateTo("mock-exam"));
    container.querySelector("#home-review-wrong-btn")?.addEventListener("click", () => startWrongReview(container));
    container.querySelectorAll("[data-open-module]").forEach((card) => {
      card.addEventListener("click", () => navigateTo("module", parseInt(card.dataset.openModule, 10)));
    });

    renderMath(container);
  }

  // =========================================================
  // Module View + Embedded Simulator + Mini-Quiz
  // =========================================================
  function renderModule(container, moduleId) {
    const mod = window.DAA_MODULES.find((m) => m.id === moduleId);
    if (!mod) return;
    const isDone = state.understoodModules.includes(mod.id);
    const bestQ = state.moduleQuizBest[mod.id];

    container.innerHTML = `
      <div class="module-header">
        <div class="module-meta-row">
          <span class="tag">Modul ${mod.id} dari 6</span>
          <span class="tag amber">⏱️ Estimasi ${mod.estTime}</span>
          ${isDone ? `<span class="tag emerald">✅ Sudah Dipahami</span>` : ""}
          ${bestQ !== undefined ? `<span class="tag">Skor Mini-Quiz Terbaik: ${bestQ}%</span>` : ""}
        </div>
        <h1>${mod.title}</h1>
        <p class="muted" style="margin:0">${mod.summary}</p>
      </div>

      <div id="module-sections">
        ${mod.sections
          .map(
            (s) => `
          <section class="section-card">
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
          ${isDone ? "✅ Sudah Ditandai Paham" : "🎉 Aku Sudah Paham Modul Ini"}
        </button>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          ${mod.id > 1 ? `<button id="prev-mod-btn" class="btn btn-outline">← Modul ${mod.id - 1}</button>` : ""}
          ${
            mod.id < 6
              ? `<button id="next-mod-btn" class="btn btn-primary">Lanjut ke Modul ${mod.id + 1} →</button>`
              : `<button id="go-final-exam-btn" class="btn btn-primary">📝 Lanjut ke Simulasi UAS 30 Soal →</button>`
          }
        </div>
      </div>
    `;

    renderMath(container);

    // Mount Simulator
    const simMount = container.querySelector("#module-simulator-mount");
    window.DAA_SIMULATORS.renderForModule(mod.id, simMount, renderMath);

    // Mount Mini-Quiz
    const quizMount = container.querySelector("#module-quiz-mount");
    mountMiniQuiz(mod.id, quizMount);

    // Action Bar
    container.querySelector("#mark-understood-btn")?.addEventListener("click", (e) => {
      if (!state.understoodModules.includes(mod.id)) {
        state.understoodModules.push(mod.id);
        saveState();
        launchConfetti(100);
        showToast(`🎉 Keren! Lencana "${mod.badge}" terbuka!`);
        const btn = e.currentTarget;
        btn.className = "btn btn-outline";
        btn.textContent = "✅ Sudah Ditandai Paham";
        const metaRow = container.querySelector(".module-meta-row");
        if (metaRow && !metaRow.querySelector(".understood-tag")) {
          const span = document.createElement("span");
          span.className = "tag emerald understood-tag";
          span.textContent = "✅ Sudah Dipahami";
          metaRow.appendChild(span);
        }
      } else {
        showToast("Modul ini sudah kamu tandai paham 👍");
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
        if (pct >= 80) {
          launchConfetti(110);
        }

        mountEl.innerHTML = `
          <div class="quiz-card">
            <div class="quiz-top-bar">
              <h3 style="margin:0">🎯 Hasil Mini-Quiz Modul ${moduleId}</h3>
              <span class="tag ${pct >= 80 ? "emerald" : "amber"}">Skor: ${correctCount} / ${questions.length} (${pct}%)</span>
            </div>
            <p>${
              pct >= 80
                ? "Mantap banget! Pemahamanmu di modul ini sudah solid buat menghadapi soal UAS."
                : "Lumayan, tapi masih ada beberapa konsep yang perlu dipoles. Cek lagi pembahasan atau ulangi kuisnya ya!"
            }</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              <button id="mq-retry" class="btn btn-primary btn-sm">↺ Ulangi Mini-Quiz</button>
              <button id="mq-review" class="btn btn-outline btn-sm">👀 Lihat Pembahasan Nomor 1</button>
            </div>
          </div>
        `;
        mountEl.querySelector("#mq-retry")?.addEventListener("click", () => {
          qIdx = 0;
          answers = new Array(questions.length).fill(null);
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
      const isOk = chosen === q.correctIndex;
      const letters = ["A", "B", "C", "D"];

      mountEl.innerHTML = `
        <div class="quiz-card">
          <div class="quiz-top-bar">
            <div>
              <strong>⚡ Mini-Quiz Pemahaman (${questions.length} Soal)</strong>
              <span class="tag" style="margin-left:8px">${q.category}</span>
            </div>
            <span class="muted-sm">Soal ${qIdx + 1} / ${questions.length}</span>
          </div>

          <div class="quiz-q-text">${q.question}</div>

          <div class="options-list">
            ${q.options
              .map((opt, idx) => {
                let cls = "option-btn";
                if (hasAnswered) {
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
            hasAnswered
              ? `
            <div class="feedback-panel ${isOk ? "ok" : "nope"}">
              <div class="feedback-title">${
                isOk
                  ? "🎉 Tepat sekali! Pemahamanmu pas."
                  : "💡 Hampir! Ini memang jebakan klasik di ujian, yuk cek alasannya:"
              }</div>
              <div>${q.explanation}</div>
            </div>
          `
              : ""
          }

          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;gap:10px;flex-wrap:wrap">
            <button id="mq-prev" class="btn btn-outline btn-sm" ${qIdx === 0 ? "disabled" : ""}>← Sebelumnya</button>
            <div style="display:flex;gap:8px">
              ${
                qIdx < questions.length - 1
                  ? `<button id="mq-next" class="btn btn-primary btn-sm">Soal Berikutnya →</button>`
                  : `<button id="mq-finish" class="btn btn-emerald btn-sm" ${answers.some((a) => a === null) ? "disabled" : ""}>Selesai &amp; Lihat Skor →</button>`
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
  // Mock Exam 30 Soal & Review Soal Salah
  // =========================================================
  function renderMockExamSetup(container) {
    const wrongCount = state.wrongQuestionIds.length;
    container.innerHTML = String.raw`
      <div class="module-header">
        <div class="module-meta-row">
          <span class="tag emerald">30 Soal Pilihan Ganda</span>
          <span class="tag">Kumulatif Modul 1–6</span>
          ${state.bestExamPct !== null ? `<span class="tag amber">Skor Tertinggi: ${state.bestExamPct}%</span>` : ""}
        </div>
        <h1>📝 Simulasi UAS DAA (30 Soal)</h1>
        <p class="muted" style="margin:0">
          Terdiri dari $30$ soal segar (masing-masing $5$ soal dari setiap modul) dengan komposisi seimbang antara teori fundamental, studi kasus mirip tugas, dan perhitungan analitikal.
        </p>
      </div>

      <div class="module-grid">
        <div class="section-card" style="margin:0">
          <h2>⚡ Practice Mode</h2>
          <p>Umpan balik dan pembahasan langsung muncul setiap kali kamu memilih jawaban. Cocok untuk belajar aktif sambil membedah kesalahan.</p>
          <button id="start-practice-btn" class="btn btn-primary">Mulai Practice Mode (30 Soal)</button>
        </div>

        <div class="section-card" style="margin:0">
          <h2>⏱️ Exam Mode (Simulasi Nyata)</h2>
          <p>Dilengkapi timer $60$ menit dan penanda ragu-ragu. Skor dan pembahasan lengkap baru ditampilkan setelah kamu menekan <em>Kumpulkan</em>.</p>
          <button id="start-exam-btn" class="btn btn-emerald">Mulai Exam Mode (60 Menit)</button>
        </div>
      </div>

      ${
        wrongCount > 0
          ? `
        <div class="section-card" style="margin-top:20px">
          <h2>🔁 Mode Review Soal Salah (${wrongCount} Soal Tersimpan)</h2>
          <p>Kamu punya ${wrongCount} soal dari latihan sebelumnya yang masih sempat keliru. Ulangi khusus soal-soal ini sampai paham benar!</p>
          <button id="start-wrong-btn" class="btn btn-outline">Latih Ulang ${wrongCount} Soal Salah</button>
        </div>
      `
          : ""
      }
    `;

    container.querySelector("#start-practice-btn")?.addEventListener("click", () =>
      runExamSession(container, window.DAA_MOCK_EXAM, "practice", "Simulasi UAS — Practice Mode")
    );
    container.querySelector("#start-exam-btn")?.addEventListener("click", () =>
      runExamSession(container, window.DAA_MOCK_EXAM, "exam", "Simulasi UAS — Exam Mode (60 Menit)")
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
      showToast("Semua soal salah sudah berhasil kamu bereskan! 🎉");
      renderMockExamSetup(container);
      return;
    }
    runExamSession(container, filtered, "practice", `Review Soal Salah (${filtered.length} Soal)`);
  }

  function runExamSession(container, questions, mode, title) {
    let idx = 0;
    const answers = new Array(questions.length).fill(null);
    const flagged = new Array(questions.length).fill(false);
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
          tEl.textContent = `⏱️ ${m}:${s}`;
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
      if (questions.length === 30) {
        if (state.bestExamPct === null || pct > state.bestExamPct) {
          state.bestExamPct = pct;
        }
      }
      saveState();
      if (pct >= 80) launchConfetti(140);
      drawResults(correct, pct);
    }

    function drawResults(correct, pct) {
      // Breakdown per modul
      const breakdown = window.DAA_MODULES.map((m) => {
        const qs = questions.map((q, i) => ({ q, i })).filter((x) => x.q.moduleId === m.id);
        if (qs.length === 0) return "";
        const ok = qs.filter((x) => answers[x.i] === x.q.correctIndex).length;
        return `<tr><td>Modul ${m.id}: ${m.shortTitle}</td><td>${ok} / ${qs.length}</td><td>${Math.round((ok / qs.length) * 100)}%</td></tr>`;
      }).join("");

      container.innerHTML = `
        <div class="module-header">
          <div class="module-meta-row">
            <span class="tag ${pct >= 80 ? "emerald" : "amber"}">Skor Akhir: ${correct} / ${questions.length} (${pct}%)</span>
          </div>
          <h1>${pct >= 80 ? "🎉 Luar Biasa! Kamu Siap Hadapi UAS!" : "📊 Hasil Simulasi Selesai"}</h1>
          <p class="muted" style="margin:0">${
            pct >= 80
              ? "Skor kamu tembus 80%+! Tinggal jaga ketelitian di soal jebakan dan baca Cheat Sheet sebelum ujian."
              : "Cek tabel pemetaan di bawah untuk melihat modul mana yang masih perlu kamu baca ulang sebentar."
          }</p>
          <div class="hero-actions">
            <button id="res-back-setup" class="btn btn-primary">← Kembali ke Menu Simulasi</button>
            ${state.wrongQuestionIds.length > 0 ? `<button id="res-retry-wrong" class="btn btn-outline">🔁 Review ${state.wrongQuestionIds.length} Soal Salah</button>` : ""}
          </div>
        </div>

        <div class="section-card">
          <h2>📈 Rincian Skor per Modul</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Modul</th><th>Benar</th><th>Persentase</th></tr></thead>
              <tbody>${breakdown}</tbody>
            </table>
          </div>
        </div>

        <div class="section-card">
          <h2>📝 Pembahasan Lengkap Setiap Soal</h2>
          ${questions
            .map((q, i) => {
              const userAns = answers[i];
              const isOk = userAns === q.correctIndex;
              const letters = ["A", "B", "C", "D"];
              return `
                <div class="feedback-panel ${isOk ? "ok" : "nope"}" style="margin-bottom:14px">
                  <div class="feedback-title">
                    Soal ${i + 1} (Modul ${q.moduleId} • ${q.category}) — ${isOk ? "✅ Benar" : "❌ Belum Tepat"}
                  </div>
                  <div style="margin-bottom:8px">${q.question}</div>
                  <div style="font-size:0.88rem;margin-bottom:8px">
                    Jawabanmu: <strong>${userAns !== null ? `${letters[userAns]}. ${q.options[userAns]}` : "Tidak dijawab"}</strong><br>
                    Kunci Benar: <strong>${letters[q.correctIndex]}. ${q.options[q.correctIndex]}</strong>
                  </div>
                  <div style="font-size:0.9rem">${q.explanation}</div>
                </div>
              `;
            })
            .join("")}
        </div>
      `;

      container.querySelector("#res-back-setup")?.addEventListener("click", () => renderMockExamSetup(container));
      container.querySelector("#res-retry-wrong")?.addEventListener("click", () => startWrongReview(container));
      renderMath(container);
    }

    function drawQuestion() {
      const q = questions[idx];
      const chosen = answers[idx];
      const showImmediate = mode === "practice" && chosen !== null;
      const letters = ["A", "B", "C", "D"];
      const mStr = secondsLeft !== null ? `${String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:${String(secondsLeft % 60).padStart(2, "0")}` : "";

      container.innerHTML = `
        <div class="quiz-card" style="margin-top:0">
          <div class="quiz-top-bar">
            <div>
              <strong>${title}</strong>
              <span class="tag" style="margin-left:8px">Modul ${q.moduleId} • ${q.category}</span>
            </div>
            <div style="display:flex;gap:10px;align-items:center">
              ${mode === "exam" ? `<span id="exam-timer" class="tag amber">⏱️ ${mStr}</span>` : ""}
              <button id="ex-quit" class="btn btn-outline btn-sm">Keluar</button>
            </div>
          </div>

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
                  <button class="${cls}" data-exopt="${optIdx}" ${showImmediate ? "disabled" : ""}>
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
            <div class="feedback-panel ${chosen === q.correctIndex ? "ok" : "nope"}">
              <div class="feedback-title">${
                chosen === q.correctIndex
                  ? "🎉 Tepat sekali!"
                  : "💡 Belum tepat — yuk cek pembahasannya di bawah:"
              }</div>
              <div>${q.explanation}</div>
            </div>
          `
              : ""
          }

          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;gap:10px;flex-wrap:wrap">
            <div style="display:flex;gap:8px">
              <button id="ex-prev" class="btn btn-outline btn-sm" ${idx === 0 ? "disabled" : ""}>← Sebelumnya</button>
              <button id="ex-flag" class="btn btn-outline btn-sm">${flagged[idx] ? "★ Ragu-ragu" : "☆ Tandai Ragu"}</button>
            </div>
            <div style="display:flex;gap:8px">
              ${idx < questions.length - 1 ? `<button id="ex-next" class="btn btn-primary btn-sm">Berikutnya →</button>` : ""}
              <button id="ex-submit" class="btn btn-emerald btn-sm">Kumpulkan &amp; Nilai (${answers.filter((a) => a !== null).length}/${questions.length})</button>
            </div>
          </div>
        </div>
      `;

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
  // Cheat Sheet Drawer & Mobile Sidebar
  // =========================================================
  function openCheatsheet() {
    const drawer = document.getElementById("cheatsheet-drawer");
    const bd = document.getElementById("cheatsheet-backdrop");
    const body = document.getElementById("cheatsheet-body");
    if (body && !body.dataset.loaded) {
      body.innerHTML = window.DAA_CHEATSHEET;
      body.dataset.loaded = "1";
      renderMath(body);
    }
    drawer?.classList.remove("hidden");
    bd?.classList.remove("hidden");
  }

  function closeCheatsheet() {
    document.getElementById("cheatsheet-drawer")?.classList.add("hidden");
    document.getElementById("cheatsheet-backdrop")?.classList.add("hidden");
  }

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
    document.getElementById("nav-mock-exam")?.addEventListener("click", () => {
      navigateTo("mock-exam");
      closeMobileSidebar();
    });
    document.getElementById("nav-cheatsheet")?.addEventListener("click", () => {
      closeMobileSidebar();
      openCheatsheet();
    });
    document.getElementById("mobile-cheatsheet-btn")?.addEventListener("click", openCheatsheet);
    document.getElementById("close-cheatsheet-btn")?.addEventListener("click", closeCheatsheet);
    document.getElementById("cheatsheet-backdrop")?.addEventListener("click", closeCheatsheet);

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

    // Render KaTeX logo in sidebar & start at home
    renderMath(document.querySelector(".brand-logo"));
    navigateTo("home");
  });
})();
