window.DAA_MODULES = [
  {
    id: 1,
    slug: "asymptotic",
    kisiGroup: "pra",
    kisiTag: "Operasi Elementer",
    kisiBadge: "Kisi-Kisi: Operasi Elementer (Lengkap) + Ringkas Asimtotik",
    title: "Operasi Elementer & Notasi Asimtotik",
    shortTitle: "Operasi Elementer & Big-O",
    estTime: "15 menit",
    badge: "Penakluk Big-O",
    summary: "Fokus kisi-kisi pra-UTS: bedah lengkap operasi elementer, barometer instruction, kapan O(1) gugur (unit-cost vs bit-cost Fibonacci), serta versi ringkas O, Ω, Θ dan fungsi menyamar.",
    sections: [
      {
        title: "1. Operasi Elementer & Barometer Instruction (Wajib Kisi-Kisi!)",
        html: String.raw`
<p>Daripada mengukur waktu pakai detik (yang tergantung spek laptop), DAA menghitung banyaknya <strong>operasi elementer</strong> yang dieksekusi.</p>
<div class="concept-grid">
  <div class="concept-card">
    <div class="concept-card-title">⚙️ Apa Itu Operasi Elementer?</div>
    <p>Operasi dasar yang diasumsikan memakan waktu tetap $O(1)$ (satu satuan waktu konstan): aritmetika dasar ($+, -, \times, \div$), perbandingan ($<, =, >$), pengisian nilai (<em>assignment</em>), akses indeks array <code>A[i]</code>, dan <code>return</code>.</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">📏 Apa Itu Barometer Instruction?</div>
    <p>Satu instruksi kunci yang paling sering dijalankan di dalam loop terdalam sehingga jumlah eksekusinya mewakili orde waktu seluruh algoritma (misalnya: tes kondisi <code>while</code> pada Insertion Sort atau perbandingan elemen pada Binary Search).</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">⚖️ Invariance Principle</div>
    <p>Dua implementasi algoritma yang sama pada bahasa atau komputer berbeda hanya terpaut <strong>faktor konstanta pengali</strong>, sehingga laju pertumbuhan asimtotiknya tetap sama.</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">🎯 Problem vs Instance</div>
    <p><em>Problem</em> = tugas umum (misal mengurutkan angka), sedangkan <em>Instance</em> = kasus input spesifik (misal <code>[5, 2, 9]</code>). Algoritma wajib benar untuk semua <em>instance</em> valid.</p>
  </div>
</div>
<div class="callout callout-trap">
  <div class="callout-title">⚠️ Kapan Asumsi Operasi Elementer $O(1)$ Bisa GUGUR?</div>
  <ul>
    <li><strong>Bilangan Bulat Sangat Besar (<em>Large Integers</em>):</strong> Jika angka melebihi <em>word size</em> prosesor (misal Fibonacci ke-$n$ besar atau kriptografi), penjumlahan tidak lagi $O(1)$ melainkan bergantung pada jumlah digit/bit angkanya.</li>
    <li><strong>Unit-Cost vs Bit-Cost pada Fibonacci Iteratif:</strong> Jika tiap penjumlahan dianggap $O(1)$, Fibonacci iteratif berjalan $\Theta(n)$ (di mana $n$ adalah indeks suku). Namun karena nilai $f_n \approx \phi^n$ memiliki $\Theta(n)$ bit (di mana $\phi = \frac{1+\sqrt{5}}{2}$), total operasi bit-nya sebenarnya $\Theta(n^2)$!</li>
    <li><strong>Presisi Bilangan Riil Tinggi:</strong> Perhitungan numerik dengan presisi ribuan angka desimal juga mematahkan asumsi waktu konstan.</li>
  </ul>
</div>`
      },
      {
        title: "2. Best Case, Average Case & Worst Case",
        html: String.raw`
<p>Cara paling gampang membedakannya: bayangkan kamu sedang <strong>mencari 1 nama di daftar berisi $n$ orang</strong> (di mana $n$ adalah jumlah elemen masukan):</p>
<div class="concept-grid">
  <div class="concept-card">
    <div class="concept-card-title">🍀 Best Case (Paling Hoki)</div>
    <p>Inputnya paling menguntungkan sehingga langsung ketemu di <strong>posisi pertama</strong> tanpa perlu memeriksa sisa data.</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">⚖️ Average Case (Rata-Rata)</div>
    <p>Inputnya <strong>acak</strong> sehingga rata-rata ketemu di <strong>tengah-tengah</strong> (bergantung distribusi probabilitas input).</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">💀 Worst Case (Paling Sial)</div>
    <p>Inputnya paling menyusahkan sehingga berada di <strong>posisi terakhir</strong> atau <strong>tidak ditemukan sama sekali</strong> (memberi jaminan batas aman).</p>
  </div>
</div>
<h3>Cara Menentukan dari Kode (2 Langkah)</h3>
<ol>
  <li><strong>Cek apakah kodenya bisa berhenti cepat</strong> (ada <code>return</code>, <code>break</code>, atau <code>while</code> yang tergantung isi data): jika <strong>TIDAK BISA</strong> berhenti cepat (misal <code>for i &lt;- 1 to n</code> biasa tanpa <code>break</code>), maka <strong>Best = Average = Worst</strong> (semuanya sama).</li>
  <li><strong>Jika BISA berhenti cepat:</strong> bayangkan input paling hoki yang membuat loop langsung berhenti (<em>Best Case</em>) dan input paling sial yang memaksa loop jalan sampai habis (<em>Worst Case</em>).</li>
</ol>
<pre class="code-block">for i &lt;- 1 to n do
    if arr[i] == target then return i    // bisa berhenti cepat!
return -1</pre>
<p>Pada <strong>Linear Search</strong> di atas: <strong>Best Case</strong> terjadi saat <code>target</code> ada di <code>arr[1]</code> $\implies$ $O(1)$; <strong>Worst Case</strong> saat <code>target</code> tidak ada di array $\implies$ $O(n)$; dan <strong>Average Case</strong> rata-rata memeriksa $\frac{n}{2}$ elemen $\implies$ $O(n)$ (di mana $n$ adalah panjang array).</p>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Algoritma</th><th>Best Case</th><th>Average Case</th><th>Worst Case</th><th>Penyebab Best vs Worst</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Linear Search</strong></td><td>$O(1)$</td><td>$O(n)$</td><td>$O(n)$</td><td>Best: di awal. Worst: di akhir / tidak ada.</td></tr>
      <tr><td><strong>Binary Search</strong></td><td>$O(1)^*$</td><td>$O(\log n)$</td><td>$O(\log n)$</td><td>Best: pas di tengah (*versi tanpa cek <code>==</code> di Brassard tetap $\Theta(\log n)$).</td></tr>
      <tr><td><strong>Insertion Sort</strong></td><td><strong>$O(n)$</strong></td><td>$O(n^2)$</td><td><strong>$O(n^2)$</strong></td><td><strong>Best:</strong> sudah terurut. <strong>Worst:</strong> terurut terbalik.</td></tr>
      <tr><td><strong>Bubble Sort</strong></td><td><strong>$O(n)$</strong>*</td><td>$O(n^2)$</td><td><strong>$O(n^2)$</strong></td><td><strong>Best:</strong> sudah terurut (*dengan flag <code>swapped</code>; versi polos tanpa flag tetap $\Theta(n^2)$). <strong>Worst:</strong> terurut terbalik.</td></tr>
      <tr><td><strong>Selection Sort</strong></td><td>$O(n^2)$</td><td>$O(n^2)$</td><td>$O(n^2)$</td><td>Selalu sama (tetap cek semua elemen).</td></tr>
      <tr><td><strong>Merge Sort</strong></td><td>$O(n \log n)$</td><td>$O(n \log n)$</td><td>$O(n \log n)$</td><td>Selalu sama (selalu belah $2$ seimbang).</td></tr>
      <tr><td><strong>Heapsort</strong></td><td>$O(n \log n)$</td><td>$O(n \log n)$</td><td>$O(n \log n)$</td><td>Selalu terjamin $O(n \log n)$.</td></tr>
      <tr><td><strong>Quicksort</strong></td><td>$O(n \log n)$</td><td><strong>$O(n \log n)$</strong></td><td><strong>$O(n^2)$</strong></td><td><strong>Worst:</strong> pivot selalu terkecil/terbesar (misal data terurut &amp; pivot elemen pertama).</td></tr>
    </tbody>
  </table>
</div>
<div class="callout callout-intuition">
  <div class="callout-title">💡 Ingat 2 Favorit Dosen di Pilgan</div>
  <p style="margin:0"><strong>1) Insertion Sort:</strong> Best <strong>$O(n)$</strong>, Worst <strong>$O(n^2)$</strong>. &nbsp;|&nbsp; <strong>2) Quicksort:</strong> Average <strong>$O(n \log n)$</strong>, Worst <strong>$O(n^2)$</strong>.</p>
</div>`
      },
      {
        title: "3. Ringkas Notasi O, Ω, dan Θ",
        html: String.raw`
<p>Gunakan analogi waktu jalan kaki ke kampus tepat <strong>15 menit</strong> untuk membedakan ketiganya dalam sekejap:</p>
<div class="concept-grid">
  <div class="concept-card">
    <div class="concept-card-title">⬆️ Big-O ($O$) — Batas Atas ($\le$)</div>
    <p>"Paling lama 15 menit" (pas) atau "paling lama 1 jam" (longgar) sama-sama benar. Formal: $|f(n)| \le m \cdot g(n)$ untuk $n \ge k$ (di mana $m, k > 0$ konstanta, $f(n)$ fungsi waktu, dan $g(n)$ pembanding).</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">⬇️ Big-Omega ($\Omega$) — Batas Bawah ($\ge$)</div>
    <p>"Minimal 15 menit" (pas) atau "minimal 2 menit" (longgar) sama-sama benar. Formal: $|f(n)| \ge m \cdot g(n)$ untuk $n \ge k$ (di mana $m, k > 0$ konstanta batas bawah).</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">🎯 Big-Theta ($\Theta$) — Batas Ketat ($=$)</div>
    <p>Harus tepat di kelas aslinya ("tepat 15 menit"). Berlaku <strong>jika dan hanya jika</strong> $f(n) \in O(g(n))$ dan $f(n) \in \Omega(g(n))$ sekaligus.</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">🚨 Ingat: $O \neq$ Worst-Case!</div>
    <p><em>Best/Average/Worst-case</em> adalah skenario input, sedangkan $O/\Omega/\Theta$ adalah batas matematika. Kita sah menulis <em>Best-case</em> $\Theta(n)$ maupun <em>Worst-case</em> $\Theta(n^2)$.</p>
  </div>
</div>
<pre class="code-block">  1  &lt;  log n  &lt;  √n  &lt;  n  &lt;  n log n  &lt;  [ n² ]  &lt;  n³  &lt;  2ⁿ  &lt;  n!
  \____________________________________/    ▲    \_________________/
         Semua ini valid Ω (≥)            Hanya      Semua ini valid O (≤)
                                          ini Θ</pre>`
      },
      {
        title: "4. Hierarki, Fungsi Menyamar & Hitung Loop Cepat",
        html: String.raw`
<p>Berikut bentuk "menyamar" yang paling sering menjebak di pilihan ganda dan pola loop yang wajib langsung terbaca:</p>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Bentuk di Soal</th><th>Nilai Asli</th><th>Kelas $\Theta$</th><th>Pola Loop / Catatan</th></tr>
    </thead>
    <tbody>
      <tr><td>$\log(n!)$</td><td>$\approx n \log n$ (Stirling)</td><td>$\Theta(n \log n)$</td><td>Bukan $\Theta(\log n)$ atau $\Theta(n!)$</td></tr>
      <tr><td>$2^{\log_2 n}$</td><td>$= n$</td><td>$\Theta(n)$</td><td>Basis $2$ saling meniadakan</td></tr>
      <tr><td>$3^{\log_2 n}$</td><td>$= n^{\log_2 3} \approx n^{1.585}$</td><td>$\Theta(n^{1.59})$</td><td>Basis log di pangkat ngaruh!</td></tr>
      <tr><td>$2^{n+5}$ vs $2^{2n}$</td><td>$32\cdot 2^n$ vs $4^n$</td><td>$\Theta(2^n)$ vs $\Theta(4^n)$</td><td>$2^{2n} \notin O(2^n)$!</td></tr>
      <tr><td>Loop segitiga (<code>j=1..i</code>)</td><td>$1+2+\dots+n$</td><td>$\Theta(n^2)$</td><td>Deret aritmetika $\frac{n(n+1)}{2}$</td></tr>
      <tr><td>Loop bagi 2 (<code>j = j div 2</code>)</td><td>$\lfloor \log_2 n \rfloor$ langkah</td><td>$\Theta(\log n)$</td><td>Jika di dalam <code>for i=1..n</code> $\implies \Theta(n\log n)$</td></tr>
    </tbody>
  </table>
</div>`
      }
    ]
  },
  {
    id: 2,
    slug: "recurrence",
    kisiGroup: "pra",
    kisiTag: "Ringkas Pra-UTS",
    kisiBadge: "Kisi-Kisi: Versi Ringkas Pra-UTS",
    title: "Persamaan Rekurensi & Master Theorem",
    shortTitle: "Ringkas Rekurensi",
    estTime: "15 menit",
    badge: "Master Rekurensi",
    summary: "Versi ringkas padat untuk kisi-kisi pra-UTS: cara baca akar karakteristik (beda/kembar), operator inhomogen, substitusi n = 2^k, dan Master Theorem 3 kasus.",
    sections: [
      {
        title: "1. Rekurensi Homogen & Inhomogen (Inti Praktis)",
        html: String.raw`
<p>Cukup kuasai empat pola penyelesaian rekurensi yang keluar di tugas dan ujian:</p>
<div class="concept-grid">
  <div class="concept-card">
    <div class="concept-card-title">1️⃣ Homogen Akar Beda ($r_1 \neq r_2$)</div>
    <p>Ubah $a_0 t_n + a_1 t_{n-1} + a_2 t_{n-2} = 0$ menjadi $a_0 x^2 + a_1 x + a_2 = 0$. Jika akarnya $r_1, r_2$ berbeda, solusi umumnya $t_n = c_1 r_1^n + c_2 r_2^n$ (di mana $c_1, c_2$ konstanta dari kondisi awal).</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">2️⃣ Homogen Akar Kembar ($r_1 = r_2 = r$)</div>
    <p>Solusinya wajib dikali $n$: $t_n = (c_1 + c_2 n) r^n$. Alasan formalnya: $p(r) = 0$ sekaligus turunannya $p'(r) = 0$ (di mana $p(x)$ polinomial karakteristik).</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">3️⃣ Inhomogen ($b^n p(n)$)</div>
    <p>Ruas kanan $b^n p(n)$ (di mana $b$ basis eksponen, $d$ derajat polinomial $p(n)$) dimusnahkan dengan mengalikan faktor $(x - b)^{d+1}$. Contoh $(n+5)3^n$ memakai $(x-3)^2 = x^2 - 6x + 9$.</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">4️⃣ Jebakan Konstanta Nol</div>
    <p>Jangan asal ambil suku terbesar dari solusi umum! Pada $t_n = 4t_{n-1} - 2^n$ dengan $t_0 = 1$, kondisi awal membuat $c_1 = 0$, sehingga $t_n = 2^n \in \Theta(2^n)$ (bukan $\Theta(4^n)$).</p>
  </div>
</div>`
      },
      {
        title: "2. Pengubahan Variabel & Master Theorem (Jalan Pintas)",
        html: String.raw`
<p>Untuk rekurensi berpola $T(n/b)$, gunakan substitusi $n = b^k$ jika diminta rumus eksak, atau langsung pakai <strong>Master Theorem</strong> jika hanya ditanya orde $\Theta(\dots)$:</p>
<div class="formula-box">
  $$n = 2^k \iff k = \log_2 n, \qquad a^{\log_b c} = c^{\log_b a}$$
  <div class="formula-note">(di mana $k$ adalah variabel pangkat baru, dan identitas pangkat logaritma dipakai untuk mengubah bentuk $3^{\log_2 n}$ menjadi $n^{\log_2 3}$)</div>
</div>
<div class="formula-box">
  $$T(n) = l \cdot T(n / b) + c n^k \implies T(n) \in \begin{cases} \Theta(n^k) & \text{jika } l < b^k \text{ (kerja di akar dominan)} \\ \Theta(n^k \log n) & \text{jika } l = b^k \text{ (seimbang tiap level)} \\ \Theta(n^{\log_b l}) & \text{jika } l > b^k \text{ (daun rekursi dominan)} \end{cases}$$
  <div class="formula-note">(di mana $l \ge 1$ adalah jumlah cabang rekursi, $b \ge 2$ adalah pembagi ukuran input, $c > 0$ adalah konstanta, dan $k \ge 0$ adalah derajat polinomial biaya non-rekursif)</div>
</div>
<div class="pill-steps">
  <span class="pill-step">Binary Search: $l=1, b=2, k=0 \implies \Theta(\log n)$</span>
  <span class="pill-step">Merge Sort: $l=2, b=2, k=1 \implies \Theta(n \log n)$</span>
  <span class="pill-step">Karatsuba: $l=3, b=2, k=1 \implies \Theta(n^{1.59})$</span>
  <span class="pill-step">Strassen: $l=7, b=2, k=2 \implies \Theta(n^{2.81})$</span>
</div>`
      }
    ]
  },
  {
    id: 3,
    slug: "divide-conquer",
    kisiGroup: "pasca",
    kisiTag: "Pasca-UTS",
    kisiBadge: "Kisi-Kisi: Materi Akhir (2 Des)",
    title: "Divide and Conquer",
    shortTitle: "Divide & Conquer",
    estTime: "18 menit",
    badge: "Arsitek Rekursi",
    summary: "Pecah-taklukkan-gabung (Bab 4 Brassard): threshold n0, Binary Search (simplification), Merge Sort vs Quicksort, Median of Medians O(n), Karatsuba, Modular Exponentiation, dan Strassen.",
    sections: [
      {
        title: "1. Konsep Inti, Simplification & Threshold n₀",
        html: String.raw`
<p><strong>Divide and Conquer (D&amp;C)</strong> memecah instansi berukuran $n$ menjadi $k$ sub-instansi kecil, menyelesaikannya secara rekursif, lalu menggabungkan subsolusinya.</p>
<div class="concept-grid">
  <div class="concept-card">
    <div class="concept-card-title">✂️ Divide vs Simplification</div>
    <p>Jika tiap langkah memecah jadi $\ge 2$ cabang rekursi (Merge Sort, Karatsuba), itu <strong>Divide and Conquer</strong>. Jika hanya $k = 1$ cabang (Binary Search, Modular Exponentiation), Brassard menyebutnya <strong>Simplification</strong>.</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">🛑 Mengapa Butuh Threshold $n_0$?</div>
    <p>Rekursi punya <em>hidden constant</em> besar. Jika dipaksa sampai $n_0 = 1$ (di mana $n_0$ ukuran ambang batas), input $1024$ bisa makan $>30$ menit; berhenti di $n_0 \approx 67$ dan memakai subalgoritma dasar <code>ADHOC</code> memangkasnya di bawah $8$ menit!</p>
  </div>
</div>`
      },
      {
        title: "2. Binary Search, Merge Sort & Quicksort",
        html: String.raw`
<p>Bandingkan cara kerja dan jebakan ketiga algoritma klasik ini:</p>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Algoritma</th><th>Fokus Kerja Berat</th><th>Kompleksitas</th><th>Jebakan Kritis di Ujian</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Binary Search</strong></td><td>Buang separuh array ($1$ cabang)</td><td>Best $O(1)$, Worst $\Theta(\log n)$</td><td>Salah tulis <code>(i+j) div 2</code> vs <code>(i+j+1) div 2</code> memicu <em>infinite loop</em>!</td></tr>
      <tr><td><strong>Merge Sort</strong></td><td>Di akhir saat <strong>merge</strong> ($\Theta(n)$)</td><td>Selalu $\Theta(n \log n)$ (<strong>Stabil</strong>)</td><td>Jika dibagi tak seimbang ($n-1$ dan $1$), anjlok jadi $\Theta(n^2)$!</td></tr>
      <tr><td><strong>Quicksort</strong></td><td>Di awal saat <strong>pivoting</strong> ($\Theta(n)$), tanpa merge</td><td>Avg $O(n \log n)$, Worst $\Theta(n^2)$</td><td>Terurut + pivot elemen pertama $\implies$ partisi timpang $\Theta(n^2)$</td></tr>
    </tbody>
  </table>
</div>`
      },
      {
        title: "3. Median of Medians, Karatsuba, ModExp & Strassen",
        html: String.raw`
<p>Empat algoritma D&amp;C lanjutan yang wajib hafal mekanisme trik dan kompleksitasnya:</p>
<div class="concept-grid">
  <div class="concept-card">
    <div class="concept-card-title">🏅 Median of Medians (<code>pseudomed</code>)</div>
    <p>Mencari elemen terkecil ke-$k$ dalam <strong>worst-case $\Theta(n)$</strong>. Caranya: bagi jadi $\lfloor n/5 \rfloor$ grup berlima (wajib $n > 4$), cari median tiap grup, lalu ambil mediannya sebagai pivot sehingga $\frac{1}{5} + \frac{7}{10} = \frac{9}{10} < 1$.</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">🔢 Karatsuba ($n$-digit)</div>
    <p>Mengalikan $(10^s w + x)(10^s y + z)$ (di mana $s=\lfloor n/2 \rfloor$) cukup pakai <strong>3 perkalian</strong> ($p=wy, q=xz, r=(w+x)(y+z)$) dan mencari suku tengah lewat $r - p - q$. Kompleksitas: $\Theta(n^{\lg 3}) \approx \Theta(n^{1.59})$.</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">🔐 Modular Exponentiation (<code>dexpo</code>)</div>
    <p>Menghitung $g^A \bmod p$ (di mana $g$ basis, $A$ pangkat besar, $p$ prima) dengan <em>squaring</em> berulang hanya butuh <strong>$O(\log A)$</strong> perkalian modulo, bukan $O(A)$.</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">📐 Strassen Matrix Mult</div>
    <p>Mengurangi perkalian submatriks $2\times 2$ dari $8$ menjadi <strong>7 perkalian</strong> (dengan mengorbankan $18$ penjumlahan/pengurangan, atau $15$ pada Winograd). Kompleksitas: $\Theta(n^{\lg 7}) \approx \Theta(n^{2.81})$.</p>
  </div>
</div>`
      }
    ]
  },
  {
    id: 4,
    slug: "greedy",
    kisiGroup: "pasca",
    kisiTag: "Pasca-UTS",
    kisiBadge: "Kisi-Kisi: Pasca-UTS + Tugas",
    title: "Algoritma Greedy & Studi Kasus SPBU",
    shortTitle: "Algoritma Greedy",
    estTime: "15 menit",
    badge: "Strategi Rakus",
    summary: "Keputusan lokal terbaik tanpa menoleh ke belakang: syarat Greedy Choice Property & Optimal Substructure, kapan optimal vs gagal total, dan studi kasus Tugas SPBU (Rp 3.555.000).",
    sections: [
      {
        title: "1. Dua Syarat Emas & Kapan Greedy Menang vs Gagal",
        html: String.raw`
<p>Algoritma Greedy selalu mengambil pilihan yang tampak paling untung saat ini (<em>local optimum</em>) dan <strong>tidak pernah meninjau ulang</strong> keputusan lama.</p>
<div class="concept-grid">
  <div class="concept-card">
    <div class="concept-card-title">🔑 Greedy Choice Property</div>
    <p>Pilihan lokal terbaik saat ini langsung menjadi bagian solusi optimal global tanpa harus menghitung seluruh submasalah masa depan.</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">🧩 Optimal Substructure</div>
    <p>Setelah pilihan diambil, sisa masalahnya tetap berupa masalah optimasi lebih kecil yang solusi optimalnya menyusun solusi global.</p>
  </div>
</div>
<div class="compare-grid">
  <div class="compare-box good">
    <div class="compare-box-title">✅ Greedy PASTI Optimal</div>
    <ul>
      <li><strong>Fractional Knapsack:</strong> Barang boleh dipecah; urutkan rasio $v_i/w_i$ terbesar.</li>
      <li><strong>Activity Selection:</strong> Pilih aktivitas dengan <strong>waktu selesai paling awal</strong> (<em>earliest finish time</em>).</li>
      <li><strong>Huffman Coding, Prim, Kruskal, Dijkstra:</strong> Keempatnya terbukti optimal (Dijkstra wajib bobot $\ge 0$).</li>
    </ul>
  </div>
  <div class="compare-box bad">
    <div class="compare-box-title">❌ Greedy GAGAL (Wajib DP)</div>
    <ul>
      <li><strong>0/1 Knapsack:</strong> $W=10$, barang $(6,8), (5,5), (5,5) \implies$ Greedy dapat $8$, DP optimal $10$!</li>
      <li><strong>Coin Change Non-Kanonik:</strong> Koin $\{1,3,4\}$, target $6 \implies$ Greedy $4+1+1$ ($3$ koin), DP $3+3$ ($2$ koin).</li>
    </ul>
  </div>
</div>`
      },
      {
        title: "2. Bedah Tugas SPBU Farthest Reach (D=500 km, K=150 L)",
        html: String.raw`
<p>Mobil berangkat dari $0\text{ km}$ (tangki awal penuh $150\text{ L}$) menuju $D = 500\text{ km}$ (di mana $D$ jarak total dan $K = 150\text{ km}$ kapasitas jarak maksimal):</p>
<div class="compare-grid">
  <div class="compare-box good">
    <div class="compare-box-title">⛽ Ada SPBU Lebih Murah di Radius $K$</div>
    <ul>
      <li>Isi bensin <strong>secukupnya</strong> saja agar pas sampai di SPBU lebih murah pertama (sisa tangki tiba $= 0\text{ L}$).</li>
    </ul>
  </div>
  <div class="compare-box">
    <div class="compare-box-title">⛽ Tidak Ada yang Lebih Murah di Radius $K$</div>
    <ul>
      <li>Jika tujuan belum terjangkau, <strong>isi tangki penuh</strong> ($K$), lalu melaju ke SPBU termurah dalam jangkauan.</li>
    </ul>
  </div>
</div>
<ol>
  <li><strong>$0\text{ km}$ (tangki $150\text{ L}$):</strong> Jangkauan $[0,150]$ memuat S1 ($80\text{ km}$, $14\text{k}$) dan S2 ($130\text{ km}$, $10\text{k}$). Melaju ke <strong>SPBU 2</strong> (beli $0\text{ L}$, sisa $20\text{ L}$).</li>
  <li><strong>SPBU 2 ($130\text{ km}$, Rp $10\text{k}$):</strong> Radius $[130, 280]$ ada S3 ($15\text{k}$) &amp; S4 ($11\text{k}$). Tak ada yang lebih murah $\implies$ <strong>isi penuh $130\text{ L}$</strong> (Rp $1.300.000$), lanjut ke <strong>SPBU 4</strong>.</li>
  <li><strong>SPBU 4 ($260\text{ km}$, Rp $11\text{k}$, sisa $20\text{ L}$):</strong> Radius $[260, 410]$ ada <strong>SPBU 6 (Rp $9.5\text{k}$) lebih murah!</strong> Beli secukupnya $130 - 20 = 110\text{ L}$ (Rp $1.210.000$).</li>
  <li><strong>SPBU 6 ($390\text{ km}$, Rp $9.5\text{k}$, sisa $0\text{ L}$):</strong> $500\text{ km}$ sudah terjangkau &amp; SPBU 7–8 lebih mahal ($12\text{k}$). Beli secukupnya $500 - 390 = 110\text{ L}$ (Rp $1.045.000$). <strong>Total = Rp 3.555.000!</strong></li>
</ol>`
      }
    ]
  },
  {
    id: 5,
    slug: "graph-mst-spt",
    kisiGroup: "pasca",
    kisiTag: "Pasca-UTS",
    kisiBadge: "Kisi-Kisi: Pasca-UTS + Tugas",
    title: "Graf: MST (Prim & Kruskal) & SPT (Dijkstra)",
    shortTitle: "Prim, Kruskal & Dijkstra",
    estTime: "15 menit",
    badge: "Raja Graf",
    summary: "Beda fundamental MST vs SPT, cara tracing Prim dan Kruskal (Union-Find), relaksasi Dijkstra + syarat wajib bobot non-negatif, hasil tugas 8 simpul, dan tabel kompleksitas.",
    sections: [
      {
        title: "1. Perbedaan MST vs SPT & Prim vs Kruskal",
        html: String.raw`
<p>Keduanya memakai strategi Greedy pada graf berbobot $G = (V, E)$ (di mana $V$ himpunan simpul dan $E$ himpunan sisi), tapi tujuannya berbeda:</p>
<div class="compare-grid">
  <div class="compare-box good">
    <div class="compare-box-title">🌲 MST (Prim &amp; Kruskal)</div>
    <ul>
      <li>Menghubungkan <strong>semua simpul</strong> dengan <strong>total bobot seluruh sisi seminimal mungkin</strong>.</li>
      <li>Selalu punya tepat $|V| - 1$ sisi dan bebas siklus.</li>
      <li><strong>Prim:</strong> Tumbuh dari 1 simpul akar, selalu satu pohon terhubung.</li>
      <li><strong>Kruskal:</strong> Urutkan sisi terkecil, cek siklus pakai <strong>Disjoint Set (Union-Find)</strong> ($\text{find}(u) \neq \text{find}(v)$).</li>
    </ul>
  </div>
  <div class="compare-box">
    <div class="compare-box-title">🧭 SPT (Dijkstra)</div>
    <ul>
      <li>Mencari jarak kumulatif terpendek <strong>dari 1 simpul sumber</strong> ke setiap simpul lain.</li>
      <li>Bentuk pohon &amp; total bobot sisinya bisa <strong>berbeda</strong> dari MST pada graf yang sama!</li>
      <li><strong>Syarat Mutlak:</strong> Semua bobot sisi <strong>non-negatif</strong> ($w(u,v) \ge 0$). Jika ada bobot negatif, gunakan Bellman–Ford.</li>
    </ul>
  </div>
</div>`
      },
      {
        title: "2. Rumus Relaksasi Dijkstra, Hasil Tugas 8 Simpul & Kompleksitas",
        html: String.raw`
<div class="formula-box">
  $$D(v) = \min\bigl(D(v),\; D(u) + w(u, v)\bigr)$$
  <div class="formula-note">(di mana $D(v)$ adalah jarak terpendek sementara ke simpul $v$, $D(u)$ adalah jarak final simpul aktif $u$, dan $w(u, v)$ adalah bobot sisi dari $u$ ke $v$)</div>
</div>
<div class="callout callout-case">
  <div class="callout-title">📌 Hasil Tugas Graf 8 Simpul (Mulai Node 1)</div>
  <ul>
    <li><strong>Prim (MST):</strong> $(1,3)\to(2,3)\to(2,5)\to(4,5)\to(5,6)\to(6,7)\to(7,8)$ dengan total bobot $= \mathbf{16}$.</li>
    <li><strong>Dijkstra (SPT):</strong> Rute terpendek ke Node 8 adalah $1 \to 3 \to 2 \to 5 \to 7 \to 8$ dengan jarak $= \mathbf{14}$.</li>
  </ul>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Algoritma</th><th>Adjacency Matrix</th><th>Adj. List + Binary Min-Heap</th><th>Graf Padat ($|E| \approx |V|^2$)</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Prim (MST)</strong></td><td>$O(|V|^2)$</td><td>$O((|V|+|E|)\log |V|)$</td><td>Matrix $O(|V|^2)$ lebih cepat!</td></tr>
      <tr><td><strong>Dijkstra (SPT)</strong></td><td>$O(|V|^2)$</td><td>$O((|V|+|E|)\log |V|)$</td><td>Matrix $O(|V|^2)$ lebih cepat!</td></tr>
      <tr><td><strong>Kruskal (MST)</strong></td><td colspan="2">Edge List + Sorting + Union-Find: <strong>$O(|E|\log |E|)$</strong> atau <strong>$O(|E|\log |V|)$</strong></td><td>Cocok untuk graf jarang</td></tr>
    </tbody>
  </table>
</div>`
      }
    ]
  },
  {
    id: 6,
    slug: "dp-hmm",
    kisiGroup: "pasca",
    kisiTag: "Blok Terbesar",
    kisiBadge: "Kisi-Kisi: BLOK TERBESAR",
    title: "Dynamic Programming (DP) & HMM Viterbi",
    shortTitle: "DP & HMM (Blok Terbesar)",
    estTime: "25 menit",
    badge: "Grandmaster DP",
    summary: "Blok soal terbesar di UAS: Principle of Optimality (berlaku vs gagal), Making Change, 0/1 vs Unbounded Knapsack, Floyd-Warshall, LIS (O(n²) & O(n log n)), LCS, Matrix Chain, Multistage Graph, dan HMM Viterbi vs Forward.",
    sections: [
      {
        title: "1. Principle of Optimality & Syarat DP",
        html: String.raw`
<p>DP dipakai saat masalah punya <strong>Overlapping Subproblems</strong> (submasalah berulang disimpan di tabel <em>memoization/tabulation</em>) dan memenuhi <strong>Principle of Optimality</strong>.</p>
<div class="compare-grid">
  <div class="compare-box good">
    <div class="compare-box-title">✅ Principle of Optimality Berlaku</div>
    <ul>
      <li><strong>Shortest Path:</strong> Jika jalur terpendek $A \to C$ lewat $B$, maka potongan $A \to B$ pasti juga jalur terpendek $A \to B$.</li>
      <li>Berlaku juga di: Coin Change, Knapsack, LIS, LCS, Matrix Chain, Viterbi.</li>
    </ul>
  </div>
  <div class="compare-box bad">
    <div class="compare-box-title">❌ TIDAK Berlaku (Jebakan Teori!)</div>
    <ul>
      <li><strong>Bensin Terbatas:</strong> Sub-rute saling berbagi stok bensin sehingga tidak independen.</li>
      <li><strong>Longest Simple Path:</strong> Menyambung dua jalur sederhana terpanjang bisa mengulang kota yang sama!</li>
    </ul>
  </div>
</div>`
      },
      {
        title: "2. Making Change, 0/1 vs Unbounded Knapsack & Floyd-Warshall",
        html: String.raw`
<div class="concept-grid">
  <div class="concept-card">
    <div class="concept-card-title">🪙 Making Change</div>
    <p>Isi tabel butuh waktu $\Theta(nN)$ (di mana $n$ jenis koin, $N$ target). Melacak koin terpilih butuh $\Theta(n + c[n,N])$ (di mana $c[n,N]$ jumlah minimum koin).</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">🌐 Floyd–Warshall ($\Theta(n^3)$)</div>
    <p><em>All-Pairs Shortest Path</em>: $D_k[i,j] = \min(D_{k-1}[i,j], D_{k-1}[i,k] + D_{k-1}[k,j])$ (di mana $D_k[i,j]$ jarak terpendek $i \to j$ lewat perantara $\{1,\dots,k\}$).</p>
  </div>
</div>
<div class="compare-grid">
  <div class="compare-box">
    <div class="compare-box-title">🎒 0/1 Knapsack ($\Theta(nW)$) — Ambil Maks 1x</div>
    <p>$$V[i, j] = \max\bigl(V[i-1, j],\; V[i-1, j - w_i] + v_i\bigr)$$</p>
    <p class="formula-note">(di mana $V[i,j]$ nilai maks barang $1..i$ kapasitas $j$, $w_i$ berat, $v_i$ nilai; melihat baris sebelumnya $i-1$! Contoh Brassard $W=11$: DP $=40$, Greedy $=35$).</p>
  </div>
  <div class="compare-box good">
    <div class="compare-box-title">🧁 Unbounded Knapsack — Boleh Berulang</div>
    <p>$$f(x) = \max_{w_i \le x}\bigl\{v_i + f(x - w_i)\bigr\}, \quad f(0) = 0$$</p>
    <p class="formula-note">(di mana $f(x)$ laba maks kapasitas $x$; melihat kapasitas sisa di array $f$ yang sama! Tugas toko kue $8\text{ kg}$: DP $=\text{Rp }140\text{k}$ [2 Brownies C], Greedy $=\text{Rp }130\text{k}$).</p>
  </div>
</div>`
      },
      {
        title: "3. LIS, LCS, Matrix Chain & Multistage Graph",
        html: String.raw`
<div class="concept-grid">
  <div class="concept-card">
    <div class="concept-card-title">📈 LIS (Longest Increasing Subsequence)</div>
    <p>DP $O(n^2)$: $L(i) = 1 + \max\{L(j) \mid j < i, A[j] < A[i]\}$ (di mana $L(i)$ panjang LIS berakhir di $i$). Tugas kopi $\implies \mathbf{5}$. Versi cepat CP-Algorithms pakai array <code>tails</code> + <em>binary search</em> jadi <strong>$O(n \log n)$</strong>.</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">🧬 LCS ($O(mn)$)</div>
    <p>Jika $X[i]=Y[j] \implies 1 + dp[i-1][j-1]$; jika beda $\implies \max(dp[i-1][j], dp[i][j-1])$ (di mana $m, n$ panjang kedua string dan $dp[i][j]$ panjang LCS prefiks).</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">✖️ Matrix Chain ($O(n^3)$)</div>
    <p>Matriks $p \times q$ dikali $q \times r$ butuh $p \cdot q \cdot r$ operasi. Tugas 4 matriks ($5$ cara Catalan): $(M_1 M_2)(M_3 M_4)$ optimal = <strong>$5.000$ operasi</strong>.</p>
  </div>
  <div class="concept-card">
    <div class="concept-card-title">🪜 Multistage Graph</div>
    <p>Greedy per layer sering terjebak sisi mahal di layer berikutnya. DP menghitung total biaya ke layer akhir (Tugas No. 4: $A_1 \to B_3 \to C_3 \to D_1 = \mathbf{8}$).</p>
  </div>
</div>`
      },
      {
        title: "4. HMM: Viterbi vs Forward vs Baum-Welch",
        html: String.raw`
<div class="formula-box">
  $$p_l(i, x) = e_l(i) \cdot \max_k\bigl(p_k(j, x-1) \cdot p_{kl}\bigr)$$
  <div class="formula-note">(Viterbi: $p_l(i,x)$ skor jalur terbaik di state $l$ posisi $x$, $e_l(i)$ emisi simbol $i$, $p_{kl}$ transisi $k \to l$; versi $\log_2$ mengubah kali $\to$ tambah agar cepat &amp; cegah <em>underflow</em>)</div>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Algoritma</th><th>Tujuan</th><th>Operasi Inti</th><th>Contoh Slide DNA</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Viterbi</strong></td><td>Cari <strong>1 jalur state paling mungkin</strong></td><td><strong>$\max$</strong> + $\log_2(p)$ + <em>backtracking</em></td><td><code>GGCACTGAA</code> $\implies$ <code>HHHLLLLLL</code></td></tr>
      <tr><td><strong>Forward</strong></td><td>Hitung <strong>total peluang $P(S)$</strong> semua jalur</td><td><strong>Penjumlahan ($\sum$)</strong> peluang</td><td><code>GGCA</code> $\implies P(S) = 0{,}0038432$</td></tr>
      <tr><td><strong>Baum–Welch</strong></td><td><strong>Training</strong> parameter HMM (EM)</td><td>Forward–Backward (<em>local max likelihood</em>)</td><td>Dari sekuens latihan tak teralign</td></tr>
    </tbody>
  </table>
</div>`
      }
    ]
  }
];

