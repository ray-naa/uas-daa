window.DAA_SIMULATORS = {
  renderForModule(moduleId, container, rerenderMath) {
    if (!container) return;
    switch (moduleId) {
      case 1:
        this.mountAsymptoticSim(container, rerenderMath);
        break;
      case 2:
        this.mountMasterTheoremSim(container, rerenderMath);
        break;
      case 3:
        this.mountDncTreeSim(container, rerenderMath);
        break;
      case 4:
        this.mountSpbuSim(container, rerenderMath);
        break;
      case 5:
        this.mountGraphSim(container, rerenderMath);
        break;
      case 6:
        this.mountDpHmmSim(container, rerenderMath);
        break;
      default:
        container.innerHTML = "";
    }
  },

  // =========================================================
  // MODUL 1: Asymptotic Curve & Bound Explorer
  // =========================================================
  mountAsymptoticSim(container, rerenderMath) {
    const funcs = [
      { id: "1", rank: 1, label: "$1$", fn: () => 1, color: "#94a3b8" },
      { id: "logn", rank: 2, label: "$\\log_2 n$", fn: (n) => Math.log2(n), color: "#38bdf8" },
      { id: "sqrtn", rank: 3, label: "$\\sqrt{n}$", fn: (n) => Math.sqrt(n), color: "#a78bfa" },
      { id: "n", rank: 4, label: "$n$", fn: (n) => n, color: "#10b981" },
      { id: "nlogn", rank: 5, label: "$n \\log_2 n$", fn: (n) => n * Math.log2(n), color: "#f59e0b" },
      { id: "n2", rank: 6, label: "$n^2$", fn: (n) => n * n, color: "#f43f5e" },
      { id: "2n", rank: 7, label: "$2^n$", fn: (n) => Math.pow(2, Math.min(n, 20)), color: "#ec4899" }
    ];

    container.innerHTML = String.raw`
      <div class="sim-box">
        <div class="sim-header">
          <h3>🔬 Simulator 1: Eksplorasi Kurva Pertumbuhan &amp; Uji $O, \Omega, \Theta$</h3>
          <span class="tag">Interaktif</span>
        </div>
        <div class="sim-controls">
          <div class="sim-input-group">
            <label for="sim1-n">Ukuran input $n$:</label>
            <input type="range" id="sim1-n" min="4" max="32" value="16" />
            <strong id="sim1-n-val">16</strong>
          </div>
          <div class="sim-input-group">
            <label for="sim1-f">$f(n)$:</label>
            <select id="sim1-f">
              <option value="n" selected>n</option>
              <option value="logn">log₂ n</option>
              <option value="sqrtn">√n</option>
              <option value="nlogn">n log₂ n</option>
              <option value="n2">n²</option>
              <option value="2n">2ⁿ</option>
            </select>
          </div>
          <div class="sim-input-group">
            <label for="sim1-g">$g(n)$:</label>
            <select id="sim1-g">
              <option value="1">1</option>
              <option value="logn">log₂ n</option>
              <option value="sqrtn">√n</option>
              <option value="n">n</option>
              <option value="nlogn" selected>n log₂ n</option>
              <option value="n2">n²</option>
              <option value="2n">2ⁿ</option>
            </select>
          </div>
        </div>
        <div class="sim-svg-wrap">
          <svg id="sim1-svg" viewBox="0 0 640 230" width="100%" height="210" aria-label="Grafik perbandingan kompleksitas"></svg>
        </div>
        <div id="sim1-numbers" class="sim-status"></div>
        <div id="sim1-bound-result" class="sim-status"></div>
      </div>
    `;

    const nSlider = container.querySelector("#sim1-n");
    const nValEl = container.querySelector("#sim1-n-val");
    const fSel = container.querySelector("#sim1-f");
    const gSel = container.querySelector("#sim1-g");
    const svg = container.querySelector("#sim1-svg");
    const numEl = container.querySelector("#sim1-numbers");
    const boundEl = container.querySelector("#sim1-bound-result");

    const update = () => {
      const maxN = parseInt(nSlider.value, 10);
      nValEl.textContent = maxN;

      // Plot polinomial hingga n^2 secara proporsional; 2^n di-clamp ke skala log/visual agar kurva lain tetap terbaca
      const yMax = Math.max(maxN * maxN, 16);
      const padL = 46, padR = 20, padT = 16, padB = 28;
      const w = 640 - padL - padR;
      const h = 230 - padT - padB;

      let paths = "";
      // Grid lines
      for (let g = 0; g <= 4; g++) {
        const y = padT + (h * g) / 4;
        const val = Math.round((yMax * (4 - g)) / 4);
        paths += `<line x1="${padL}" y1="${y}" x2="${padL + w}" y2="${y}" stroke="rgba(148,163,184,0.18)" stroke-dasharray="4 4"/>`;
        paths += `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" fill="#94a3b8" font-size="10">${val}</text>`;
      }
      paths += `<line x1="${padL}" y1="${padT + h}" x2="${padL + w}" y2="${padT + h}" stroke="#64748b"/>`;

      const plotIds = ["1", "logn", "sqrtn", "n", "nlogn", "n2"];
      plotIds.forEach((id) => {
        const item = funcs.find((x) => x.id === id);
        let d = "";
        const steps = 28;
        for (let s = 0; s <= steps; s++) {
          const curN = 1 + ((maxN - 1) * s) / steps;
          const x = padL + (w * s) / steps;
          const yVal = Math.min(item.fn(curN), yMax);
          const y = padT + h - (yVal / yMax) * h;
          d += (s === 0 ? "M" : "L") + `${x.toFixed(1)},${y.toFixed(1)} `;
        }
        const isSelected = id === fSel.value || id === gSel.value;
        paths += `<path d="${d}" fill="none" stroke="${item.color}" stroke-width="${isSelected ? 3.5 : 1.7}" opacity="${isSelected ? 1 : 0.55}" />`;
      });

      // Legend
      let lx = padL + 8;
      plotIds.forEach((id) => {
        const item = funcs.find((x) => x.id === id);
        const rawText = { "1": "1", logn: "log n", sqrtn: "√n", n: "n", nlogn: "n log n", n2: "n²" }[id];
        paths += `<rect x="${lx}" y="6" width="10" height="10" rx="2" fill="${item.color}"/><text x="${lx + 14}" y="15" fill="#cbd5e1" font-size="11">${rawText}</text>`;
        lx += 74;
      });

      svg.innerHTML = paths;

      const fObj = funcs.find((x) => x.id === fSel.value);
      const gObj = funcs.find((x) => x.id === gSel.value);

      const valLog = Math.log2(maxN).toFixed(2);
      const valSqrt = Math.sqrt(maxN).toFixed(2);
      const valNLog = (maxN * Math.log2(maxN)).toFixed(1);
      const valN2 = maxN * maxN;
      const val2N = maxN <= 20 ? Math.pow(2, maxN).toLocaleString("id-ID") : `> 10^6 (${Math.pow(2, maxN).toExponential(2)})`;

      numEl.innerHTML = String.raw`<strong>Jumlah langkah saat $n = ${maxN}$:</strong> $O(1)=1$ &nbsp;|&nbsp; $\log_2 n = ${valLog}$ &nbsp;|&nbsp; $\sqrt{n} = ${valSqrt}$ &nbsp;|&nbsp; $n = ${maxN}$ &nbsp;|&nbsp; $n\log_2 n = ${valNLog}$ &nbsp;|&nbsp; $n^2 = ${valN2}$ &nbsp;|&nbsp; $2^n = ${val2N}$`;

      const inO = fObj.rank <= gObj.rank;
      const inOmega = fObj.rank >= gObj.rank;
      const inTheta = fObj.rank === gObj.rank;

      boundEl.innerHTML = String.raw`
        <strong>Uji Hubungan ${fObj.label} terhadap ${gObj.label}:</strong><br>
        • $f(n) \in O(g(n))$ (batas atas $\le$): <strong>${inO ? "✅ BENAR" : "❌ SALAH"}</strong> &nbsp;|&nbsp;
        • $f(n) \in \Omega(g(n))$ (batas bawah $\ge$): <strong>${inOmega ? "✅ BENAR" : "❌ SALAH"}</strong> &nbsp;|&nbsp;
        • $f(n) \in \Theta(g(n))$ (batas ketat $=$): <strong>${inTheta ? "✅ BENAR" : "❌ SALAH"}</strong>
      `;
      rerenderMath(container);
    };

    nSlider.addEventListener("input", update);
    fSel.addEventListener("change", update);
    gSel.addEventListener("change", update);
    update();
  },

  // =========================================================
  // MODUL 2: Master Theorem & Recurrence Solver
  // =========================================================
  mountMasterTheoremSim(container, rerenderMath) {
    container.innerHTML = String.raw`
      <div class="sim-box">
        <div class="sim-header">
          <h3>🧮 Simulator 2: Kalkulator Master Theorem $T(n) = l \cdot T(n/b) + c n^k$</h3>
          <span class="tag">Interaktif</span>
        </div>
        <div class="tab-row">
          <button class="tab-btn" data-l="1" data-b="2" data-k="0">Binary Search (1, 2, 0)</button>
          <button class="tab-btn" data-l="2" data-b="2" data-k="1">Merge Sort (2, 2, 1)</button>
          <button class="tab-btn" data-l="3" data-b="2" data-k="1">Karatsuba (3, 2, 1)</button>
          <button class="tab-btn" data-l="7" data-b="2" data-k="2">Strassen (7, 2, 2)</button>
          <button class="tab-btn" data-l="9" data-b="3" data-k="2">Soal Tugas/Quiz (9, 3, 2)</button>
        </div>
        <div class="sim-controls">
          <div class="sim-input-group">
            <label for="mt-l">$l$ (submasalah):</label>
            <input type="number" id="mt-l" min="1" max="32" value="3" style="width:64px" />
          </div>
          <div class="sim-input-group">
            <label for="mt-b">$b$ (pembagi $\ge 2$):</label>
            <input type="number" id="mt-b" min="2" max="16" value="2" style="width:64px" />
          </div>
          <div class="sim-input-group">
            <label for="mt-k">$k$ (derajat $n^k$):</label>
            <input type="number" id="mt-k" min="0" max="8" step="0.5" value="1" style="width:64px" />
          </div>
        </div>
        <div id="mt-output" class="sim-status"></div>
      </div>
    `;

    const lIn = container.querySelector("#mt-l");
    const bIn = container.querySelector("#mt-b");
    const kIn = container.querySelector("#mt-k");
    const out = container.querySelector("#mt-output");

    const compute = () => {
      const l = Math.max(1, parseFloat(lIn.value) || 1);
      const b = Math.max(2, parseFloat(bIn.value) || 2);
      const k = Math.max(0, parseFloat(kIn.value) || 0);

      const bk = Math.pow(b, k);
      const logbl = Math.log(l) / Math.log(b);
      let kasus = "";
      let hasil = "";
      let alasan = "";

      if (Math.abs(l - bk) < 1e-9) {
        kasus = "Kasus 2 ($l = b^k$)";
        const kPart = k === 0 ? "" : k === 1 ? "n" : `n^{${k}}`;
        hasil = `\\Theta(${kPart} \\log n)`;
        alasan = "Kerja di setiap level pohon rekursi seimbang, sehingga dikalikan kedalaman pohon $\\log n$.";
      } else if (l < bk) {
        kasus = "Kasus 1 ($l < b^k$)";
        const kPart = k === 0 ? "1" : k === 1 ? "n" : `n^{${k}}`;
        hasil = `\\Theta(${kPart})`;
        alasan = "Biaya pembagian/penggabungan di akar ($n^k$) jauh lebih berat dan mendominasi jumlah daun.";
      } else {
        kasus = "Kasus 3 ($l > b^k$)";
        hasil = Number.isInteger(logbl) ? `\\Theta(n^{${logbl}})` : `\\Theta(n^{\\log_${b} ${l}}) \\approx \\Theta(n^{${logbl.toFixed(2)}})`;
        alasan = "Jumlah submasalah di daun pohon rekursi meledak paling cepat dan mendominasi.";
      }

      const kTerm = k === 0 ? "c" : k === 1 ? "cn" : `cn^{${k}}`;
      out.innerHTML = String.raw`
        <div><strong>Persamaan:</strong> $T(n) = ${l}\,T(n/${b}) + ${kTerm}$</div>
        <div style="margin-top:6px">• Nilai pembanding: $l = ${l}$ melawan $b^k = ${b}^{${k}} = ${bk.toFixed(2).replace(/\.00$/, "")}$ &nbsp;|&nbsp; $\log_${b} ${l} \approx ${logbl.toFixed(3)}$</div>
        <div style="margin-top:6px">• <strong>${kasus}:</strong> ${alasan}</div>
        <div style="margin-top:8px;font-size:1.05rem"><strong>Kesimpulan Kompleksitas:</strong> $${hasil}$</div>
      `;
      rerenderMath(container);
    };

    container.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        lIn.value = btn.dataset.l;
        bIn.value = btn.dataset.b;
        kIn.value = btn.dataset.k;
        compute();
      });
    });
    lIn.addEventListener("input", compute);
    bIn.addEventListener("input", compute);
    kIn.addEventListener("input", compute);
    compute();
  },

  // =========================================================
  // MODUL 3: Divide & Conquer Split Visualizer
  // =========================================================
  mountDncTreeSim(container, rerenderMath) {
    container.innerHTML = String.raw`
      <div class="sim-box">
        <div class="sim-header">
          <h3>🌳 Simulator 3: Pohon Rekursi — Pembagian Seimbang vs Tak Seimbang</h3>
          <span class="tag">Visualisasi</span>
        </div>
        <div class="tab-row">
          <button class="tab-btn active" data-mode="balanced">Merge Sort ($n/2$, $n/2$)</button>
          <button class="tab-btn" data-mode="karatsuba">Karatsuba ($3$ cabang $n/2$)</button>
          <button class="tab-btn" data-mode="unbalanced">Tak Seimbang ($n-1$ &amp; $1$)</button>
        </div>
        <div class="sim-svg-wrap">
          <svg id="sim3-svg" viewBox="0 0 640 245" width="100%" height="230" aria-label="Pohon rekursi Divide and Conquer"></svg>
        </div>
        <div id="sim3-info" class="sim-status"></div>
      </div>
    `;

    const svg = container.querySelector("#sim3-svg");
    const info = container.querySelector("#sim3-info");

    const draw = (mode) => {
      let g = "";
      const node = (x, y, label, fill = "#1e293b", stroke = "#6366f1") =>
        `<rect x="${x - 28}" y="${y - 14}" width="56" height="28" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">${label}</text>`;
      const edge = (x1, y1, x2, y2) =>
        `<line x1="${x1}" y1="${y1 + 14}" x2="${x2}" y2="${y2 - 14}" stroke="#64748b" stroke-width="2"/>`;

      if (mode === "balanced") {
        // Depth 3 binary tree
        g += edge(320, 30, 170, 95) + edge(320, 30, 470, 95);
        g += edge(170, 95, 95, 165) + edge(170, 95, 245, 165);
        g += edge(470, 95, 395, 165) + edge(470, 95, 545, 165);
        g += node(320, 30, "n");
        g += node(170, 95, "n/2") + node(470, 95, "n/2");
        g += node(95, 165, "n/4") + node(245, 165, "n/4") + node(395, 165, "n/4") + node(545, 165, "n/4");
        g += `<text x="615" y="34" text-anchor="end" fill="#10b981" font-size="11" font-weight="700">Kerja = n</text>`;
        g += `<text x="615" y="99" text-anchor="end" fill="#10b981" font-size="11" font-weight="700">Kerja = n</text>`;
        g += `<text x="615" y="169" text-anchor="end" fill="#10b981" font-size="11" font-weight="700">Kerja = n</text>`;
        g += `<text x="320" y="220" text-anchor="middle" fill="#cbd5e1" font-size="12">Tinggi pohon = log₂ n → Total = Θ(n log n)</text>`;
        info.innerHTML = String.raw`<strong>Pembagian Seimbang ($T(n) = 2T(n/2) + \Theta(n)$):</strong> Kedalaman pohon cuma $\log_2 n$ tingkat, dan total kerja di tiap tingkat tetap $\Theta(n)$, sehingga hasilnya efisien $\Theta(n \log n)$.`;
      } else if (mode === "karatsuba") {
        g += edge(320, 30, 130, 95) + edge(320, 30, 320, 95) + edge(320, 30, 510, 95);
        const xs = [60, 130, 200, 260, 320, 380, 440, 510, 580];
        const parents = [130, 130, 130, 320, 320, 320, 510, 510, 510];
        xs.forEach((x, idx) => {
          g += edge(parents[idx], 95, x, 165);
        });
        g += node(320, 30, "n", "#1e293b", "#f59e0b");
        [130, 320, 510].forEach((px) => (g += node(px, 95, "n/2", "#1e293b", "#f59e0b")));
        xs.forEach((x) => (g += `<rect x="${x - 21}" y="151" width="42" height="26" rx="7" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/><text x="${x}" y="168" text-anchor="middle" fill="#f8fafc" font-size="10" font-weight="700">n/4</text>`));
        g += `<text x="320" y="220" text-anchor="middle" fill="#cbd5e1" font-size="12">3 cabang per level → Daun = 3^(log₂ n) = n^1.59</text>`;
        info.innerHTML = String.raw`<strong>Karatsuba ($T(n) = 3T(n/2) + \Theta(n)$):</strong> Menghemat $1$ cabang perkalian ($4 \to 3$) menurunkan total daun menjadi $3^{\log_2 n} = n^{\lg 3} \approx n^{1.59}$ (di mana $n$ adalah jumlah digit).`;
      } else {
        // Skewed tree: n -> n-1 -> n-2 -> n-3
        const pts = [
          { x: 180, y: 30, l: "n" },
          { x: 250, y: 85, l: "n-1" },
          { x: 320, y: 140, l: "n-2" },
          { x: 390, y: 195, l: "n-3" }
        ];
        pts.forEach((p, idx) => {
          if (idx < pts.length - 1) {
            g += edge(p.x, p.y, p.x - 75, p.y + 55);
            g += edge(p.x, p.y, pts[idx + 1].x, pts[idx + 1].y);
            g += node(p.x - 75, p.y + 55, "1", "#1e293b", "#f43f5e");
          }
          g += node(p.x, p.y, p.l, "#1e293b", "#f43f5e");
        });
        g += `<text x="590" y="34" text-anchor="end" fill="#f43f5e" font-size="11" font-weight="700">Kerja = n</text>`;
        g += `<text x="590" y="89" text-anchor="end" fill="#f43f5e" font-size="11" font-weight="700">Kerja = n-1</text>`;
        g += `<text x="590" y="144" text-anchor="end" fill="#f43f5e" font-size="11" font-weight="700">Kerja = n-2</text>`;
        g += `<text x="590" y="199" text-anchor="end" fill="#f43f5e" font-size="11" font-weight="700">Tinggi pohon = n → Θ(n²)</text>`;
        info.innerHTML = String.raw`<strong>Pembagian Tak Seimbang ($T(n) = T(n-1) + \Theta(n)$):</strong> Terjadi pada Quicksort worst-case atau Merge Sort yang memecah jadi $n-1$ dan $1$. Pohon miring setinggi $n$ tingkat sehingga total kerjanya membengkak menjadi $\Theta(n^2)$!`;
      }

      svg.innerHTML = g;
      rerenderMath(container);
    };

    container.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        draw(btn.dataset.mode);
      });
    });
    draw("balanced");
  },

  // =========================================================
  // MODUL 4: SPBU Farthest Reach Simulator (Tugas Greedy)
  // =========================================================
  mountSpbuSim(container, rerenderMath) {
    const stations = [
      { id: 0, name: "Start", km: 0, price: 0 },
      { id: 1, name: "SPBU 1", km: 80, price: 14000 },
      { id: 2, name: "SPBU 2", km: 130, price: 10000 },
      { id: 3, name: "SPBU 3", km: 200, price: 15000 },
      { id: 4, name: "SPBU 4", km: 260, price: 11000 },
      { id: 5, name: "SPBU 5", km: 330, price: 14500 },
      { id: 6, name: "SPBU 6", km: 390, price: 9500 },
      { id: 7, name: "SPBU 7", km: 440, price: 12000 },
      { id: 8, name: "SPBU 8", km: 470, price: 12000 },
      { id: 9, name: "Tujuan", km: 500, price: 0 }
    ];

    const steps = [
      {
        posKm: 0,
        fuel: 150,
        bought: 0,
        cost: 0,
        totalCost: 0,
        reachEnd: 150,
        targetId: 2,
        msg: "Posisi awal $0\\text{ km}$ dengan tangki penuh $150\\text{ L}$. Dalam jangkauan $[0, 150]$ ada SPBU 1 ($14\\text{k}$) dan SPBU 2 ($10\\text{k}$). Mobil langsung menuju SPBU termurah di jangkauan yaitu <strong>SPBU 2 ($130\\text{ km}$)</strong> tanpa beli bensin."
      },
      {
        posKm: 130,
        fuel: 20,
        bought: 130,
        cost: 1300000,
        totalCost: 1300000,
        reachEnd: 280,
        targetId: 4,
        msg: "Tiba di <strong>SPBU 2 ($130\\text{ km}$, Rp $10.000$)</strong> dengan sisa bensin $20\\text{ L}$. Dalam jangkauan $[130, 280]$ ada SPBU 3 ($15\\text{k}$) dan SPBU 4 ($11\\text{k}$) — <strong>tidak ada yang lebih murah</strong>. Maka isi penuh $150 - 20 = 130\\text{ L}$ (Rp $1.300.000$), lalu lanjut ke SPBU 4."
      },
      {
        posKm: 260,
        fuel: 20,
        bought: 110,
        cost: 1210000,
        totalCost: 2510000,
        reachEnd: 410,
        targetId: 6,
        msg: "Tiba di <strong>SPBU 4 ($260\\text{ km}$, Rp $11.000$)</strong> dengan sisa $20\\text{ L}$. Dalam jangkauan $[260, 410]$ ada <strong>SPBU 6 (Rp $9.500$) yang lebih murah</strong>! Isi secukupnya untuk menempuh $390 - 260 = 130\\text{ km}$: beli $130 - 20 = 110\\text{ L}$ (Rp $1.210.000$)."
      },
      {
        posKm: 390,
        fuel: 0,
        bought: 110,
        cost: 1045000,
        totalCost: 3555000,
        reachEnd: 540,
        targetId: 9,
        msg: "Tiba di <strong>SPBU 6 ($390\\text{ km}$, Rp $9.500$)</strong> dengan tangki $0\\text{ L}$. Tujuan $500\\text{ km}$ sudah dalam jangkauan ($390 + 150 = 540\\text{ km}$) dan SPBU 7–8 lebih mahal ($12\\text{k}$). Beli secukupnya $500 - 390 = 110\\text{ L}$ (Rp $1.045.000$)."
      },
      {
        posKm: 500,
        fuel: 0,
        bought: 0,
        cost: 0,
        totalCost: 3555000,
        reachEnd: 500,
        targetId: 9,
        msg: "🎉 <strong>Selesai!</strong> Mobil tiba di tujuan $500\\text{ km}$ melalui jalur SPBU $2 \\to 4 \\to 6$ dengan total bensin dibeli $350\\text{ L}$ dan total biaya minimum <strong>Rp 3.555.000</strong> (sama persis dengan Tugas Greedy-mu!)."
      }
    ];

    let stepIdx = 0;

    container.innerHTML = String.raw`
      <div class="sim-box">
        <div class="sim-header">
          <h3>⛽ Simulator 4: Studi Kasus Tugas SPBU Farthest Reach ($D=500\text{ km}, K=150\text{ L}$)</h3>
          <span class="tag emerald">Tugas Greedy</span>
        </div>
        <div class="sim-controls">
          <button id="spbu-prev" class="btn btn-outline btn-sm">← Mundur</button>
          <button id="spbu-next" class="btn btn-primary btn-sm">Langkah Berikutnya →</button>
          <button id="spbu-reset" class="btn btn-outline btn-sm">↺ Reset</button>
          <span id="spbu-step-badge" class="tag">Langkah 1 / 5</span>
        </div>
        <div class="sim-svg-wrap">
          <svg id="spbu-svg" viewBox="0 0 640 165" width="100%" height="155" aria-label="Peta SPBU 0 sampai 500 km"></svg>
        </div>
        <div id="spbu-status" class="sim-status"></div>
      </div>
    `;

    const svg = container.querySelector("#spbu-svg");
    const status = container.querySelector("#spbu-status");
    const badge = container.querySelector("#spbu-step-badge");
    const prevBtn = container.querySelector("#spbu-prev");
    const nextBtn = container.querySelector("#spbu-next");
    const resetBtn = container.querySelector("#spbu-reset");

    const render = () => {
      const s = steps[stepIdx];
      badge.textContent = `Langkah ${stepIdx + 1} / ${steps.length}`;
      prevBtn.disabled = stepIdx === 0;
      nextBtn.disabled = stepIdx === steps.length - 1;

      const xOf = (km) => 35 + (km / 500) * 570;
      let g = "";

      // Jangkauan tangki penuh
      const rx1 = xOf(s.posKm);
      const rx2 = xOf(Math.min(500, s.reachEnd));
      if (s.posKm < 500) {
        g += `<rect x="${rx1}" y="60" width="${Math.max(0, rx2 - rx1)}" height="32" rx="6" fill="rgba(99,102,241,0.18)" stroke="#6366f1" stroke-dasharray="4 3"/>`;
        g += `<text x="${(rx1 + rx2) / 2}" y="53" text-anchor="middle" fill="#818cf8" font-size="10" font-weight="700">Jangkauan Maks (+150 km)</text>`;
      }

      // Garis jalan
      g += `<line x1="35" y1="76" x2="605" y2="76" stroke="#475569" stroke-width="4" stroke-linecap="round"/>`;

      stations.forEach((st) => {
        const cx = xOf(st.km);
        const isCurrent = st.km === s.posKm;
        const isTarget = st.id === s.targetId && s.posKm < 500;
        const fill = isCurrent ? "#10b981" : isTarget ? "#f59e0b" : st.id === 0 || st.id === 9 ? "#6366f1" : "#1e293b";
        const stroke = isCurrent ? "#10b981" : isTarget ? "#f59e0b" : "#94a3b8";
        g += `<circle cx="${cx}" cy="76" r="${isCurrent ? 9 : 7}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
        const yOff = st.id % 2 === 0 ? 105 : 124;
        g += `<text x="${cx}" y="${yOff}" text-anchor="middle" fill="${isCurrent ? "#10b981" : "#cbd5e1"}" font-size="9.5" font-weight="700">${st.id === 0 ? "0km" : st.id === 9 ? "500km" : `S${st.id}(${st.km})`}</text>`;
        if (st.price > 0) {
          g += `<text x="${cx}" y="${yOff + 12}" text-anchor="middle" fill="#94a3b8" font-size="8.5">${(st.price / 1000).toFixed(1).replace(".0", "")}k</text>`;
        }
      });

      // Mobil emoji
      g += `<text x="${xOf(s.posKm)}" y="71" text-anchor="middle" font-size="16">🚗</text>`;

      svg.innerHTML = g;
      status.innerHTML = String.raw`
        <div>${s.msg}</div>
        <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:14px;font-size:0.86rem">
          <span>📍 Posisi: <strong>${s.posKm} km</strong></span>
          <span>⛽ Sisa saat tiba: <strong>${s.fuel} L</strong></span>
          <span>🛒 Beli di sini: <strong>${s.bought} L</strong> (Rp ${s.cost.toLocaleString("id-ID")})</span>
          <span>💰 Total Biaya: <strong style="color:var(--emerald)">Rp ${s.totalCost.toLocaleString("id-ID")}</strong></span>
        </div>
      `;
      rerenderMath(container);
    };

    prevBtn.addEventListener("click", () => { if (stepIdx > 0) { stepIdx--; render(); } });
    nextBtn.addEventListener("click", () => { if (stepIdx < steps.length - 1) { stepIdx++; render(); } });
    resetBtn.addEventListener("click", () => { stepIdx = 0; render(); });
    render();
  },

  // =========================================================
  // MODUL 5: Graph Stepper (Prim vs Kruskal vs Dijkstra)
  // =========================================================
  mountGraphSim(container, rerenderMath) {
    const nodes = {
      1: { x: 65, y: 120 },
      2: { x: 185, y: 55 },
      3: { x: 185, y: 185 },
      4: { x: 320, y: 45 },
      5: { x: 320, y: 145 },
      6: { x: 430, y: 195 },
      7: { x: 470, y: 80 },
      8: { x: 575, y: 125 }
    };

    const allEdges = [
      [1, 2, 4], [1, 3, 2],
      [2, 3, 1], [2, 4, 5], [2, 5, 3],
      [3, 5, 8], [3, 6, 10],
      [4, 5, 2], [4, 7, 6],
      [5, 6, 4], [5, 7, 7],
      [6, 7, 3], [6, 8, 5],
      [7, 8, 1]
    ];

    const scenarios = {
      prim: [
        { treeEdges: [], activeEdge: null, visited: [1], desc: "Mulai Prim dari <strong>Node 1</strong>. Pilih sisi termurah yang keluar dari $\{1\}$: $(1,2)=4$ vs $(1,3)=2$." },
        { treeEdges: [[1, 3, 2]], activeEdge: [1, 3], visited: [1, 3], desc: "Tambahkan <strong>(1,3) bobot 2</strong>. Total bobot MST sementara = $2$." },
        { treeEdges: [[1, 3, 2], [2, 3, 1]], activeEdge: [2, 3], visited: [1, 2, 3], desc: "Dari $\{1,3\}$, sisi termurah ke luar adalah <strong>(2,3) bobot 1</strong>. Total bobot = $3$." },
        { treeEdges: [[1, 3, 2], [2, 3, 1], [2, 5, 3]], activeEdge: [2, 5], visited: [1, 2, 3, 5], desc: "Tambahkan <strong>(2,5) bobot 3</strong>. Total bobot = $6$." },
        { treeEdges: [[1, 3, 2], [2, 3, 1], [2, 5, 3], [4, 5, 2]], activeEdge: [4, 5], visited: [1, 2, 3, 4, 5], desc: "Tambahkan <strong>(4,5) bobot 2</strong>. Total bobot = $8$." },
        { treeEdges: [[1, 3, 2], [2, 3, 1], [2, 5, 3], [4, 5, 2], [5, 6, 4]], activeEdge: [5, 6], visited: [1, 2, 3, 4, 5, 6], desc: "Tambahkan <strong>(5,6) bobot 4</strong>. Total bobot = $12$." },
        { treeEdges: [[1, 3, 2], [2, 3, 1], [2, 5, 3], [4, 5, 2], [5, 6, 4], [6, 7, 3]], activeEdge: [6, 7], visited: [1, 2, 3, 4, 5, 6, 7], desc: "Tambahkan <strong>(6,7) bobot 3</strong>. Total bobot = $15$." },
        { treeEdges: [[1, 3, 2], [2, 3, 1], [2, 5, 3], [4, 5, 2], [5, 6, 4], [6, 7, 3], [7, 8, 1]], activeEdge: [7, 8], visited: [1, 2, 3, 4, 5, 6, 7, 8], desc: "✅ <strong>Prim Selesai!</strong> Semua 8 simpul terhubung dengan 7 sisi dan total bobot MST = <strong>16</strong>." }
      ],
      kruskal: [
        { treeEdges: [], activeEdge: null, visited: [], desc: "Kruskal mengurutkan seluruh sisi dari terkecil: $(2,3)=1, (7,8)=1, (1,3)=2, (4,5)=2, (2,5)=3, (6,7)=3, (5,6)=4, \dots$" },
        { treeEdges: [[2, 3, 1]], activeEdge: [2, 3], visited: [2, 3], desc: "Ambil sisi terkecil <strong>(2,3) bobot 1</strong> (tidak ada siklus)." },
        { treeEdges: [[2, 3, 1], [7, 8, 1]], activeEdge: [7, 8], visited: [2, 3, 7, 8], desc: "Ambil <strong>(7,8) bobot 1</strong> — perhatikan komponen $\{2,3\}$ dan $\{7,8\}$ masih terpisah (<em>forest</em>)." },
        { treeEdges: [[2, 3, 1], [7, 8, 1], [1, 3, 2]], activeEdge: [1, 3], visited: [1, 2, 3, 7, 8], desc: "Ambil <strong>(1,3) bobot 2</strong>." },
        { treeEdges: [[2, 3, 1], [7, 8, 1], [1, 3, 2], [4, 5, 2]], activeEdge: [4, 5], visited: [1, 2, 3, 4, 5, 7, 8], desc: "Ambil <strong>(4,5) bobot 2</strong>." },
        { treeEdges: [[2, 3, 1], [7, 8, 1], [1, 3, 2], [4, 5, 2], [2, 5, 3]], activeEdge: [2, 5], visited: [1, 2, 3, 4, 5, 7, 8], desc: "Ambil <strong>(2,5) bobot 3</strong> (menggabungkan komponen 1-2-3 dan 4-5)." },
        { treeEdges: [[2, 3, 1], [7, 8, 1], [1, 3, 2], [4, 5, 2], [2, 5, 3], [6, 7, 3]], activeEdge: [6, 7], visited: [1, 2, 3, 4, 5, 6, 7, 8], desc: "Ambil <strong>(6,7) bobot 3</strong>. (Sisi berikutnya $(1,2)=4$ ditolak karena $1$ dan $2$ sudah satu komponen!)." },
        { treeEdges: [[2, 3, 1], [7, 8, 1], [1, 3, 2], [4, 5, 2], [2, 5, 3], [6, 7, 3], [5, 6, 4]], activeEdge: [5, 6], visited: [1, 2, 3, 4, 5, 6, 7, 8], desc: "✅ <strong>Kruskal Selesai!</strong> Total bobot MST = <strong>16</strong> (sama persis dengan Prim, meski urutan sisinya berbeda)." }
      ],
      dijkstra: [
        { treeEdges: [], activeEdge: null, visited: [1], dist: [0, 4, 2, "∞", "∞", "∞", "∞", "∞"], desc: "Proses <strong>Node 1 ($D=0$)</strong>: relaksasi Node 2 = $4$, Node 3 = $2$." },
        { treeEdges: [[1, 3, 2]], activeEdge: [1, 3], visited: [1, 3], dist: [0, 3, 2, "∞", 10, 12, "∞", "∞"], desc: "Pilih <strong>Node 3 ($D=2$)</strong>: perbarui Node 2 = $\\min(4, 2+1)=3$, Node 5 = $10$, Node 6 = $12$." },
        { treeEdges: [[1, 3, 2], [2, 3, 1]], activeEdge: [2, 3], visited: [1, 2, 3], dist: [0, 3, 2, 8, 6, 12, "∞", "∞"], desc: "Pilih <strong>Node 2 ($D=3$)</strong>: perbarui Node 4 = $3+5=8$, Node 5 = $\\min(10, 3+3)=6$." },
        { treeEdges: [[1, 3, 2], [2, 3, 1], [2, 5, 3]], activeEdge: [2, 5], visited: [1, 2, 3, 5], dist: [0, 3, 2, 8, 6, 10, 13, "∞"], desc: "Pilih <strong>Node 5 ($D=6$)</strong>: Node 4 tetap $\\min(8, 6+2)=8$, Node 6 = $\\min(12, 6+4)=10$, Node 7 = $6+7=13$." },
        { treeEdges: [[1, 3, 2], [2, 3, 1], [2, 5, 3], [2, 4, 5]], activeEdge: [2, 4], visited: [1, 2, 3, 4, 5], dist: [0, 3, 2, 8, 6, 10, 13, "∞"], desc: "Pilih <strong>Node 4 ($D=8$)</strong> lewat sisi $(2,4)$: cek Node 7 $= \\min(13, 8+6) = 13$ (tetap)." },
        { treeEdges: [[1, 3, 2], [2, 3, 1], [2, 5, 3], [2, 4, 5], [5, 6, 4]], activeEdge: [5, 6], visited: [1, 2, 3, 4, 5, 6], dist: [0, 3, 2, 8, 6, 10, 13, 15], desc: "Pilih <strong>Node 6 ($D=10$)</strong>: Node 7 tetap $13$, Node 8 diperbarui jadi $10+5=15$." },
        { treeEdges: [[1, 3, 2], [2, 3, 1], [2, 5, 3], [2, 4, 5], [5, 6, 4], [5, 7, 7]], activeEdge: [5, 7], visited: [1, 2, 3, 4, 5, 6, 7], dist: [0, 3, 2, 8, 6, 10, 13, 14], desc: "Pilih <strong>Node 7 ($D=13$)</strong>: Node 8 diperbarui $\\min(15, 13+1) = 14$!" },
        { treeEdges: [[1, 3, 2], [2, 3, 1], [2, 5, 3], [2, 4, 5], [5, 6, 4], [5, 7, 7], [7, 8, 1]], activeEdge: [7, 8], visited: [1, 2, 3, 4, 5, 6, 7, 8], dist: [0, 3, 2, 8, 6, 10, 13, 14], desc: "✅ <strong>Dijkstra SPT Selesai!</strong> Jarak terpendek dari Node 1 ke Node 8 adalah <strong>14</strong> ($1\\to 3\\to 2\\to 5\\to 7\\to 8$)." }
      ]
    };

    let mode = "prim";
    let idx = 0;

    container.innerHTML = String.raw`
      <div class="sim-box">
        <div class="sim-header">
          <h3>🕸️ Simulator 5: Graf Tugas MST &amp; SPT (Prim vs Kruskal vs Dijkstra)</h3>
          <span class="tag emerald">8 Simpul</span>
        </div>
        <div class="tab-row">
          <button class="tab-btn active" data-gmode="prim">Prim (MST)</button>
          <button class="tab-btn" data-gmode="kruskal">Kruskal (MST)</button>
          <button class="tab-btn" data-gmode="dijkstra">Dijkstra (SPT dari Node 1)</button>
        </div>
        <div class="sim-controls">
          <button id="g-prev" class="btn btn-outline btn-sm">← Mundur</button>
          <button id="g-next" class="btn btn-primary btn-sm">Langkah Berikutnya →</button>
          <button id="g-reset" class="btn btn-outline btn-sm">↺ Reset</button>
          <span id="g-step-badge" class="tag">Langkah 1 / 8</span>
        </div>
        <div class="sim-svg-wrap">
          <svg id="g-svg" viewBox="0 0 640 235" width="100%" height="225" aria-label="Graf berbobot 8 simpul"></svg>
        </div>
        <div id="g-status" class="sim-status"></div>
      </div>
    `;

    const svg = container.querySelector("#g-svg");
    const status = container.querySelector("#g-status");
    const badge = container.querySelector("#g-step-badge");
    const prevBtn = container.querySelector("#g-prev");
    const nextBtn = container.querySelector("#g-next");

    const hasEdge = (list, u, v) => list.some(([a, b]) => (a === u && b === v) || (a === v && b === u));

    const render = () => {
      const steps = scenarios[mode];
      const s = steps[idx];
      badge.textContent = `Langkah ${idx + 1} / ${steps.length}`;
      prevBtn.disabled = idx === 0;
      nextBtn.disabled = idx === steps.length - 1;

      let g = "";
      allEdges.forEach(([u, v, w]) => {
        const p1 = nodes[u], p2 = nodes[v];
        const inTree = hasEdge(s.treeEdges, u, v);
        const isActive = s.activeEdge && ((s.activeEdge[0] === u && s.activeEdge[1] === v) || (s.activeEdge[0] === v && s.activeEdge[1] === u));
        const stroke = isActive ? "#f59e0b" : inTree ? "#10b981" : "#475569";
        const sw = isActive ? 4.5 : inTree ? 3.5 : 1.6;
        g += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${stroke}" stroke-width="${sw}" opacity="${inTree || isActive ? 1 : 0.55}"/>`;
        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2;
        g += `<circle cx="${mx}" cy="${my}" r="9" fill="#0f172a"/><text x="${mx}" y="${my + 3.5}" text-anchor="middle" fill="${inTree || isActive ? "#f8fafc" : "#94a3b8"}" font-size="10" font-weight="700">${w}</text>`;
      });

      Object.keys(nodes).forEach((k) => {
        const id = parseInt(k, 10);
        const p = nodes[id];
        const vis = s.visited.includes(id);
        g += `<circle cx="${p.x}" cy="${p.y}" r="17" fill="${vis ? "#10b981" : "#1e293b"}" stroke="${vis ? "#34d399" : "#6366f1"}" stroke-width="2.5"/>`;
        g += `<text x="${p.x}" y="${p.y + 4.5}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">${id}</text>`;
        if (s.dist) {
          g += `<text x="${p.x}" y="${p.y - 22}" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">D=${s.dist[id - 1]}</text>`;
        }
      });

      svg.innerHTML = g;
      const totalW = s.treeEdges.reduce((acc, e) => acc + e[2], 0);
      const edgeStr = s.treeEdges.length ? s.treeEdges.map((e) => `(${e[0]},${e[1]})`).join(", ") : "—";
      status.innerHTML = String.raw`
        <div>${s.desc}</div>
        <div style="margin-top:8px;font-size:0.86rem">
          <span>🌲 Sisi terpilih (${s.treeEdges.length}/7): <code>${edgeStr}</code></span> &nbsp;|&nbsp;
          <span>⚖️ Total bobot sisi: <strong>${totalW}</strong></span>
        </div>
      `;
      rerenderMath(container);
    };

    container.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        mode = btn.dataset.gmode;
        idx = 0;
        render();
      });
    });
    prevBtn.addEventListener("click", () => { if (idx > 0) { idx--; render(); } });
    nextBtn.addEventListener("click", () => { if (idx < scenarios[mode].length - 1) { idx++; render(); } });
    container.querySelector("#g-reset").addEventListener("click", () => { idx = 0; render(); });
    render();
  },

  // =========================================================
  // MODUL 6: DP Table & HMM Viterbi/Forward Stepper
  // =========================================================
  mountDpHmmSim(container, rerenderMath) {
    let tab = "knapsack";
    let step = 0;

    // Tab 1 data: Unbounded Knapsack Tugas DP (8 kg)
    const ksSteps = [
      { x: 0, vals: [0], note: "Basis awal: kapasitas tepung $x = 0\\text{ kg} \\implies f(0) = 0$." },
      { x: 1, vals: [0, 0], note: "Kapasitas $1\\text{ kg}$: kue terkecil beratnya $2\\text{ kg}$, jadi $f(1) = 0$." },
      { x: 2, vals: [0, 0, 30], note: "Kapasitas $2\\text{ kg}$: hanya Donat A ($2\\text{ kg}$) yang muat $\\implies f(2) = f(0)+30 = 30$." },
      { x: 3, vals: [0, 0, 30, 50], note: "Kapasitas $3\\text{ kg}$: Donat ($30$) vs Bolu B ($f(0)+50=50$) $\\implies f(3) = 50$." },
      { x: 4, vals: [0, 0, 30, 50, 70], note: "Kapasitas $4\\text{ kg}$: $2$ Donat ($f(2)+30=60$) vs Bolu ($50$) vs <strong>Brownies C ($70$)</strong> $\\implies f(4) = 70$." },
      { x: 5, vals: [0, 0, 30, 50, 70, 80], note: "Kapasitas $5\\text{ kg}$: $\\max(f(3)+30=80,\\; f(2)+50=80,\\; f(1)+70=70) = 80$." },
      { x: 6, vals: [0, 0, 30, 50, 70, 80, 100], note: "Kapasitas $6\\text{ kg}$: $\\max(f(4)+30=100,\\; f(3)+50=100,\\; f(2)+70=100) = 100$." },
      { x: 7, vals: [0, 0, 30, 50, 70, 80, 100, 130], note: "Kapasitas $7\\text{ kg}$: Kue Tart D ($f(0)+130=130$) menang $\\implies f(7) = 130$." },
      { x: 8, vals: [0, 0, 30, 50, 70, 80, 100, 130, 140], note: "✅ Kapasitas $8\\text{ kg}$: $\\max(f(6)+30=130,\\; f(5)+50=130,\\; \\mathbf{f(4)+70=140},\\; f(1)+130=130) = \\mathbf{140}$ (2 Brownies C)!" }
    ];

    // Tab 2 data: LIS Kopi
    const lisArr = [10, 22, 9, 33, 21, 50, 41, 60];
    const lisL = [1, 2, 1, 3, 2, 4, 4, 5];
    const lisNotes = [
      "$i=1$ ($10$): belum ada elemen sebelumnya yang lebih kecil $\\implies L(1) = 1$.",
      "$i=2$ ($22$): $10 < 22$, maka $L(2) = 1 + L(1) = 2$.",
      "$i=3$ ($9$): tidak ada elemen sebelumnya $< 9$ $\\implies L(3) = 1$.",
      "$i=4$ ($33$): $10, 22, 9 < 33$; nilai $L$ terbesar di antaranya adalah $L(2)=2 \\implies L(4) = 1 + 2 = 3$.",
      "$i=5$ ($21$): $10, 9 < 21$; $L$ terbesar adalah $L(1)=1 \\implies L(5) = 1 + 1 = 2$.",
      "$i=6$ ($50$): $L(4)=3$ (di $33$) paling besar $\\implies L(6) = 1 + 3 = 4$.",
      "$i=7$ ($41$): $L(4)=3$ (di $33$) paling besar $\\implies L(7) = 1 + 3 = 4$.",
      "✅ $i=8$ ($60$): $L(6)=L(7)=4$ paling besar $\\implies L(8) = 1 + 4 = \\mathbf{5}$ (panjang LIS = $5$)."
    ];

    // Tab 3 data: HMM Viterbi & Forward pada GGCA
    const hmmSeq = ["G", "G", "C", "A"];
    const viterbiCols = [
      { H: -2.737, L: -3.322, note: "Posisi 1 ('G') versi Viterbi ($\log_2$): $H = -1 + (-1.737) = -2.737$, $L = -1 + (-2.322) = -3.322$." },
      { H: -5.474, L: -6.059, note: "Posisi 2 ('G'): $H = -1.737 + \\max(-2.737-1,\\; -3.322-1.322) = -5.474$ (dari $H$)." },
      { H: -8.211, L: -8.796, note: "Posisi 3 ('C'): kedua state memilih pendahulu dari $H$ ($-8.211$ di $H$)." },
      { H: -11.533, L: -10.948, note: "✅ Posisi 4 ('A'): state $L$ lebih unggul ($-10.948 > -11.533$). Backtracking menghasilkan jalur <strong>H → H → H → L</strong>!" }
    ];
    const forwardCols = [
      { H: "0.15", L: "0.1", note: "Posisi 1 ('G') versi Forward: $f_H(1)=0{,}5\\times 0{,}3=0{,}15$, $f_L(1)=0{,}5\\times 0{,}2=0{,}1$." },
      { H: "0.0345", L: "0.027", note: "Posisi 2 ('G'): $f_H(2) = 0{,}15\\cdot 0{,}5\\cdot 0{,}3 + 0{,}1\\cdot 0{,}4\\cdot 0{,}3 = \\mathbf{0{,}0345}$ (pakai jumlah $\\sum$, bukan $\\max$!)." },
      { H: "0.008415", L: "0.00669", note: "Posisi 3 ('C'): menjumlahkan peluang dari $H$ dan $L$ menuju 'C'." },
      { H: "0.0013767", L: "0.0024665", note: "✅ Posisi 4 ('A'): Total peluang sekuens $P(\\text{GGCA}) = 0{,}0013767 + 0{,}0024665 = \\mathbf{0{,}0038432}$!" }
    ];

    container.innerHTML = String.raw`
      <div class="sim-box">
        <div class="sim-header">
          <h3>📊 Simulator 6: Tabel DP &amp; HMM Stepper</h3>
          <span class="tag emerald">Tugas DP &amp; HMM</span>
        </div>
        <div class="tab-row">
          <button class="tab-btn active" data-dptab="knapsack">Unbounded Knapsack (8 kg)</button>
          <button class="tab-btn" data-dptab="lis">LIS Penjualan Kopi</button>
          <button class="tab-btn" data-dptab="viterbi">HMM Viterbi (log₂ max)</button>
          <button class="tab-btn" data-dptab="forward">HMM Forward (Σ sum)</button>
        </div>
        <div class="sim-controls">
          <button id="dp-prev" class="btn btn-outline btn-sm">← Mundur</button>
          <button id="dp-next" class="btn btn-primary btn-sm">Isi Sel Berikutnya →</button>
          <button id="dp-reset" class="btn btn-outline btn-sm">↺ Reset</button>
          <span id="dp-badge" class="tag">Langkah 1</span>
        </div>
        <div id="dp-table-wrap" class="table-wrap"></div>
        <div id="dp-status" class="sim-status"></div>
      </div>
    `;

    const wrap = container.querySelector("#dp-table-wrap");
    const status = container.querySelector("#dp-status");
    const badge = container.querySelector("#dp-badge");
    const prevBtn = container.querySelector("#dp-prev");
    const nextBtn = container.querySelector("#dp-next");

    const maxStep = () => {
      if (tab === "knapsack") return ksSteps.length - 1;
      if (tab === "lis") return lisArr.length - 1;
      return 3;
    };

    const render = () => {
      const m = maxStep();
      badge.textContent = `Langkah ${step + 1} / ${m + 1}`;
      prevBtn.disabled = step === 0;
      nextBtn.disabled = step === m;

      if (tab === "knapsack") {
        const cur = ksSteps[step];
        let hdr = "<tr><th>Kapasitas $x$ (kg)</th>";
        let row = "<tr><td><strong>$f(x)$ (ribu Rp)</strong></td>";
        for (let i = 0; i <= 8; i++) {
          hdr += `<th class="dp-cell">${i}</th>`;
          const val = i < cur.vals.length ? cur.vals[i] : "—";
          const cls = i === cur.x ? "dp-cell active-cell" : i < cur.vals.length ? "dp-cell path-cell" : "dp-cell";
          row += `<td class="${cls}">${val}</td>`;
        }
        wrap.innerHTML = `<table><thead>${hdr}</tr></thead><tbody>${row}</tr></tbody></table>`;
        status.innerHTML = cur.note;
      } else if (tab === "lis") {
        let hdr = "<tr><th>Hari $i$</th>";
        let rA = "<tr><td><strong>Penjualan $A[i]$</strong></td>";
        let rL = "<tr><td><strong>LIS $L(i)$</strong></td>";
        lisArr.forEach((v, i) => {
          hdr += `<th class="dp-cell">${i + 1}</th>`;
          rA += `<td class="dp-cell">${v}</td>`;
          const cls = i === step ? "dp-cell active-cell" : i < step ? "dp-cell path-cell" : "dp-cell";
          rL += `<td class="${cls}">${i <= step ? lisL[i] : "—"}</td>`;
        });
        wrap.innerHTML = `<table><thead>${hdr}</tr></thead><tbody>${rA}</tr>${rL}</tr></tbody></table>`;
        status.innerHTML = lisNotes[step];
      } else {
        const cols = tab === "viterbi" ? viterbiCols : forwardCols;
        let hdr = "<tr><th>State</th>";
        let rH = "<tr><td><strong>H (High GC)</strong></td>";
        let rL = "<tr><td><strong>L (Low GC)</strong></td>";
        hmmSeq.forEach((ch, i) => {
          hdr += `<th class="dp-cell">${ch} (pos ${i + 1})</th>`;
          const cls = i === step ? "dp-cell active-cell" : i < step ? "dp-cell path-cell" : "dp-cell";
          rH += `<td class="${cls}">${i <= step ? cols[i].H : "—"}</td>`;
          rL += `<td class="${cls}">${i <= step ? cols[i].L : "—"}</td>`;
        });
        wrap.innerHTML = `<table><thead>${hdr}</tr></thead><tbody>${rH}</tr>${rL}</tr></tbody></table>`;
        status.innerHTML = cols[step].note;
      }

      rerenderMath(container);
    };

    container.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        tab = btn.dataset.dptab;
        step = 0;
        render();
      });
    });
    prevBtn.addEventListener("click", () => { if (step > 0) { step--; render(); } });
    nextBtn.addEventListener("click", () => { if (step < maxStep()) { step++; render(); } });
    container.querySelector("#dp-reset").addEventListener("click", () => { step = 0; render(); });
    render();
  }
};
