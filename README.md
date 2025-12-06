
# 🪐 The Cosmic Union - Wedding Invitation Website

Selamat datang di template undangan pernikahan bertema **Retro-Futuristic Cosmic**. Website ini dibangun menggunakan React, TypeScript, Tailwind CSS, dan Framer Motion.

Dokumen ini akan memandu Anda untuk mengubah konten (nama mempelai, foto, musik, dll), menjalankannya di komputer Anda, dan menguploadnya ke internet.

---

## 🛠 Cara Customisasi Website

Kabar baik! Anda tidak perlu menjadi ahli coding untuk mengubah isi website ini. Hampir semua data disimpan di satu file.

### 1. Buka File `constants.ts`
File ini adalah pusat kontrol website Anda. Di dalamnya terdapat beberapa bagian:

- **CONFIG**: Pengaturan dasar seperti judul website dan nama tamu default.
- **ASSETS**: Tempat mengganti link **Musik**, **Foto Background**, **Foto Mempelai**, dan **Foto Galeri**.
- **COUPLE_DATA**: Tempat mengubah **Nama Mempelai**, **Nama Orang Tua**, **Akun Instagram**, **Lokasi Acara**, **Tanggal**, dan **Nomor Rekening**.
- **UI_TEXT**: Tempat mengubah kata-kata yang tampil di layar (seperti "Save The Date", ucapan selamat datang, dll).

### Contoh Mengganti Nama Mempelai:
Cari bagian `COUPLE_DATA` di `constants.ts`:

```typescript
export const COUPLE_DATA = {
  groomName: "Budi", // Ubah "Rizky" menjadi "Budi"
  groomFull: "Budi Santoso",
  // ...
  brideName: "Siti", // Ubah "Putri" menjadi "Siti"
  brideFull: "Siti Aminah",
  // ...
};
```

### Contoh Mengganti Musik:
Cari bagian `ASSETS` di `constants.ts`:

```typescript
export const ASSETS = {
  music: 'LINK_LAGU_ANDA.mp3', // Ganti dengan link MP3 langsung
  // ...
}
```

---

## 💻 Cara Membuka & Menjalankan di VS Code

Jika Anda ingin mengedit kode di komputer Anda sendiri:

1.  **Install Node.js**: Pastikan Anda sudah menginstall [Node.js](https://nodejs.org/) di komputer Anda.
2.  **Download Folder Project**: Download folder project ini dan buka menggunakan **VS Code**.
3.  **Buka Terminal**: Di VS Code, tekan `Ctrl + J` (Windows) atau `Cmd + J` (Mac) untuk membuka terminal.
4.  **Install Dependencies**: Ketik perintah berikut lalu tekan Enter:
    ```bash
    npm install
    ```
5.  **Jalankan Website**: Ketik perintah berikut:
    ```bash
    npm start
    ```
    Website akan otomatis terbuka di browser Anda (biasanya di `http://localhost:3000`).

---

## 🚀 Cara Upload ke Netlify (Gratis)

Netlify adalah cara termudah untuk membuat undangan Anda online.

### Langkah 1: Build Project
Sebelum diupload, kita harus mengubah kode menjadi file siap tayang.
1.  Di terminal VS Code, ketik:
    ```bash
    npm run build
    ```
2.  Tunggu sebentar. Setelah selesai, akan muncul folder baru bernama **`build`** atau **`dist`** di daftar file Anda.

### Langkah 2: Upload ke Netlify
1.  Buka [Netlify Drop](https://app.netlify.com/drop).
2.  Pastikan Anda sudah login / daftar.
3.  Buka file explorer di komputer Anda, cari folder **`build`** yang baru saja dibuat.
4.  **Tarik (Drag & Drop)** folder `build` tersebut ke area yang disediakan di website Netlify.
5.  Tunggu proses upload selesai.
6.  Website Anda sudah online! Anda akan mendapatkan link (contoh: `random-name-123.netlify.app`).

### Langkah 3: Mengganti Nama Domain (Opsional)
1.  Di dashboard Netlify, klik "Site settings".
2.  Klik "Change site name".
3.  Ubah menjadi nama yang Anda inginkan (contoh: `pernikahan-budi-siti`).
4.  Link baru Anda menjadi: `https://pernikahan-budi-siti.netlify.app`.

---

## 🔗 Fitur Undangan Spesial (Nama Tamu)

Anda bisa mengirimkan link spesifik untuk tamu tertentu agar nama mereka muncul di halaman depan.

Format link:
`https://link-website-anda.com/?to=Nama_Tamu`

Contoh:
- `https://pernikahan-budi-siti.netlify.app/?to=Jokowi` (Akan muncul: **Special Invitation For: Jokowi**)
- `https://pernikahan-budi-siti.netlify.app/?to=Bapak_Budi_Dan_Ibu` (Gunakan garis bawah `_` untuk spasi)

Selamat mencoba dan semoga pernikahannya lancar! 🚀🪐
