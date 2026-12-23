# Panduan Pemasangan

## 1. Backend (Google Apps Script)
1. Buka script.google.com → Project baru → tempel isi `Code.gs` → Simpan.
2. Pilih fungsi `setup` → Run → izinkan akses. Link database muncul di Log (sheet: Users, LearningProgress, InitialAssessment, QuizResults, QuizHistory).
3. Deploy → New deployment → Web app. Execute as: **Me**. Who has access: **Anyone**. Salin URL `/exec`.
4. Kalau Code.gs diubah: Deploy → Manage deployments → Edit → New version.

## 2. Sambungkan
Buka `data.js`, isi `const API_URL = "https://script.google.com/macros/s/.../exec";`

## 3. Upload ke GitHub
1. Di github.com buat repository **Public** baru, tanpa README.
2. Ekstrak ZIP. Buka terminal di folder yang langsung berisi `index.html`, lalu:

       git init
       git add .
       git commit -m "Upload pertama"
       git branch -M main
       git remote add origin https://github.com/USERNAME/NAMA-REPO.git
       git push -u origin main

Kalau diminta password, gunakan Personal Access Token.

## 4. GitHub Pages
Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.

## 5. Uji
Login, kerjakan Let's Think dan kuis, pastikan muncul "Data tersimpan" dan baris baru ada di Sheets.

## Gambar asli (opsional)
Taruh di `assets/`: tall.jpg, short.jpg, big.jpg, small.jpg, long.jpg, old.jpg, young.jpg. Tanpa file itu, emoji yang tampil.

## Catatan
Login tanpa password: siapa pun yang tahu nama siswa bisa melihat dan menimpa datanya. Gunakan nama + kelas, jangan simpan data pribadi.
