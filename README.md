# My Portofolio

Website portofolio pribadi berbasis Next.js dengan landing page publik dan admin CMS untuk mengelola seluruh konten website tanpa mengubah komponen secara manual.

## Ringkasan

Project ini dibuat untuk menampilkan profil, skill, project, experience, contact, dan footer secara dinamis dari MongoDB. Semua konten publik diambil dari data CMS admin, sehingga landing page menjadi output akhir dari data yang diatur lewat panel admin.

## Fitur Utama

- Landing page modern dengan section:
	- Hero
	- About
	- Company logos
	- Skills
	- Projects
	- Experience
	- Contact
	- Footer
- Admin panel untuk mengelola konten tiap section
- Login admin dengan NextAuth credentials
- Middleware proteksi route `/admin`
- Upload gambar untuk About/profile dan logo company
- Kompres gambar otomatis menggunakan `sharp`
- Responsive layout untuk desktop dan mobile
- State UI tertentu dirapikan dengan Zustand

## Tech Stack

- Next.js 16
- React 19
- NextAuth
- MongoDB + Mongoose
- Tailwind CSS 3.4
- Zustand
- Sharp
- Swiper
- AOS

## Struktur Halaman

### Public

- `/` : landing page utama

### Admin

- `/admin`
- `/admin/login`
- `/admin/hero`
- `/admin/about`
- `/admin/skills`
- `/admin/projects`
- `/admin/experience`
- `/admin/contact`
- `/admin/footer`

## Environment Variables

Buat file `.env.local` dengan isi seperti berikut:

```env
MONGODB_URI=mongodb://localhost:27017/my-portfolio
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

Keterangan:

- `MONGODB_URI` : koneksi database MongoDB
- `NEXTAUTH_SECRET` : secret untuk session/auth
- `NEXTAUTH_URL` : base URL aplikasi
- `ADMIN_USERNAME` : username login admin
- `ADMIN_PASSWORD` : password login admin

## Menjalankan Project

Install dependency:

```bash
npm install
```

Jalankan mode development:

```bash
npm run dev
```

App akan tersedia di:

```bash
http://localhost:3000
```

## Build Production

Build project:

```bash
npm run build
```

Jalankan hasil build:

```bash
npm run start
```

Kalau deploy ke VPS atau server sendiri, urutannya biasanya:

```bash
npm install
npm run build
npm run start
```

## Alur Konten

- Admin login ke `/admin/login`
- Konten diubah melalui editor admin
- Data disimpan ke MongoDB
- Landing page membaca data terbaru dari database

## Upload Gambar

Saat ini upload gambar digunakan pada section About:

- Foto profil
- Logo perusahaan / organisasi

File upload disimpan ke folder `public/uploads/about` dan dikompres ke format WebP menggunakan `sharp`.

## Catatan Penting

- File `.env.local` tidak boleh di-commit
- Folder `public/uploads/` sebaiknya tidak di-commit karena merupakan file runtime
- Jika menjalankan `npm run start`, perubahan kode baru akan terlihat setelah `npm run build` dijalankan ulang
- Jika menjalankan `npm run dev`, perubahan akan terlihat langsung tanpa build manual

## Status Project

Project ini sudah siap digunakan sebagai:

- personal portfolio website
- simple content-managed portfolio CMS
- base project untuk deploy ke Vercel atau VPS
