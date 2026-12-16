window.DAA_MODULES = [
  {
    id: 1,
    slug: "asymptotic",
    title: "Dasar Algoritma & Notasi Asimtotik",
    shortTitle: "Dasar & Notasi O, Ω, Θ",
    estTime: "20 menit",
    badge: "Penakluk Big-O",
    summary: "Pondasi cara mengukur kecepatan algoritma terlepas dari spesifikasi komputer: definisi formal dan intuisi O, Ω, Θ, hierarki pertumbuhan, trik fungsi menyamar, serta cara cepat menghitung kompleksitas loop.",
    sections: [
      {
        title: "1. Kenapa Kita Butuh Notasi Asimtotik?",
        html: String.raw`
<p>Bayangin kamu dan temanmu sama-sama bikin program untuk mengurutkan 10.000 data angka. Kamu menjalankan kode di laptop gaming terbaru, sedangkan temanmu menjalankan kode di laptop kentang tahun 2015. Kalau kita cuma mengukur pakai stopwatch (detik), hasilnya pasti nggak adil karena hardware kalian beda jauh. Di DAA, kita butuh ukuran kecepatan yang murni menilai <strong>kualitas logika algoritmanya</strong>, bukan seberapa mahal prosesornya.</p>
<ul>
  <li><strong>Pendekatan Empiris vs Teoritis:</strong> Analisis <em>empiris</em> mengukur waktu eksekusi nyata dengan menjalankan program di mesin tertentu (hasilnya tergantung bahasa pemrograman, compiler, dan CPU), sedangkan analisis <em>teoritis</em> menghitung banyaknya operasi dasar secara matematis sebagai fungsi dari ukuran masukan $n$ (di mana $n$ adalah ukuran <em>input</em> atau jumlah elemen yang diproses).</li>
  <li><strong>Problem vs Instance:</strong> <em>Problem</em> adalah tugas umum yang harus diselesaikan (misalnya: mengalikan dua bilangan bulat atau mengurutkan daftar angka), sedangkan <em>instance</em> adalah kasus spesifik dengan nilai masukan nyata (misalnya: menghitung $45 \times 19$). Sebuah algoritma yang benar wajib bekerja untuk semua <em>instance</em> yang valid, bukan cuma satu contoh.</li>
  <li><strong>Invariance Principle (Prinsip Invariansi):</strong> Prinsip ini menyatakan bahwa dua implementasi algoritma yang sama pada komputer atau bahasa berbeda paling hanya terpaut <strong>faktor konstanta pengali</strong> (misalnya komputer A 10 kali lebih cepat daripada komputer B). Karena itu, fokus utama analisis asimtotik adalah <strong>orde pertumbuhan</strong> saat $n$ menuju tak hingga, bukan angka konstanta di depannya.</li>
  <li><strong>Asumsi Elementary Operations (Operasi Dasar):</strong> Operasi sederhana seperti penjumlahan, pengurangan, perbandingan, dan perkalian bilangan kecil diasumsikan memakan waktu konstan $O(1)$ (satu satuan waktu tetap yang tidak bergantung pada $n$). Namun hati-hati: asumsi ini <strong>bisa gugur</strong> saat kita mengolah bilangan bulat sangat besar (<em>large integers</em>, seperti deret Fibonacci ke-$100$ atau kriptografi), karena satu kali perkalian saja butuh waktu yang bergantung pada jumlah digitnya.</li>
  <li><strong>Best-Case, Average-Case, dan Worst-Case:</strong> Kecepatan algoritma sering berubah tergantung kondisi datanya. <em>Worst-case</em> memberi jaminan batas paling lambat yang mungkin terjadi (misalnya Insertion Sort butuh $\Theta(n^2)$ saat data terurut terbalik, di mana $n$ adalah jumlah elemen), <em>best-case</em> adalah kondisi paling beruntung (Insertion Sort cuma $\Theta(n)$ saat data sudah terurut), dan <em>average-case</em> adalah rata-rata waktu berdasarkan distribusi probabilitas input.</li>
</ul>`
      },
      {
        title: "2. Mengenal O, Ω, dan Θ dari Nol",
        html: String.raw`
<p>Banyak mahasiswa baru bingung membedakan $O$, $\Omega$, dan $\Theta$ karena langsung dicekoki rumus. Biar langsung nempel di kepala, pakai analogi waktu jalan kaki ke kampus: misalkan waktu aslimu jalan kaki adalah tepat <strong>15 menit</strong>.</p>
<div class="callout callout-intuition">
  <div class="callout-title">💡 Intuisi Sederhana: Batas Atas, Batas Bawah, dan Batas Ketat</div>
  <ul>
    <li><strong>Big-O ($O$) = Batas Atas ("Paling lama..."):</strong> Kalau kamu bilang perjalananmu paling lama 15 menit, itu benar. Kalau kamu bilang paling lama 1 jam, itu <strong>juga benar</strong> (meski longgar) karena 15 menit memang $\le$ 60 menit. Yang salah adalah bilang paling lama 5 menit.</li>
    <li><strong>Big-Omega ($\Omega$) = Batas Bawah ("Minimal..."):</strong> Kalau kamu bilang perjalananmu minimal 15 menit, itu benar. Kalau kamu bilang minimal 2 menit, itu <strong>juga benar</strong> (longgar) karena 15 menit memang $\ge$ 2 menit. Yang salah adalah bilang minimal 30 menit.</li>
    <li><strong>Big-Theta ($\Theta$) = Batas Ketat ("Tepat sekitar..."):</strong> Di sini kamu harus pas di kelas aslinya (15 menit), tidak boleh dilonggarkan jadi 1 jam ataupun 2 menit.</li>
  </ul>
</div>
<p>Sekarang kita terjemahkan ke definisi matematika formal seperti di buku <em>Elements of Discrete Mathematics</em> (Liu &amp; Mohapatra, Bab 8.3). Misalkan $f(n)$ adalah fungsi waktu algoritma kita dan $g(n)$ adalah fungsi pembandingnya:</p>
<div class="formula-box">
  $$f(n) \in O(g(n)) \iff \exists\, m > 0,\, k > 0 \text{ sehingga } |f(n)| \le m \cdot g(n) \quad \forall\, n \ge k$$
  <div class="formula-note">(di mana $f(n)$ adalah fungsi waktu algoritma, $g(n)$ adalah fungsi pembanding batas atas, $m$ adalah konstanta pengali positif, dan $k$ adalah ambang batas ukuran input $n$ mulai berlakunya pertidaksamaan)</div>
</div>
<div class="formula-box">
  $$f(n) \in \Omega(g(n)) \iff \exists\, m > 0,\, k > 0 \text{ sehingga } |f(n)| \ge m \cdot g(n) \quad \forall\, n \ge k$$
  <div class="formula-note">(di mana $f(n)$ adalah fungsi waktu algoritma, $g(n)$ adalah fungsi pembanding batas bawah, $m$ adalah konstanta pengali positif, dan $k$ adalah nilai awal $n$ tempat batas bawah selalu terpenuhi)</div>
</div>
<div class="formula-box">
  $$f(n) \in \Theta(g(n)) \iff \exists\, m, m' > 0,\, k > 0 \text{ sehingga } m \cdot g(n) \le |f(n)| \le m' \cdot g(n) \quad \forall\, n \ge k$$
  <div class="formula-note">(di mana $m$ adalah konstanta pengali batas bawah, $m'$ adalah konstanta pengali batas atas, dan $k$ adalah ambang batas $n$ sehingga $f(n)$ terjepit di antara kelipatan $g(n)$ dari bawah dan atas)</div>
</div>
<p>Hubungan emas di antara ketiganya sederhana: <strong>$f(n) \in \Theta(g(n))$ jika dan hanya jika $f(n) \in O(g(n))$ DAN $f(n) \in \Omega(g(n))$</strong>. Secara visual, bayangkan garis hierarki pertumbuhan untuk fungsi $f(n) = 3n^2 + 5n + 2$ yang posisi aslinya ada di $n^2$: semua kelas di sebelah kanan $n^2$ (termasuk $n^2$ sendiri) adalah $O$ yang sah, semua kelas di sebelah kiri $n^2$ (termasuk $n^2$ sendiri) adalah $\Omega$ yang sah, sedangkan $\Theta$ hanya boleh tepat di $n^2$.</p>
<pre class="code-block">  1  &lt;  log n  &lt;  n  &lt;  n log n  &lt;  [ n² ]  &lt;  n³  &lt;  2ⁿ  &lt;  n!
  \_______________________________/    ▲    \_________________/
         Semua ini valid Ω           Hanya       Semua ini valid O
       (batas bawah, simbol ≥)      ini Θ     (batas atas, simbol ≤)</pre>
<div class="callout callout-trap">
  <div class="callout-title">⚠️ Jebakan Klasik Ujian Pilihan Ganda!</div>
  <ul>
    <li><strong>Big-O BUKAN berarti Worst-Case!</strong> Banyak mahasiswa mengira $O$ selalu worst-case dan $\Omega$ selalu best-case. Itu keliru. Skenario input (<em>best/average/worst</em>) terpisah dari notasi batas matematika ($O/\Omega/\Theta$). Kamu sah menulis "Best-case Insertion Sort adalah $\Theta(n)$" maupun "Worst-case Insertion Sort adalah $O(n^2)$".</li>
    <li><strong>Big-O itu longgar:</strong> Pernyataan $5n + 3 \in O(n^2)$ itu <strong>BENAR</strong> secara matematis, tetapi $5n + 3 \in \Theta(n^2)$ <strong>SALAH</strong>. Karena itu di buku Liu &amp; Mohapatra ditegaskan bahwa kalimat <em>"algoritma B lambat karena $B \in O(2^n)$"</em> tidak bermakna, sebab bisa saja $B$ aslinya cuma $\Theta(n)$.</li>
    <li><strong>Ada fungsi yang Incomparable:</strong> Tidak semua pasangan fungsi bisa dibandingkan. Jika $a_n = 1$ untuk $n$ genap dan $0$ untuk $n$ ganjil, sedangkan $b_n = 0$ untuk $n$ genap dan $1$ untuk $n$ ganjil, maka $a_n$ dan $b_n$ tidak saling mendominasi secara asimtotik.</li>
  </ul>
</div>`
      },
      {
        title: "3. Hierarki Pertumbuhan, Uji Limit, dan Fungsi Menyamar",
        html: String.raw`
<p>Di ujian, kamu hampir pasti diminta mengurutkan fungsi dari yang paling cepat (operasi paling sedikit) sampai yang paling lambat (operasi paling meledak). Cukup hafalkan urutan generik 9 tingkat ini dari kiri ke kanan:</p>
<div class="formula-box">
  $$O(1) \subset O(\log n) \subset O(\sqrt{n}) \subset O(n) \subset O(n \log n) \subset O(n^2) \subset O(n^3) \subset O(2^n) \subset O(n!)$$
  <div class="formula-note">(urutan kelas kompleksitas dari paling efisien/konstan $1$ hingga paling lambat/faktorial $n!$, di mana simbol $\subset$ berarti himpunan fungsi sebelah kiri tumbuh lebih lambat dan termuat di dalam kelas sebelah kanan)</div>
</div>
<p>Kalau ingin tahu arti $\log n$ secara intuitif: dalam ilmu komputer, $\log n$ umumnya berarti $\log_2 n$ (logaritma basis $2$, sering juga ditulis $\lg n$). Artinya adalah <em>"berapa kali ukuran data $n$ dibagi $2$ hingga tersisa $1$"</em>. Contohnya untuk $n = 1.024$, kita hanya butuh $10$ langkah pembagian ($2^{10} = 1.024$). Bandingkan dengan $O(n)$ yang butuh $1.024$ langkah atau $O(n^2)$ yang butuh lebih dari satu juta langkah!</p>
<ul>
  <li><strong>Aturan Emas Pembandingan:</strong> Logaritma berpangkat berapa pun selalu kalah oleh $n$ berpangkat positif sekecil apa pun, contohnya $(\log_2 n)^{100} \in O(n^{0.01})$ (karena fungsi polinomial selalu mendominasi polilogaritmik saat $n \to \infty$). Sebaliknya, polinomial berpangkat berapa pun selalu kalah oleh eksponensial dengan basis $> 1$, contohnya $n^{1000} \in O(1.001^n)$.</li>
  <li><strong>Trik Uji Limit:</strong> Untuk membandingkan dua fungsi rumit $f(n)$ dan $g(n)$, hitung $L = \lim_{n \to \infty} \frac{f(n)}{g(n)}$ (di mana $L$ adalah nilai batas rasio pertumbuhan saat $n$ tak hingga). Jika $L = 0$ maka $f \in O(g)$ tetapi bukan $\Theta(g)$; jika $0 < L < \infty$ maka $f \in \Theta(g)$; dan jika $L = \infty$ maka $f \in \Omega(g)$ tetapi bukan $O(g)$.</li>
  <li><strong>Aturan Aljabar Big-O (Liu &amp; Mohapatra):</strong> Konstanta positif bisa dihilangkan ($\alpha \cdot O(f) = O(f)$), penjumlahan mengambil suku terbesar ($O(f) + O(g) = O(\max(f, g))$), dan perkalian langsung dikalikan ($O(f) \cdot O(g) = O(f \cdot g)$). Selain itu, perhatikan tingkat ketajaman informasi: $\frac{1}{3}r^3 + \frac{1}{2}r^2 + O(r)$ memberi informasi <strong>lebih kuat</strong> daripada $\frac{1}{3}r^3 + O(r^2)$, yang lebih kuat lagi daripada $O(r^3)$ (di mana $r$ adalah variabel ukuran input).</li>
</ul>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Bentuk "Menyamar" di Soal</th><th>Penyederhanaan Asli</th><th>Kelas Sebenarnya</th><th>Jebakan yang Sering Muncul</th></tr>
    </thead>
    <tbody>
      <tr><td>$\log(n!)$</td><td>$\approx n \log n$ (Aproksimasi Stirling)</td><td>$\Theta(n \log n)$</td><td>Sering dikira $\Theta(\log n)$ atau $\Theta(n!)$</td></tr>
      <tr><td>$2^{\log_2 n}$</td><td>$= n$ (sifat logaritma)</td><td>$\Theta(n)$</td><td>Kelihatannya eksponensial padahal linear</td></tr>
      <tr><td>$3^{\log_2 n}$</td><td>$= n^{\log_2 3} \approx n^{1.585}$</td><td>$\Theta(n^{1.59})$</td><td>Basis log di pangkat <strong>memengaruhi orde</strong>!</td></tr>
      <tr><td>$\log_2(2^n)$</td><td>$= n$</td><td>$\Theta(n)$</td><td>Pangkat turun ke depan logaritma</td></tr>
      <tr><td>$2^{n + 5}$</td><td>$= 32 \cdot 2^n$ (konstanta pengali $32$)</td><td>$\Theta(2^n)$</td><td>Seorde dengan $2^n$, bukan lebih besar</td></tr>
      <tr><td>$2^{2n}$</td><td>$= (2^2)^n = 4^n$</td><td>$\Theta(4^n)$</td><td><strong>Tidak</strong> seorde dengan $2^n$ ($2^{2n} \notin O(2^n)$)!</td></tr>
    </tbody>
  </table>
</div>`
      },
      {
        title: "4. Cara Cepat Menghitung Kompleksitas Loop & Daftar Algoritma Klasik",
        html: String.raw`
<p>Saat dihadapkan potongan <em>pseudocode</em> di pilihan ganda, kamu tidak perlu menelusuri satu per satu barisnya terlalu lama. Perhatikan pola perulangannya saja:</p>
<ul>
  <li><strong>Nested Loop Independen:</strong> Jika loop luar berjalan $n$ kali, loop tengah $n^2$ kali, dan loop dalam $n^3$ kali (seperti Soal 4.1 di buku Brassard), total operasinya tinggal dikalikan: $n \cdot n^2 \cdot n^3 = \Theta(n^6)$ (di mana $n$ adalah batas ukuran input).</li>
  <li><strong>Nested Loop Segitiga (Bergantung Indeks Luar):</strong> Pada pola <code>for i &lt;- 1 to n</code> lalu di dalamnya <code>for j &lt;- 1 to i</code>, jumlah iterasinya membentuk deret aritmetika $1 + 2 + \dots + n = \frac{n(n+1)}{2} \in \Theta(n^2)$ (di mana $i$ dan $j$ adalah variabel pencacah loop).</li>
  <li><strong>Loop Mengali atau Membagi Konstan:</strong> Jika pencacah <code>j</code> dikali $2$ atau dibagi $2$ di setiap iterasi (misalnya <code>j &lt;- j div 2</code> selama <code>j &gt; 1</code>), maka loop itu berjalan sebanyak $\Theta(\log n)$ kali. Jika loop $\Theta(\log n)$ tersebut berada di dalam loop <code>for i &lt;- 1 to n</code>, total waktunya adalah $\Theta(n \log n)$.</li>
</ul>
<p>Terakhir, pastikan kamu menguasai tabel ringkas algoritma klasik yang muncul langsung di slide kuliahmu (<em>Fundamentals of Algorithmics</em>):</p>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Masalah</th><th>Algoritma</th><th>Kompleksitas Waktu</th><th>Catatan Penting di Slide</th></tr>
    </thead>
    <tbody>
      <tr><td>Sorting</td><td>Insertion Sort</td><td>Best $O(n)$, Worst $O(n^2)$</td><td>Cocok untuk $n$ kecil; $5000$ elemen $\sim 1{,}5$ menit</td></tr>
      <tr><td>Sorting</td><td>Selection Sort</td><td>$\Theta(n^2)$</td><td>Selalu kuadratik di semua kasus</td></tr>
      <tr><td>Sorting</td><td>Merge Sort</td><td>$\Theta(n \log n)$</td><td>Stabil (<em>stable</em>), worst-case tetap $O(n \log n)$</td></tr>
      <tr><td>Sorting</td><td>Heapsort</td><td>$O(n \log n)$</td><td>Terjamin $O(n \log n)$ pada worst-case</td></tr>
      <tr><td>Sorting</td><td>Quicksort</td><td>Avg $O(n \log n)$, Worst $O(n^2)$</td><td>Sangat cepat secara praktik ($5000$ elemen $\sim 1$ detik)</td></tr>
      <tr><td>Perkalian Bilangan Besar</td><td>Klasik vs Karatsuba</td><td>Klasik $O(mn)$, Karatsuba $O(n^{1.59})$</td><td>Eksponen asli Karatsuba adalah $\log_2 3 \approx 1{,}585$</td></tr>
      <tr><td>Determinan Matriks</td><td>Rekursif / Gauss-Jordan / Strassen</td><td>$O(n!)$ / $O(n^3)$ / $O(n^{2.81})$</td><td>Matriks $10\times 10$: Gauss-Jordan $0{,}01$ dtk vs rekursif $20$ dtk</td></tr>
      <tr><td>GCD (FPB)</td><td>Naif vs Euclid</td><td>Naif $O(n)$, Euclid $O(\log n)$</td><td>Euclid memakai operasi modulo berulang</td></tr>
      <tr><td>Fibonacci</td><td>Rekursif Naif / Iteratif / Matriks</td><td>$O(\phi^n)$ / $O(n)$ / $O(\log n)$</td><td>$\phi = \frac{1+\sqrt{5}}{2} \approx 1{,}618$ (<em>golden ratio</em>)</td></tr>
      <tr><td>Fourier Transform</td><td>Klasik vs FFT (Cooley-Tukey)</td><td>$O(n^2)$ vs $O(n \log n)$</td><td>Data gempa Alaska: $26$ menit turun jadi $2{,}5$ detik</td></tr>
    </tbody>
  </table>
</div>`
      }
    ]
  },
  {
    id: 2,
    slug: "recurrence",
    title: "Persamaan Rekurensi & Master Theorem",
    shortTitle: "Persamaan Rekurensi",
    estTime: "25 menit",
    badge: "Master Rekurensi",
    summary: "Cara menyelesaikan persamaan rekurensi persis seperti di tugas semester: linear homogen (akar beda, kembar, kompleks), inhomogen dengan operator anihilator, pengubahan variabel n=2^k, transformasi range, dan Master Theorem.",
    sections: [
      {
        title: "1. Persamaan Rekurensi Linear Homogen",
        html: String.raw`
<p>Algoritma rekursif selalu melahirkan <strong>persamaan rekurensi</strong>, yaitu persamaan yang menyatakan nilai $f(n)$ (nilai fungsi atau waktu eksekusi pada langkah ke-$n$) dalam suku-suku sebelumnya seperti $f(n-1)$ dan $f(n-2)$. Disebut <strong>linear homogen dengan koefisien konstan</strong> apabila ruas kanannya bernilai $0$ saat semua suku fungsi dipindahkan ke ruas kiri:</p>
<div class="formula-box">
  $$a_0 t_n + a_1 t_{n-1} + \dots + a_k t_{n-k} = 0 \implies p(x) = a_0 x^k + a_1 x^{k-1} + \dots + a_k = 0$$
  <div class="formula-note">(di mana $t_n$ adalah suku ke-$n$ rekurensi, $a_0, \dots, a_k$ adalah koefisien konstanta, $k$ adalah orde rekurensi, dan $p(x)$ adalah polinomial karakteristik yang diperoleh dengan memisalkan $t_n = x^n$)</div>
</div>
<p>Setelah mencari akar-akar $r_1, r_2, \dots$ dari $p(x) = 0$ (di mana $r_i$ adalah akar persamaan karakteristik), bentuk solusi umumnya ditentukan oleh sifat akar tersebut:</p>
<ul>
  <li><strong>Kasus A — Akar Berbeda ($r_1 \neq r_2$):</strong> Solusi umumnya langsung berbentuk kombinasi linear $t_n = c_1 r_1^n + c_2 r_2^n$ (di mana $c_1, c_2$ adalah konstanta yang dicari dari kondisi awal seperti $f(0)$ dan $f(1)$). Contohnya pada persamaan Fibonacci $f(n) - f(n-1) - f(n-2) = 0$, polinomial $x^2 - x - 1 = 0$ menghasilkan akar $r_1 = \frac{1+\sqrt{5}}{2}$ dan $r_2 = \frac{1-\sqrt{5}}{2}$.</li>
  <li><strong>Kasus B — Akar Kembar ($r_1 = r_2 = r$, multiplisitas $m$):</strong> Jika akarnya kembar, kita tidak boleh hanya menulis $c_1 r^n + c_2 r^n$ karena keduanya bergantung linear. Solusi umumnya menjadi $t_n = (c_1 + c_2 n) r^n$ (untuk multiplisitas $2$), atau secara umum dikalikan $1, n, n^2, \dots, n^{m-1}$. Kenapa $n r^n$ juga merupakan solusi? Sesuai soal tugasmu, jika $r$ akar kembar maka $p(x) = (x-r)^2 q(x)$ (di mana $q(x)$ adalah polinomial sisa), sehingga baik $p(r) = 0$ maupun turunannya $p'(r) = 0$. Saat $f(n) = n r^n$ disubstitusikan ke persamaan rekurensi, hasilnya menjadi $n r^{n-2} p(r) - r^{n-1} p'(r) = 0$.</li>
  <li><strong>Kasus C — Akar Kompleks:</strong> Seperti pada tugasmu $f(n) = 3f(n-1) - 4f(n-2)$ dengan $r^2 - 3r + 4 = 0$, diskriminannya negatif sehingga menghasilkan akar kompleks $r_{1,2} = \frac{3 \pm \sqrt{7}\,i}{2}$ (di mana $i = \sqrt{-1}$ adalah bilangan imajiner). Cara mencari $c_1, c_2$ tetap sama persis dengan Kasus A menggunakan kondisi awal $f(0)$ dan $f(1)$.</li>
</ul>`
      },
      {
        title: "2. Persamaan Rekurensi Inhomogen & Jebakan Konstanta Nol",
        html: String.raw`
<p>Jika di ruas kanan muncul suku pengganggu selain $0$—misalnya berbentuk $b^n p(n)$—maka rekurensinya disebut <strong>inhomogen</strong>:</p>
<div class="formula-box">
  $$a_0 t_n + a_1 t_{n-1} + \dots + a_k t_{n-k} = b^n p(n) \implies \text{Kalikan } p_{\text{hom}}(x) \text{ dengan } (x - b)^{d+1} = 0$$
  <div class="formula-note">(di mana $b$ adalah basis eksponensial ruas kanan, $p(n)$ adalah polinomial berderajat $d$, dan faktor $(x - b)^{d+1}$ adalah operator pemusnah yang mengubah persamaan inhomogen menjadi homogen)</div>
</div>
<p>Jika di ruas kanan ada beberapa suku yang dijumlahkan seperti $n + 2^n$ (Contoh 4.7.9 Brassard), kamu cukup mengalikan faktor pemusnah untuk setiap suku: suku $n = 1^n \cdot n$ menyumbang $(x - 1)^{1+1} = (x-1)^2$, dan suku $2^n = 2^n \cdot 1$ menyumbang $(x - 2)^{0+1} = (x-2)$.</p>
<div class="callout callout-case">
  <div class="callout-title">📝 Bedah Tugas Inhomogen: Dari Mana Angka -6 dan 9 Berasal?</div>
  <p>Pada soal tugas $t_n - 2t_{n-1} = (n+5)3^n$, ruas kanannya adalah polinomial derajat $d = 1$ dikali $3^n$ ($b = 3$). Untuk memusnahkan ruas kanan, dipakai operator $(x - 3)^{1+1} = (x - 3)^2 = x^2 - 6x + 9$. Itulah sebabnya baris kedua dikali $-6$ (dengan indeks digeser ke $n-1$) dan baris ketiga dikali $+9$ (dengan indeks digeser ke $n-2$). Kalau $3^n$ diganti $2^n$, operatornya menjadi $(x-2)^2 = x^2 - 4x + 4$, sehingga pengalinya berubah menjadi $-4$ dan $+4$.</p>
</div>
<div class="callout callout-trap">
  <div class="callout-title">⚠️ Jebakan Maut Inhomogen (Contoh 4.7.8 Brassard): Jangan Asal Tebak Orde!</div>
  <p>Misalkan diberikan $t_n = 4t_{n-1} - 2^n$ dengan kondisi awal $t_0 = 1$. Polinomial karakteristiknya $(x-4)(x-2)=0$ sehingga solusi umumnya $t_n = c_1 4^n + c_2 2^n$ (di mana $c_1, c_2$ adalah konstanta solusi umum). Sekilas orang langsung menebak $t_n \in \Theta(4^n)$ karena $4^n$ lebih dominan! Padahal jika disubstitusikan kembali dan dimasukkan $t_0 = 1$, kita dapat $c_2 = 1$ dan <strong>$c_1 = 0$</strong>! Akibatnya solusi eksaknya adalah $t_n = 2^n \in \Theta(2^n)$, bukan $\Theta(4^n)$.</p>
</div>`
      },
      {
        title: "3. Pengubahan Variabel (Change of Variable) & Transformasi Range",
        html: String.raw`
<p>Algoritma <em>Divide and Conquer</em> hampir selalu membagi ukuran input menjadi $T(n/2)$ atau $T(n/b)$, sehingga tidak bisa langsung diselesaikan sebagai selisih $t_{n-1}$. Trik standarnya adalah <strong>mengubah variabel domain</strong> dengan memisalkan $n$ sebagai perpangkatan basis pembagi:</p>
<div class="formula-box">
  $$n = 2^k \iff k = \log_2 n, \qquad t_k = T(2^k), \qquad a^{\log_b c} = c^{\log_b a}$$
  <div class="formula-note">(di mana $k$ adalah variabel eksponen baru, $t_k$ adalah fungsi rekurensi baru berindeks $k$, dan identitas pangkat logaritma $a^{\log_b c} = c^{\log_b a}$ dipakai untuk mengubah bentuk $3^{\log_2 n}$ menjadi $n^{\log_2 3}$)</div>
</div>
<p>Untuk menyelesaikan rekurensi pengubahan variabel seperti di latihan tugasmu, ikuti prosedur berikut:</p>
<ol>
  <li><strong>Substitusi $n = 2^k$:</strong> Ganti setiap $n$ menjadi $2^k$ dan $n/2$ menjadi $2^{k-1}$. Misalnya pada $T(n) = 2T(n/2) + 3n$, kita memperoleh $t_k = 2t_{k-1} + 3 \cdot 2^k$, atau $t_k - 2t_{k-1} = 3 \cdot 2^k$.</li>
  <li><strong>Selesaikan Solusi Homogen &amp; Khusus dalam $k$:</strong> Bagian homogen $t_k - 2t_{k-1} = 0$ punya akar $r = 2$. Karena ruas kanan juga $2^k$, akarnya <strong>bertabrakan</strong> (multiplisitas jadi $2$), sehingga tebakan solusi khusus bukan $A \cdot 2^k$ melainkan $A \cdot k \cdot 2^k$ (di mana $A$ adalah konstanta koefisien solusi khusus). Substitusi menghasilkan $A = 3$, jadi $t_k = c \cdot 2^k + 3k \cdot 2^k$.</li>
  <li><strong>Kembalikan ke Variabel $n$ dan Pakai Kondisi Awal:</strong> Dengan $T(1) = t_0 = 1$, didapat $c = 1$. Ganti kembali $2^k = n$ dan $k = \log_2 n$, sehingga hasil akhirnya adalah $T(n) = n + 3n \log_2 n$.</li>
</ol>
<p>Selain pengubahan domain, ada pula <strong>Transformasi Range</strong> (Contoh 4.7.15 Brassard) untuk rekurensi non-linear seperti $T(n) = n \cdot T^2(n/2)$. Pertama ubah domain $n = 2^i$ sehingga $t_i = 2^i t_{i-1}^2$, lalu ambil logaritma pada fungsinya ($u_i = \lg t_i$, di mana $\lg$ adalah logaritma basis $2$) agar perkalian dan kuadrat berubah menjadi rekurensi linear $u_i - 2u_{i-1} = i$.</p>`
      },
      {
        title: "4. Master Theorem (Jalan Pintas Wajib UAS!)",
        html: String.raw`
<p>Jika soal pilgan hanya menanyakan kompleksitas asimtotik $\Theta(\dots)$ dari rekurensi <em>Divide and Conquer</em>—bukan rumus eksak lengkap dengan konstantanya—kamu tidak perlu melakukan pengubahan variabel panjang-panjang. Langsung pakai <strong>Master Theorem</strong> (Contoh 4.7.13 &amp; 4.7.16 di buku Brassard):</p>
<div class="formula-box">
  $$T(n) = l \cdot T(n / b) + f(n), \quad f(n) \in \Theta(n^k) \implies T(n) \in \begin{cases} \Theta(n^k) & \text{jika } l < b^k \\ \Theta(n^k \log n) & \text{jika } l = b^k \\ \Theta(n^{\log_b l}) & \text{jika } l > b^k \end{cases}$$
  <div class="formula-note">(di mana $l \ge 1$ adalah jumlah submasalah rekursif yang dipanggil, $b \ge 2$ adalah faktor pembagi ukuran input tiap panggilan, $n/b$ adalah ukuran tiap submasalah, $f(n)$ adalah biaya membagi dan menggabungkan solusi, dan $k \ge 0$ adalah pangkat polinomial dari $f(n)$)</div>
</div>
<p>Intuisi di balik ketiga kasus itu gampang banget: ada tarik-menarik antara <strong>biaya kerja di akar</strong> ($b^k$) melawan <strong>jumlah cabang rekursi</strong> ($l$). Kalau $l < b^k$, kerja di tingkat atas paling berat sehingga $\Theta(n^k)$ menang; kalau $l > b^k$, jumlah daun di dasar pohon rekursi meledak sehingga $\Theta(n^{\log_b l})$ menang; dan kalau seimbang ($l = b^k$), semua level sama berat sehingga dikalikan jumlah kedalaman pohon $\log n$, menghasilkan $\Theta(n^k \log n)$.</p>
<p><strong>Contoh cepat:</strong> Untuk <strong>Karatsuba</strong> $T(n) = 3T(n/2) + cn$, kita punya $l = 3$, $b = 2$, $k = 1$. Karena $l = 3 > b^k = 2^1 = 2$, masuk Kasus 3 sehingga $T(n) \in \Theta(n^{\log_2 3}) \approx \Theta(n^{1.59})$. Untuk <strong>Merge Sort</strong> $T(n) = 2T(n/2) + cn$, kita punya $l = 2 = 2^1$, masuk Kasus 2 sehingga $T(n) \in \Theta(n \log n)$.</p>`
      }
    ]
  },
  {
    id: 3,
    slug: "divide-conquer",
    title: "Divide and Conquer",
    shortTitle: "Divide & Conquer",
    estTime: "20 menit",
    badge: "Arsitek Rekursi",
    summary: "Strategi pecah-taklukkan-gabung dari Bab 4 Brassard: pentingnya threshold n0, Binary Search (simplification), bahaya pembagian tak seimbang di Merge Sort & Quicksort, Selection linear O(n), Karatsuba, Modular Exponentiation, dan Strassen.",
    sections: [
      {
        title: "1. Konsep Inti & Penentuan Threshold n₀",
        html: String.raw`
<p>Teknik <strong>Divide and Conquer (D&amp;C)</strong> bekerja melalui tiga tahap: memecah instansi berukuran $n$ menjadi $k$ sub-instansi lebih kecil dari masalah yang sama, menyelesaikan tiap sub-instansi secara rekursif, lalu menggabungkan (<em>recombine</em>) subsolusinya menjadi solusi akhir. Jika $k = 1$ (hanya ada satu panggilan rekursif tiap langkah, seperti Binary Search dan Modular Exponentiation), secara teknis Brassard menyebutnya sebagai <strong>simplification</strong>.</p>
<ul>
  <li><strong>Kenapa Rekursi Tidak Boleh Terus Sampai $n = 1$?</strong> Algoritma D&amp;C memiliki <em>hidden constant</em> yang besar karena biaya pemanggilan rekursif dan pemecahan data. Di buku Brassard dicontohkan algoritma $C$ berorde $O(n^{\lg 3})$: jika dipaksa rekursif sampai ukuran $1$ ($n_0 = 1$, di mana $n_0$ adalah <em>threshold</em> atau ukuran ambang batas), input $1024$ butuh lebih dari 30 menit! Padahal jika dihentikan pada ambang batas optimal $n_0 \approx 67$ dan langsung diserahkan ke algoritma dasar <code>ADHOC</code> berorde kuadratik, waktu eksekusinya turun drastis menjadi di bawah 8 menit.</li>
  <li><strong>Syarat Agar D&amp;C Efisien:</strong> Ukuran sub-instansi harus <strong>seimbang</strong> (sedekat mungkin ke ukuran sama rata), dan biaya pemecahan + penggabungan tidak boleh terlalu mahal.</li>
</ul>`
      },
      {
        title: "2. Binary Search, Merge Sort, dan Quicksort",
        html: String.raw`
<p>Tiga algoritma ini adalah contoh wajib yang paling sering ditanya konsep maupun jebakan worst-case-nya di ujian:</p>
<ul>
  <li><strong>Binary Search:</strong> Mencari elemen $x$ pada larik terurut $T[1..n]$ dengan membandingkan elemen tengah dan membuang separuh larik tiap langkah. Kompleksitas waktunya $\Theta(\log n)$ di average maupun worst-case (best-case $O(1)$ pada varian yang langsung mengecek kesamaan di tengah). Di Brassard Problem 4.3.3, kesalahan kecil pada batas indeks—seperti mengganti <code>(i+j+1) div 2</code> menjadi <code>(i+j) div 2</code> atau <code>i &lt;- k</code> menjadi <code>i &lt;- k+1</code>—bisa membuat algoritma mengalami <em>infinite loop</em> atau salah jawaban!</li>
  <li><strong>Merge Sort:</strong> Membagi larik menjadi dua bagian sama besar ($\lfloor n/2 \rfloor$ dan $\lceil n/2 \rceil$), mengurutkan masing-masing secara rekursif, lalu melakukan proses <em>merge</em> dalam waktu linear $\Theta(n)$. Rekurensinya $T(n) = 2T(n/2) + \Theta(n) \implies \Theta(n \log n)$ di semua kasus dan bersifat <strong>stabil</strong> (urutan relatif elemen bernilai sama terjaga). <strong>Peringatan penting:</strong> kalau pembagian tidak seimbang, misalnya $n-1$ dan $1$ elemen, rekurensinya berubah menjadi $t'(n) = t'(n-1) + t'(1) + \Theta(n) \in \Theta(n^2)$!</li>
  <li><strong>Quicksort (Hoare):</strong> Berbeda dengan Merge Sort yang kerja beratnya saat menggabung (<em>merge</em>), Quicksort kerja beratnya ada di awal saat memilih elemen <strong>pivot</strong> lalu melakukan partisi (<em>pivoting</em>) memindahkan elemen $\le$ pivot ke kiri dan $>$ pivot ke kanan dalam waktu $\Theta(n)$. Setelah itu tidak ada langkah <em>merge</em>. Jika input acak, rata-rata waktunya $O(n \log n)$ dengan konstanta tersembunyi paling kecil dibanding Heapsort dan Merge Sort. Namun pada <strong>worst-case</strong> (misalnya larik sudah terurut dan pivot selalu elemen pertama), partisi menjadi sangat tidak seimbang sehingga waktunya jatuh menjadi $\Theta(n^2)$.</li>
</ul>`
      },
      {
        title: "3. Selection & Median of Medians (Worst-Case Linear!)",
        html: String.raw`
<p>Masalah <strong>Selection</strong> meminta kita mencari elemen terkecil ke-$k$ dari larik berisi $n$ elemen (jika $k = \lceil n/2 \rceil$, itu disebut <strong>median</strong>). Cara naifnya adalah mengurutkan larik lalu mengambil indeks ke-$k$, yang memakan waktu $O(n \log n)$. Bisakah kita mendapatkannya dalam waktu linear $O(n)$?</p>
<ul>
  <li><strong>Quickselect Biasa:</strong> Mirip Quicksort, kita mempartisi larik terhadap pivot lalu hanya masuk ke <strong>satu</strong> sisi yang mengandung indeks ke-$k$. Rata-ratanya $O(n)$, tetapi kalau pivotnya buruk terus, worst-case-nya tetap $O(n^2)$.</li>
  <li><strong>Algoritma Blum–Floyd–Pratt–Rivest–Tarjan (Median of Medians / <code>pseudomed</code>):</strong> Untuk menjamin waktu <strong>worst-case $\Theta(n)$</strong>, kita membagi $n$ elemen menjadi $\lfloor n/5 \rfloor$ kelompok masing-masing $5$ elemen, mencari median tiap kelompok dalam waktu konstan, lalu mencari median dari median-median tersebut secara rekursif. Nilai perkiraan median $m$ ini dijamin membuang minimal sekitar $3n/10$ elemen, sehingga sisa elemen paling banyak $\approx 7n/10$. Rekurensi worst-case-nya menjadi:</li>
</ul>
<div class="formula-box">
  $$t(n) \le t(\lfloor n/5 \rfloor) + t\left(\frac{7n + 12}{10}\right) + cn \implies t(n) \in \Theta(n)$$
  <div class="formula-note">(di mana $t(n)$ adalah waktu eksekusi worst-case untuk $n$ elemen, $\lfloor n/5 \rfloor$ adalah ukuran submasalah saat mencari median dari kelompok-kelompok berlima, $\frac{7n+12}{10}$ adalah ukuran maksimal sub-array yang tersisa setelah partisi, dan $cn$ adalah biaya partisi linear; karena $\frac{1}{5} + \frac{7}{10} = \frac{9}{10} < 1$, jumlah kerja tiap level menyusut geometris sehingga totalnya linear $\Theta(n)$)</div>
</div>`
      },
      {
        title: "4. Karatsuba, Modular Exponentiation, dan Strassen",
        html: String.raw`
<p>Kelebihan paling keren dari D&amp;C adalah kemampuannya menurunkan kompleksitas lewat trik aljabar yang mengurangi jumlah perkalian rekursif:</p>
<ul>
  <li><strong>Perkalian Bilangan Besar Karatsuba:</strong> Mengalikan dua bilangan $n$-digit $u = 10^s w + x$ dan $v = 10^s y + z$ (di mana $s = \lfloor n/2 \rfloor$, $w,y$ adalah separuh digit kiri, dan $x,z$ adalah separuh digit kanan) secara klasik butuh $4$ perkalian ($wy, wz, xy, xz$) sehingga waktunya tetap $\Theta(n^2)$. Karatsuba menyadari kita hanya butuh <strong>3 perkalian</strong> ($p = wy$, $q = xz$, dan $r = (w+x)(y+z)$), lalu suku tengahnya cukup dihitung lewat penjumlahan/pengurangan $r - p - q = wz + xy$. Hasilnya kompleksitas turun dari $O(n^2)$ menjadi $O(n^{\lg 3}) \approx O(n^{1.59})$.</li>
  <li><strong>Modular Exponentiation (Kriptografi Diffie–Hellman):</strong> Menghitung $g^A \bmod p$ (di mana $g$ basis, $A$ pangkat eksponen sangat besar, dan $p$ bilangan prima) dengan mengalikan $g$ sebanyak $A$ kali butuh waktu $O(A)$ yang eksponensial terhadap jumlah bit $A$. Dengan D&amp;C (<em>squaring and multiplying</em>, misalnya $x^{25} = (((x^2 x)^2)^2)^2 x$), jumlah perkalian modulo turun drastis menjadi $O(\log A)$ saja!</li>
  <li><strong>Perkalian Matriks Strassen:</strong> Mengalikan dua matriks $n \times n$ secara klasik butuh $8$ perkalian submatriks $n/2 \times n/2$, menghasilkan $\Theta(n^3)$. Strassen merumuskan $7$ variabel perkalian ($m_1$ sampai $m_7$) dan mengorbankan lebih banyak penjumlahan/pengurangan matriks ($18$ pada Strassen asli, atau $15$ pada varian Winograd). Karena menghemat 1 perkalian rekursif ($l = 7$, $b = 2$, $k = 2$), kompleksitasnya turun menjadi $O(n^{\lg 7}) \approx O(n^{2.81})$.</li>
</ul>`
      }
    ]
  },
  {
    id: 4,
    slug: "greedy",
    title: "Algoritma Greedy & Studi Kasus SPBU",
    shortTitle: "Algoritma Greedy",
    estTime: "20 menit",
    badge: "Strategi Rakus",
    summary: "Prinsip keputusan lokal terbaik tanpa melihat ke belakang, syarat agar solusi Greedy benar-benar optimal, contoh kapan Greedy menang vs jebakan saat Greedy gagal total, serta bedah tuntas Tugas SPBU Farthest Reach.",
    sections: [
      {
        title: "1. Cara Kerja & Dua Syarat Emas Algoritma Greedy",
        html: String.raw`
<p><strong>Algoritma Greedy</strong> (rakus/tamak) menyelesaikan masalah optimasi (mencari nilai maksimum atau minimum) langkah demi langkah. Pada setiap langkah, algoritma mengambil keputusan yang terlihat <strong>paling menguntungkan saat itu juga</strong> (<em>local optimum</em>) dengan harapan rangkaian keputusan lokal tersebut akan membentuk solusi terbaik secara keseluruhan (<em>global optimum</em>), <strong>tanpa pernah meninjau ulang atau menarik kembali keputusan lama</strong>.</p>
<p>Agar algoritma Greedy <strong>dijamin</strong> menghasilkan solusi optimal secara global, masalahnya harus memenuhi dua properti penting:</p>
<ul>
  <li><strong>Greedy Choice Property:</strong> Pilihan terbaik secara lokal pada saat ini harus dapat mengarah pada solusi optimal global tanpa perlu menunggu hasil penyelesaian seluruh submasalah di masa depan (berbeda dengan Dynamic Programming yang harus mempertimbangkan semua kemungkinan submasalah terlebih dahulu).</li>
  <li><strong>Optimal Substructure:</strong> Setelah satu pilihan Greedy diambil, sisa masalah yang tersisa harus tetap berupa submasalah optimasi yang lebih kecil, dan solusi optimal keseluruhan merupakan gabungan dari pilihan tadi dengan solusi optimal submasalah sisanya.</li>
</ul>`
      },
      {
        title: "2. Kapan Greedy Pasti Optimal vs Kapan Greedy Gagal?",
        html: String.raw`
<p>Di ujian pilgan, pertanyaan favorit dosen adalah mengetes apakah kamu bisa membedakan masalah yang <strong>bisa</strong> diselesaikan dengan Greedy vs masalah yang <strong>gagal</strong> pakai Greedy dan wajib pakai Dynamic Programming:</p>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Masalah</th><th>Greedy Optimal?</th><th>Penjelasan Kunci</th></tr>
    </thead>
    <tbody>
      <tr class="highlight-row"><td><strong>Fractional Knapsack</strong></td><td>✅ Ya, Optimal!</td><td>Barang boleh dipotong/diambil pecahannya. Mengurutkan berdasarkan rasio nilai per berat ($v_i / w_i$) terbesar selalu optimal.</td></tr>
      <tr><td><strong>0/1 Knapsack</strong></td><td>❌ Tidak! (Wajib DP)</td><td>Barang harus diambil utuh atau ditinggal. Pilihan rasio $v_i / w_i$ tertinggi bisa menyisakan ruang kosong yang tidak bisa diisi optimal.</td></tr>
      <tr class="highlight-row"><td><strong>Activity Selection</strong></td><td>✅ Ya, Optimal!</td><td>Memilih aktivitas dengan <strong>waktu selesai paling awal</strong> (<em>earliest finish time</em>) selalu memberi sisa waktu terbanyak.</td></tr>
      <tr class="highlight-row"><td><strong>Huffman Coding, Prim, Kruskal, Dijkstra</strong></td><td>✅ Ya, Optimal!</td><td>Keempatnya algoritma Greedy klasik yang terbukti menghasilkan pohon kode atau graf optimal (khusus Dijkstra selama bobot non-negatif).</td></tr>
      <tr><td><strong>Coin Change (Koin Sembarang)</strong></td><td>❌ Tidak Selalu!</td><td>Untuk koin non-kanonik misal $\{1, 3, 4\}$ dengan target $6$: Greedy mengambil $4 + 1 + 1$ ($3$ koin), padahal optimalnya $3 + 3$ ($2$ koin).</td></tr>
    </tbody>
  </table>
</div>
<div class="callout callout-trap">
  <div class="callout-title">⚠️ Contoh Counterexample 0/1 Knapsack dari Buku Brassard</div>
  <p>Misalkan kapasitas ransel $W = 10$ (di mana $W$ adalah batas maksimal berat) dan ada 3 barang: Barang 1 ($w_1 = 6, v_1 = 8$, rasio $1{,}33$), Barang 2 ($w_2 = 5, v_2 = 5$, rasio $1{,}0$), dan Barang 3 ($w_3 = 5, v_3 = 5$, rasio $1{,}0$). Algoritma Greedy memilih Barang 1 karena rasionya tertinggi, sehingga kapasitas tersisa $4$ dan tidak muat mengambil Barang 2 atau 3—total nilai Greedy hanya <strong>$8$</strong>. Padahal solusi optimalnya adalah mengambil Barang 2 dan 3 sekaligus dengan total berat $10$ dan nilai <strong>$10$</strong>!</p>
</div>`
      },
      {
        title: "3. Bedah Tuntas Studi Kasus Tugas: SPBU Farthest Reach",
        html: String.raw`
<p>Pada <strong>Tugas Algoritma Greedy</strong> milikmu, sebuah mobil berangkat dari $0\text{ km}$ menuju tujuan $D = 500\text{ km}$ (di mana $D$ adalah jarak total perjalanan) dengan kapasitas tangki penuh $K = 150\text{ km}$ (di mana $K$ adalah jarak maksimal sekali tangki penuh, dan $1\text{ liter}$ bensin untuk $1\text{ km}$). Mobil memulai perjalanan dalam keadaan tangki penuh ($150\text{ L}$). Strateginya adalah <strong>Greedy Minimum Cost dengan Farthest Reach</strong>:</p>
<div class="callout callout-case">
  <div class="callout-title">⛽ Aturan Keputusan di Setiap SPBU</div>
  <ul>
    <li><strong>Cek Jangkauan ($[\text{posisi}, \text{posisi} + K]$):</strong> Cari apakah ada SPBU di depan yang harganya <strong>lebih murah</strong> daripada harga di SPBU tempat mobil berdiri sekarang.</li>
    <li><strong>Jika ADA SPBU lebih murah dalam jangkauan:</strong> Jangan isi penuh! Cukup isi bensin <strong>secukupnya</strong> saja agar bisa pas sampai di SPBU lebih murah pertama tersebut (sisa bensin saat tiba $= 0\text{ L}$), lalu isi murah di sana.</li>
    <li><strong>Jika TIDAK ADA yang lebih murah (dan tujuan belum terjangkau):</strong> SPBU sekarang adalah yang paling murah di radius jangkauan, jadi <strong>isi tangki hingga penuh</strong> ($K$), lalu bergerak ke SPBU termurah di dalam jangkauan.</li>
  </ul>
</div>
<p>Mari kita cek hasil akhirnya sesuai tugasmu ($D = 500\text{ km}$, $K = 150\text{ km}$):</p>
<ol>
  <li><strong>Dari $0\text{ km}$ (tangki penuh $150\text{ L}$):</strong> Dalam radius $150\text{ km}$ ada SPBU 1 ($80\text{ km}$, Rp $14.000$) dan SPBU 2 ($130\text{ km}$, Rp $10.000$). Mobil melaju ke <strong>SPBU 2</strong> tanpa beli bensin (Rp $0$). Sisa bensin tiba di SPBU 2: $150 - 130 = 20\text{ L}$.</li>
  <li><strong>Di SPBU 2 ($130\text{ km}$, Rp $10.000$):</strong> Radius $130 + 150 = 280\text{ km}$ mencakup SPBU 3 ($200\text{ km}$, Rp $15.000$) dan SPBU 4 ($260\text{ km}$, Rp $11.000$). Tidak ada yang lebih murah dari Rp $10.000$. Maka mobil <strong>isi tangki hingga penuh</strong> sebanyak $150 - 20 = 130\text{ L}$ (biaya $130 \times 10.000 = \text{Rp }1.300.000$), lalu lanjut ke SPBU termurah di jangkauan yaitu <strong>SPBU 4</strong>.</li>
  <li><strong>Di SPBU 4 ($260\text{ km}$, Rp $11.000$, sisa $20\text{ L}$):</strong> Radius $260 + 150 = 410\text{ km}$ mencakup SPBU 5 ($330\text{ km}$, Rp $14.500$) dan SPBU 6 ($390\text{ km}$, Rp $9.500$). Ada yang lebih murah: <strong>SPBU 6</strong>! Jarak ke SPBU 6 adalah $390 - 260 = 130\text{ km}$, sehingga mobil hanya membeli secukupnya $130 - 20 = 110\text{ L}$ (biaya $110 \times 11.000 = \text{Rp }1.210.000$).</li>
  <li><strong>Di SPBU 6 ($390\text{ km}$, Rp $9.500$, sisa $0\text{ L}$):</strong> Radius $390 + 150 = 540\text{ km}$ sudah melewati tujuan $500\text{ km}$ dan tidak ada SPBU lebih murah di antara $390$–$500\text{ km}$. Jadi isi secukupnya $500 - 390 = 110\text{ L}$ (biaya $110 \times 9.500 = \text{Rp }1.045.000$). <strong>Total biaya minimum = Rp 3.555.000!</strong></li>
</ol>`
      }
    ]
  },
  {
    id: 5,
    slug: "graph-mst-spt",
    title: "Graf: Minimum Spanning Tree (MST) & Shortest Path (SPT)",
    shortTitle: "Graf: Prim, Kruskal & Dijkstra",
    estTime: "20 menit",
    badge: "Raja Graf",
    summary: "Membedakan MST (menghubungkan semua simpul dengan total bobot minimum) vs SPT (jarak terpendek dari 1 simpul sumber), cara kerja step-by-step Prim, Kruskal, dan Dijkstra, serta perbandingan kompleksitas struktur data.",
    sections: [
      {
        title: "1. Perbedaan Fundamental MST vs SPT",
        html: String.raw`
<p>Ini materi graf yang hampir pasti keluar minimal 4–5 soal di UAS! Keduanya memakai algoritma Greedy pada graf berbobot $G = (V, E)$ (di mana $V$ adalah himpunan simpul atau <em>vertices</em> dan $E$ adalah himpunan sisi atau <em>edges</em>), tetapi tujuannya berbeda secara mendasar:</p>
<ul>
  <li><strong>Minimum Spanning Tree (MST — Prim &amp; Kruskal):</strong> Tujuannya mencari pohon merentang yang menghubungkan <strong>seluruh simpul</strong> dengan <strong>jumlah total bobot sisi seminimal mungkin</strong>, tanpa membentuk siklus (<em>cycle</em>). Jika ada $|V|$ simpul, MST selalu memiliki tepat $|V| - 1$ sisi. Analogi nyatanya adalah memasang kabel listrik agar semua rumah terhubung dengan total panjang kabel termurah.</li>
  <li><strong>Shortest Path Tree (SPT — Dijkstra):</strong> Tujuannya mencari jalur dengan jarak kumulatif terpendek <strong>dari satu simpul sumber (<em>source</em>) ke setiap simpul lainnya</strong>. Pada graf yang sama, pohon hasil SPT bisa berbeda dengan pohon hasil MST karena SPT mengoptimalkan jarak dari simpul awal, bukan total bobot seluruh sisi pohon!</li>
</ul>`
      },
      {
        title: "2. Algoritma Prim vs Algoritma Kruskal (MST)",
        html: String.raw`
<p>Baik Prim maupun Kruskal sama-sama menghasilkan MST dengan total bobot minimum yang sama, hanya cara membangun pohonnya berbeda:</p>
<ul>
  <li><strong>Algoritma Prim (Berbasis Simpul / Tumbuh dari 1 Akar):</strong> Mulai dari satu simpul awal (misalnya Node 1), lalu berulang kali memilih sisi dengan bobot terkecil yang menghubungkan simpul yang <strong>sudah berada di dalam pohon</strong> dengan simpul yang <strong>belum dikunjungi</strong>. Pohon selalu terhubung menjadi satu kesatuan di setiap langkahnya.</li>
  <li><strong>Algoritma Kruskal (Berbasis Sisi / Gabung Komponen):</strong> Urutkan seluruh sisi di $E$ dari bobot terkecil ke terbesar. Ambil sisi satu per satu dari yang paling kecil, lalu masukkan ke MST <strong>asalkan tidak membentuk siklus</strong> (dicek sangat cepat menggunakan struktur data <em>Disjoint Set / Union-Find</em>). Selama proses berjalan, Kruskal bisa membentuk beberapa potongan pohon terpisah (<em>forest</em>) sebelum akhirnya menyatu di akhir.</li>
</ul>
<div class="callout callout-case">
  <div class="callout-title">📌 Hasil Tracing Tugas MST (Graf 8 Simpul, Mulai Node 1)</div>
  <p>Pada tugas MST &amp; SPT kamu, Prim yang dimulai dari Node 1 menambahkan 7 sisi berurutan: $(1,3)$ bobot $2 \to (2,3)$ bobot $1 \to (2,5)$ bobot $3 \to (4,5)$ bobot $2 \to (5,6)$ bobot $4 \to (6,7)$ bobot $3 \to (7,8)$ bobot $1$. Total bobot MST yang terbentuk adalah $2 + 1 + 3 + 2 + 4 + 3 + 1 = \mathbf{16}$.</p>
</div>`
      },
      {
        title: "3. Algoritma Dijkstra (SPT) & Syarat Wajibnya",
        html: String.raw`
<p>Algoritma <strong>Dijkstra</strong> mencari jalur terpendek dari simpul asal (<em>Single-Source Shortest Path</em>). Setiap simpul $v$ menyimpan estimasi jarak terbaik sementara $D(v)$, dengan $D(\text{start}) = 0$ dan simpul lain diinisialisasi $\infty$. Di setiap iterasi, kita memilih simpul $u$ yang belum selesai diproses dengan $D(u)$ terkecil, menandainya selesai, lalu melakukan <strong>relaksasi (<em>relaxation</em>)</strong> ke semua tetangganya $v$:</p>
<div class="formula-box">
  $$D(v) = \min\bigl(D(v),\; D(u) + w(u, v)\bigr)$$
  <div class="formula-note">(di mana $D(v)$ adalah jarak terpendek sementara dari simpul sumber ke simpul $v$, $D(u)$ adalah jarak terpendek final ke simpul $u$ yang sedang diproses, dan $w(u, v)$ adalah bobot sisi langsung dari $u$ ke $v$)</div>
</div>
<div class="callout callout-trap">
  <div class="callout-title">⚠️ Syarat Wajib &amp; Perbedaan Urutan Sisi dengan Prim</div>
  <ul>
    <li><strong>Wajib Bobot Non-Negatif ($w(u,v) \ge 0$):</strong> Begitu simpul $u$ dipilih sebagai simpul berjarak terkecil, Dijkstra menganggap jarak $D(u)$ sudah final dan tidak pernah mengoreksinya lagi. Jika ada sisi berbobot <strong>negatif</strong> di graf, asumsi ini rusak sehingga Dijkstra bisa memberi jawaban salah (harus pakai Bellman-Ford).</li>
    <li><strong>Beda dengan Prim di Tugasmu:</strong> Pada graf 8 simpul yang sama, Prim langsung melompat dari Node 5 ke 4 lewat $(4,5)$ bobot $2$, sedangkan Dijkstra memproses Node 1 $\to 3 \to 2 \to 5 \to 4 \to 6 \to 7 \to 8$ dan menemukan jarak final ke Node 8 adalah $14$ lewat rute $1 \to 3 \to 2 \to 5 \to 7 \to 8$ (perhatikan bagaimana sisi yang dipakai dan jaraknya berbeda dari MST!).</li>
  </ul>
</div>`
      },
      {
        title: "4. Perbandingan Kompleksitas Waktu (Wajib Hafal!)",
        html: String.raw`
<p>Sesuai bagian analisis pada Tugas MST &amp; SPT kamu, kompleksitas waktu Prim dan Dijkstra sangat bergantung pada cara graf dan antrean prioritasnya direpresentasikan di memori:</p>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Algoritma</th><th>Representasi / Struktur Data</th><th>Kompleksitas Waktu</th><th>Kapan Paling Cocok Dipakai?</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Prim (MST)</strong></td><td>Adjacency Matrix + pencarian linear</td><td>$O(|V|^2)$</td><td>Graf padat (<em>dense graph</em>, $|E| \approx |V|^2$)</td></tr>
      <tr><td><strong>Prim (MST)</strong></td><td>Adjacency List + Binary Min-Heap</td><td>$O((|V| + |E|) \log |V|)$</td><td>Graf jarang (<em>sparse graph</em>)</td></tr>
      <tr><td><strong>Kruskal (MST)</strong></td><td>Edge List + Sorting + Union-Find</td><td>$O(|E| \log |E|)$ atau $O(|E| \log |V|)$</td><td>Graf jarang atau sisi sudah terurut</td></tr>
      <tr><td><strong>Dijkstra (SPT)</strong></td><td>Adjacency Matrix + pencarian linear</td><td>$O(|V|^2)$</td><td>Graf padat dengan bobot $\ge 0$</td></tr>
      <tr><td><strong>Dijkstra (SPT)</strong></td><td>Adjacency List + Binary Min-Heap</td><td>$O((|V| + |E|) \log |V|)$</td><td>Graf jarang dengan bobot $\ge 0$ (paling umum)</td></tr>
    </tbody>
  </table>
</div>
<p class="formula-note">(di mana $|V|$ adalah jumlah simpul dan $|E|$ adalah jumlah sisi pada graf; karena $|E| \le |V|^2$, maka $\log |E| \le 2 \log |V| \in O(\log |V|)$, sehingga $O(|E| \log |E|)$ setara dengan $O(|E| \log |V|)$)</p>`
      }
    ]
  },
  {
    id: 6,
    slug: "dp-hmm",
    title: "Dynamic Programming (DP) & Aplikasi HMM",
    shortTitle: "DP & HMM Viterbi/Forward",
    estTime: "30 menit",
    badge: "Grandmaster DP",
    summary: "Materi paling padat di akhir semester: Principle of Optimality (termasuk kasus gagalnya), 0/1 vs Unbounded Knapsack, Making Change, Floyd-Warshall, LIS, LCS, Matrix Chain, Multistage Graph, serta HMM Viterbi vs Forward.",
    sections: [
      {
        title: "1. Konsep Inti DP & Principle of Optimality",
        html: String.raw`
<p><strong>Dynamic Programming (DP)</strong> digunakan saat suatu masalah memiliki dua ciri: <strong>Overlapping Subproblems</strong> (submasalah yang sama muncul berulang kali, sehingga hasilnya disimpan di tabel agar tidak dihitung ulang — baik lewat <em>top-down memoization</em> maupun <em>bottom-up tabulation</em>) dan <strong>Optimal Substructure / Principle of Optimality</strong>.</p>
<div class="callout callout-intuition">
  <div class="callout-title">💡 Apa Itu Principle of Optimality? (Brassard Sec. 8.3)</div>
  <p>Prinsip ini menyatakan bahwa <strong>dalam sebuah rangkaian keputusan yang optimal, setiap sub-rangkaian keputusannya juga harus optimal</strong>. Misalnya, kalau rute terpendek dari Montreal ke Toronto melewati Kingston, maka bagian perjalanan dari Montreal ke Kingston pasti juga merupakan rute terpendek dari Montreal ke Kingston.</p>
</div>
<div class="callout callout-trap">
  <div class="callout-title">⚠️ Contoh Saat Principle of Optimality TIDAK Berlaku! (Sering Jadi Soal Teori!)</div>
  <ul>
    <li><strong>Berkendara Tercepat dengan Bensin Terbatas:</strong> Sub-perjalanan pertama dan kedua saling berbagi sumber daya yang sama (bensin). Menginjak gas penuh di paruh pertama bisa bikin kehabisan bensin dan terpaksa isi ulang di paruh kedua sehingga total waktunya justru lebih lama.</li>
    <li><strong>Longest Simple Path (Jalur Terpanjang Tanpa Mengulang Kota):</strong> Kalau jalur sederhana terpanjang dari Montreal ke Toronto lewat Kingston, menyambung jalur sederhana terpanjang Montreal–Kingston dengan Kingston–Toronto berisiko mengunjungi kota yang sama dua kali sehingga hasilnya tidak lagi <em>simple</em>!</li>
  </ul>
</div>`
      },
      {
        title: "2. 0/1 Knapsack, Unbounded Knapsack, Making Change & Floyd-Warshall",
        html: String.raw`
<p>Empat problem ini adalah inti dari buku Brassard (hal. 265–268) dan soal nomor 1 di Tugas DP kamu:</p>
<ul>
  <li><strong>0/1 Knapsack ($\Theta(nW)$):</strong> Ada $n$ barang dengan berat $w_i$ dan nilai $v_i$, kapasitas ransel $W$, dan setiap barang <strong>hanya boleh diambil maksimal 1 kali</strong> ($x_i \in \{0, 1\}$). Aturan pengisian tabelnya:</li>
</ul>
<div class="formula-box">
  $$V[i, j] = \max\bigl(V[i-1, j],\; V[i-1, j - w_i] + v_i\bigr)$$
  <div class="formula-note">(di mana $V[i, j]$ adalah nilai maksimum yang bisa didapat dari barang $1$ sampai $i$ dengan kapasitas sisa $j$, $w_i$ adalah berat barang ke-$i$, dan $v_i$ adalah nilai barang ke-$i$; suku pertama artinya barang $i$ tidak diambil, suku kedua artinya barang $i$ diambil)</div>
</div>
<ul>
  <li><strong>Unbounded Knapsack (Studi Kasus Toko Kue Tugas DP):</strong> Setiap jenis barang <strong>boleh dibuat/diambil lebih dari satu kali</strong> selama total kapasitas $x$ mencukupi. Rumusnya memakai $f(x)$ pada baris yang sama (karena barang $i$ tetap tersedia setelah diambil):</li>
</ul>
<div class="formula-box">
  $$f(x) = \max_{w_i \le x}\bigl\{v_i + f(x - w_i)\bigr\}, \qquad f(0) = 0$$
  <div class="formula-note">(di mana $f(x)$ adalah keuntungan maksimum dengan kapasitas tepung $x\text{ kg}$, $v_i$ adalah laba kue ke-$i$, dan $w_i$ adalah berat tepung kue ke-$i$)</div>
</div>
<p>Pada tugasmu dengan stok $8\text{ kg}$ tepung (Donat $2\text{ kg}$/Rp $30\text{k}$, Bolu $3\text{ kg}$/Rp $50\text{k}$, Brownies $4\text{ kg}$/Rp $70\text{k}$, Kue Tart $7\text{ kg}$/Rp $130\text{k}$), pendekatan Greedy memilih Kue Tart karena laba/kg-nya paling tinggi (Rp $18.571$/kg), tapi hanya dapat Rp $130.000$ dengan sisa $1\text{ kg}$ terbuang. DP menemukan nilai optimal $f(8) = \text{Rp }140.000$ dengan membuat <strong>2 Brownies</strong> ($4+4 = 8\text{ kg}$).</p>
<ul>
  <li><strong>Making Change ($\Theta(nN)$) &amp; Backtracking ($\Theta(n + c[n, N])$):</strong> Untuk menyusun nilai $N$ dari $n$ jenis koin, tabel DP membutuhkan waktu $\Theta(nN)$ (di mana $n$ jumlah denominasi dan $N$ target nilai), sedangkan melacak balik koin apa saja yang dipakai memakan waktu $\Theta(n + c[n, N])$ (di mana $c[n, N]$ adalah jumlah minimum koin).</li>
  <li><strong>Floyd–Warshall ($\Theta(n^3)$ — All-Pairs Shortest Path):</strong> Menghitung jarak terpendek antara <strong>semua pasangan simpul</strong> sekaligus memakai perantara $k \in \{1, \dots, n\}$:</li>
</ul>
<div class="formula-box">
  $$D_k[i, j] = \min\bigl(D_{k-1}[i, j],\; D_{k-1}[i, k] + D_{k-1}[k, j]\bigr)$$
  <div class="formula-note">(di mana $D_k[i, j]$ adalah jarak terpendek dari simpul $i$ ke simpul $j$ yang hanya boleh melewati simpul perantara dari $\{1, \dots, k\}$, dan $n$ adalah jumlah total simpul graf)</div>
</div>`
      },
      {
        title: "3. LIS, LCS, Matrix Chain Multiplication & Multistage Graph",
        html: String.raw`
<p>Keempat topik ini melengkapi Tugas DP kamu dan seluruh tautan materi Google Classroom:</p>
<ul>
  <li><strong>Longest Increasing Subsequence (LIS):</strong> Mencari subsekuens terpanjang yang nilainya naik secara ketat (tidak harus bersebelahan/kontigu!). Dengan DP biasa $O(n^2)$:</li>
</ul>
<div class="formula-box">
  $$L(i) = 1 + \max\bigl\{L(j) \;\big|\; j < i \text{ dan } A[j] < A[i]\bigr\}$$
  <div class="formula-note">(di mana $L(i)$ adalah panjang LIS yang wajib berakhir tepat di indeks ke-$i$, $A[i]$ adalah nilai elemen ke-$i$, dan jika tidak ada $j < i$ yang memenuhi $A[j] < A[i]$ maka $L(i) = 1$)</div>
</div>
<p>Pada tugas penjualan kopi $A = [10, 22, 9, 33, 21, 50, 41, 60]$, nilai tabelnya adalah $L = [1, 2, 1, 3, 2, 4, 4, 5]$, sehingga panjang maksimum adalah <strong>$5$</strong> (misalnya $10 < 22 < 33 < 50 < 60$). Catatan materi CP-Algorithms: LIS juga bisa dipercepat menjadi $O(n \log n)$ menggunakan array bantu <code>tails</code> dan <em>binary search</em>.</p>
<ul>
  <li><strong>Longest Common Subsequence (LCS — $O(mn)$):</strong> Membandingkan dua string/sekuens sepanjang $m$ dan $n$ (di mana $m$ dan $n$ adalah panjang masing-masing sekuens). Jika karakter sama ($X[i] = Y[j]$), maka $dp[i][j] = 1 + dp[i-1][j-1]$; jika berbeda, maka $dp[i][j] = \max(dp[i-1][j], dp[i][j-1])$ (di mana $dp[i][j]$ adalah panjang LCS dari $i$ karakter pertama $X$ dan $j$ karakter pertama $Y$).</li>
  <li><strong>Matrix Chain Multiplication ($O(n^3)$):</strong> Perkalian matriks bersifat asosiatif ($(M_1 M_2)M_3 = M_1(M_2 M_3)$), tetapi urutan tanda kurungnya sangat memengaruhi jumlah perkalian skalar! Mengalikan matriks $p \times q$ dengan $q \times r$ membutuhkan $p \cdot q \cdot r$ perkalian skalar. Pada tugas 4 matriks ($10\times 30$, $30\times 5$, $5\times 60$, $60\times 10$), jumlah pengelompokan mengikuti bilangan Catalan ke-$3$ ($5$ cara), dan pengelompokan optimalnya adalah $(M_1 M_2)(M_3 M_4)$ dengan hanya <strong>$5.000$ operasi</strong> (jauh lebih hemat dibanding $(M_1(M_2 M_3))M_4$ yang butuh $33.000$ operasi!).</li>
  <li><strong>Multistage Graph:</strong> Graf berlapis terarah dari layer awal ke layer akhir. Pendekatan Greedy yang cuma melihat bobot terkecil per langkah lokal sering terjebak sisi mahal di layer berikutnya, sedangkan DP menghitung biaya minimum mundur/maju per simpul di tiap stage untuk menjamin total bobot terkecil (pada tugasmu: $A_1 \to B_3 \to C_3 \to D_1$ dengan total bobot $1 + 5 + 2 = 8$).</li>
</ul>`
      },
      {
        title: "4. Hidden Markov Model (HMM): Viterbi vs Forward vs Baum-Welch",
        html: String.raw`
<p>Pada slide <em>HMM Example — Viterbi &amp; Forward (DNA)</em>, kita punya model dengan 2 <em>hidden states</em> yaitu $H$ (GC tinggi / <em>coding DNA</em>) dan $L$ (GC rendah / <em>non-coding DNA</em>) untuk menganalisis sekuens nukleotida seperti <code>GGCACTGAA</code>. Perbedaan utama ketiga algoritma HMM ini sangat sering ditanyakan di pilgan:</p>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Algoritma</th><th>Tujuan Utama</th><th>Operasi Inti DP</th><th>Catatan Penting</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Viterbi</strong></td><td>Mencari <strong>1 jalur state paling mungkin</strong> (<em>most probable path</em>)</td><td>Mengambil nilai <strong>maksimum ($\max$)</strong> + <em>backtracking</em></td><td>Pakai $\log_2(p)$ agar perkalian probabilitas berubah menjadi <strong>penjumlahan</strong> (lebih cepat &amp; cegah angka nol/<em>underflow</em>)</td></tr>
      <tr><td><strong>Forward / Backward</strong></td><td>Menghitung <strong>total probabilitas $P(S)$</strong> bahwa sekuens $S$ dihasilkan oleh model</td><td>Melakukan <strong>penjumlahan ($\sum$)</strong> probabilitas semua jalur yang mungkin</td><td>Untuk sekuens <code>GGCA</code> di slide, $P_{\text{HMM}}(S) = 0{,}0013767 + 0{,}0024665 = 0{,}0038432$</td></tr>
      <tr><td><strong>Baum–Welch</strong></td><td><strong>Melatih (<em>training</em>)</strong> parameter transisi dan emisi HMM dari data sekuens</td><td>Forward–Backward (kasus khusus <em>Expectation-Maximization</em>)</td><td>Mencari <em>local maximum likelihood</em> karena solusi eksak tidak traktabel</td></tr>
    </tbody>
  </table>
</div>
<div class="formula-box">
  $$\text{Viterbi: } p_l(i, x) = e_l(i) \cdot \max_k \bigl(p_k(j, x-1) \cdot p_{kl}\bigr)$$
  <div class="formula-note">(di mana $p_l(i, x)$ adalah probabilitas jalur terbaik yang berakhir di state $l$ pada posisi $x$ dengan observasi simbol $i$, $e_l(i)$ adalah probabilitas emisi simbol $i$ di state $l$, $p_k(j, x-1)$ adalah skor jalur terbaik pada posisi sebelumnya $x-1$ di state $k$, dan $p_{kl}$ adalah probabilitas transisi dari state $k$ ke state $l$; dalam versi $\log_2$, perkalian berubah menjadi penjumlahan $+$)</div>
</div>`
      }
    ]
  }
];

