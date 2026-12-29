# ArenaPJOK

Ensiklopedia Lapangan Olahraga PJOK: 41 cabang dengan infografis, diagram 2D, model 3D, panorama 360°, kuis, dan penjelasan bersuara bahasa Indonesia. Versi 1.5.0. Developed by SURIANI, S.Pd.

Aplikasi statis (HTML, CSS, JavaScript). Tidak memerlukan server, database daring, login, API, atau proses build. `index.html` ada di folder ini dan semua path relatif.

## Menjalankan
- **GitHub Pages / Netlify:** unggah isi folder ini. Lihat `DEPLOYMENT-GUIDE.md` di paket ZIP.
- **Komputer sendiri:** `python3 -m http.server` lalu buka `http://localhost:8000`.

## Isi
| Lokasi | Isi |
|---|---|
| `index.html`, `css/`, `js/`, `fonts/` | Aplikasi |
| `data/olahraga.json`, `data/sarana.json` | Data lapangan dan sarana |
| `data/poster/`, `data/suara/` | Gambar infografis dan rekaman suara per cabang |
| `assets/` | Ikon dan gambar |
| `manifest.webmanifest`, `sw.js` | Pemasangan sebagai aplikasi dan mode offline |
| `_headers` | Aturan cache untuk Netlify (diabaikan GitHub Pages) |
| `PANDUAN.html` | Panduan pengguna |

## Data pengguna
Tersimpan di peramban tiap perangkat (localStorage `lapangpedia.*`, IndexedDB `lapangpedia`). Nama lama ini sengaja dipertahankan agar data tidak hilang. Cadangkan lewat **Pengaturan → Unduh cadangan**.

## Dipakai dalam portal
Tautkan alamat aplikasi ini dari portal. Bila portal berada di domain yang sama, kode portal tidak boleh memakai `localStorage.clear()`, menghapus semua cache, atau mencabut semua service worker.

## Mengubah berkas
Setelah mengubah berkas apa pun, ubah nilai `VERSI` di `sw.js`.

## Pustaka dan lisensi
Three.js (MIT), jsPDF dan jsPDF-AutoTable (MIT), huruf Kanit dan Mulish (OFL), bentuk karakter turunan MakeHuman (CC0). Suara dibuat dengan Piper model `id_ID-news_tts-medium`; **lisensi model suara belum dapat dipastikan**.