window.DAA_HAFALAN = [
  {
    id: "h-op",
    cat: "operasi",
    catLabel: "Operasi Elementer",
    title: "Operasi Elementer O(1) vs Kapan Gugur",
    formula: String.raw`
      <ul>
        <li><strong>Operasi $O(1)$ (Unit-Cost):</strong> $+, -, \times, \div$ bilangan kecil, perbandingan ($<, =, >$), <em>assignment</em>, akses <code>A[i]</code>, dan <code>return</code>.</li>
        <li><strong>Barometer Instruction:</strong> Instruksi kunci di loop terdalam (contoh: tes <code>while</code> di Insertion Sort).</li>
        <li><strong>Gugur Saat:</strong> Angka sangat besar (<em>large integers</em>) atau presisi riil ekstrem.</li>
        <li><strong>Fibonacci Iteratif:</strong> Unit-cost $\mathbf{\Theta(n)}$, tetapi bit-cost $\mathbf{\Theta(n^2)}$ (karena $f_n \approx \phi^n$ punya $\Theta(n)$ bit, di mana $n$ indeks suku).</li>
      </ul>`
  },
  {
    id: "h-cases",
    cat: "operasi",
    catLabel: "Best / Avg / Worst",
    title: "Best, Average & Worst Case + Tabel Sorting/Search",
    formula: String.raw`
      <ul>
        <li><strong>Aturan Kode:</strong> Tidak ada <code>break</code>/<code>return</code>/<code>while</code> bersyarat $\implies$ <strong>Best = Avg = Worst</strong>. Ada berhenti cepat $\implies$ cek input paling hoki vs paling sial.</li>
        <li><strong>Linear Search:</strong> Best <strong>$O(1)$</strong> | Avg $O(n)$ | Worst $O(n)$.</li>
        <li><strong>Binary Search:</strong> Best $O(1)^*$ (tanpa cek <code>==</code> di Brassard: $\Theta(\log n)$) | Avg &amp; Worst <strong>$O(\log n)$</strong>.</li>
        <li><strong>Insertion Sort:</strong> Best <strong>$O(n)$</strong> (sudah terurut) | Avg &amp; Worst <strong>$O(n^2)$</strong> (terbalik).</li>
        <li><strong>Bubble Sort:</strong> Best <strong>$O(n)$</strong> (dengan flag <code>swapped</code>; versi polos tanpa flag $\Theta(n^2)$) | Avg &amp; Worst <strong>$O(n^2)$</strong>.</li>
        <li><strong>Selection Sort:</strong> Selalu <strong>$O(n^2)$</strong> di semua kasus.</li>
        <li><strong>Merge Sort &amp; Heapsort:</strong> Selalu <strong>$O(n \log n)$</strong> di semua kasus.</li>
        <li><strong>Quicksort:</strong> Best &amp; Avg <strong>$O(n \log n)$</strong> | Worst <strong>$O(n^2)$</strong> (data terurut &amp; pivot elemen pertama).</li>
      </ul>`
  },
  {
    id: "h-hierarki",
    cat: "asimtotik",
    catLabel: "Asimtotik",
    title: "Hierarki Pertumbuhan & Makna O, Ω, Θ",
    formula: String.raw`
      <div style="overflow-x:auto">$$O(1) \subset O(\log n) \subset O(\sqrt{n}) \subset O(n) \subset O(n\log n) \subset O(n^{1.59}) \subset O(n^2) \subset O(n^{2.81}) \subset O(n^3) \subset O(2^n) \subset O(n!)$$</div>
      <ul>
        <li><strong>$O(g)$ ($\le$):</strong> Batas atas (posisi asli atau ke kanan). BUKAN worst-case!</li>
        <li><strong>$\Omega(g)$ ($\ge$):</strong> Batas bawah (posisi asli atau ke kiri). BUKAN best-case!</li>
        <li><strong>$\Theta(g)$ ($=$):</strong> Batas ketat ($O$ dan $\Omega$ sekaligus, tepat di posisi asli).</li>
      </ul>`
  },
  {
    id: "h-samar",
    cat: "asimtotik",
    catLabel: "Asimtotik",
    title: "6 Fungsi Menyamar & Uji Limit",
    formula: String.raw`
      <ul>
        <li>$\log(n!) = \mathbf{\Theta(n \log n)}$ (Aproksimasi Stirling)</li>
        <li>$2^{\log_2 n} = \mathbf{n} \in \Theta(n)$ &nbsp;|&nbsp; $\log_2(2^n) = \mathbf{n} \in \Theta(n)$</li>
        <li>$3^{\log_2 n} = \mathbf{n^{\log_2 3}} \approx n^{1.59}$ (ingat $a^{\log_b c} = c^{\log_b a}$)</li>
        <li>$2^{n+5} = 32 \cdot 2^n \in \mathbf{\Theta(2^n)}$ &nbsp;|&nbsp; $2^{2n} = \mathbf{4^n} \notin O(2^n)$!</li>
        <li><strong>Uji Limit $\lim_{n\to\infty} \frac{f}{g}$:</strong> $0 \implies O$; konstanta $>0 \implies \Theta$; $\infty \implies \Omega$.</li>
      </ul>`
  },
  {
    id: "h-rek",
    cat: "asimtotik",
    catLabel: "Rekurensi",
    title: "Rumus Rekurensi Homogen, Inhomogen & Master Theorem",
    formula: String.raw`
      <ul>
        <li><strong>Akar Beda:</strong> $c_1 r_1^n + c_2 r_2^n$ &nbsp;|&nbsp; <strong>Akar Kembar:</strong> $(c_1 + c_2 n) r^n$ (karena $p(r)=p'(r)=0$).</li>
        <li><strong>Inhomogen $b^n p(n)$:</strong> Kalikan $(x - b)^{d+1}$ ($d$ = derajat polinomial $p(n)$).</li>
        <li><strong>Pengubahan Variabel:</strong> Misal $n = 2^k$, $t_k = T(2^k)$, $k = \log_2 n$.</li>
        <li><strong>Master Theorem ($T(n)=l T(n/b)+cn^k$):</strong><br>
          $l < b^k \implies \mathbf{\Theta(n^k)}$ &nbsp;|&nbsp; $l = b^k \implies \mathbf{\Theta(n^k \log n)}$ &nbsp;|&nbsp; $l > b^k \implies \mathbf{\Theta(n^{\log_b l})}$</li>
      </ul>`
  },
  {
    id: "h-dnc",
    cat: "dnc",
    catLabel: "Divide & Conquer",
    title: "Semua Angka & Trik Divide and Conquer",
    formula: String.raw`
      <ul>
        <li><strong>Threshold $n_0$:</strong> Hentikan rekursi di $n_0$ (misal $67$), lanjut pakai subalgoritma <code>ADHOC</code>.</li>
        <li><strong>Binary Search:</strong> Simplification ($k=1$), $\Theta(\log n)$, pakai <code>(i+j+1) div 2</code>.</li>
        <li><strong>Merge Sort:</strong> $\Theta(n\log n)$ stabil; jika pecah $n-1$ &amp; $1 \implies \mathbf{\Theta(n^2)}$.</li>
        <li><strong>Quicksort:</strong> Avg $O(n\log n)$, Worst $\Theta(n^2)$, kerja di <em>pivoting</em> (tanpa merge).</li>
        <li><strong>Median of Medians:</strong> Grup isi <strong>5</strong> (syarat $n>4$), worst-case <strong>$\Theta(n)$</strong>.</li>
        <li><strong>Karatsuba:</strong> <strong>3</strong> perkalian $\implies \mathbf{\Theta(n^{\lg 3}) \approx \Theta(n^{1.59})}$.</li>
        <li><strong>Strassen:</strong> <strong>7</strong> perkalian ($+18$ atau $15$ tambah/kurang) $\implies \mathbf{\Theta(n^{\lg 7}) \approx \Theta(n^{2.81})}$.</li>
        <li><strong>Modular Exponentiation:</strong> $g^A \bmod p \implies \mathbf{O(\log A)}$ perkalian modulo.</li>
      </ul>`
  },
  {
    id: "h-greedy",
    cat: "greedy-graf",
    catLabel: "Greedy & Graf",
    title: "Greedy: Syarat, Optimal vs Gagal & SPBU",
    formula: String.raw`
      <ul>
        <li><strong>2 Syarat Mutlak:</strong> <em>Greedy Choice Property</em> + <em>Optimal Substructure</em>.</li>
        <li><strong>Greedy Optimal:</strong> Fractional Knapsack ($v_i/w_i$), Activity Selection (<em>earliest finish time</em>), Huffman, Prim, Kruskal, Dijkstra (bobot $\ge 0$).</li>
        <li><strong>Greedy Gagal:</strong> 0/1 Knapsack ($W=10$: $(6,8),(5,5),(5,5) \implies 8$ vs $10$) &amp; Coin Change $\{1,3,4\}$ target $6$ ($3$ vs $2$ koin).</li>
        <li><strong>SPBU Farthest Reach:</strong> Ada lebih murah di radius $K \implies$ isi secukupnya; tidak ada $\implies$ isi penuh $K$. Tugasmu ($500\text{ km}, K=150$): S2 $\to$ S4 $\to$ S6 = <strong>Rp 3.555.000</strong>.</li>
      </ul>`
  },
  {
    id: "h-graf",
    cat: "greedy-graf",
    catLabel: "Greedy & Graf",
    title: "Graf: Prim vs Kruskal vs Dijkstra + Kompleksitas",
    formula: String.raw`
      <ul>
        <li><strong>MST:</strong> Hubungkan semua simpul ($|V|-1$ sisi) dengan total bobot minimum.</li>
        <li><strong>Prim:</strong> Tumbuh dari 1 simpul. <strong>Kruskal:</strong> Urutkan sisi terkecil + cek siklus pakai <strong>Union-Find</strong>.</li>
        <li><strong>Dijkstra (SPT):</strong> $D(v) = \min(D(v), D(u) + w(u,v))$ — <strong>WAJIB bobot $\ge 0$</strong>.</li>
        <li><strong>Kompleksitas:</strong> Matrix $= \mathbf{O(|V|^2)}$ (menang di graf padat); Adj. List + Heap $= \mathbf{O((|V|+|E|)\log |V|)}$; Kruskal $= \mathbf{O(|E|\log |E|)}$.</li>
        <li><strong>Tugas 8 Simpul:</strong> Prim total $= \mathbf{16}$; Dijkstra jarak Node $1 \to 8 = \mathbf{14}$.</li>
      </ul>`
  },
  {
    id: "h-dp-1",
    cat: "dp-hmm",
    catLabel: "DP & HMM",
    title: "Principle of Optimality, Coin Change, Knapsack & Floyd",
    formula: String.raw`
      <ul>
        <li><strong>Principle of Optimality GAGAL di:</strong> (1) <em>Longest simple path</em>, (2) Berkendara tercepat dgn bensin terbatas.</li>
        <li><strong>Making Change:</strong> Tabel $\mathbf{\Theta(nN)}$, <em>backtracking</em> $\mathbf{\Theta(n + c[n,N])}$.</li>
        <li><strong>0/1 Knapsack ($\Theta(nW)$):</strong> $V[i,j] = \max(V[i-1,j], V[i-1,j-w_i]+v_i)$ (Brassard $W=11$: DP $40$, Greedy $35$).</li>
        <li><strong>Unbounded Knapsack:</strong> $f(x) = \max_{w_i \le x}\{v_i + f(x-w_i)\}$ (Tugas kue $8\text{ kg}$: DP Rp $140\text{k}$ [2 Brownies C]).</li>
        <li><strong>Floyd–Warshall ($\Theta(n^3)$):</strong> $D_k[i,j] = \min(D_{k-1}[i,j], D_{k-1}[i,k] + D_{k-1}[k,j])$.</li>
      </ul>`
  },
  {
    id: "h-dp-2",
    cat: "dp-hmm",
    catLabel: "DP & HMM",
    title: "LIS, LCS, Matrix Chain, Multistage & HMM",
    formula: String.raw`
      <ul>
        <li><strong>LIS:</strong> $L(i) = 1 + \max\{L(j) \mid j \lt i, A[j] \lt A[i]\}$ ($O(n^2)$ DP, atau <strong>$O(n\log n)$</strong> dgn <code>tails</code> + binary search). Tugas kopi $= \mathbf{5}$.</li>
        <li><strong>LCS ($O(mn)$):</strong> Sama $\implies 1+dp[i-1][j-1]$; Beda $\implies \max(dp[i-1][j], dp[i][j-1])$.</li>
        <li><strong>Matrix Chain ($O(n^3)$):</strong> $(p\times q)(q\times r) = pqr$. Tugas 4 matriks: $(M_1 M_2)(M_3 M_4) = \mathbf{5.000}$.</li>
        <li><strong>Multistage Graph:</strong> Tugas No. 4 $\implies A_1 \to B_3 \to C_3 \to D_1 = \mathbf{8}$.</li>
        <li><strong>HMM:</strong> <strong>Viterbi</strong> pakai $\max + \log_2$ + <em>backtrack</em> (cari 1 jalur: <code>HHHLLLLLL</code>); <strong>Forward</strong> pakai $\sum$ (total peluang $P(S) = 0{,}0038432$); <strong>Baum–Welch</strong> untuk <em>training</em> (EM).</li>
      </ul>`
  },
  {
    id: "h-jebakan",
    cat: "tabel-jebakan",
    catLabel: "Jebakan & Tabel",
    title: "Top 10 Jebakan Pilgan Paling Mematikan",
    formula: String.raw`
      <ul>
        <li>Big-O $\neq$ Worst-case; $5n+3 \in O(n^2)$ itu BENAR, tapi $\notin \Theta(n^2)$.</li>
        <li>$2^{2n} = 4^n \notin O(2^n)$, sedangkan $2^{n+5} \in \Theta(2^n)$.</li>
        <li>Fibonacci iteratif = $\Theta(n)$ unit-cost, tapi <strong>$\Theta(n^2)$ bit-cost</strong>!</li>
        <li>Akar kembar rekurensi $r$ wajib $(c_1 + c_2 n)r^n$, bukan $c_1 r^n + c_2 r^n$.</li>
        <li>Inhomogen: selalu cek kondisi awal (konstanta suku dominan bisa $0$).</li>
        <li>Binary search <code>(i+j) div 2</code> dgn <code>i <- k</code> memicu <em>infinite loop</em>.</li>
        <li>Greedy gagal di 0/1 Knapsack &amp; Coin Change $\{1,3,4\}$ target $6$.</li>
        <li>Graf padat ($|E|\approx |V|^2$): Matrix $O(|V|^2)$ mengalahkan Min-Heap $O(|V|^2\log |V|)$.</li>
        <li>Longest Simple Path &amp; bensin terbatas melanggar <em>Principle of Optimality</em>.</li>
        <li>Viterbi pakai $\max$ (+ $\log_2$ cegah <em>underflow</em>), Forward pakai $\sum$.</li>
      </ul>`
  }
];

