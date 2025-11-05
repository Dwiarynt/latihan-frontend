# latihan-frontend

Sebuah aplikasi front-end sederhana yang dibuat dengan Create React App untuk latihan.

## Ringkasan

Project ini berisi aplikasi React (folder `src/`) dengan dependensi yang tercantum di `package.json`.

Inti skrip yang tersedia (lihat juga `package.json`):

- `npm install` — menginstal dependensi proyek.
- `npm start` — menjalankan development server (React Scripts).
- `npm run build` — membangun aplikasi untuk produksi ke folder `build`.
- `npm test` — menjalankan test runner.

## Cara menjalankan (Quick start)

1. Pastikan Node.js (LTS) dan npm terpasang.
2. Di direktori proyek, jalankan:

```powershell
npm install
npm start
```

Buka http://localhost:3000 di browser ketika server berjalan.

Catatan untuk pengguna Windows/PowerShell:

- Jika muncul error saat menjalankan `npm start` di PowerShell seperti:

	"File C:\\Program Files\\nodejs\\npm.ps1 cannot be loaded because running scripts is disabled on this system",

	jalankan perintah ini di PowerShell untuk mengizinkan eksekusi skrip untuk pengguna saat ini:

	```powershell
	Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
	```

	Alternatif yang lebih cepat: buka terminal `cmd.exe` dan jalankan `npm start` dari sana.

## Troubleshooting: "Invalid options object... allowedHosts[0] should be a non-empty string"

Jika saat menjalankan `npm start` Anda melihat pesan:

```
Invalid options object. Dev Server has been initialized using an options object that does not match the API schema.
 - options.allowedHosts[0] should be a non-empty string.
```

Kemungkinan penyebab dan solusi cepat:

1. Nilai kosong di konfigurasi dev-server
- Periksa apakah ada file konfigurasi yang mengatur `allowedHosts` ke array yang berisi string kosong. Cari di repo dengan:

```powershell
# cari kata 'allowedHosts' di proyek
Select-String -Path . -Pattern "allowedHosts" -SimpleMatch -Recurse
```

- Jika ada file custom (mis. `webpackDevServer.config.js` atau konfigurasi dari `react-app-rewired` / `craco`) yang menetapkan `allowedHosts: ['']`, ubah menjadi `['localhost']` atau hapus entri yang kosong.

2. Variabel lingkungan kosong yang dipetakan ke allowedHosts
- Bisa jadi skrip atau tool membaca variabel lingkungan yang kosong dan mengisinya. Pastikan tidak ada `ALLOWED_HOSTS`/`HOSTS` yang berisi string kosong.

3. Workaround cepat: set `HOST` di `.env`
- Di root proyek buat file `.env` dengan satu baris berikut untuk memastikan dev server bind ke host yang valid:

```
HOST=localhost
```

Setelah itu jalankan kembali `npm start`.

4. Jika Anda menggunakan paket pihak ketiga yang memodifikasi konfigurasi Webpack (mis. `craco`, `react-app-rewired`) pastikan konfigurasi tersebut tidak menyuntikkan nilai kosong ke `allowedHosts`.

Jika langkah-langkah di atas tidak menyelesaikan masalah, jalankan `npm start` lalu salin dan kirim output lengkap error ke README atau ke issue tracker agar dapat dianalisis lebih lanjut.

## Struktur singkat proyek

- `public/` — aset statis dan `index.html`.
- `src/` — kode sumber React (komponen, halaman, API helper).
- `package.json` — skrip dan daftar dependensi.

## Kontak / Catatan

Jika Anda memerlukan bantuan lebih lanjut, kirim pesan berisi output error lengkap `npm start` dan file konfigurasi terkait (mis. `webpackDevServer.config.js`, pengaturan `craco`/`react-app-rewired` jika ada).

---

File ini dibuat/diubah agar dokumentasi sesuai dengan proyek latihan ini dan menambahkan langkah troubleshooting yang relevan.
