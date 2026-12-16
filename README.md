# Belajar Kilat UAS DAA — Web Interaktif

Aplikasi web statis (*single-page app* tanpa *build step*) untuk persiapan UAS **Design & Analysis of Algorithms (DAA)** kumulatif 1 semester.

## Fitur Utama
- **6 Modul Kurikulum Lengkap:** Dasar Algoritma & Notasi Asimtotik ($O, \Omega, \Theta$), Persamaan Rekurensi & Master Theorem, Divide and Conquer, Algoritma Greedy (+ studi kasus SPBU), Graf MST & SPT (Prim, Kruskal, Dijkstra), serta Dynamic Programming & HMM (Viterbi, Forward, Baum–Welch).
- **6 Simulator Interaktif:** Grafik kurva asimtotik, kalkulator Master Theorem, pohon rekursi D&C, simulator SPBU Farthest Reach, graf stepper 8 simpul (Prim/Kruskal/Dijkstra), serta tabel DP & HMM stepper.
- **60 Soal Pilihan Ganda:** 30 soal Mini-Quiz per modul + 30 soal Simulasi UAS (*Practice Mode*, *Exam Mode* 60 menit, dan *Review Soal Salah*) lengkap dengan pembahasan $\LaTeX$ (KaTeX) dan selebrasi konfeti.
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
