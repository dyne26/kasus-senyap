# 🕵️ Kasus Senyap — Website Detektif Interaktif

Website game detektif dengan **banyak kasus yang bisa dipilih**. Dibuat murni dengan
**HTML + CSS + JavaScript** (tanpa server), jadi bisa di-*hosting* gratis dan dibuka
lewat sebuah link.

## 🗂️ Struktur folder

```
detsite/
├─ index.html            ← halaman depan: daftar & pilih kasus
├─ play.html            ← pemutar kasus (baca ?case=<id>)
├─ README.md            ← file ini
├─ assets/
│  ├─ css/style.css      ← semua tampilan (tema, layout, animasi)
│  ├─ js/engine.js       ← MESIN game (logika), 1 mesin utk semua kasus
│  └─ img/               ← gambar cover & TKP
└─ cases/
   ├─ case-vila.js       ← DATA kasus 1 (tanpa logika)
   └─ case-galeri.js     ← DATA kasus 2 (dengan plot twist)
```

**Ide besarnya:** *logika* (engine.js) dipisah dari *data* (cases/*.js). Untuk
membuat kasus baru, kamu cukup menyalin satu file di `cases/` — tak perlu menyentuh
mesinnya. Ini pola profesional bernama “data-driven”.

## ▶️ Cara menjalankan di komputer sendiri

Cara termudah (biar path & gambar terbaca benar), jalankan server lokal:

```bash
cd detsite
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.
(Membuka `index.html` langsung dengan dobel-klik juga bisa, tapi server lokal lebih aman.)

## ➕ Menambah kasus baru (3 langkah)

1. Salin `cases/case-vila.js` → `cases/case-namamu.js`, ganti `id` jadi unik.
2. Isi data: korban, TKP + hotspot bukti, ponsel, media, lab, tersangka, interogasi,
   `solution`, dan `endings`.
3. Daftarkan file itu di `index.html` **dan** `play.html`:
   `<script src="cases/case-namamu.js"></script>`

Otomatis muncul sebagai kartu di halaman depan. Selesai!

## 🌐 Menerbitkan jadi link (GitHub Pages)

1. Buat akun di github.com → buat repository baru (mis. `kasus-senyap`).
2. Unggah seluruh isi folder ini ke repo.
3. Repo → **Settings → Pages** → Source: `main` / root → Save.
4. Tunggu ~1 menit → dapat link publik:
   `https://<username>.github.io/kasus-senyap/`

Bagikan link itu — persis seperti punya temanmu. 🎉

## 🧩 Mekanik yang sudah ada

- TKP: Detective Vision, Senter, **Lampu UV**, **Kaca Pembesar** (bukti tersembunyi).
- Loker bukti + inspeksi detail.
- Ponsel korban: pesan, telepon, bank, foto, kesehatan, kalender, catatan (terkunci PIN).
- Media: pemutar **video CCTV** (scrub per-frame) + **rekaman telepon** (transkrip beranimasi).
- Log pergerakan / timeline.
- Lab forensik: toksikologi, autopsi, sidik jari/DNA, serat, forensik dokumen & digital.
- Interogasi: nilai **Jujur/Bohong** + **konfrontasi dengan bukti**.
- Papan deduksi: **Motive · Means · Opportunity** + rekonstruksi timeline.
- Ruang tuduhan + **multiple endings** (menang / bukti lemah / salah tuduh).
- Sistem petunjuk anti-buntu.

Selamat menyelidiki — dan selamat belajar ngoding! 🚀
