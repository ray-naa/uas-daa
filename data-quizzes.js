window.DAA_MODULE_QUIZZES = {
  1: [
    {
      id: "m1-q1",
      moduleId: 1,
      category: "Teori",
      question: String.raw`Diketahui fungsi kompleksitas waktu suatu algoritma adalah $f(n) = 3n^2 + 100n + 5$ (di mana $n$ adalah ukuran masukan). Manakah pernyataan asimtotik berikut yang <strong>SALAH</strong>?`,
      options: [
        String.raw`$f(n) \in O(n^2)$`,
        String.raw`$f(n) \in O(n^3)$`,
        String.raw`$f(n) \in \Omega(n)$`,
        String.raw`$f(n) \in \Theta(n^3)$`
      ],
      correctIndex: 3,
      explanation: String.raw`<strong>Jawaban benar: D ($f(n) \in \Theta(n^3)$ adalah pernyataan yang SALAH).</strong><br>Posisi asli fungsi $f(n) = 3n^2 + 100n + 5$ ada di kelas kuadratik $n^2$. Ingat sifat dasar notasi asimtotik: $O$ adalah batas atas longgar (sehingga $O(n^2)$ dan $O(n^3)$ sama-sama benar), dan $\Omega$ adalah batas bawah longgar (sehingga $\Omega(n)$ benar karena $n^2 \ge n$). Sebaliknya, $\Theta$ menuntut batas ketat dari atas dan bawah sekaligus, sehingga $f(n)$ hanya berada di $\Theta(n^2)$, bukan $\Theta(n^3)$ (karena $3n^2 + 100n + 5$ tidak pernah $\ge m \cdot n^3$ untuk $n$ besar, di mana $m > 0$ adalah konstanta pengali).`
    },
    {
      id: "m1-q2",
      moduleId: 1,
      category: "Analitikal",
      question: String.raw`Urutkan empat fungsi berikut dari laju pertumbuhan <strong>paling lambat ke paling cepat</strong> saat $n \to \infty$ (di mana $n$ adalah ukuran input):<br>(1) $n^{\log_2 3}$ &nbsp;&nbsp; (2) $n \log_2 n$ &nbsp;&nbsp; (3) $2^{\log_2 n}$ &nbsp;&nbsp; (4) $(\log_2 n)^5$`,
      options: [
        "(4), (3), (2), (1)",
        "(4), (2), (3), (1)",
        "(3), (4), (2), (1)",
        "(4), (3), (1), (2)"
      ],
      correctIndex: 0,
      explanation: String.raw`<strong>Jawaban benar: A ((4), (3), (2), (1)).</strong><br>Mari kita buka penyamaran tiap fungsi: (4) $(\log_2 n)^5$ adalah polilogaritmik sehingga paling lambat (selalu kalah oleh $n$); (3) $2^{\log_2 n} = n$ (sifat logaritma $a^{\log_a n} = n$); (2) $n \log_2 n$ lebih besar dari $n$; dan (1) $n^{\log_2 3} \approx n^{1.585}$ lebih besar dari $n \log_2 n$ karena pangkat polinomial $1.585 > 1$ selalu mengalahkan faktor $\log_2 n$.`
    },
    {
      id: "m1-q3",
      moduleId: 1,
      category: "Analitikal",
      question: String.raw`Berapakah kompleksitas waktu dari potongan pseudocode berikut sebagai fungsi dari $n$ (di mana $n$ adalah ukuran input)?<pre class="code-block">for i &lt;- 1 to n do
    j &lt;- n
    while j &gt; 1 do
        j &lt;- j div 2</pre>`,
      options: [
        String.raw`$\Theta(n)$`,
        String.raw`$\Theta(\log n)$`,
        String.raw`$\Theta(n \log n)$`,
        String.raw`$\Theta(n^2)$`
      ],
      correctIndex: 2,
      explanation: String.raw`<strong>Jawaban benar: C ($\Theta(n \log n)$).</strong><br>Loop luar <code>for i &lt;- 1 to n</code> berjalan sebanyak $n$ kali (di mana $i$ adalah pencacah loop luar). Di dalam setiap iterasi luar, loop <code>while</code> membagi nilai $j$ dengan $2$ terus-menerus dari $n$ sampai $1$ (di mana $j$ adalah pencacah loop dalam), sehingga butuh $\lfloor \log_2 n \rfloor$ langkah. Karena keduanya bersarang secara independen, total langkahnya $n \times \Theta(\log n) = \Theta(n \log n)$.`
    },
    {
      id: "m1-q4",
      moduleId: 1,
      category: "Teori",
      question: String.raw`Dalam analisis algoritma (slide <em>Fundamentals of Algorithmics</em> Bagian 1.5), asumsi bahwa setiap <em>elementary operation</em> (seperti perkalian atau penjumlahan) memakan waktu konstan $O(1)$ dapat gugur pada kasus tertentu, yaitu saat…`,
      options: [
        "Algoritma ditulis menggunakan bahasa pemrograman tingkat tinggi",
        "Operasi melibatkan bilangan bulat yang sangat besar (<em>large integers</em>)",
        "Jumlah iterasi loop kurang dari ambang batas $n_0$",
        "Algoritma memakai struktur data array dibandingkan linked list"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B (Operasi melibatkan bilangan bulat yang sangat besar).</strong><br>Operasi aritmetika hanya bernilai konstan $O(1)$ bila angkanya muat dalam <em>word size</em> prosesor. Jika angkanya meledak (misalnya menghitung bilangan Fibonacci ke-$100$ atau kriptografi ratusan digit), waktu penjumlahan atau perkalian bergantung pada banyaknya digit $n$ ($O(n)$ untuk tambah, $O(n^2)$ atau $O(n^{1.59})$ untuk kali). Opsi A hanya memengaruhi faktor konstanta sesuai <em>invariance principle</em>.`
    },
    {
      id: "m1-q5",
      moduleId: 1,
      category: "Analitikal",
      question: String.raw`Manakah pernyataan yang <strong>BENAR</strong> mengenai dua fungsi eksponensial $f(n) = 2^{2n}$ dan $g(n) = 2^{n+5}$ (di mana $n$ adalah bilangan bulat positif)?`,
      options: [
        String.raw`$2^{2n} \in \Theta(2^n)$ dan $2^{n+5} \in \Theta(2^n)$`,
        String.raw`$2^{2n} \in O(2^n)$, sedangkan $2^{n+5} \notin O(2^n)$`,
        String.raw`$2^{2n} \notin O(2^n)$, sedangkan $2^{n+5} \in \Theta(2^n)$`,
        String.raw`Keduanya termasuk kelas kompleksitas $\Theta(4^n)$`
      ],
      correctIndex: 2,
      explanation: String.raw`<strong>Jawaban benar: C ($2^{2n} \notin O(2^n)$, sedangkan $2^{n+5} \in \Theta(2^n)$).</strong><br>Jangan terkecoh bentuk pangkatnya! $2^{2n} = (2^2)^n = 4^n$, yang tumbuh jauh lebih cepat daripada $2^n$ (rasionya $4^n / 2^n = 2^n \to \infty$), sehingga $2^{2n} \notin O(2^n)$. Sementara itu, $2^{n+5} = 2^5 \cdot 2^n = 32 \cdot 2^n$: angka $32$ hanyalah konstanta pengali sehingga $2^{n+5}$ seorde persis dengan $\Theta(2^n)$.`
    },
    {
      id: "m1-q6",
      moduleId: 1,
      category: "Teori",
      question: String.raw`Pada algoritma Fibonacci iteratif untuk menghitung suku ke-$n$ ($f_n$), berapakah kompleksitas waktunya jika kita membandingkan model <strong>Unit-Cost</strong> (penjumlahan dianggap $O(1)$) melawan model <strong>Bit-Cost</strong> (memperhitungkan jumlah bit angka yang terus membesar)?`,
      options: [
        String.raw`Unit-cost $\Theta(\log n)$ dan bit-cost $\Theta(n)$`,
        String.raw`Unit-cost $\Theta(n)$ dan bit-cost $\Theta(n^2)$`,
        String.raw`Keduanya sama-sama $\Theta(n)$ karena hanya memakai satu loop`,
        String.raw`Unit-cost $\Theta(n)$ dan bit-cost $\Theta(\phi^n)$`
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B (Unit-cost $\Theta(n)$ dan bit-cost $\Theta(n^2)$).</strong><br>Ini adalah contoh klasik di slide 1.5 kapan asumsi operasi elementer $O(1)$ gugur! Dalam model unit-cost, loop berjalan $n$ kali sehingga $\Theta(n)$ penjumlahan. Namun nilai $f_n \approx \phi^n$ (di mana $\phi = \frac{1+\sqrt{5}}{2}$) memerlukan $\Theta(n)$ bit untuk disimpan, sehingga tiap penjumlahan berbiaya $\Theta(n)$ bit dan totalnya $n \times \Theta(n) = \Theta(n^2)$.`
    }
  ],
  2: [
    {
      id: "m2-q1",
      moduleId: 2,
      category: "Analitikal",
      question: String.raw`Sesuai soal pada Tugas Persamaan Rekurensi Lanjutan, diketahui rekurensi homogen $f(n) - 6f(n-1) + 9f(n-2) = 0$ dengan kondisi awal $f(0) = 1$ dan $f(1) = 5$ (di mana $f(n)$ adalah nilai suku ke-$n$). Solusi khususnya adalah…`,
      options: [
        String.raw`$f(n) = 3^n$`,
        String.raw`$f(n) = \left(1 + \frac{2}{3}n\right) 3^n$`,
        String.raw`$f(n) = \left(1 + \frac{5}{3}n\right) 3^n$`,
        String.raw`$f(n) = 1 \cdot 3^n + 5 \cdot 3^n$`
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B ($f(n) = \left(1 + \frac{2}{3}n\right) 3^n$).</strong><br>Persamaan karakteristiknya $r^2 - 6r + 9 = (r - 3)^2 = 0$, sehingga punya akar kembar $r = 3$. Karena akar kembar, solusi umumnya wajib berbentuk $f(n) = (c_1 + c_2 n) 3^n$ (di mana $c_1, c_2$ adalah konstanta). Masukkan $f(0) = 1 \implies c_1 \cdot 3^0 = 1 \implies c_1 = 1$. Lalu masukkan $f(1) = 5 \implies (1 + c_2 \cdot 1) \cdot 3 = 5 \implies 3 + 3c_2 = 5 \implies c_2 = \frac{2}{3}$. Opsi D salah karena mengabaikan aturan akar kembar.`
    },
    {
      id: "m2-q2",
      moduleId: 2,
      category: "Teori",
      question: String.raw`Pada persamaan rekurensi linear homogen dengan polinomial karakteristik $p(x) = a_0 x^2 + a_1 x + a_2$ (di mana $a_0, a_1, a_2$ koefisien konstan) yang memiliki akar kembar $r$, mengapa $f(n) = n r^n$ juga merupakan solusi yang sah selain $r^n$?`,
      options: [
        String.raw`Karena $p(r) = 0$ dan turunan pertamanya $p'(r) = 0$`,
        String.raw`Karena setiap persamaan berderajat dua selalu simetris terhadap $n$`,
        String.raw`Karena nilai kondisi awal $f(0)$ selalu bernilai nol pada akar kembar`,
        String.raw`Karena $r^n$ berubah menjadi polinomial saat $n \to \infty$`
      ],
      correctIndex: 0,
      explanation: String.raw`<strong>Jawaban benar: A (Karena $p(r) = 0$ dan turunan pertamanya $p'(r) = 0$).</strong><br>Sesuai pembuktian di Tugas Persamaan Rekurensi Homogen nomor 2: jika $r$ adalah akar kembar, maka $p(x)$ bisa difaktorkan sebagai $(x-r)^2 q(x)$ (di mana $q(x)$ adalah polinomial faktor sisa). Akibatnya tidak hanya $p(r) = 0$, tetapi turunannya $p'(r)$ juga bernilai $0$. Saat $f(n) = n r^n$ disubstitusikan ke persamaan rekurensi, hasilnya menjadi $n r^{n-2} p(r) - r^{n-1} p'(r) = 0$.`
    },
    {
      id: "m2-q3",
      moduleId: 2,
      category: "Analitikal",
      question: String.raw`Pada Tugas Analisis Rekurensi Inhomogen, persamaan $t_n - 2t_{n-1} = (n+5)3^n$ diubah menjadi homogen dengan mengalikan baris tergeser oleh $-6$ dan $+9$ yang berasal dari operator $(x-3)^2$. Apabila $3^n$ di ruas kanan diganti dengan $2^n$ menjadi $t_n - 2t_{n-1} = (n+5)2^n$, angka pengali baru yang tepat adalah…`,
      options: [
        String.raw`Tetap $-6$ dan $+9$ karena derajat polinomial $(n+5)$ tidak berubah`,
        String.raw`$-2$ dan $+1$ dari operator $(x-1)^2$`,
        String.raw`$-4$ dan $+4$ dari operator $(x-2)^2$`,
        String.raw`$-8$ dan $+16$ dari operator $(x-4)^2$`
      ],
      correctIndex: 2,
      explanation: String.raw`<strong>Jawaban benar: C ($-4$ dan $+4$ dari operator $(x-2)^2$).</strong><br>Untuk memusnahkan suku inhomogen berbentuk $b^n p(n)$ (di mana $b$ adalah basis eksponensial dan $d$ adalah derajat polinomial $p(n)$), kita memakai operator $(x - b)^{d+1}$. Di sini $b = 2$ dan $p(n) = n+5$ berderajat $d = 1$, sehingga operatornya adalah $(x - 2)^{1+1} = (x - 2)^2 = x^2 - 4x + 4$. Koefisien $-4$ dan $+4$ inilah yang dipakai untuk baris ke-$(n-1)$ dan ke-$(n-2)$.`
    },
    {
      id: "m2-q4",
      moduleId: 2,
      category: "Analitikal",
      question: String.raw`Dengan metode pengubahan variabel $n = 2^k$ (seperti pada Latihan Pengubahan Variabel nomor 1), berapakah solusi khusus dari $T(n) = 2T(n/2) + 3n$ jika diketahui $T(1) = 1$ (di mana $n$ adalah perpangkatan $2$)?`,
      options: [
        String.raw`$T(n) = n + 3n \log_2 n$`,
        String.raw`$T(n) = 3n + n \log_2 n$`,
        String.raw`$T(n) = 4n - 3$`,
        String.raw`$T(n) = n^2 + 3n$`
      ],
      correctIndex: 0,
      explanation: String.raw`<strong>Jawaban benar: A ($T(n) = n + 3n \log_2 n$).</strong><br>Substitusi $n = 2^k$ dan $t_k = T(2^k)$ mengubah persamaan menjadi $t_k = 2t_{k-1} + 3 \cdot 2^k$. Akar homogennya $r = 2$, yang bertabrakan dengan basis $2^k$ di ruas kanan, sehingga tebakan solusi khususnya adalah $t_k^{(p)} = A k \cdot 2^k$ (di mana $A$ adalah konstanta). Substitusi ke persamaan menghasilkan $A = 3$, jadi $t_k = c \cdot 2^k + 3k \cdot 2^k$. Dengan $t_0 = T(1) = 1$, didapat $c = 1$. Dikembalikan ke $n$ ($2^k = n$, $k = \log_2 n$), hasilnya $T(n) = n + 3n \log_2 n$.`
    },
    {
      id: "m2-q5",
      moduleId: 2,
      category: "Analitikal",
      question: String.raw`Gunakan Master Theorem pada persamaan rekurensi $T(n) = 9T(n/3) + 5n^2$ (di mana $n$ adalah ukuran input). Kelas kompleksitas asimtotik yang tepat adalah…`,
      options: [
        String.raw`$\Theta(n^2)$`,
        String.raw`$\Theta(n^2 \log n)$`,
        String.raw`$\Theta(n^3)$`,
        String.raw`$\Theta(n^{\log_2 9})$`
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B ($\Theta(n^2 \log n)$).</strong><br>Pada rumus Master Theorem $T(n) = l \cdot T(n/b) + c n^k$ (di mana $l$ jumlah submasalah, $b$ pembagi input, dan $k$ derajat biaya penggabungan), kita peroleh $l = 9$, $b = 3$, dan $k = 2$. Hitung nilai pembanding $b^k = 3^2 = 9$. Karena $l = b^k$ ($9 = 9$), masuk ke Kasus 2 sehingga $T(n) \in \Theta(n^k \log n) = \Theta(n^2 \log n)$.`
    }
  ],
  3: [
    {
      id: "m3-q1",
      moduleId: 3,
      category: "Teori",
      question: String.raw`Dalam buku Brassard &amp; Bratley (Bab 4.2), mengapa algoritma <em>Divide and Conquer</em> tidak boleh terus memanggil rekursi hingga ukuran submasalah mencapai $n_0 = 1$, melainkan harus dihentikan pada suatu <em>threshold</em> $n_0 > 1$?`,
      options: [
        "Karena algoritma rekursif akan selalu menghasilkan jawaban salah jika $n = 1$",
        "Karena <em>hidden constant</em> rekursi dan pemecahan data terlalu besar untuk instansi kecil dibanding algoritma dasar",
        "Karena komputer tidak mendukung pemanggilan fungsi lebih dari 10 kali",
        "Karena Master Theorem hanya berlaku jika $n_0 > 50$"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B (<em>Hidden constant</em> rekursi terlalu besar untuk instansi kecil).</strong><br>Meskipun secara asimtotik D&amp;C unggul (misal $O(n^{\lg 3})$ dibanding $O(n^2)$), biaya pemanggilan fungsi dan penggabungan pada submasalah kecil membuat konstanta tersembunyinya tinggi. Contoh di Brassard: memaksa $n_0 = 1$ (di mana $n_0$ adalah ambang batas rekursi) membuat ukuran $1024$ makan waktu $> 30$ menit, sedangkan memakai $n_0 = 67$ memotongnya di bawah $8$ menit.`
    },
    {
      id: "m3-q2",
      moduleId: 3,
      category: "Analitikal",
      question: String.raw`Jika kita memodifikasi Merge Sort sehingga alih-alih membagi larik menjadi dua separuh yang sama besar, ia memecah larik berukuran $n$ menjadi sub-larik berukuran $n - 1$ dan $1$ (di mana $n$ adalah jumlah elemen), apa yang terjadi pada kompleksitas waktunya?`,
      options: [
        String.raw`Tetap $\Theta(n \log n)$ karena proses <em>merge</em> masih linear`,
        String.raw`Membaik menjadi $\Theta(n)$ karena satu bagian berukuran konstan`,
        String.raw`Memburuk menjadi $\Theta(n^2)$`,
        String.raw`Memburuk menjadi $\Theta(2^n)$`
      ],
      correctIndex: 2,
      explanation: String.raw`<strong>Jawaban benar: C (Memburuk menjadi $\Theta(n^2)$).</strong><br>Sesuai Brassard Problem 4.4.5, jika pembagian tidak seimbang ($n-1$ dan $1$), persamaan rekurensinya menjadi $t'(n) = t'(n-1) + t'(1) + \Theta(n)$ (di mana $t'(n)$ adalah waktu eksekusi untuk $n$ elemen). Penjabaran deretnya menghasilkan $n + (n-1) + \dots + 1 \in \Theta(n^2)$. Ini membuktikan pentingnya keseimbangan ukuran sub-instansi pada D&amp;C.`
    },
    {
      id: "m3-q3",
      moduleId: 3,
      category: "Teori",
      question: String.raw`Algoritma <em>Selection</em> versi Blum–Floyd–Pratt–Rivest–Tarjan (<code>pseudomed</code> / <em>Median of Medians</em>) berhasil menjamin kompleksitas waktu <strong>worst-case $\Theta(n)$</strong> (di mana $n$ adalah jumlah elemen). Bagaimana mekanisme kuncinya?`,
      options: [
        "Mengurutkan seluruh elemen terlebih dahulu dengan Counting Sort",
        "Membagi elemen menjadi kelompok berukuran $5$, mencari median tiap kelompok, lalu menggunakan mediannya sebagai pivot partisi",
        "Selalu memilih elemen pertama larik sebagai pivot agar partisi cepat",
        "Memilih pivot secara acak murni di setiap pemanggilan rekursif"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B (Membagi menjadi kelompok berukuran $5$ dan mengambil median dari mediannya).</strong><br>Dengan mengelompokkan tiap $5$ elemen, nilai <em>pseudomedian</em> dijamin berada di sekitar $3n/10$ sampai $7n/10$ peringkat teratas, sehingga rekursi paling buruk memproses $7n/10$ elemen plus $\lfloor n/5 \rfloor$ elemen untuk mencari <em>pseudomedian</em>. Karena $\frac{1}{5} + \frac{7}{10} = \frac{9}{10} < 1$, kerja di tiap level menyusut geometris dan totalnya $\Theta(n)$. Memilih elemen pertama (C) atau acak (D) tetap berisiko $\Theta(n^2)$ di worst-case.`
    },
    {
      id: "m3-q4",
      moduleId: 3,
      category: "Analitikal",
      question: String.raw`Trik aljabar pada algoritma <strong>Karatsuba</strong> berhasil menurunkan kompleksitas perkalian dua bilangan besar berukuran $n$ digit dari $\Theta(n^2)$ menjadi $\Theta(n^{\lg 3}) \approx \Theta(n^{1.59})$ karena…`,
      options: [
        "Mengubah perkalian menjadi pembagian modulo berulang",
        "Mengurangi jumlah perkalian rekursif ukuran $n/2$ dari $4$ kali menjadi $3$ kali dengan bantuan penjumlahan",
        "Menggunakan matriks $2 \times 2$ untuk memangkatkan bilangan",
        "Menyimpan hasil perkalian sebelumnya di tabel Dynamic Programming"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B (Mengurangi jumlah perkalian rekursif dari $4$ menjadi $3$).</strong><br>Untuk mengalikan $(10^s w + x)(10^s y + z)$ (di mana $s = \lfloor n/2 \rfloor$, $w,y$ bagian kiri, $x,z$ bagian kanan), cara klasik menghitung 4 perkalian ($wy, wz, xy, xz$). Karatsuba cukup menghitung $p = wy$, $q = xz$, dan $r = (w+x)(y+z)$, lalu mendapatkan $wz + xy = r - p - q$. Karena $l = 3$ dan $b = 2$, Master Theorem memberi $\Theta(n^{\log_2 3})$.`
    },
    {
      id: "m3-q5",
      moduleId: 3,
      category: "Analitikal",
      question: String.raw`Untuk menghitung nilai $g^A \bmod p$ pada protokol kriptografi Diffie–Hellman dengan algoritma <em>Divide and Conquer</em> (<code>dexpo</code>, di mana $g$ basis, $A$ eksponen besar, dan $p$ prima), berapa banyak perkalian modulo yang diperlukan?`,
      options: [
        String.raw`$O(A)$ perkalian`,
        String.raw`$O(\log A)$ perkalian`,
        String.raw`$O(\sqrt{A})$ perkalian`,
        String.raw`$O(A \log A)$ perkalian`
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B ($O(\log A)$ perkalian).</strong><br>Algoritma naif mengalikan $g$ sebanyak $A$ kali sehingga memakan $O(A)$ operasi (tidak layak untuk $A$ ratusan digit). Algoritma <code>dexpo</code> memakai teknik <em>squaring</em> ($g^{2k} = (g^k)^2$) yang membelah nilai eksponen $A$ menjadi $A/2$ tiap langkah, sehingga jumlah perkalian modulo hanyalah antara $1\times$ dan $2\times$ panjang bit biner $A$, yaitu $O(\log A)$.`
    }
  ],
  4: [
    {
      id: "m4-q1",
      moduleId: 4,
      category: "Teori",
      question: String.raw`Dua properti matematis yang harus dipenuhi suatu masalah optimasi agar algoritma <strong>Greedy</strong> dijamin selalu menghasilkan solusi optimal secara global adalah…`,
      options: [
        "Overlapping Subproblems dan Memoization",
        "Greedy Choice Property dan Optimal Substructure",
        "Divide Threshold dan Balanced Splitting",
        "Non-negative Weights dan Acyclic Graph"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B (Greedy Choice Property dan Optimal Substructure).</strong><br><em>Greedy choice property</em> menjamin pilihan lokal terbaik saat ini langsung menjadi bagian dari solusi optimal global tanpa meninjau ulang, sedangkan <em>optimal substructure</em> berarti sisa masalah setelah pilihan diambil tetap optimal bila diselesaikan secara rekursif/bertahap. Opsi A adalah ciri khas Dynamic Programming, bukan Greedy.`
    },
    {
      id: "m4-q2",
      moduleId: 4,
      category: "Studi Kasus",
      question: String.raw`Diberikan masalah <strong>0/1 Knapsack</strong> (barang tidak boleh dipecah) dengan kapasitas $W = 10$ dan 3 barang: Barang 1 ($w_1=6, v_1=8$), Barang 2 ($w_2=5, v_2=5$), Barang 3 ($w_3=5, v_3=5$) (di mana $w_i$ berat dan $v_i$ nilai). Berapakah selisih nilai antara solusi optimal sebenarnya dengan hasil algoritma Greedy berbasis rasio $v_i/w_i$ terbesar?`,
      options: [
        "0 (Greedy tetap menghasilkan solusi optimal $10$)",
        "Greedy dapat $8$, optimal sebenarnya $10$ (selisih $2$)",
        "Greedy dapat $5$, optimal sebenarnya $10$ (selisih $5$)",
        "Greedy dapat $10$, optimal sebenarnya $13$ (selisih $3$)"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B (Greedy dapat $8$, optimal sebenarnya $10$).</strong><br>Ini adalah <em>counterexample</em> resmi dari buku Brassard (hal. 266–267)! Rasio $v_i/w_i$ Barang 1 adalah $8/6 \approx 1{,}33$, lebih tinggi dari Barang 2 dan 3 ($5/5 = 1{,}0$). Karena rakus, Greedy langsung mengambil Barang 1 (berat $6$, nilai $8$), menyisakan kapasitas $4$ yang gagal menampung Barang 2 atau 3. Padahal solusi optimalnya mengambil Barang 2 + Barang 3 ($5+5=10$) dengan nilai total $10$.`
    },
    {
      id: "m4-q3",
      moduleId: 4,
      category: "Studi Kasus",
      question: String.raw`Pada Tugas Algoritma Greedy (<em>Farthest Reach / Minimum Refueling Cost</em>), mobil sedang berada di suatu SPBU dengan harga $c_{\text{sekarang}}$. Jika di dalam radius jangkauan tangki $[x, x + K]$ (di mana $x$ posisi saat ini dan $K$ kapasitas jarak tangki penuh) <strong>terdapat SPBU lain dengan harga lebih murah</strong>, keputusan yang tepat adalah…`,
      options: [
        "Mengisi tangki hingga penuh di SPBU sekarang agar tidak perlu berhenti lagi",
        "Mengisi bahan bakar <strong>secukupnya</strong> saja agar bisa pas mencapai SPBU lebih murah pertama tersebut",
        "Selalu melaju ke SPBU yang paling jauh tanpa mengisi bensin sama sekali",
        "Mengisi setengah kapasitas tangki lalu membandingkan ulang dengan DP"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B (Mengisi bensin secukupnya saja untuk mencapai SPBU lebih murah pertama tersebut).</strong><br>Karena ada harga yang lebih murah di depan dalam jarak jangkau, membeli bensin lebih banyak di SPBU sekarang yang lebih mahal akan membuang uang. Sesuai pseudocode pada tugasmu, mobil hanya menambah bensin jika sisa tangki kurang dari jarak ke SPBU lebih murah pertama itu, sehingga tiba di sana dengan tangki kosong ($0\text{ L}$) lalu berbelanja di harga yang lebih murah.`
    },
    {
      id: "m4-q4",
      moduleId: 4,
      category: "Analitikal",
      question: String.raw`Mengacu pada data Tugas SPBU ($D = 500\text{ km}$, kapasitas tangki $K = 150\text{ km}$), mobil berada di <strong>SPBU 2</strong> ($130\text{ km}$, harga Rp $10.000/\text{L}$) dengan sisa bensin $20\text{ L}$. Dalam jangkauan ke depan ($130$–$280\text{ km}$) hanya ada SPBU 3 ($200\text{ km}$, Rp $15.000$) dan SPBU 4 ($260\text{ km}$, Rp $11.000$). Berapakah bensin yang harus dibeli di SPBU 2 dan berapa biayanya?`,
      options: [
        "Beli $110\text{ L}$ saja (Rp $1.100.000$), lalu menuju SPBU 4",
        "Beli $130\text{ L}$ hingga tangki penuh (Rp $1.300.000$), lalu menuju SPBU 4",
        "Beli $50\text{ L}$ (Rp $500.000$), lalu menuju SPBU 3",
        "Tidak perlu membeli bensin karena sisa $20\text{ L}$ cukup"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B (Beli $130\text{ L}$ hingga penuh, biaya Rp $1.300.000$, lalu ke SPBU 4).</strong><br>Dari posisi $130\text{ km}$, batas jangkauan adalah $130 + 150 = 280\text{ km}$. Baik SPBU 3 (Rp $15.000$) maupun SPBU 4 (Rp $11.000$) lebih mahal daripada SPBU 2 (Rp $10.000$), dan tujuan $500\text{ km}$ belum terjangkau. Karena SPBU 2 adalah yang termurah di radius tersebut, mobil wajib memaksimalkan bensin murah dengan <strong>mengisi penuh</strong> ($150 - 20 = 130\text{ L} \times 10.000 = \text{Rp }1.300.000$) lalu bergerak ke SPBU termurah berikutnya dalam jangkauan, yaitu SPBU 4.`
    },
    {
      id: "m4-q5",
      moduleId: 4,
      category: "Studi Kasus",
      question: String.raw`Diberikan sistem koin non-kanonik $\{1, 3, 4\}$ dengan target kembalian $N = 6$ (di mana $N$ adalah nilai target uang). Mengapa algoritma Greedy gagal pada kasus ini?`,
      options: [
        "Greedy menghasilkan $3$ koin ($4+1+1$), padahal solusi optimal sebenarnya hanya $2$ koin ($3+3$)",
        "Greedy menghasilkan $2$ koin ($3+3$), padahal optimalnya $1$ koin",
        "Greedy tidak dapat mencapai nilai $6$ dan masuk ke infinite loop",
        "Greedy hanya gagal jika target $N$ berupa bilangan ganjil"
      ],
      correctIndex: 0,
      explanation: String.raw`<strong>Jawaban benar: A (Greedy butuh $3$ koin [$4+1+1$], optimalnya $2$ koin [$3+3$]).</strong><br>Greedy koin selalu mengambil koin terbesar yang $\le$ sisa target: dari $6$, diambil koin $4$ (sisa $2$), lalu harus mengambil $1 + 1$, total $3$ koin. Padahal kombinasi $3 + 3$ hanya memakai $2$ koin! Untuk denominasi sembarang seperti ini, kita wajib menggunakan Dynamic Programming.`
    }
  ],
  5: [
    {
      id: "m5-q1",
      moduleId: 5,
      category: "Teori",
      question: String.raw`Manakah pernyataan yang paling tepat membedakan <strong>Minimum Spanning Tree (MST)</strong> dengan <strong>Shortest Path Tree (SPT)</strong> pada graf berbobot yang sama?`,
      options: [
        "MST selalu memulai dari simpul sumber yang spesifik dan meminimalkan jarak ke tiap simpul, sedangkan SPT meminimalkan total bobot seluruh sisi",
        "MST meminimalkan jumlah total bobot seluruh sisi pohon agar semua simpul terhubung, sedangkan SPT meminimalkan jarak kumulatif dari satu simpul sumber ke tiap simpul",
        "MST dan SPT pasti selalu menghasilkan himpunan sisi yang identik asalkan bobot sisinya positif",
        "MST boleh mengandung siklus, sedangkan SPT tidak boleh mengandung siklus"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B (MST meminimalkan total bobot pohon, SPT meminimalkan jarak kumulatif dari satu sumber).</strong><br>Kedua pohon memang sama-sama bebas siklus (<em>acyclic</em>) dan berukuran $|V|-1$ sisi pada graf terhubung, tetapi objektif optimasinya berbeda. Contoh nyatanya terlihat di Tugas MST &amp; SPT kamu: sisi $(4,5)$ berbobot $2$ langsung dipilih Prim masuk MST, sementara Dijkstra justru mencapai Node 4 melalui $(2,4)$ untuk menjaga jarak dari Node 1.`
    },
    {
      id: "m5-q2",
      moduleId: 5,
      category: "Studi Kasus",
      question: String.raw`Pada Tugas MST dan SPT (graf $8$ simpul mulai dari Node $1$), algoritma <strong>Prim</strong> menambahkan sisi berturut-turut: $(1,3)$ bobot $2$, $(2,3)$ bobot $1$, $(2,5)$ bobot $3$, $(4,5)$ bobot $2$, $(5,6)$ bobot $4$, $(6,7)$ bobot $3$, dan $(7,8)$ bobot $1$. Berapakah total bobot MST dan bagaimana algoritma <strong>Kruskal</strong> bekerja pada graf yang sama?`,
      options: [
        "Total bobot $16$; Kruskal akan menghasilkan total bobot yang lebih besar karena tidak mulai dari Node 1",
        "Total bobot $16$; Kruskal mengurutkan semua sisi dari bobot terkecil dan memilih sisi tanpa siklus, menghasilkan total bobot MST yang sama ($16$)",
        "Total bobot $14$; Kruskal hanya memilih $6$ sisi saja",
        "Total bobot $16$; Kruskal pasti memilih urutan sisi yang persis sama dengan Prim"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B (Total bobot $16$; Kruskal juga menghasilkan total bobot MST $16$).</strong><br>Jumlah bobotnya $2+1+3+2+4+3+1 = 16$. Baik Prim maupun Kruskal sama-sama dijamin menemukan MST yang valid dengan total bobot minimum yang sama ($16$). Bedanya ada pada proses dan urutan pemilihan sisi: Kruskal mengurutkan seluruh sisi secara global (sehingga bisa mengambil $(2,3)=1$ dan $(7,8)=1$ lebih dulu sebagai hutan terpisah sebelum menyatu).`
    },
    {
      id: "m5-q3",
      moduleId: 5,
      category: "Teori",
      question: String.raw`Mengapa algoritma <strong>Dijkstra</strong> mensyaratkan bahwa seluruh bobot sisi graf harus <strong>non-negatif</strong> ($w(u, v) \ge 0$, di mana $w(u,v)$ adalah bobot sisi dari $u$ ke $v$)?`,
      options: [
        "Karena struktur data Binary Min-Heap tidak bisa menyimpan angka negatif",
        "Karena sekali simpul $u$ dipilih sebagai jarak minimum dan difinalisasi, Dijkstra mengasumsikan jaraknya tidak akan pernah bisa memendek lagi di langkah berikutnya",
        "Karena sisi negatif selalu membuat jumlah simpul menjadi tak hingga",
        "Karena bobot negatif hanya bisa dipakai pada algoritma Prim"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B (Dijkstra menganggap jarak simpul yang sudah diproses sudah final).</strong><br>Sifat Greedy pada Dijkstra bergantung pada fakta bahwa menambah sisi berbobot $\ge 0$ tidak mungkin membuat total jarak menjadi lebih kecil. Jika ada sisi negatif, jalur memutar lewat simpul yang diproses belakangan bisa tiba-tiba menghasilkan jarak lebih pendek ke simpul yang telanjur difinalisasi.`
    },
    {
      id: "m5-q4",
      moduleId: 5,
      category: "Analitikal",
      question: String.raw`Mengacu pada langkah relaksasi Dijkstra $D(v) = \min(D(v), D(u) + w(u, v))$ di Tugas MST &amp; SPT kamu: saat ini Node $5$ dipilih untuk diproses dengan jarak final $D(5) = 6$. Diketahui estimasi sementara Node $6$ masih $D(6) = 12$ dan bobot sisi $w(5, 6) = 4$. Berapakah nilai $D(6)$ baru setelah relaksasi dari Node $5$?`,
      options: [
        "$4$",
        "$6$",
        "$10$",
        "$12$"
      ],
      correctIndex: 2,
      explanation: String.raw`<strong>Jawaban benar: C ($10$).</strong><br>Masukkan ke rumus relaksasi Dijkstra: $D(6) = \min\bigl(D(6),\; D(5) + w(5, 6)\bigr) = \min(12,\; 6 + 4) = \min(12, 10) = 10$ (di mana $D(v)$ adalah jarak terpendek sementara ke simpul $v$ dan $w(u,v)$ adalah bobot sisi). Jadi jarak ke Node $6$ diperbarui dari $12$ menjadi $10$.`
    },
    {
      id: "m5-q5",
      moduleId: 5,
      category: "Analitikal",
      question: String.raw`Sesuai analisis kompleksitas pada Tugas MST &amp; SPT, jika algoritma <strong>Prim</strong> dan <strong>Dijkstra</strong> diimplementasikan menggunakan <strong>Adjacency List + Binary Min-Heap</strong> pada graf dengan $|V|$ simpul dan $|E|$ sisi, maka kompleksitas waktunya adalah…`,
      options: [
        String.raw`$O(|V|^2)$`,
        String.raw`$O((|V| + |E|) \log |V|)$`,
        String.raw`$O(|V| \cdot |E|)$`,
        String.raw`$O(|V|^3)$`
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B ($O((|V| + |E|) \log |V|)$).</strong><br>Setiap simpul dikeluarkan dari <em>min-heap</em> sebanyak $1$ kali ($O(|V| \log |V|)$) dan setiap sisi dapat memicu operasi <em>decrease-key / update priority</em> pada heap ($O(|E| \log |V|)$), sehingga totalnya $O((|V|+|E|)\log |V|)$. Sementara $O(|V|^2)$ adalah kompleksitas saat memakai <em>adjacency matrix</em> tanpa heap.`
    }
  ],
  6: [
    {
      id: "m6-q1",
      moduleId: 6,
      category: "Teori",
      question: String.raw`Berdasarkan buku Brassard &amp; Bratley (Bagian 8.3), manakah masalah di bawah ini yang <strong>TIDAK</strong> memenuhi <em>Principle of Optimality</em> sehingga tidak bisa dipecahkan langsung dengan menyambung subsolusi optimal?`,
      options: [
        "Mencari rute terpendek (<em>shortest path</em>) antara dua kota",
        "Mencari jalur sederhana terpanjang (<em>longest simple path</em>) tanpa mengunjungi kota yang sama dua kali",
        "Masalah penukaran koin minimum (<em>making change</em>)",
        "0/1 Knapsack"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B (Mencari <em>longest simple path</em>).</strong><br>Di Brassard hal. 265–266 diberikan dua contoh kasus ketika <em>Principle of Optimality</em> gagal: (1) mengemudi tercepat dengan bensin terbatas (karena sub-rute berbagi sumber daya bensin), dan (2) <em>longest simple path</em> (karena menyambung dua jalur sederhana terpanjang bisa membuat suatu kota dilewati dua kali sehingga tidak lagi <em>simple</em>).`
    },
    {
      id: "m6-q2",
      moduleId: 6,
      category: "Studi Kasus",
      question: String.raw`Pada Tugas Dynamic Programming nomor 1 (<em>Unbounded Knapsack</em> toko kue dengan stok tepung $8\text{ kg}$), tersedia Kue A ($2\text{ kg}$, Rp $30\text{k}$), B ($3\text{ kg}$, Rp $50\text{k}$), C ($4\text{ kg}$, Rp $70\text{k}$), dan D ($7\text{ kg}$, Rp $130\text{k}$). Mengapa algoritma DP menghasilkan laba lebih besar daripada pendekatan Greedy berbasis laba/kg tertinggi?`,
      options: [
        "Greedy memilih Kue D ($7\text{ kg}$, Rp $130\text{k}$) dan menyisakan $1\text{ kg}$ tak terpakai, sedangkan DP memilih $2$ Brownies C ($4+4=8\text{ kg}$) dengan laba Rp $140\text{k}$",
        "Greedy memilih $4$ Donat A (Rp $120\text{k}$), sedangkan DP memilih Kue D (Rp $130\text{k}$)",
        "DP mengizinkan kue dibuat setengah potong agar tepung $8\text{ kg}$ terpakai semua",
        "Greedy dan DP sebenarnya sama-sama menghasilkan Rp $140\text{k}$"
      ],
      correctIndex: 0,
      explanation: String.raw`<strong>Jawaban benar: A (Greedy Rp $130\text{k}$ karena sisa $1\text{ kg}$ mubazir, DP Rp $140\text{k}$ dengan $2$ Brownies C).</strong><br>Kue D punya rasio laba/kg paling tinggi (Rp $18.571$/kg), sehingga Greedy langsung mengambil D ($7\text{ kg}$) dan mentok karena sisa $1\text{ kg}$ tidak cukup untuk kue apa pun. Sementara tabel DP $f(x) = \max\{v_i + f(x - w_i)\}$ (di mana $f(x)$ laba maksimum kapasitas $x$, $v_i$ laba kue, $w_i$ berat kue) menemukan $f(8) = v_C + f(4) = 70 + 70 = 140$ ribu.`
    },
    {
      id: "m6-q3",
      moduleId: 6,
      category: "Studi Kasus",
      question: String.raw`Pada Tugas DP nomor 2, diberikan data penjualan kopi harian $A = [10, 22, 9, 33, 21, 50, 41, 60]$. Menggunakan DP <em>Longest Increasing Subsequence (LIS)</em> dengan $L(i) = 1 + \max\{L(j) \mid j < i, A[j] < A[i]\}$ (di mana $L(i)$ adalah panjang LIS yang berakhir di indeks $i$), berapakah panjang LIS maksimumnya?`,
      options: [
        "$4$",
        "$5$",
        "$6$",
        "$3$"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B ($5$).</strong><br>Tabel $L(i)$ terisi berturut-turut: $L(1)=1$ ($10$), $L(2)=2$ ($22$), $L(3)=1$ ($9$), $L(4)=3$ ($33$), $L(5)=2$ ($21$), $L(6)=4$ ($50$), $L(7)=4$ ($41$), $L(8)=5$ ($60$). Jadi panjang rangkaian meningkat terpanjang adalah $5$, misalnya $10 < 22 < 33 < 50 < 60$.`
    },
    {
      id: "m6-q4",
      moduleId: 6,
      category: "Analitikal",
      question: String.raw`Pada Tugas DP nomor 3 (<em>Matrix Chain Multiplication</em>), diketahui 4 matriks berdimensi $M_1(10\times 30)$, $M_2(30\times 5)$, $M_3(5\times 60)$, dan $M_4(60\times 10)$. Berapakah jumlah operasi perkalian skalar minimum jika kita mengelompokkannya menjadi $(M_1 M_2)(M_3 M_4)$?`,
      options: [
        "$10.500$ operasi",
        "$5.000$ operasi",
        "$7.500$ operasi",
        "$33.000$ operasi"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B ($5.000$ operasi).</strong><br>Hitung satu per satu dengan rumus $p \cdot q \cdot r$ (di mana matriks $p \times q$ dikali $q \times r$):<br>1) $M_1 M_2$ ($10\times 30 \times 5$) $= 1.500$ operasi, menghasilkan matriks $10 \times 5$.<br>2) $M_3 M_4$ ($5\times 60 \times 10$) $= 3.000$ operasi, menghasilkan matriks $5 \times 10$.<br>3) Mengalikan hasil kiri ($10\times 5$) dengan hasil kanan ($5\times 10$): $10 \times 5 \times 10 = 500$ operasi.<br>Total $= 1.500 + 3.000 + 500 = 5.000$ operasi (ini yang paling optimal di antara $5$ cara pengelompokan!).`
    },
    {
      id: "m6-q5",
      moduleId: 6,
      category: "Teori",
      question: String.raw`Mengacu pada slide <em>HMM Example — Viterbi &amp; Forward</em>, apa perbedaan mendasar antara algoritma <strong>Viterbi</strong> dengan algoritma <strong>Forward</strong> pada Hidden Markov Model?`,
      options: [
        "Viterbi memakai penjumlahan ($\sum$) untuk mencari total probabilitas sekuens $P(S)$, sedangkan Forward memakai $\max$ untuk mencari satu jalur terbaik",
        "Viterbi memakai $\max$ (sering diubah ke $\log_2$ + <em>backtracking</em>) untuk mencari <strong>satu jalur state paling mungkin</strong>, sedangkan Forward memakai $\sum$ untuk menghitung <strong>total probabilitas sekuens $P(S)$</strong> dari semua jalur",
        "Viterbi digunakan untuk melatih parameter HMM dari data mentah, sedangkan Forward hanya untuk DNA",
        "Keduanya menghitung nilai yang sama persis, hanya arah pengisian tabelnya yang dibalik"
      ],
      correctIndex: 1,
      explanation: String.raw`<strong>Jawaban benar: B (Viterbi memakai $\max$ untuk 1 jalur paling mungkin; Forward memakai $\sum$ untuk total $P(S)$).</strong><br>Di slide HMM dijelaskan jelas: Viterbi memaksimalkan skor antar state pendahulu lalu melacak balik jalur terbaik (misalnya jalur <code>HHHLLLLLL</code> untuk <code>GGCACTGAA</code>), sedangkan Forward menjumlahkan seluruh kemungkinan jalur yang dapat memancarkan sekuens tersebut (misal $P(\text{GGCA}) = 0{,}0013767 + 0{,}0024665 = 0{,}0038432$). Sementara tugas <em>training</em> parameter HMM dilakukan oleh algoritma <strong>Baum–Welch</strong>.`
    }
  ]
};

window.DAA_MOCK_EXAM = [
  // MODUL 1 (5 soal)
  {
    id: "u1",
    moduleId: 1,
    category: "Teori",
    question: String.raw`Menurut buku <em>Elements of Discrete Mathematics</em> (Liu &amp; Mohapatra Contoh 8.9), manakah di antara tiga pernyataan mengenai fungsi $a = \frac{1}{3}r^3 + \frac{1}{2}r^2 + r$ (di mana $r$ adalah ukuran input) yang memberikan informasi <strong>paling kuat / paling spesifik</strong>?`,
    options: [
      String.raw`$a \in O(r^3)$`,
      String.raw`$a = \frac{1}{3}r^3 + O(r^2)$`,
      String.raw`$a = \frac{1}{3}r^3 + \frac{1}{2}r^2 + O(r)$`,
      "Ketiganya memberikan informasi yang sama kuatnya"
    ],
    correctIndex: 2,
    explanation: String.raw`<strong>Jawaban benar: C ($a = \frac{1}{3}r^3 + \frac{1}{2}r^2 + O(r)$).</strong><br>Di Contoh 8.9 Liu &amp; Mohapatra ditegaskan hubungan himpunan bagian ketat: $\{\frac{1}{3}r^3 + \frac{1}{2}r^2\} + O(r) \subset \{\frac{1}{3}r^3\} + O(r^2) \subset O(r^3)$. Semakin kecil himpunan fungsi pembandingnya dan semakin detail suku awal yang diketahui secara eksak, semakin kuat dan spesifik informasi tersebut.`
  },
  {
    id: "u2",
    moduleId: 1,
    category: "Analitikal",
    question: String.raw`Berapakah kompleksitas waktu dalam notasi $\Theta$ untuk potongan program dari Brassard Problem 4.2 berikut (di mana $n$ adalah ukuran input)?<pre class="code-block">l &lt;- 0
for i &lt;- 1 to n do
    for j &lt;- 1 to i do
        for k &lt;- j to n do
            l &lt;- l + 1</pre>`,
    options: [
      String.raw`$\Theta(n^2)$`,
      String.raw`$\Theta(n^2 \log n)$`,
      String.raw`$\Theta(n^3)$`,
      String.raw`$\Theta(n^4)$`
    ],
    correctIndex: 2,
    explanation: String.raw`<strong>Jawaban benar: C ($\Theta(n^3)$).</strong><br>Ada $3$ loop bersarang yang masing-masing berjalan sebanding dengan $n$ (rata-rata $i \approx n/2$, dan $k$ dari $j$ sampai $n$ juga sebanding dengan $n$). Secara eksak: $\sum_{i=1}^n \sum_{j=1}^i (n - j + 1) = \frac{n(n+1)(2n+1)}{6} \in \Theta(n^3)$ (di mana $i, j, k$ adalah indeks loop).`
  },
  {
    id: "u3",
    moduleId: 1,
    category: "Analitikal",
    question: String.raw`Sebuah fungsi rekurensi menghasilkan kompleksitas waktu $T(n) = 5 \cdot 3^{\log_2 n} + 10 n \log_2 n$ (di mana $n$ adalah ukuran input). Kelas kompleksitas ketat ($\Theta$) dari $T(n)$ adalah…`,
    options: [
      String.raw`$\Theta(n \log n)$`,
      String.raw`$\Theta(n^{\log_2 3})$`,
      String.raw`$\Theta(3^n)$`,
      String.raw`$\Theta(n^3)$`
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B ($\Theta(n^{\log_2 3})$).</strong><br>Ingat trik "fungsi menyamar": $3^{\log_2 n} = n^{\log_2 3} \approx n^{1.585}$. Karena pangkat $1.585 > 1$, suku $n^{\log_2 3}$ mendominasi suku $n \log_2 n$ saat $n \to \infty$, sehingga $T(n) \in \Theta(n^{\log_2 3})$. Jangan sampai tertipu mengira $3^{\log_2 n}$ eksponensial $\Theta(3^n)$!`
  },
  {
    id: "u4",
    moduleId: 1,
    category: "Teori",
    question: String.raw`Dalam buku Liu &amp; Mohapatra (hal. 376), mengapa pernyataan <em>"Algoritma B sangat lambat karena kompleksitas waktunya $O(2^n)$"</em> dinilai <strong>tidak bermakna</strong> secara matematis?`,
    options: [
      "Karena kompleksitas eksponensial selalu lebih cepat daripada polinomial",
      "Karena notasi $O(2^n)$ hanya menyatakan batas atas yang bisa saja sangat longgar (algoritma B mungkin sebenarnya hanya $\Theta(n)$)",
      "Karena notasi Big-O hanya berlaku untuk bilangan bulat negatif",
      "Karena setiap algoritma pasti berada dalam $\Omega(2^n)$"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Notasi $O(2^n)$ hanya batas atas longgar).</strong><br>Karena $O(g(n))$ berarti "tumbuh tidak lebih cepat dari $g(n)$", fungsi linear $f(n) = n$ juga sah disebut $O(2^n)$. Untuk membuktikan suatu algoritma benar-benar lambat (minimal eksponensial), kita harus memakai batas bawah $\Omega(2^n)$ atau batas ketat $\Theta(2^n)$.`
  },
  {
    id: "u5",
    moduleId: 1,
    category: "Teori",
    question: String.raw`Berdasarkan slide <em>Fundamentals of Algorithmics</em> dan Brassard Problem 4.16, berapakah kompleksitas algoritma <strong>Euclid</strong> untuk mencari GCD (FPB) dan input seperti apa yang memicu jumlah langkah terburuknya?`,
    options: [
      String.raw`$O(n)$, terjadi saat kedua bilangan sama besar`,
      String.raw`$O(\log n)$, terjadi saat kedua input merupakan bilangan Fibonacci berurutan`,
      String.raw`$O(n \log n)$, terjadi saat salah satu bilangan bernilai prima`,
      String.raw`$O(\sqrt{n})$, terjadi saat kedua bilangan kelipatan $2$`
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B ($O(\log n)$, worst-case terjadi pada dua bilangan Fibonacci berurutan).</strong><br>Euclid's GCD menggunakan operasi modulo berulang dan berjalan dalam waktu $O(\log n)$ (di mana $n$ adalah besar bilangan masukan). Kasus terburuknya terjadi ketika nilai sisa hasil baginya menyusut paling lambat, yaitu tepat pada pasangan dua bilangan Fibonacci berurutan seperti $\gcd(f_{k+1}, f_k)$.`
  },
  // MODUL 2 (5 soal)
  {
    id: "u6",
    moduleId: 2,
    category: "Analitikal",
    question: String.raw`Sesuai Tugas Persamaan Rekurensi Lanjutan nomor 3, diketahui rekurensi inhomogen $f(n) - 5f(n-1) + 6f(n-2) = 4^n$ (di mana $f(n)$ suku ke-$n$). Jika solusi khususnya dimisalkan berbentuk $f_2(n) = A \cdot 4^n$ (di mana $A$ konstanta), berapakah nilai $A$?`,
    options: [
      "$A = 2$",
      "$A = 4$",
      "$A = 8$",
      "$A = 16$"
    ],
    correctIndex: 2,
    explanation: String.raw`<strong>Jawaban benar: C ($A = 8$).</strong><br>Substitusikan $f_2(n) = A \cdot 4^n$ ke persamaan asal:<br>$A \cdot 4^n - 5 A \cdot 4^{n-1} + 6 A \cdot 4^{n-2} = 4^n$.<br>Keluarkan faktor $4^{n-2}$: $A \cdot 4^{n-2}(16 - 20 + 6) = 4^{n-2} \cdot 16$, sehingga $A(2) = 16 \implies A = 8$. Jadi solusi non-homogennya $f_2(n) = 8 \cdot 4^n$.`
  },
  {
    id: "u7",
    moduleId: 2,
    category: "Analitikal",
    question: String.raw`Perhatikan jebakan klasik dari Brassard Contoh 4.7.8: $t_n = 4 t_{n-1} - 2^n$ untuk $n \ge 1$ dengan kondisi awal $t_0 = 1$ (di mana $t_n$ suku ke-$n$). Solusi umum bentuknya adalah $t_n = c_1 4^n + c_2 2^n$. Berapakah kelas kompleksitas ketat ($\Theta$) dari $t_n$?`,
    options: [
      String.raw`$\Theta(4^n)$ karena akar $4$ mendominasi akar $2$`,
      String.raw`$\Theta(2^n)$ karena substitusi kondisi awal membuat $c_1 = 0$`,
      String.raw`$\Theta(n \cdot 4^n)$ karena ada pengurangan $2^n$`,
      String.raw`$\Theta(n \cdot 2^n)$ karena akarnya kembar`
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B ($\Theta(2^n)$ karena $c_1 = 0$).</strong><br>Jika langsung menebak dari solusi umum $c_1 4^n + c_2 2^n$, kita bisa tertipu menjawab $\Theta(4^n)$. Padahal saat disubstitusikan kembali ke rekurensi, didapat $c_2 = 1$, sehingga $t_n = c_1 4^n + 2^n$. Ketika kondisi awal $t_0 = 1$ dimasukkan: $1 = c_1(1) + 1 \implies c_1 = 0$! Jadi solusi eksaknya hanyalah $t_n = 2^n \in \Theta(2^n)$.`
  },
  {
    id: "u8",
    moduleId: 2,
    category: "Analitikal",
    question: String.raw`Pada Latihan Pengubahan Variabel nomor 2, diberikan rekurensi $T(n) = 3T(n/2) + n^2 + 2n$ dengan $T(1) = 2$ (untuk $n = 2^k$). Setelah disubstitusi $n = 2^k$, hasilnya menjadi $t_k = 3t_{k-1} + 4^k + 2^{k+1}$ yang menghasilkan $T(n) = 2 n^{\log_2 3} + 4n^2 - 4n$. Kelas kompleksitas asimtotik dari $T(n)$ adalah…`,
    options: [
      String.raw`$\Theta(n^{\log_2 3})$`,
      String.raw`$\Theta(n^2)$`,
      String.raw`$\Theta(n^2 \log n)$`,
      String.raw`$\Theta(3^n)$`
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B ($\Theta(n^2)$).</strong><br>Bandingkan pangkat tiap suku dalam $T(n) = 2 n^{\log_2 3} + 4n^2 - 4n$: karena $\log_2 3 \approx 1{,}585 < 2$, suku kuadratik $4n^2$ mendominasi suku $2 n^{1.585}$ dan $-4n$, sehingga $T(n) \in \Theta(n^2)$. Master Theorem juga memberi hasil yang sama karena $l = 3 < b^k = 2^2 = 4$.`
  },
  {
    id: "u9",
    moduleId: 2,
    category: "Teori",
    question: String.raw`Untuk menyelesaikan rekurensi non-linear seperti $T(n) = n \cdot T^2(n/2)$ (Brassard Contoh 4.7.15, di mana $n = 2^i$), teknik apa yang digunakan setelah mengubah variabel domain $t_i = T(2^i)$?`,
    options: [
      "Langsung memakai Master Theorem dengan $l = 2$",
      "Melakukan <strong>transformasi range</strong> dengan memisalkan $u_i = \lg t_i$ sehingga perkalian dan kuadrat berubah menjadi rekurensi linear",
      "Mengalikan kedua ruas dengan operator $(x - 2)^2$",
      "Mengabaikan kuadrat pada $T^2(n/2)$ karena tidak memengaruhi orde"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Melakukan transformasi range $u_i = \lg t_i$).</strong><br>Setelah perubahan domain $t_i = 2^i t_{i-1}^2$, persamaannya masih non-linear (ada kuadrat) dan berkoefisien tidak konstan ($2^i$). Dengan mengambil logaritma basis $2$ pada fungsinya ($u_i = \lg t_i$, disebut <em>range transformation</em>), persamaan berubah rapi menjadi rekurensi linear koefisien konstan $u_i - 2u_{i-1} = i$.`
  },
  {
    id: "u10",
    moduleId: 2,
    category: "Analitikal",
    question: String.raw`Algoritma perkalian matriks <strong>Strassen</strong> memenuhi rekurensi $T(n) = 7T(n/2) + c n^2$ (di mana $n$ adalah ukuran sisi matriks $n \times n$ dan $c$ konstanta). Menurut Master Theorem, kompleksitas waktu Strassen adalah…`,
    options: [
      String.raw`$\Theta(n^2)$`,
      String.raw`$\Theta(n^2 \log n)$`,
      String.raw`$\Theta(n^{\log_2 7}) \approx \Theta(n^{2.81})$`,
      String.raw`$\Theta(n^3)$`
    ],
    correctIndex: 2,
    explanation: String.raw`<strong>Jawaban benar: C ($\Theta(n^{\log_2 7}) \approx \Theta(n^{2.81})$).</strong><br>Kita punya $l = 7$, $b = 2$, dan $k = 2$. Bandingkan $l$ dengan $b^k$: $7 > 2^2 = 4$, sehingga masuk Kasus 3 Master Theorem dan menghasilkan $\Theta(n^{\log_2 7}) \approx \Theta(n^{2.81})$, lebih cepat dari perkalian klasik $\Theta(n^3)$.`
  },
  // MODUL 3 (5 soal)
  {
    id: "u11",
    moduleId: 3,
    category: "Teori",
    question: String.raw`Apa perbedaan utama antara cara kerja <strong>Merge Sort</strong> dengan <strong>Quicksort</strong> pada fase non-rekursifnya?`,
    options: [
      "Merge Sort tidak melakukan kerja saat menggabung, sedangkan Quicksort butuh langkah <em>merge</em> linear di akhir",
      "Merge Sort kerja beratnya di langkah <em>merge</em> (menggabung) setelah rekursi, sedangkan Quicksort kerja beratnya di langkah <em>pivoting</em> (partisi) sebelum rekursi dan tidak butuh <em>merge</em>",
      "Merge Sort selalu $O(n^2)$ pada worst-case, sedangkan Quicksort selalu $O(n \log n)$",
      "Keduanya memakai pivot yang dipilih dari elemen tengah"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Merge Sort kerja berat di <em>merge</em> setelah rekursi; Quicksort kerja berat di <em>pivoting</em> sebelum rekursi).</strong><br>Sesuai Brassard Bagian 4.5: setelah <code>pivot</code> menempatkan elemen $\le p$ di sebelah kiri dan $> p$ di sebelah kanan, kedua sisi tinggal diurutkan independen sehingga tidak perlu penggabungan apa pun lagi di akhir.`
  },
  {
    id: "u12",
    moduleId: 3,
    category: "Teori",
    question: String.raw`Pada analisis worst-case algoritma <code>pseudomed</code> (Brassard Problem 4.6.8), terdapat syarat eksplisit bahwa persamaan rekurensinya hanya berlaku jika $n > 4$ (di mana $n$ adalah jumlah elemen array $T$). Apa penyebab syarat $n > 4$ tersebut?`,
    options: [
      "Karena untuk $n \le 4$, pembagian $s = n \text{ div } 5$ menghasilkan $0$ kelompok sehingga array $S$ kosong",
      "Karena bilangan di bawah $5$ tidak bisa diurutkan",
      "Karena kompleksitas waktu untuk $n \le 4$ lebih besar dari $n^2$",
      "Karena $7n + 12$ bernilai negatif saat $n \le 4$"
    ],
    correctIndex: 0,
    explanation: String.raw`<strong>Jawaban benar: A (Untuk $n \le 4$, $s = n \text{ div } 5 = 0$ sehingga array $S$ kosong).</strong><br>Fungsi <code>pseudomed</code> membagi array menjadi kelompok-kelompok berisi $5$ elemen ($s = \lfloor n/5 \rfloor$). Jika $n \le 4$, tidak ada satu pun kelompok $5$ elemen yang terbentuk sehingga pemanggilan rekursif mencari median dari $S$ gagal. Untuk $n$ kecil seperti itu, algoritma langsung beralih ke subalgoritma dasar (sorting sederhana).`
  },
  {
    id: "u13",
    moduleId: 3,
    category: "Teori",
    question: String.raw`Pada perkalian matriks $2 \times 2$, metode <strong>Strassen</strong> (dan varian Winograd di Brassard Bab 4.9) menurunkan jumlah perkalian skalar dari $8$ menjadi $7$. Apa kompensasi (trade-off) yang harus dibayar oleh algoritma tersebut?`,
    options: [
      "Matriks harus selalu simetris",
      "Jumlah operasi penjumlahan dan pengurangan matriks bertambah banyak ($18$ pada Strassen asli atau $15$ pada Winograd, dibanding $4$ pada metode klasik)",
      "Algoritma hanya bekerja jika elemen matriks berupa bilangan biner $0$ dan $1$",
      "Kompleksitas memori meningkat menjadi $O(n!)$"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Jumlah penjumlahan dan pengurangan bertambah menjadi $18$ atau $15$).</strong><br>Karena penjumlahan matriks berorde $\Theta(n^2)$ jauh lebih murah daripada perkalian matriks $\Theta(n^3)$, mengorbankan beberapa penjumlahan ekstra demi menghemat $1$ perkalian rekursif ($8 \to 7$) sangat menguntungkan saat ukuran matriks $n$ cukup besar.`
  },
  {
    id: "u14",
    moduleId: 3,
    category: "Analitikal",
    question: String.raw`Pada algoritma <em>iterative binary search</em> <code>iterbin</code> di Brassard Hal. 111 (dengan invariant $T[i] \le x < T[j+1]$ dan loop <code>while i &lt; j</code>):<pre class="code-block">k &lt;- (i + j + 1) div 2
if x &lt; T[k] then j &lt;- k - 1 else i &lt;- k</pre>Jika baris pertama salah ketik menjadi <code>k &lt;- (i + j) div 2</code>, masalah apa yang akan terjadi?`,
    options: [
      "Kompleksitas waktunya menjadi $\Theta(n)$",
      "Terjadi <em>infinite loop</em> saat $j = i + 1$ dan cabang <code>else i &lt;- k</code> dieksekusi",
      "Algoritma hanya mengembalikan indeks elemen terbesar",
      "Tidak terjadi masalah sama sekali karena pembulatan ke bawah dan ke atas sama"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Terjadi <em>infinite loop</em> saat $j = i + 1$ dan masuk cabang <code>else</code>).</strong><br>Coba simulasikan saat $i = 1, j = 2$: jika memakai <code>(i+j) div 2</code>, didapat $k = 3 \text{ div } 2 = 1 = i$. Jika ternyata $x \ge T[1]$, maka perintah <code>i &lt;- k</code> mengisi $i \leftarrow 1$ (tidak berubah!), sehingga $i=1, j=2$ terus berulang selamanya. Itulah fungsi $+1$ pada <code>(i+j+1) div 2</code> agar $k$ selalu maju ke $2$ saat rentang tersisa $2$ elemen.`
  },
  {
    id: "u15",
    moduleId: 3,
    category: "Analitikal",
    question: String.raw`Jika menggunakan metode <strong>Karatsuba</strong> untuk mengalikan $u = 2345$ dan $v = 6789$ dengan pemisahan $w = 23, x = 45, y = 67, z = 89$ ($s = 2$), nilai perkalian ketiga $r = (w+x)(y+z) = 68 \times 156 = 10.608$. Diketahui $p = w \cdot y = 1.541$ dan $q = x \cdot z = 4.005$. Berapakah koefisien pengali suku $10^2$ (yaitu $wz + xy$) pada rumus akhir $10^4 p + 10^2 (r - p - q) + q$?`,
    options: [
      "$5.062$",
      "$5.546$",
      "$10.608$",
      "$4.546$"
    ],
    correctIndex: 0,
    explanation: String.raw`<strong>Jawaban benar: A ($5.062$).</strong><br>Ini tepat seperti Contoh 4.7.1 di buku Brassard hal. 126: koefisien untuk $10^s = 10^2$ adalah $r - p - q = 10.608 - 1.541 - 4.005 = 5.062$. Hasil akhirnya $1.541 \times 10^4 + 5.062 \times 10^2 + 4.005 = 15.920.205$ (cocok dengan $2345 \times 6789$).`
  },
  // MODUL 4 (5 soal)
  {
    id: "u16",
    moduleId: 4,
    category: "Teori",
    question: String.raw`Pada masalah <strong>Activity Selection</strong> (memilih sebanyak mungkin aktivitas yang waktunya tidak saling tumpang tindih dalam satu ruangan), kriteria Greedy manakah yang <strong>selalu menjamin</strong> solusi optimal?`,
    options: [
      "Memilih aktivitas dengan durasi paling singkat terlebih dahulu",
      "Memilih aktivitas dengan waktu mulai (<em>start time</em>) paling awal",
      "Memilih aktivitas dengan waktu selesai (<em>finish time</em>) paling awal",
      "Memilih aktivitas yang paling sedikit beririsan dengan aktivitas lain"
    ],
    correctIndex: 2,
    explanation: String.raw`<strong>Jawaban benar: C (Waktu selesai / <em>earliest finish time</em> paling awal).</strong><br>Dengan memilih aktivitas yang selesai paling cepat, kita membebaskan ruangan sedini mungkin dan menyisakan rentang waktu paling panjang bagi aktivitas-aktivitas berikutnya. Memilih durasi tersingkat (A) atau start paling awal (B) mudah dipatahkan oleh <em>counterexample</em>.`
  },
  {
    id: "u17",
    moduleId: 4,
    category: "Analitikal",
    question: String.raw`Diberikan masalah <strong>Fractional Knapsack</strong> (barang boleh diambil pecahannya) dengan kapasitas $W = 50$ dan 3 barang: A ($w=10, v=60$), B ($w=20, v=100$), C ($w=30, v=120$) (di mana $w$ berat dan $v$ nilai). Berapakah total nilai maksimum yang diperoleh algoritma Greedy?`,
    options: [
      "$160$",
      "$220$",
      "$240$",
      "$280$"
    ],
    correctIndex: 2,
    explanation: String.raw`<strong>Jawaban benar: C ($240$).</strong><br>Hitung rasio nilai per berat ($v/w$): Barang A $= 60/10 = 6$, Barang B $= 100/20 = 5$, Barang C $= 120/30 = 4$. Urutkan dari rasio tertinggi: ambil penuh A ($10\text{ kg}$, nilai $60$), ambil penuh B ($20\text{ kg}$, nilai $100$). Sisa kapasitas $50 - 30 = 20\text{ kg}$, sehingga kita mengambil $\frac{20}{30}$ bagian dari Barang C dengan nilai $\frac{2}{3} \times 120 = 80$. Total nilai $= 60 + 100 + 80 = 240$.`
  },
  {
    id: "u18",
    moduleId: 4,
    category: "Studi Kasus",
    question: String.raw`Pada Tugas SPBU (<em>Farthest Reach</em>), ketika mobil tiba di <strong>SPBU 6</strong> ($390\text{ km}$, harga Rp $9.500/\text{L}$) dengan sisa bensin $0\text{ L}$, di depan masih ada SPBU 7 ($440\text{ km}$, Rp $12.000$) dan SPBU 8 ($470\text{ km}$, Rp $12.000$) sebelum tujuan akhir $D = 500\text{ km}$. Berapakah liter bensin yang dibeli di SPBU 6?`,
    options: [
      "$150\text{ L}$ (mengisi penuh tangki)",
      "$110\text{ L}$ (cukup untuk menempuh $500 - 390 = 110\text{ km}$)",
      "$50\text{ L}$ (cukup sampai SPBU 7)",
      "$80\text{ L}$ (cukup sampai SPBU 8)"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B ($110\text{ L}$).</strong><br>Dari posisi $390\text{ km}$, batas jangkauan tangki penuh $390 + 150 = 540\text{ km} \ge D = 500\text{ km}$, artinya tujuan akhir sudah terjangkau langsung dan baik SPBU 7 maupun 8 harganya lebih mahal (Rp $12.000 > \text{Rp }9.500$). Karena itu mobil cukup membeli $500 - 390 = 110\text{ L}$ seharga $110 \times 9.500 = \text{Rp }1.045.000$ agar tiba di $500\text{ km}$ tanpa menyisakan bensin mubazir.`
  },
  {
    id: "u19",
    moduleId: 4,
    category: "Teori",
    question: String.raw`Pada pseudocode <code>FarthestReach</code> di Tugas Algoritma Greedy, kondisi apa yang memicu output <code>"Perjalanan tidak dapat dilanjutkan"</code>?`,
    options: [
      "Harga bensin di semua SPBU lebih mahal dari harga awal",
      "Tujuan $D$ belum terjangkau dan tidak ada satu pun SPBU di dalam rentang $(\text{posisi}, \text{posisi} + K]$ (di mana $K$ kapasitas tangki)",
      "Total biaya pengisian melebihi Rp 3.000.000",
      "Mobil tiba di suatu SPBU dengan sisa bensin tepat $0\text{ L}$"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Tujuan belum terjangkau dan tidak ada SPBU dalam jangkauan $K$).</strong><br>Jika <code>indeks = -1</code> setelah mengecek SPBU yang lebih murah maupun SPBU termurah dalam jangkauan $[\text{posisi}+1, \text{posisi}+K]$ sementara $\text{posisi} + K < D$, artinya jarak antar-SPBU lebih lebar daripada kapasitas maksimal tangki $K$, sehingga mobil pasti mogok sebelum mencapai SPBU berikutnya.`
  },
  {
    id: "u20",
    moduleId: 4,
    category: "Teori",
    question: String.raw`Apa perbedaan paling mendasar antara strategi <strong>Greedy</strong> dan <strong>Dynamic Programming (DP)</strong> dalam memilih keputusan pada suatu langkah?`,
    options: [
      "Greedy selalu jauh lebih lambat dari DP karena mencoba semua kombinasi",
      "Greedy mengambil pilihan terbaik secara lokal saat ini tanpa melihat hasil submasalah berikutnya dan tidak pernah mengubah pilihan, sedangkan DP mempertimbangkan solusi submasalah secara menyeluruh sebelum memilih",
      "Greedy hanya berlaku untuk masalah graf, sedangkan DP hanya untuk array",
      "DP selalu menghasilkan satu pilihan unik, sedangkan Greedy menghasilkan banyak tabel"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Greedy memilih terbaik lokal tanpa meninjau ulang; DP mengevaluasi hasil submasalah).</strong><br>Dalam DP, pilihan di langkah sekarang baru bisa ditentukan setelah membandingkan nilai optimal dari beberapa submasalah (lewat rumus rekurensi dan tabel). Dalam Greedy, pilihan dibuat langsung berdasarkan aturan lokal (misal rasio tertinggi atau sisi termurah) lalu maju terus tanpa menoleh ke belakang.`
  },
  // MODUL 5 (5 soal)
  {
    id: "u21",
    moduleId: 5,
    category: "Analitikal",
    question: String.raw`Suatu graf terhubung tak berarah berbobot memiliki $|V| = 12$ simpul dan $|E| = 25$ sisi (di mana $|V|$ jumlah simpul dan $|E|$ jumlah sisi). Berapakah jumlah sisi yang pasti terdapat di dalam <strong>Minimum Spanning Tree (MST)</strong> graf tersebut?`,
    options: [
      "$11$ sisi",
      "$12$ sisi",
      "$24$ sisi",
      "$25$ sisi"
    ],
    correctIndex: 0,
    explanation: String.raw`<strong>Jawaban benar: A ($11$ sisi).</strong><br>Setiap <em>Spanning Tree</em> untuk graf terhubung dengan $|V|$ simpul selalu merupakan pohon yang menghubungkan seluruh $|V|$ simpul tanpa siklus, sehingga jumlah sisinya selalu tepat $|V| - 1 = 12 - 1 = 11$ sisi (tidak bergantung pada jumlah sisi awal $|E| = 25$).`
  },
  {
    id: "u22",
    moduleId: 5,
    category: "Teori",
    question: String.raw`Pada algoritma <strong>Kruskal</strong>, saat memproses sisi $(u, v)$ berurutan dari bobot terkecil, struktur data apa yang paling efisien digunakan untuk mendeteksi apakah penambahan sisi $(u, v)$ akan membentuk siklus (<em>cycle</em>)?`,
    options: [
      "Stack (tumpukan)",
      "Queue (antrean FIFO)",
      "Disjoint Set (Union-Find)",
      "Hash Table biasa"
    ],
    correctIndex: 2,
    explanation: String.raw`<strong>Jawaban benar: C (Disjoint Set / Union-Find).</strong><br>Jika simpul $u$ dan $v$ sudah berada dalam himpunan/komponen yang sama ($\text{find}(u) = \text{find}(v)$), berarti sudah ada jalur di antara mereka sehingga menambah sisi $(u, v)$ pasti membentuk siklus dan sisi tersebut ditolak. Jika berbeda, keduanya digabungkan dengan operasi $\text{union}(u, v)$.`
  },
  {
    id: "u23",
    moduleId: 5,
    category: "Studi Kasus",
    question: String.raw`Diberikan graf berarah berbobot dengan simpul sumber $A$ dan sisi: $w(A, B) = 4$, $w(A, C) = 5$, dan $w(C, B) = -3$. Mengapa algoritma <strong>Dijkstra</strong> gagal menemukan jarak terpendek sebenarnya dari $A$ ke $B$?`,
    options: [
      "Dijkstra memfinalisasi $B$ dengan jarak $4$ sebelum memproses $C$, sehingga melewatkan jalur $A \to C \to B$ yang total jaraknya $2$",
      "Dijkstra masuk ke <em>infinite loop</em> antara $A$ dan $C$",
      "Dijkstra selalu mengabaikan simpul $C$ jika bobotnya lebih besar dari $4$",
      "Dijkstra justru berhasil menemukan jarak $2$, tidak ada masalah"
    ],
    correctIndex: 0,
    explanation: String.raw`<strong>Jawaban benar: A (Dijkstra memfinalisasi $B=4$ lebih dulu sehingga melewatkan jalur $A \to C \to B = 2$).</strong><br>Dari sumber $A$, estimasi awal $D(B) = 4$ dan $D(C) = 5$. Karena $4 < 5$, Dijkstra memilih dan memfinalisasi $B$ dengan jarak $4$. Ketika belakangan $C$ diproses, jalur $A \to C \to B$ bernilai $5 + (-3) = 2$, tetapi $B$ sudah dianggap selesai! Untuk graf berbobot negatif, gunakan algoritma Bellman–Ford.`
  },
  {
    id: "u24",
    moduleId: 5,
    category: "Analitikal",
    question: String.raw`Apabila kita bekerja pada <strong>graf sangat padat (<em>dense graph</em>)</strong> di mana jumlah sisi $|E| \approx |V|^2$ (di mana $|V|$ jumlah simpul dan $|E|$ jumlah sisi), implementasi algoritma Dijkstra manakah yang paling efisien secara asimtotik?`,
    options: [
      String.raw`Adjacency List + Binary Min-Heap ($O((|V|+|E|)\log |V|) \approx O(|V|^2 \log |V|)$)`,
      String.raw`Adjacency Matrix + pencarian linear ($O(|V|^2)$)`,
      String.raw`Edge List + sorting berulang ($O(|E|^2)$)`,
      "Kruskal dengan Union-Find"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Adjacency Matrix + pencarian linear $O(|V|^2)$).</strong><br>Ini detail penting dari Tugas MST &amp; SPT kamu! Ketika $|E| \approx |V|^2$, versi Binary Min-Heap memiliki kompleksitas $O((|V| + |V|^2)\log |V|) = O(|V|^2 \log |V|)$, yang justru lebih lambat sebesar faktor $\log |V|$ dibanding versi Adjacency Matrix $O(|V|^2)$!`
  },
  {
    id: "u25",
    moduleId: 5,
    category: "Studi Kasus",
    question: String.raw`Berdasarkan hasil penelusuran algoritma <strong>Dijkstra</strong> pada Tugas MST dan SPT (mulai dari Node $1$), rute dan jarak terpendek dari Node $1$ menuju Node $8$ adalah…`,
    options: [
      String.raw`$1 \to 3 \to 6 \to 8$ dengan jarak $17$`,
      String.raw`$1 \to 3 \to 2 \to 5 \to 7 \to 8$ dengan jarak $14$`,
      String.raw`$1 \to 2 \to 5 \to 6 \to 8$ dengan jarak $16$`,
      String.raw`$1 \to 3 \to 2 \to 5 \to 6 \to 7 \to 8$ dengan jarak $15$`
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B ($1 \to 3 \to 2 \to 5 \to 7 \to 8$ dengan jarak $14$).</strong><br>Mari kita cek jumlah bobot di tugasmu: $w(1,3)=2$, $w(3,2)=1$, $w(2,5)=3$, $w(5,7)=7$, $w(7,8)=1$. Totalnya $2 + 1 + 3 + 7 + 1 = 14$. Perhatikan bahwa meski $(5,6)=4$ dan $(6,7)=3$ juga berjumlah $7$ ($D(7)=13$ sama-sama bisa lewat 5 atau 6), pada tabel tugasmu Node 7 direlaksasi jadi $13$ saat memproses Node 5, lalu Node 8 diperbarui dari $15$ menjadi $14$ saat memproses Node 7.`
  },
  // MODUL 6 (5 soal)
  {
    id: "u26",
    moduleId: 6,
    category: "Studi Kasus",
    question: String.raw`Pada contoh <strong>0/1 Knapsack</strong> di buku Brassard (hal. 267) dengan kapasitas $W = 11$ dan $5$ barang: $(w_1=1,v_1=1)$, $(w_2=2,v_2=6)$, $(w_3=5,v_3=18)$, $(w_4=6,v_4=22)$, $(w_5=7,v_5=28)$, berapakah nilai optimal hasil tabel Dynamic Programming $V[5, 11]$?`,
    options: [
      "$35$ (mengambil barang 5, 2, 1)",
      "$40$ (mengambil barang 3 dan 4)",
      "$46$ (mengambil barang 4 dan 5)",
      "$34$ (mengambil barang 2 dan 5)"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B ($40$, mengambil barang 3 dan 4).</strong><br>Barang 3 ($w_3=5, v_3=18$) ditambah Barang 4 ($w_4=6, v_4=22$) memiliki total berat pas $5 + 6 = 11 \le W$ dan nilai $18 + 22 = 40$. Sementara Greedy mengambil barang 5 (rasio $4{,}00$ tertinggi), lalu hanya muat barang 2 dan 1 dengan total nilai $28 + 6 + 1 = 35$. Barang 4 + 5 (C) tidak sah karena beratnya $6 + 7 = 13 > 11$.`
  },
  {
    id: "u27",
    moduleId: 6,
    category: "Analitikal",
    question: String.raw`Diberikan dua string $X = \text{ABCD}$ (panjang $m = 4$) dan $Y = \text{ACBD}$ (panjang $n = 4$). Berapakah panjang <strong>Longest Common Subsequence (LCS)</strong> dari $X$ dan $Y$, serta kompleksitas waktu pengisian tabel DP-nya?`,
    options: [
      String.raw`Panjang $2$, kompleksitas $O(m + n)$`,
      String.raw`Panjang $3$, kompleksitas $O(mn)$`,
      String.raw`Panjang $4$, kompleksitas $O(mn)$`,
      String.raw`Panjang $3$, kompleksitas $O(n^3)$`
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Panjang $3$, kompleksitas $O(mn)$).</strong><br>Subsekuens bersama terpanjang yang menjaga urutan relatif (tanpa harus bersebelahan) adalah <code>ABD</code> atau <code>ACD</code>, yang sama-sama memiliki panjang $3$. Karena tabel DP LCS berukuran $(m+1) \times (n+1)$ dan tiap sel diisi dalam waktu konstan $O(1)$, total waktunya adalah $O(mn)$ (di mana $m$ dan $n$ panjang kedua string).`
  },
  {
    id: "u28",
    moduleId: 6,
    category: "Teori",
    question: String.raw`Mengacu pada soal <strong>Multistage Graph</strong> di Tugas DP nomor 4 ($L_1 \to L_2 \to L_3 \to L_4$), mengapa memilih bobot sisi terkecil secara lokal di setiap perpindahan layer (pendekatan Greedy) tidak menjamin rute paling pendek dari $L_1$ ke $L_4$?`,
    options: [
      "Karena sisi berarah pada multistage graph boleh berbalik arah",
      "Karena sisi murah di layer awal bisa membawa kita ke simpul yang seluruh sisi keluarnya di layer berikutnya sangat mahal",
      "Karena Greedy hanya dapat menghitung rute dengan jumlah simpul ganjil",
      "Karena Multistage Graph memiliki bobot sisi negatif"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Sisi murah di awal dapat menjebak ke simpul yang mahal di layer selanjutnya).</strong><br>Sisi di $L_1 \to L_2$ dan $L_2 \to L_3$ saling bergantung pada simpul perantara yang sama. Di Tugas DP kamu, DP mengevaluasi total biaya kumulatif hingga layer akhir untuk memperoleh rute optimal $A_1 \to B_3 \to C_3 \to D_1$ dengan bobot total $1 + 5 + 2 = 8$.`
  },
  {
    id: "u29",
    moduleId: 6,
    category: "Teori",
    question: String.raw`Pada implementasi algoritma <strong>Viterbi (HMM)</strong> di slide contoh DNA, probabilitas transisi dan emisi dikonversi menggunakan $\log_2(p)$ (di mana $p$ adalah nilai probabilitas). Apa dua keuntungan utama dari penggunaan $\log_2(p)$ tersebut?`,
    options: [
      "Mengubah hasil probabilitas menjadi bilangan bulat positif dan menghapus kebutuhan backtracking",
      "Mengubah operasi perkalian menjadi penjumlahan sehingga lebih efisien dan akurat (mencegah <em>underflow</em> pada sekuens panjang)",
      "Membuat algoritma Viterbi berjalan dalam waktu $O(\log n)$",
      "Mengubah algoritma Viterbi menjadi identik dengan algoritma Baum–Welch"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Mengubah perkalian menjadi penjumlahan agar lebih efisien &amp; akurat/anti-underflow).</strong><br>Sesuai keterangan eksplisit pada slide 6 <em>HMM Example-Viterbi-DNA</em>: mengalikan puluhan probabilitas kecil ($0{,}2 \times 0{,}3 \times \dots$) cepat sekali menyusut mendekati nol (<em>numerical underflow</em>) di komputer. Dengan $\log_2(p)$, perkalian berubah menjadi penjumlahan yang jauh lebih cepat dan stabil secara numerik.`
  },
  {
    id: "u30",
    moduleId: 6,
    category: "Analitikal",
    question: String.raw`Pada perhitungan algoritma <strong>Forward (HMM)</strong> di slide untuk sekuens <code>GGCA</code>, diketahui kolom ke-1 (huruf <code>G</code> pertama): $f_H(1) = 0{,}15$ dan $f_L(1) = 0{,}1$. Probabilitas transisi $p_{HH} = 0{,}5$, $p_{LH} = 0{,}4$, dan emisi huruf <code>G</code> di state $H$ adalah $e_H(\text{G}) = 0{,}3$. Berapakah nilai Forward pada state $H$ di posisi ke-2 (huruf <code>G</code> kedua)?`,
    options: [
      "$0{,}0225$",
      "$0{,}0345$",
      "$0{,}0120$",
      "$0{,}0270$"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B ($0{,}0345$).</strong><br>Berbeda dengan Viterbi yang memakai $\max$, algoritma Forward <strong>menjumlahkan</strong> semua jalur yang masuk ke state $H$:<br>$f_H(2) = f_H(1)\cdot p_{HH} \cdot e_H(\text{G}) + f_L(1)\cdot p_{LH} \cdot e_H(\text{G})$<br>$= (0{,}15 \times 0{,}5 \times 0{,}3) + (0{,}1 \times 0{,}4 \times 0{,}3) = 0{,}0225 + 0{,}0120 = 0{,}0345$ (persis seperti angka di slide 13!).`
  },
  // TAMBAHAN KISI-KISI: OPERASI ELEMENTER (3 soal)
  {
    id: "u31",
    moduleId: 1,
    category: "Teori",
    question: String.raw`Dalam analisis efisiensi algoritma (teori <em>elementary operations</em>), apa yang dimaksud dengan <strong>Barometer Instruction</strong>?`,
    options: [
      "Instruksi pertama yang dijalankan saat program dimulai (inisialisasi variabel)",
      "Satu instruksi kunci di dalam loop terdalam yang jumlah eksekusinya menentukan orde kompleksitas seluruh algoritma",
      "Instruksi percabangan <code>if</code> yang hanya dijalankan sekali di luar loop",
      "Operasi khusus untuk mengukur waktu eksekusi dalam satuan milidetik"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Instruksi kunci di dalam loop terdalam yang mewakili orde waktu algoritma).</strong><br>Contoh di buku Brassard: pada Insertion Sort, kondisi pengujian loop <code>while</code> adalah barometer yang tepat baik untuk <em>worst-case</em> ($\Theta(n^2)$) maupun <em>best-case</em> ($\Theta(n)$), karena seluruh instruksi lain di dalam loop dieksekusi sebanding dengannya.`
  },
  {
    id: "u32",
    moduleId: 1,
    category: "Analitikal",
    question: String.raw`Pada slide <em>Fundamentals of Algorithmics</em> Bagian 1.5, mengapa pertumbuhan deret Fibonacci $f_n = f_{n-1} + f_{n-2}$ sering dipakai sebagai contoh gugurnya asumsi bahwa setiap penjumlahan bernilai $O(1)$?`,
    options: [
      "Karena jumlah digit/bit bilangan Fibonacci tumbuh linear $\Theta(n)$, sehingga penjumlahan bilangan besar itu tidak lagi konstan",
      "Karena operasi penjumlahan pada CPU selalu lebih lambat daripada perkalian",
      "Karena deret Fibonacci menghasilkan bilangan pecahan desimal tak hingga",
      "Karena loop iteratif Fibonacci tidak dapat ditulis tanpa rekursi"
    ],
    correctIndex: 0,
    explanation: String.raw`<strong>Jawaban benar: A (Jumlah bit $f_n$ tumbuh linear $\Theta(n)$).</strong><br>Karena $f_n \approx \phi^n / \sqrt{5}$ (di mana $\phi = \frac{1+\sqrt{5}}{2}$ dan $n$ indeks suku), panjang representasi binernya adalah $\lg(f_n) \in \Theta(n)$ bit. Begitu ukuran bit melampaui <em>word size</em> komputer, satu kali penjumlahan butuh waktu $\Theta(n)$ bit, sehingga Fibonacci iteratif berubah dari $\Theta(n)$ (unit-cost) menjadi $\Theta(n^2)$ (bit-cost).`
  },
  {
    id: "u33",
    moduleId: 1,
    category: "Teori",
    question: String.raw`Manakah operasi berikut yang <strong>BUKAN</strong> termasuk <em>elementary operation</em> berbiaya konstan $O(1)$ dalam model analisis algoritma standar?`,
    options: [
      "Membandingkan dua bilangan bulat 32-bit ($a < b$)",
      "Mengakses elemen larik melalui indeks (<code>T[i]</code>)",
      "Mengisi nilai baru ke suatu variabel (<em>assignment</em>)",
      "Mengurutkan larik berisi $n$ elemen secara menaik (<code>sort(T)</code>)"
    ],
    correctIndex: 3,
    explanation: String.raw`<strong>Jawaban benar: D (Mengurutkan larik berisi $n$ elemen).</strong><br>Operasi elementer adalah operasi primitif berukuran tetap (aritmetika kecil, perbandingan, <em>assignment</em>, akses indeks array, <code>return</code>) yang memakan waktu $O(1)$. Sebaliknya, <code>sort(T)</code> adalah prosedur yang waktunya bergantung pada $n$ (minimal $\Omega(n \log n)$ untuk perbandingan umum).`
  },
  // TAMBAHAN KISI-KISI: DIVIDE & CONQUER (2 soal)
  {
    id: "u34",
    moduleId: 3,
    category: "Teori",
    question: String.raw`Mengacu pada Bab 4 buku Brassard &amp; Bratley, mengapa <strong>Binary Search</strong> dan <strong>Modular Exponentiation (<code>dexpo</code>)</strong> secara teknis disebut sebagai <em>simplification</em> alih-alih <em>divide-and-conquer</em> murni?`,
    options: [
      "Karena keduanya tidak pernah memakai variabel bertipe array",
      "Karena pada setiap langkahnya hanya ada tepat $k = 1$ pemanggilan rekursif terhadap satu sub-instansi yang lebih kecil (tidak menggabung $\ge 2$ cabang)",
      "Karena keduanya memiliki kompleksitas waktu eksponensial",
      "Karena keduanya selalu lebih lambat daripada pencarian berurutan"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Hanya memanggil tepat $k = 1$ sub-instansi per langkah).</strong><br>Pada <em>divide-and-conquer</em> sejati seperti Merge Sort ($k=2$) atau Karatsuba ($k=3$), masalah dipecah ke beberapa cabang lalu subsolusinya digabungkan. Pada Binary Search dan <code>dexpo</code>, kita cukup menyederhanakan instansi menjadi satu sub-instansi setengah ukuran dan langsung mengembalikan hasilnya ($k = 1$).`
  },
  {
    id: "u35",
    moduleId: 3,
    category: "Analitikal",
    question: String.raw`Apabila algoritma <strong>Quicksort</strong> versi Hoare (yang memilih elemen pertama sub-array sebagai pivot) dijalankan pada larik berukuran $n$ yang <strong>sudah terurut menaik</strong> (<em>already sorted</em>), berapakah kompleksitas waktu yang terjadi?`,
    options: [
      String.raw`$\Theta(n)$ karena tidak ada elemen yang ditukar`,
      String.raw`$\Theta(n \log n)$ karena larik sudah rapi`,
      String.raw`$\Theta(n^2)$ karena setiap partisi menghasilkan sub-array timpang ($0$ dan $n-1$ elemen)`,
      String.raw`$\Theta(\log n)$ karena pivot langsung berada di ujung`
    ],
    correctIndex: 2,
    explanation: String.raw`<strong>Jawaban benar: C ($\Theta(n^2)$).</strong><br>Ini adalah skenario <em>worst-case</em> klasik Quicksort! Karena pivot selalu elemen terkecil (elemen pertama pada larik yang sudah terurut naik), semua $n-1$ elemen lain berada di kanan pivot. Pohon rekursinya miring setinggi $n$ tingkat dengan kerja partisi $n + (n-1) + \dots + 1 \in \Theta(n^2)$.`
  },
  // TAMBAHAN KISI-KISI: DP & HMM BLOK TERBESAR (5 soal)
  {
    id: "u36",
    moduleId: 6,
    category: "Analitikal",
    question: String.raw`Pada algoritma Dynamic Programming untuk masalah <strong>Making Change</strong> (menukar uang senilai $N$ menggunakan $n$ jenis koin, Brassard hal. 265), berapakah kompleksitas waktu untuk mengisi tabel DP serta melacak balik (<em>backtracking</em>) jenis koin yang dipakai?`,
    options: [
      String.raw`Isi tabel $\Theta(n + N)$ dan backtracking $\Theta(nN)$`,
      String.raw`Isi tabel $\Theta(nN)$ dan backtracking $\Theta(n + c[n, N])$ (di mana $c[n,N]$ jumlah minimum koin)`,
      String.raw`Isi tabel $\Theta(2^n)$ dan backtracking $\Theta(n)$`,
      String.raw`Isi tabel $\Theta(N \log n)$ dan backtracking $\Theta(1)$`
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Isi tabel $\Theta(nN)$ dan backtracking $\Theta(n + c[n, N])$).</strong><br>Tabel DP berukuran $n$ baris (jenis koin) dikali $N + 1$ kolom (nilai uang $0 \dots N$), sehingga butuh $\Theta(nN)$ untuk mengisinya. Untuk melacak balik koin apa saja yang terpilih dari $c[n, N]$ ke $c[0, 0]$, kita melangkah paling banyak $n - 1$ kali ke atas dan $c[n, N]$ kali ke kiri, memakan waktu $\Theta(n + c[n, N])$.`
  },
  {
    id: "u37",
    moduleId: 6,
    category: "Analitikal",
    question: String.raw`Algoritma Dynamic Programming <strong>Floyd–Warshall</strong> mencari jarak terpendek antar semua pasangan simpul (<em>All-Pairs Shortest Path</em>) pada graf berarah berbobot berisi $n$ simpul dengan aturan $D_k[i, j] = \min\bigl(D_{k-1}[i, j],\; D_{k-1}[i, k] + D_{k-1}[k, j]\bigr)$ (di mana $D_k[i, j]$ jarak $i \to j$ lewat perantara $\{1,\dots,k\}$). Berapakah kompleksitas waktunya?`,
    options: [
      String.raw`$\Theta(n^2)$`,
      String.raw`$\Theta(n^2 \log n)$`,
      String.raw`$\Theta(n^3)$`,
      String.raw`$\Theta(2^n)$`
    ],
    correctIndex: 2,
    explanation: String.raw`<strong>Jawaban benar: C ($\Theta(n^3)$).</strong><br>Sesuai Brassard hal. 268: terdapat $n$ iterasi untuk simpul perantara $k \in \{1, \dots, n\}$, dan pada setiap iterasi kita memperbarui seluruh $n \times n$ entri matriks $(i, j)$ dalam waktu konstan per sel. Jadi total waktunya adalah $n \times n \times n = \Theta(n^3)$.`
  },
  {
    id: "u38",
    moduleId: 6,
    category: "Teori",
    question: String.raw`Berdasarkan materi referensi <em>CP-Algorithms</em> mengenai <strong>Longest Increasing Subsequence (LIS)</strong>, teknik apakah yang digunakan untuk mempercepat kompleksitas waktu LIS dari $O(n^2)$ menjadi <strong>$O(n \log n)$</strong> (di mana $n$ panjang larik)?`,
    options: [
      "Mengurutkan larik input terlebih dahulu dengan Merge Sort lalu mencari LCS-nya",
      "Menyimpan elemen akhir terkecil untuk tiap panjang LIS pada array bantu (<code>tails</code>/<code>d</code>) dan memperbaruinya dengan <strong>Binary Search</strong>",
      "Mengganti pendekatan DP menjadi algoritma Greedy murni",
      "Memakai perkalian matriks Strassen untuk menghitung panjang subsekuens"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Array bantu elemen akhir terkecil + Binary Search).</strong><br>Karena nilai elemen akhir terkecil untuk subsekuens meningkat sepanjang $l$ (array <code>d[l]</code>) selalu terurut menaik secara ketat, pencarian posisi untuk setiap elemen baru bisa dilakukan dengan <em>Binary Search</em> dalam $O(\log n)$, sehingga totalnya turun dari $O(n^2)$ menjadi $O(n \log n)$.`
  },
  {
    id: "u39",
    moduleId: 6,
    category: "Studi Kasus",
    question: String.raw`Pada slide contoh DNA algoritma <strong>Viterbi (HMM)</strong> dengan sekuens observasi <code>GGCACTGAA</code> dan dua <em>hidden states</em> ($H$ = high GC, $L$ = low GC), hasil pelacakan balik (<em>backtracking</em>) dari skor $\log_2$ tertinggi di kolom terakhir ($-24{,}49$) menghasilkan jalur state paling mungkin berupa…`,
    options: [
      "<code>HHHHHHHHH</code>",
      "<code>LLLLLLLLL</code>",
      "<code>HHHLLLLLL</code>",
      "<code>LLHHHHLLL</code>"
    ],
    correctIndex: 2,
    explanation: String.raw`<strong>Jawaban benar: C (<code>HHHLLLLLL</code>).</strong><br>Sesuai slide 10 <em>HMM Example-Viterbi-DNA</em>: skor tertinggi di huruf terakhir <code>A</code> ada di state $L$ ($-24{,}49$, peluang $2^{-24{,}49} \approx 4{,}25 \times 10^{-8}$). Ketika ditelusuri mundur mengikuti panah $\max$, tiga nukleotida pertama <code>GGC</code> berasal dari state $H$ (kaya GC), lalu berpindah ke state $L$ untuk enam nukleotida sisanya (<code>ACTGAA</code>), membentuk jalur <code>HHHLLLLLL</code>. (Sedangkan <code>LLHHHHLLL</code> hanyalah contoh jalur acak di slide 2).`
  },
  {
    id: "u40",
    moduleId: 6,
    category: "Teori",
    question: String.raw`Pada ringkasan slide <em>HMM Summary</em>, apabila kita belum mengetahui parameter probabilitas transisi dan emisi dari sebuah model HMM dan ingin melatihnya (<em>training</em>) dari sekumpulan sekuens tanpa alignment, algoritma apakah yang digunakan?`,
    options: [
      "Algoritma Viterbi",
      "Algoritma Baum–Welch (atau Baldi–Chauvin)",
      "Algoritma Dijkstra",
      "Algoritma Karatsuba"
    ],
    correctIndex: 1,
    explanation: String.raw`<strong>Jawaban benar: B (Algoritma Baum–Welch).</strong><br>Di slide 19 dijelaskan pembagian tugas algoritma HMM secara tegas: <strong>Viterbi</strong> mencari 1 jalur state terbaik, <strong>Forward/Backward</strong> menghitung total probabilitas $P(S)$ dari parameter yang sudah ada, sedangkan <strong>Baum–Welch</strong> (kasus khusus <em>Expectation-Maximization</em>) melatih/mengestimasi parameter probabilitas transisi dan emisi HMM hingga mencapai <em>local maximum likelihood</em>.`
  }
];