window.DAA_CHEATSHEET = String.raw`
<div class="callout callout-formula">
  <div class="callout-title">1. Hierarki Pertumbuhan Paling Sering Keluar</div>
  <div style="overflow-x:auto;padding:4px 0">
    $$O(1) \subset O(\log n) \subset O(\sqrt{n}) \subset O(n) \subset O(n \log n) \subset O(n^{1.59}) \subset O(n^2) \subset O(n^{2.81}) \subset O(n^3) \subset O(2^n) \subset O(n!)$$
  </div>
  <div class="formula-note">(dari kiri paling cepat/sedikit operasi hingga kanan paling lambat/meledak; $n$ adalah ukuran input)</div>
</div>

<div class="callout callout-intuition">
  <div class="callout-title">2. Hubungan Emas $O, \Omega, \Theta$</div>
  <ul>
    <li><strong>$O(g)$:</strong> Batas atas ($\le$). Posisi asli atau ke kanan di hierarki.</li>
    <li><strong>$\Omega(g)$:</strong> Batas bawah ($\ge$). Posisi asli atau ke kiri di hierarki.</li>
    <li><strong>$\Theta(g)$:</strong> Batas ketat ($=$). Harus tepat di posisi asli; berlaku jika dan hanya jika $O(g)$ dan $\Omega(g)$ terpenuhi bersama.</li>
  </ul>
</div>

<div class="callout callout-formula">
  <div class="callout-title">3. Master Theorem ($T(n) = l \cdot T(n/b) + c n^k$)</div>
  <ul>
    <li>$l < b^k \implies \Theta(n^k)$ (kerja di akar dominan)</li>
    <li>$l = b^k \implies \Theta(n^k \log n)$ (seimbang di setiap level)</li>
    <li>$l > b^k \implies \Theta(n^{\log_b l})$ (jumlah daun rekursi dominan)</li>
  </ul>
  <div class="formula-note">(di mana $l$ jumlah submasalah, $b$ faktor pembagi input, dan $k$ derajat biaya non-rekursif)</div>
</div>

<div class="callout callout-case">
  <div class="callout-title">4. Kompleksitas Algoritma Wajib Hafal</div>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Algoritma</th><th>Kompleksitas</th></tr></thead>
      <tbody>
        <tr><td>Binary Search / Euclid GCD / ModExp</td><td>$O(\log n)$</td></tr>
        <tr><td>Median of Medians (worst-case)</td><td>$\Theta(n)$</td></tr>
        <tr><td>Merge Sort / Heapsort / FFT</td><td>$\Theta(n \log n)$</td></tr>
        <tr><td>Quicksort</td><td>Avg $O(n \log n)$, Worst $O(n^2)$</td></tr>
        <tr><td>Karatsuba / Strassen</td><td>$O(n^{\lg 3}) \approx O(n^{1.59})$ / $O(n^{\lg 7}) \approx O(n^{2.81})$</td></tr>
        <tr><td>Prim &amp; Dijkstra</td><td>$O(V^2)$ matrix / $O((V+E)\log V)$ heap</td></tr>
        <tr><td>Kruskal (Union-Find)</td><td>$O(E \log E)$ atau $O(E \log V)$</td></tr>
        <tr><td>0/1 Knapsack / LCS / Floyd-Warshall</td><td>$O(nW)$ / $O(mn)$ / $\Theta(n^3)$</td></tr>
      </tbody>
    </table>
  </div>
</div>

<div class="callout callout-trap">
  <div class="callout-title">5. Top 8 Jebakan Pilgan UAS</div>
  <ol>
    <li><strong>Big-O $\neq$ Worst-case:</strong> $O$ adalah notasi batas atas matematika, bukan skenario input.</li>
    <li><strong>$2^{2n} = 4^n \notin O(2^n)$:</strong> Koefisien di dalam pangkat eksponen mengubah basis!</li>
    <li><strong>Akar kembar rekurensi $r$:</strong> Solusinya $(c_1 + c_2 n)r^n$, bukan $c_1 r^n + c_2 r^n$.</li>
    <li><strong>Cek kondisi awal inhomogen:</strong> Konstanta suku dominan bisa bernilai $0$ (contoh Brassard: $t_n = 2^n$, bukan $4^n$).</li>
    <li><strong>0/1 Knapsack vs Fractional:</strong> Greedy hanya optimal di Fractional Knapsack; 0/1 Knapsack wajib DP.</li>
    <li><strong>Dijkstra vs Prim:</strong> Keduanya Greedy tapi pohon dan urutannya bisa beda; Dijkstra wajib bobot $\ge 0$.</li>
    <li><strong>Longest Simple Path &amp; Bensin Terbatas:</strong> Principle of Optimality <strong>tidak berlaku</strong>.</li>
    <li><strong>Viterbi vs Forward HMM:</strong> Viterbi pakai <code>max</code> (+ $\log_2$) cari jalur terbaik; Forward pakai <code>sum</code> ($\sum$) cari total probabilitas $P(S)$.</li>
  </ol>
</div>
`;
