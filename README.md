# Sport Event

Sport Event adalah aplikasi web untuk menampilkan dan menjelajahi informasi berbagai kegiatan olahraga. Aplikasi ini menyediakan katalog event dengan informasi jadwal, lokasi, kategori olahraga, jarak (untuk event lari), biaya pendaftaran, tenggat pendaftaran, dan detail masing-masing event.

Proyek ini dikembangkan menggunakan React dan TypeScript dengan Vite sebagai development dan build tool.

## Fitur

- **Beranda:** menampilkan informasi dan sorotan event olahraga.
- **Daftar event:** melihat kumpulan event olahraga yang tersedia.
- **Detail event:** melihat informasi lengkap event, termasuk tanggal, lokasi, biaya, dan batas pendaftaran.
- **Kategori olahraga:** menelusuri event berdasarkan cabang olahraga seperti running, cycling, football, badminton, dan volleyball.
- **Pencarian dan filter:** membantu menemukan event berdasarkan kata kunci maupun kriteria yang tersedia.
- **Informasi status event:** menampilkan status event pada daftar dan detail.
- **Navigasi responsif:** berpindah antarhalaman melalui navigasi aplikasi.

## Teknologi

| Teknologi          | Penggunaan                        |
| ------------------ | --------------------------------- |
| React 19           | Library antarmuka pengguna        |
| TypeScript         | Pengembangan dengan tipe data     |
| Vite               | Development server dan build tool |
| Tailwind CSS 4     | Styling antarmuka                 |
| DaisyUI            | Komponen berbasis Tailwind CSS    |
| React Router DOM 7 | Routing aplikasi                  |
| TanStack Query     | Pengelolaan dan caching data      |
| Zustand            | State management                  |
| Axios              | HTTP client                       |
| React Hook Form    | Pengelolaan form                  |
| Zod                | Validasi data                     |
| date-fns           | Pengolahan tanggal                |
| Lucide React       | Ikon antarmuka                    |

## Struktur Proyek

```text
src/
├── assets/       # Aset gambar dan poster event
├── components/   # Komponen UI yang dapat digunakan kembali
├── datas/        # Data event olahraga
├── hooks/        # Custom React hooks
├── layouts/      # Layout halaman, navbar, dan footer
├── models/       # Definisi tipe dan model data
├── pages/        # Komponen halaman berdasarkan route
├── routes/       # Konfigurasi routing
├── stores/       # State management
├── utils/        # Fungsi utilitas
└── views/        # Susunan section pada setiap halaman
```

## Halaman

| Route        | Deskripsi                   |
| ------------ | --------------------------- |
| `/`          | Beranda                     |
| `/event`     | Daftar event olahraga       |
| `/event/:id` | Detail event berdasarkan ID |

## Kategori Event

Aplikasi saat ini menampilkan contoh data event dari beberapa cabang olahraga:

- Running
- Cycling
- Football
- Badminton
- Volleyball

Data event yang tersedia pada repository merupakan data contoh yang didefinisikan secara lokal.

## Lisensi

Repository ini dikembangkan sebagai proyek personal/portofolio. Penggunaan, penyalinan, atau distribusi kode mengikuti ketentuan pemilik repository.

## Disclaimer

Proyek ini masih dalam tahap pengembangan. Informasi dan fitur yang tersedia pada README ini maupun di dalam aplikasi mengikuti kondisi dan implementasi saat ini. Konten, informasi, serta dokumentasi akan diperbarui secara berkala seiring dengan adanya perubahan, pembaruan fitur, atau pengembangan lebih lanjut.
