# Belajar Kilat UAS DAA — Web Interaktif

Aplikasi web statis (*single-page app* tanpa *build step*) untuk persiapan UAS **Design & Analysis of Algorithms (DAA)** kumulatif 1 semester.

## Fitur Utama
- **6 Modul Kurikulum Sesuai Kisi-Kisi:** Prioritas Pasca-UTS (Greedy, Prim/Kruskal/Dijkstra, DP & HMM Viterbi/Forward sebagai blok terbesar, Divide & Conquer) serta Pra-UTS (Operasi Elementer lengkap + versi ringkas Asimtotik & Rekurensi).
- **Halaman Hafalan Interaktif:** Rangkuman super padat rumus, kompleksitas, angka kunci tugas, dan Top 10 jebakan pilgan dilengkapi *Mode Uji Hafalan (Blur Jawaban)*.
- **6 Simulator Interaktif:** Grafik kurva asimtotik, kalkulator Master Theorem, pohon rekursi D&C, simulator SPBU Farthest Reach, graf stepper 8 simpul (Prim/Kruskal/Dijkstra), serta tabel DP & HMM stepper.
- **71 Soal Pilihan Ganda:** 31 soal Mini-Quiz per modul + 40 soal Simulasi UAS (opsi 40/30 soal, langsung tampil benar/salah & pembahasan $\LaTeX$, plus *Exam Mode* 60 menit dan *Review Soal Salah*).
- **Cheat Sheet Cepat & Dark/Light Mode:** Progres tersimpan otomatis di `localStorage`.

## Cara Deploy ke GitHub Pages

### Cara 1: Langsung Upload via Website GitHub (Paling Cepat, Tanpa Install Git)
1. Buat repository baru di GitHub (misalnya `uas-daa`), pilih **Public**.
2. Klik **uploading an existing file** (atau **Add file → Upload files**).
3. Drag & drop **semua isi** folder `web-belajar-daa/` (`index.html`, `styles.css`, `data-modules.js`, `data-quizzes.js`, `simulators.js`, `app.js`, `.nojekyll`, dan `README.md`) lalu klik **Commit changes**.
4. Buka tab **Settings → Pages** di repository tersebut.
5. Pada bagian **Build and deployment → Source**, pilih **Deploy from a branch**, lalu pilih branch **`main`** dan folder **`/ (root)`**, kemudian klik **Save**.
6. Tunggu ~1 menit hingga URL `https://<username>.github.io/uas-daa/` muncul di bagian atas halaman Settings → Pages.

### Cara 2: Via Git & GitHub CLI
```powershell
git init
git add .
git commit -m "Deploy web belajar UAS DAA"
gh repo create uas-daa --public --source=. --remote=origin --push
gh api repos/:owner/uas-daa/pages -X POST -f source[branch]=main -f source[path]=/
```
