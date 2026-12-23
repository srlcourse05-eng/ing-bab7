# Upload ke GitHub Pages (Windows PowerShell)

## 1. Buat repository
github.com (akun srlcourse05-eng) → **+** → New repository → nama `how-tall` → **Public** → jangan centang README → Create.

## 2. Siapkan folder
Ekstrak `buku-how-tall-lengkap.zip` ke `Documents\how-tall` (bukan di dalam folder smart-teacher).
Buka `data.js`, isi API_URL dengan URL `/exec` Apps Script Anda, lalu Simpan.

## 3. Masuk ke folder
    cd $HOME\Documents\how-tall
    dir
`index.html` harus terlihat di daftar. Kalau yang terlihat hanya sebuah folder, masuk dulu ke folder itu.
Jika Documents Anda ada di OneDrive: klik kanan folder yang berisi index.html → Open in Terminal.

## 4. Upload
    git init
    git add .
    git commit -m "Upload pertama"
    git branch -M main
    git remote add origin https://github.com/srlcourse05-eng/how-tall.git
    git push -u origin main
Jika diminta password, pakai Personal Access Token (github.com → Settings → Developer settings → Personal access tokens → Tokens (classic) → centang `repo`). Saat ditempel, karakternya memang tidak terlihat.

## 5. Aktifkan Pages
Repo how-tall → Settings → Pages → Source: Deploy from a branch → `main`, `/ (root)` → Save.
Tunggu 1–2 menit. Alamat: https://srlcourse05-eng.github.io/how-tall/

## 6. Jika ada perubahan
    git add .
    git commit -m "Perbaikan"
    git push

## Masalah umum
- **404**: `index.html` tidak ada di halaman utama repo, atau Pages belum aktif.
- **src refspec main does not match any**: jalankan `git add .` dan `git commit` dulu.
- **remote origin already exists**: `git remote set-url origin https://github.com/srlcourse05-eng/how-tall.git`
- **Please tell me who you are**: `git config --global user.name "Nama Anda"` dan `git config --global user.email "email GitHub Anda"`, lalu commit ulang.
- **Tampilan lama**: tekan Ctrl+Shift+R.