window.DAA_CHEATSHEET = String.raw`
<div class="callout callout-formula">
  <div class="callout-title">1. Hierarki Pertumbuhan Paling Sering Keluar</div>
  <div style="overflow-x:auto;padding:4px 0">
    $$O(1) \subset O(\log n) \subset O(\sqrt{n}) \subset O(n) \subset O(n \log n) \subset O(n^{1.59}) \subset O(n^2) \subset O(n^{2.81}) \subset O(n^3) \subset O(2^n) \subset O(n!)$$
  </div>
  <div class="formula-note">(dari kiri paling cepat hingga kanan paling lambat; $n$ ukuran input)</div>
</div>

<div class="callout callout-intuition">
  <div class="callout-title">2. Operasi Elementer &amp; Master Theorem</div>
  <ul>
    <li><strong>Elementer $O(1)$:</strong> aritmetika kecil, perbandingan, <em>assignment</em>, akses array. Gugur pada <em>large integers</em> (Fibonacci iteratif: unit-cost $\Theta(n)$, bit-cost $\Theta(n^2)$).</li>
    <li><strong>Master Theorem ($T(n) = l\,T(n/b) + c n^k$):</strong> $l < b^k \implies \Theta(n^k)$ | $l = b^k \implies \Theta(n^k \log n)$ | $l > b^k \implies \Theta(n^{\log_b l})$.</li>
  </ul>
</div>

<div class="callout callout-case">
  <div class="callout-title">3. Kompleksitas Algoritma Wajib Hafal</div>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Algoritma</th><th>Kompleksitas</th></tr></thead>
      <tbody>
        <tr><td>Binary Search / Euclid GCD / ModExp</td><td>$O(\log n)$ / $O(\log A)$</td></tr>
        <tr><td>Median of Medians (worst-case)</td><td>$\Theta(n)$</td></tr>
        <tr><td>Merge Sort / Heapsort / FFT</td><td>$\Theta(n \log n)$</td></tr>
        <tr><td>Quicksort</td><td>Avg $O(n \log n)$, Worst $\Theta(n^2)$</td></tr>
        <tr><td>Karatsuba / Strassen</td><td>$\Theta(n^{1.59})$ / $\Theta(n^{2.81})$</td></tr>
        <tr><td>Prim &amp; Dijkstra</td><td>$O(V^2)$ matrix / $O((V+E)\log V)$ heap</td></tr>
        <tr><td>Kruskal (Union-Find)</td><td>$O(E \log E)$ atau $O(E \log V)$</td></tr>
        <tr><td>Coin Change / 0-1 Knapsack / LCS / Floyd</td><td>$\Theta(nN)$ / $\Theta(nW)$ / $O(mn)$ / $\Theta(n^3)$</td></tr>
        <tr><td>LIS (DP vs Binary Search)</td><td>$O(n^2)$ / $O(n \log n)$</td></tr>
      </tbody>
    </table>
  </div>
</div>

<div class="callout callout-trap">
  <div class="callout-title">4. Top 8 Jebakan Pilgan UAS</div>
  <ol>
    <li><strong>Big-O $\neq$ Worst-case:</strong> $O$ batas atas longgar, bukan skenario input.</li>
    <li><strong>$2^{2n} = 4^n \notin O(2^n)$:</strong> Koefisien di dalam pangkat mengubah basis.</li>
    <li><strong>Fibonacci bit-cost:</strong> Unit-cost $\Theta(n)$, tetapi bit-cost $\Theta(n^2)$.</li>
    <li><strong>0/1 Knapsack vs Fractional:</strong> Greedy gagal di 0/1 Knapsack (wajib DP).</li>
    <li><strong>Dijkstra vs Prim:</strong> Pohon bisa beda; Dijkstra wajib bobot $\ge 0$.</li>
    <li><strong>Graf padat ($|E| \approx |V|^2$):</strong> Adjacency Matrix $O(V^2)$ lebih cepat dari Min-Heap.</li>
    <li><strong>Longest Simple Path &amp; Bensin Terbatas:</strong> Principle of Optimality <strong>tidak berlaku</strong>.</li>
    <li><strong>Viterbi vs Forward HMM:</strong> Viterbi pakai $\max$ (+ $\log_2$ cegah <em>underflow</em>); Forward pakai $\sum$.</li>
  </ol>
</div>
`;
