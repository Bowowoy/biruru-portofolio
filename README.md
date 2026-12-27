# Graphic Design Portfolio (Smirap-Inspired)

Website portofolio graphic design bergaya galeri minimalis (terinspirasi oleh Smirap Designs) yang dirancang khusus untuk menampilkan **Packaging Design**, **Streetwear Design**, dan **Social Media Design** — lengkap dengan **Studio Customizer** live tanpa perlu coding.

## Cara Membuka & Menjalankan Lokal
Cukup buka file `index.html` langsung di browser, atau jalankan server lokal:
```bash
python3 -m http.server 4173
```
Lalu buka `http://localhost:4173`.

## Cara Kustomisasi Penuh (2 Cara)

### 1. Live Studio Customizer (Tanpa Coding)
Klik tombol **Customize** di kanan atas website:
- **Brand** — Ubah nama studio, role, headline, deskripsi, email, lokasi, status ketersediaan, social links, serta halaman About & daftar klien.
- **Style** — Pilih preset tema (*Gallery White*, *Warm Archive*, *Obsidian Dark*, *Electric Blue*), atur warna bebas, ganti font Google Fonts, jumlah kolom grid (2/3/4), jarak kartu, radius sudut, rasio gambar, dan mode caption (*Hover* ala Smirap atau *Always Visible*).
- **Projects** — Tambah proyek baru, edit detail & warna palet, upload gambar dari komputer atau tempel URL, atur urutan (↑/↓), atau hapus proyek.
- **Backup** — Download file backup `.json`, **Copy Kode `config.js`**, Import `.json`, atau Reset ke desain default.

### 2. Edit Langsung Lewat Kode
Semua teks, warna, font, kategori, dan data proyek berada di satu file rapi: [`config.js`](config.js).
Setelah mengubah lewat panel **Customize**, klik tab **Backup → Copy Kode `config.js`** lalu tempelkan isinya ke file `config.js` agar perubahan menjadi permanen untuk semua pengunjung saat di-deploy ke **Vercel**, **Netlify**, atau **GitHub Pages**.
