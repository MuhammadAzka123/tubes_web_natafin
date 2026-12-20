# NataFin

## Deskripsi

NataFin adalah aplikasi web pengelolaan keuangan pribadi yang dirancang untuk membantu pengguna mencatat pemasukan dan pengeluaran, memantau tabungan, serta melihat ringkasan kondisi keuangan.

Proyek ini dikembangkan secara bertahap sebagai bagian dari tugas mata kuliah Pemrograman Web. Pengembangan dimulai menggunakan HTML, CSS, JavaScript, dan jQuery, kemudian dilanjutkan menggunakan React untuk menerapkan konsep component-based development dan konsumsi Mock API. Pada Minggu 9, aplikasi dilengkapi dengan backend menggunakan NestJS. Selanjutnya, pada Minggu 10, backend diintegrasikan dengan PostgreSQL menggunakan Prisma ORM agar data transaksi tersimpan secara permanen. Pada Minggu 11, ditambahkan autentikasi JWT dan keamanan dasar pada aplikasi. Pada Minggu 12, diterapkan unit testing dan optimisasi performa pada frontend NataFin. Pada Minggu 13, ditambahkan fitur integrasi kecerdasan buatan (AI) menggunakan Groq API untuk mengubah deskripsi transaksi dalam bahasa alami menjadi draft transaksi terstruktur. Pada Minggu 14, aplikasi berhasil di-deploy ke lingkungan production menggunakan Vercel, Render, dan Neon sehingga frontend, backend, dan database dapat terhubung dan digunakan melalui domain publik.

## Fitur Aplikasi

- **Dashboard:** Menampilkan ringkasan pemasukan, pengeluaran, sisa saldo, dan jumlah transaksi.
- **Manajemen Transaksi:** Menambahkan, mengedit, dan menghapus transaksi pemasukan maupun pengeluaran.
- **Konfirmasi Transaksi:** Menampilkan dialog konfirmasi sebelum menambahkan, mengubah, atau menghapus transaksi.
- **Ringkasan Keuangan:** Menampilkan total pemasukan, total pengeluaran, sisa saldo, dan jumlah transaksi.
- **Pencarian Transaksi:** Mencari transaksi berdasarkan keterangan, kategori, atau tanggal.
- **Filter Transaksi:** Menampilkan transaksi berdasarkan jenis pemasukan atau pengeluaran.
- **Pagination Transaksi:** Membatasi jumlah transaksi yang ditampilkan menjadi maksimal lima transaksi per halaman.
- **Detail Keuangan:** Menampilkan ringkasan transaksi dan informasi kategori pengeluaran pada pengembangan awal.
- **Target Tabungan:** Menampilkan informasi target tabungan pada pengembangan awal.
- **Validasi Form:** Memeriksa kelengkapan data sebelum transaksi diproses.
- **Interaksi JavaScript dan jQuery:** Menangani event pengguna, mengolah data transaksi, serta menjalankan efek tampil dan sembunyi pada form.
- **Konsumsi Mock API:** Mengambil dan menampilkan data menggunakan Fetch API dan JSON Server.
- **Loading dan Error Handling:** Menampilkan indikator loading, status berhasil, dan pesan error.
- **Retry:** Mengulangi permintaan data melalui tombol Coba Lagi.
- **REST API:** Mengelola data transaksi melalui backend NestJS.
- **Validasi Backend:** Memvalidasi data menggunakan class-validator dan ValidationPipe.
- **Integrasi Frontend dan Backend:** Menghubungkan React dengan NestJS untuk operasi CRUD.
- **Database PostgreSQL:** Menyimpan data transaksi secara permanen menggunakan Prisma ORM.
- **Registrasi dan Login:** Menggunakan bcrypt untuk hashing password dan JWT untuk autentikasi pengguna.
- **Proteksi Endpoint:** Melindungi endpoint transaksi menggunakan JWT Guard.
- **Keamanan Dasar:** Menggunakan Helmet, validasi DTO, dan Prisma ORM untuk membantu menjaga keamanan aplikasi.
- **Logout:** Menghapus access token dari penyimpanan browser dan mengakhiri sesi login pada frontend.
- **Unit Testing:** Menguji fungsi JavaScript menggunakan Vitest.
- **Optimisasi Performa:** Menerapkan useMemo, pagination, lazy loading, code splitting, dan optimisasi pemuatan Google Fonts.
- **Audit Performa:** Mengukur performa aplikasi menggunakan Chrome DevTools Lighthouse.
- **Catat Transaksi dengan AI:** Mengubah deskripsi transaksi dalam bahasa alami menjadi draft transaksi terstruktur.
- **Integrasi Groq API:** Menghubungkan frontend React dengan layanan AI melalui backend NestJS.
- **Validasi Input AI:** Memvalidasi teks transaksi menggunakan DTO sebelum dikirim ke layanan AI.
- **Normalisasi Output AI:** Memeriksa struktur dan tipe data hasil AI sebelum dikirimkan ke frontend.
- **Human-In-The-Loop:** Memungkinkan pengguna memeriksa dan memperbaiki draft AI sebelum menyimpan transaksi.
- **Proteksi Endpoint AI:** Menggunakan JWT Guard untuk membatasi akses endpoint AI.
- **Rate Limiting AI:** Membatasi permintaan AI maksimal lima kali dalam 60 detik per alamat IP.
- **Penanganan Error AI:** Menangani kegagalan layanan AI atau API Key yang tidak valid tanpa menghentikan backend.
- **Deployment Full-Stack:** Menjalankan frontend React melalui Vercel dan backend NestJS melalui Render pada lingkungan production.
- **Managed PostgreSQL:** Menggunakan Neon sebagai layanan database PostgreSQL untuk menyimpan data transaksi dan pengguna.
- **Environment Variable:** Mengelola konfigurasi API URL, koneksi database, JWT secret, dan API key Groq melalui environment variable.
- **Konfigurasi CORS:** Mengatur komunikasi lintas origin antara frontend dan backend pada domain production.

## Teknologi yang Digunakan

### Pengembangan Awal (Minggu 2–5)

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- jQuery 3.7.1
- Local Storage

### Pengembangan React (Minggu 6–7)

- React
- Vite
- JavaScript
- Fetch API
- JSON Server
- Material UI (MUI)
- CSS

### Pengembangan Backend (Minggu 9)

- Node.js
- NestJS
- TypeScript
- REST API
- class-validator
- class-transformer
- Dependency Injection

### Integrasi Database (Minggu 10)

- PostgreSQL 18
- Prisma ORM
- Prisma Client
- PostgreSQL Driver Adapter
- MUI Dialog

### Autentikasi dan Keamanan (Minggu 11)

- JSON Web Token (JWT)
- bcrypt
- Passport
- Passport JWT
- Helmet
- class-validator
- React localStorage

### Testing dan Optimisasi Performa (Minggu 12)

- Vitest
- React useMemo
- React.lazy
- React Suspense
- Code Splitting
- Pagination
- Google Fonts Preconnect
- Chrome DevTools Lighthouse

### Integrasi AI Berbasis API (Minggu 13)

- Groq API
- Large Language Model (LLM)
- NestJS
- React
- TypeScript
- JWT Authentication
- DTO Validation
- @nestjs/throttler
- Human-In-The-Loop
- JSON Structured Output

### Deployment Full-Stack (Minggu 14)

- Vercel
- Render
- Neon PostgreSQL
- Environment Variables
- CORS Configuration
- Prisma Migrate Deploy
- Production Build

## Struktur Folder

```text
tubes_web_natafin/
├── assets/
│   ├── css/
│   │   └── style.css
│   └── img/
│       └── logo_natafin.png
│
├── docs/
│   └── screenshots/
│       ├── minggu-2/
│       ├── minggu-3/
│       ├── minggu-4/
│       ├── minggu-5/
│       ├── minggu-6/
│       ├── minggu-7/
│       ├── minggu-9/
│       ├── minggu-10/
│       ├── minggu-11/
│       ├── minggu-12/
│       ├── minggu-13/
│       └── minggu-14/
│
├── pages/
│   ├── akun/
│   ├── keuangan/
│   └── transaksi/
│
├── natafin-react/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── AITransactionComposer.jsx
│   │   ├── utils/
│   │   │   ├── formatTransaksi.js
│   │   │   ├── formatTransaksi.test.js
│   │   │   ├── hitungRingkasan.js
│   │   │   ├── hitungRingkasan.test.js
│   │   │   ├── formatTanggal.js
│   │   │   └── formatTanggal.test.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── db.json
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── natafin-backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── auth/
│   │   │   ├── dto/
│   │   │   ├── guards/
│   │   │   ├── strategies/
│   │   │   ├── auth.constants.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.module.ts
│   │   │   └── auth.service.ts
│   │   ├── generated/
│   │   │   └── prisma/
│   │   ├── prisma/
│   │   │   ├── prisma.module.ts
│   │   │   └── prisma.service.ts
│   │   ├── transactions/
│   │   │   ├── dto/
│   │   │   ├── entities/
│   │   │   ├── transactions.controller.ts
│   │   │   ├── transactions.module.ts
│   │   │   └── transactions.service.ts
│   │   ├── ai/
│   │   │   ├── dto/
│   │   │   │   └── parse-transaction.dto.ts
│   │   │   ├── interfaces/
│   │   │   │   └── parsed-transaction.interface.ts
│   │   │   ├── ai.controller.ts
│   │   │   ├── ai.module.ts
│   │   │   └── ai.service.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/
│   ├── prisma7.config.ts
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
├── index.html
├── script.js
└── README.md
```

Folder `src/generated/prisma/` merupakan hasil generate Prisma Client. Folder tersebut dapat dibuat kembali menggunakan perintah Prisma Generate dan tidak perlu disimpan di GitHub.

File `.env` berisi konfigurasi koneksi database, JWT Secret, dan Groq API Key sehingga tidak disertakan dalam repository.

## Implementasi JavaScript dan jQuery (Minggu 5)

Pada Minggu 5, JavaScript digunakan untuk mengolah data transaksi, menghitung ringkasan keuangan, serta menampilkan data secara dinamis pada halaman web.

JavaScript juga digunakan untuk menangani penambahan, pengeditan, penghapusan, pencarian, dan filter transaksi. Sementara itu, jQuery digunakan untuk menangani event pengguna, menjalankan efek tampil dan sembunyi pada form, serta menampilkan pesan validasi.

Data transaksi disimpan menggunakan Local Storage agar tetap tersedia ketika halaman dibuka kembali pada browser yang sama.

## Implementasi React (Minggu 6)

Pada Minggu 6, aplikasi mulai dikembangkan menggunakan React dan Vite. Tampilan aplikasi dibagi menjadi beberapa komponen agar kode lebih terstruktur dan mudah dikelola.

React useState digunakan untuk mengelola data transaksi dan interaksi pengguna, termasuk penambahan serta penghapusan transaksi.

## Implementasi AJAX dan Konsumsi Mock API (Minggu 7)

Pada Minggu 7, ditambahkan fitur pengambilan data transaksi menggunakan Fetch API dan JSON Server sebagai Mock API.

Data transaksi disimpan dalam file `db.json` dan diakses melalui endpoint:

`http://localhost:3001/transactions`

Pengambilan data menggunakan `fetch()` dengan pengelolaan state React melalui `useState` dan `useEffect`.

Fitur ini menerapkan beberapa kondisi:

- **Loading:** Menampilkan indikator ketika data sedang dimuat.
- **Success:** Menampilkan daftar transaksi ketika data berhasil diperoleh.
- **Error:** Menampilkan pesan ketika pengambilan data gagal.
- **Retry:** Menyediakan tombol Coba Lagi untuk mengulangi permintaan data.

Material UI (MUI) digunakan untuk membangun komponen antarmuka seperti kartu transaksi, indikator loading, pesan error, tombol, dan label kategori transaksi.

## Implementasi Backend NestJS dan Struktur MVC (Minggu 9)

Pada Minggu 9, NataFin dikembangkan dengan menambahkan fondasi backend menggunakan NestJS dan TypeScript. Backend dibuat menggunakan resource Transactions untuk mengelola data transaksi melalui REST API.

### Struktur Backend

Backend menggunakan resource Transactions yang terdiri dari:

- **Entity:** Mendefinisikan struktur data transaksi.
- **DTO:** Mengatur bentuk data dan validasi input.
- **Controller:** Menangani request HTTP.
- **Service:** Mengelola logika bisnis dan operasi CRUD.
- **Module:** Menghubungkan Controller dan Service.

### Fitur Backend

- **GET:** Mengambil seluruh transaksi dan transaksi berdasarkan ID.
- **POST:** Menambahkan transaksi baru.
- **PATCH:** Mengubah data transaksi.
- **DELETE:** Menghapus transaksi.
- **Validasi Data:** Menggunakan class-validator dan ValidationPipe.
- **Penanganan Error:** Menggunakan NotFoundException dan ConflictException.
- **Dependency Injection:** Menghubungkan Controller dengan Service.

Pada tahap ini, data transaksi masih disimpan menggunakan array di dalam Service.

### Integrasi Frontend dan Backend

Frontend React diintegrasikan dengan backend NestJS melalui Fetch API. Integrasi mencakup proses menampilkan, menambahkan, mengubah, dan menghapus transaksi melalui dashboard NataFin.

Backend menyediakan endpoint utama:

`http://localhost:3000/transactions`

### Pengujian REST API

Pengujian endpoint dilakukan menggunakan REST Client pada Visual Studio Code melalui file `transactions.http`.

Pengujian mencakup:

- Pengambilan seluruh data transaksi.
- Penambahan transaksi.
- Pengambilan transaksi berdasarkan ID.
- Perubahan data transaksi.
- Penghapusan transaksi.
- Pengujian transaksi duplikat.
- Pengujian validasi input.

## Implementasi PostgreSQL dan Prisma ORM (Minggu 10)

Pada Minggu 10, backend NataFin dikembangkan lebih lanjut dengan mengintegrasikan REST API NestJS ke database PostgreSQL menggunakan Prisma ORM.

Implementasi ini menggantikan penyimpanan data sementara berbasis array pada Minggu 9 menjadi penyimpanan database permanen.

### Database PostgreSQL

Database lokal dibuat menggunakan PostgreSQL dengan nama:

`natafin_db`

Database tersebut digunakan untuk menyimpan data transaksi NataFin.

### Prisma Schema

Model utama yang digunakan adalah `Transaction`, dengan struktur field sebagai berikut:

| Field | Tipe Data | Keterangan |
|---|---|---|
| `id` | String (UUID) | ID unik transaksi |
| `description` | String | Keterangan transaksi |
| `amount` | Float | Nominal transaksi |
| `category` | String | Jenis transaksi (`income` atau `expense`) |
| `category_name` | String | Nama kategori transaksi |
| `transaction_date` | DateTime | Tanggal transaksi |

Schema dibuat dalam file `prisma/schema.prisma`.

### Prisma Service

PrismaService dibuat sebagai provider NestJS untuk menghubungkan aplikasi dengan PostgreSQL.

Implementasi terdiri dari:

- **PrismaService:** Menginisialisasi Prisma Client dan koneksi PostgreSQL.
- **PrismaModule:** Menyediakan dan mengekspor PrismaService agar dapat digunakan oleh module lain.
- **Prisma Client:** Menjalankan query database melalui service transaksi.
- **Prisma Migrate:** Mengelola perubahan struktur database melalui migrasi.

### Implementasi CRUD dengan Prisma

Seluruh operasi CRUD pada TransactionsService telah menggunakan Prisma Client:

- **Create:** Menambahkan transaksi ke PostgreSQL menggunakan `prisma.transaction.create()`.
- **Read:** Mengambil data menggunakan `findMany()` dan `findUnique()`.
- **Update:** Memperbarui transaksi menggunakan `update()`.
- **Delete:** Menghapus transaksi menggunakan `delete()`.

Controller dan endpoint REST API dari Minggu 9 tetap dipertahankan tanpa mengubah struktur endpoint.

### Validasi dan Penanganan Error

Validasi input tetap menggunakan DTO, class-validator, dan ValidationPipe.

Penanganan error yang diterapkan:

- **HTTP 400 Bad Request:** Menangani data transaksi yang tidak sesuai aturan validasi.
- **HTTP 404 Not Found:** Menangani transaksi yang tidak ditemukan.
- **HTTP 409 Conflict:** Menangani transaksi dengan data duplikat.

### Persistensi Data

Data transaksi disimpan secara permanen di PostgreSQL. Pengujian dilakukan dengan menghentikan dan menjalankan kembali server NestJS.

Data transaksi tetap tersedia setelah server dijalankan kembali karena penyimpanan sudah menggunakan database PostgreSQL.

### Integrasi React dengan PostgreSQL

Frontend React tetap menggunakan Fetch API untuk mengakses REST API NestJS.

Dengan integrasi ini, pengguna dapat menambahkan, melihat, mengubah, dan menghapus transaksi melalui antarmuka NataFin, sedangkan data transaksi dikelola dan disimpan melalui PostgreSQL.

### Penyempurnaan Antarmuka

Pada pengembangan antarmuka, dilakukan beberapa penyempurnaan:

- Mengatur ulang urutan kartu ringkasan keuangan.
- Menonjolkan kartu Sisa Saldo menggunakan warna navy.
- Menambahkan dialog konfirmasi sebelum menambah, mengubah, dan menghapus transaksi.
- Menyeragamkan tampilan tombol Edit dan Hapus.
- Menambahkan gaya hover dan focus untuk mendukung navigasi keyboard.
- Mempertahankan tampilan responsif pada desktop dan mobile.

### Hasil Pengujian

| Pengujian | Hasil |
|---|---|
| GET seluruh transaksi | HTTP 200 |
| GET transaksi berdasarkan ID | HTTP 200 |
| POST tambah transaksi | HTTP 201 |
| PATCH ubah transaksi | HTTP 200 |
| DELETE hapus transaksi | HTTP 200 |
| Validasi data tidak valid | HTTP 400 |
| Transaksi duplikat | HTTP 409 |
| Transaksi tidak ditemukan | HTTP 404 |
| Persistensi setelah restart | Berhasil |
| Integrasi CRUD melalui React | Berhasil |

## Implementasi JWT Authentication dan Keamanan Dasar (Minggu 11)

Pada Minggu 11, NataFin dikembangkan dengan menambahkan sistem autentikasi dan keamanan dasar menggunakan NestJS dan React.

### Autentikasi Pengguna

Fitur autentikasi yang diterapkan meliputi:

- **Register:** Mendaftarkan akun dengan password yang di-hash menggunakan bcrypt sebelum disimpan ke PostgreSQL.
- **Login:** Memverifikasi email dan password menggunakan bcrypt serta menerbitkan access token JWT.
- **JWT Strategy:** Memvalidasi token yang diterima melalui header Authorization.
- **JWT Guard:** Melindungi endpoint transaksi agar hanya dapat diakses menggunakan token yang valid.
- **Logout:** Menghapus access token dari localStorage pada frontend.

### Keamanan Dasar

Beberapa mekanisme keamanan yang diterapkan:

- **Bcrypt:** Mengamankan password sebelum disimpan ke database.
- **JWT:** Menggunakan token untuk autentikasi dan akses endpoint privat.
- **Helmet:** Menambahkan security headers pada respons HTTP.
- **Prisma ORM:** Menggunakan parameterized queries untuk membantu memitigasi SQL Injection.
- **ValidationPipe dan DTO:** Memvalidasi input pengguna serta menolak properti yang tidak diizinkan.
- **React JSX:** Melakukan escaping terhadap teks yang ditampilkan melalui JSX untuk membantu mengurangi risiko XSS.

### Integrasi Frontend dan Backend

Frontend React menyediakan halaman Login dan Register yang terhubung dengan endpoint autentikasi NestJS.

Setelah login berhasil, access token disimpan pada localStorage dan dikirim melalui header:

`Authorization: Bearer <token>`

Header tersebut digunakan ketika frontend mengakses endpoint transaksi yang dilindungi JWT Guard.

### Hasil Pengujian

| Pengujian | Hasil |
|---|---|
| Register | HTTP 201 |
| Login | HTTP 200 |
| Akses endpoint tanpa token | HTTP 401 |
| Akses endpoint menggunakan JWT | HTTP 200 |
| Create transaksi dengan JWT | HTTP 201 |
| Update transaksi dengan JWT | HTTP 200 |
| Delete transaksi dengan JWT | HTTP 200 |
| Password hashing bcrypt | Berhasil |
| Helmet Security Header | Aktif |
| React Build dan Lint | Berhasil |
| Backend Build dan Lint | Berhasil |

### Dokumentasi Screenshot

Dokumentasi pengerjaan Minggu 11 disimpan pada folder:

`docs/screenshots/minggu-11/`

Screenshot meliputi proses Register dan Login, pengujian JWT, akses tanpa token, password hash, security header, serta pengujian CRUD dengan JWT.

## Implementasi Testing dan Optimisasi Performa (Minggu 12)

Pada Minggu 12, NataFin dikembangkan lebih lanjut dengan menerapkan unit testing dan optimisasi performa pada frontend React. Pengujian dilakukan menggunakan Vitest, sedangkan optimisasi dilakukan untuk meningkatkan efisiensi pemrosesan data dan pemuatan komponen aplikasi.

### Unit Testing dengan Vitest

Vitest digunakan untuk menguji tiga fungsi JavaScript murni yang memiliki logika penting pada aplikasi NataFin.

Pengujian mengikuti pola Arrange-Act-Assert (AAA), yaitu menyiapkan data pengujian, menjalankan fungsi yang diuji, dan memeriksa hasilnya.

Tiga fungsi yang diuji adalah:

| Fungsi | Deskripsi | Jumlah Test |
|---|---|---|
| `formatTransaksi()` | Mengubah struktur data transaksi API menjadi format yang digunakan frontend. | 3 |
| `hitungRingkasan()` | Menghitung total pemasukan, pengeluaran, saldo, dan jumlah transaksi. | 3 |
| `formatTanggal()` | Mengubah tanggal menjadi format tampilan Indonesia serta menangani input tanggal tidak valid. | 3 |
| **Total** | | **9** |

### Kontrak Fungsi

Kontrak fungsi yang diterapkan dalam pengujian:

- **formatTransaksi():** Menerima data transaksi berbentuk object dan mengubahnya menjadi struktur data frontend. Input berupa null, array, atau tipe data yang bukan object ditolak.
- **hitungRingkasan():** Menerima array transaksi dan menghasilkan perhitungan pemasukan, pengeluaran, saldo, serta jumlah transaksi. Input yang bukan array ditolak.
- **formatTanggal():** Menerima tanggal dengan format `YYYY-MM-DD` dan menghasilkan format tanggal Indonesia. Input bukan string, format yang salah, dan tanggal kalender tidak valid ditolak.

### Hasil Unit Testing

Pengujian dilakukan pada tiga file test menggunakan Vitest.

| File Pengujian | Skenario | Hasil |
|---|---|---|
| `formatTransaksi.test.js` | Pemasukan, pengeluaran, dan data tidak valid | 3/3 Lulus |
| `hitungRingkasan.test.js` | Perhitungan normal, transaksi kosong, dan input tidak valid | 3/3 Lulus |
| `formatTanggal.test.js` | Format tanggal, tanggal tidak valid, dan input bukan string | 3/3 Lulus |
| **Total** | **9 test case** | **9/9 Lulus** |

Seluruh unit test berhasil dijalankan menggunakan perintah:

`npm run test`

### Optimisasi Performa

Beberapa optimisasi diterapkan pada frontend NataFin untuk meningkatkan efisiensi aplikasi.

**1. Memoization dengan useMemo**

Hook `useMemo` diterapkan pada komponen `SummaryCards.jsx` untuk menyimpan hasil perhitungan ringkasan keuangan selama data transaksi tidak berubah.

Dengan demikian, perhitungan pemasukan, pengeluaran, saldo, dan jumlah transaksi tidak perlu dilakukan ulang ketika komponen dirender kembali dengan referensi data transaksi yang sama.

**2. Pagination Daftar Transaksi**

Pagination diterapkan pada komponen `TransactionList.jsx` untuk membatasi jumlah transaksi yang ditampilkan menjadi maksimal lima transaksi per halaman.

Fitur ini menggunakan state React untuk mengatur halaman aktif serta tombol Sebelumnya dan Selanjutnya untuk navigasi.

**3. Lazy Loading dan Code Splitting**

React `lazy()` dan `Suspense` digunakan untuk memisahkan pemuatan komponen `ConfirmDialog.jsx` dan `MockApiPanel.jsx`.

Komponen `MockApiPanel` hanya dimuat ketika pengguna memilih untuk menampilkan panel Contoh Transaksi.

Penerapan ini membantu memisahkan beberapa komponen menjadi chunk JavaScript terpisah sehingga tidak seluruh komponen harus dimuat sebagai bagian dari bundle utama.

**4. Optimisasi Pemuatan Google Fonts**

Pemanggilan Google Fonts dipindahkan dari CSS `@import` ke elemen `link` pada `index.html`.

Atribut `preconnect` ditambahkan untuk memulai koneksi lebih awal ke server Google Fonts.

Optimisasi ini dilakukan untuk membantu mempercepat proses koneksi dan pemuatan resource font.

### Hasil Pengujian Setelah Optimisasi

Setelah optimisasi diterapkan, dilakukan pengujian ulang untuk memastikan aplikasi tetap berjalan dengan baik.

| Pengujian | Hasil |
|---|---|
| Unit Testing | 9/9 test berhasil |
| ESLint | Berhasil tanpa error |
| Vite Production Build | Berhasil |
| Pagination | Berhasil |
| Dialog Konfirmasi Transaksi | Berhasil |
| Lazy Loading Komponen | Berhasil |
| Tampilan Desktop dan Mobile | Berhasil |

### Analisis Performa dengan Lighthouse

Audit performa dilakukan menggunakan Chrome DevTools Lighthouse pada halaman NataFin.

Pengukuran dilakukan pada Vite Development Server dengan alamat `http://localhost:5173`, menggunakan konfigurasi Desktop, Performance, dan Navigation yang sama untuk pengujian sebelum dan sesudah optimisasi.

#### Perbandingan Skor Performance

| Metrics | Sebelum Optimisasi | Sesudah Optimisasi |
|---|---:|---:|
| Performance Score | 56 | 71 |
| First Contentful Paint (FCP) | 4,4 s | 1,9 s |
| Largest Contentful Paint (LCP) | 8,3 s | 3,4 s |
| Total Blocking Time (TBT) | 0 ms | 0 ms |
| Cumulative Layout Shift (CLS) | 0,012 | 0,020 |
| Speed Index | 4,4 s | 1,9 s |

Skor Performance meningkat sebanyak 15 poin, dari 56 menjadi 71.

FCP, LCP, dan Speed Index mengalami penurunan waktu pemuatan. Sementara itu, TBT tetap 0 ms dan CLS mengalami sedikit peningkatan dari 0,012 menjadi 0,020 sehingga tetap perlu diperhatikan.

Hasil pengukuran dapat bervariasi bergantung pada kondisi perangkat, jaringan, dan lingkungan pengujian.

#### Rekomendasi Lighthouse

Berdasarkan hasil audit Lighthouse setelah optimisasi, beberapa rekomendasi yang masih ditampilkan antara lain:

- **Render-blocking requests:** Menunjukkan resource yang berpotensi menghambat proses rendering halaman.
- **Minify JavaScript:** Menunjukkan peluang pengurangan ukuran JavaScript.
- **Reduce unused JavaScript:** Menunjukkan adanya JavaScript yang tidak digunakan pada proses pemuatan halaman.
- **Avoid enormous network payloads:** Menunjukkan peluang pengurangan total ukuran resource yang dikirim melalui jaringan.

Temuan tersebut menjadi bahan evaluasi untuk pengembangan dan optimisasi performa selanjutnya.

### Dokumentasi Screenshot

Dokumentasi pengerjaan Minggu 12 disimpan pada folder:

`docs/screenshots/minggu-12/`

Screenshot meliputi:

- Pengujian unit test fungsi `formatTransaksi()`.
- Pengujian unit test fungsi `hitungRingkasan()`.
- Pengujian unit test fungsi `formatTanggal()`.
- Hasil seluruh unit test.
- Skor dan rekomendasi Lighthouse sebelum optimisasi.
- Tampilan pagination pada halaman pertama, kedua, dan ketiga.
- Hasil pengujian unit test setelah optimisasi.
- Hasil ESLint dan production build.
- Skor dan rekomendasi Lighthouse setelah optimisasi.
- Tampilan aplikasi NataFin pada desktop dan mobile.

## Implementasi Integrasi AI Berbasis API (Minggu 13)

Pada Minggu 13, NataFin dikembangkan dengan menambahkan fitur **Catat Transaksi dengan AI**. Fitur ini menggunakan Groq API untuk mengubah deskripsi transaksi dalam bahasa alami menjadi data transaksi terstruktur.

### Arsitektur Integrasi AI

Integrasi AI menggunakan backend NestJS sebagai perantara antara frontend React dan layanan Groq API. Backend berfungsi sebagai perantara agar API Key tidak ditempatkan secara langsung pada frontend.

Alur komunikasi aplikasi:

1. Pengguna memasukkan deskripsi transaksi pada frontend React.
2. Frontend mengirimkan teks transaksi ke backend melalui endpoint AI dengan autentikasi JWT.
3. Backend memvalidasi input menggunakan DTO.
4. Backend mengirimkan permintaan ke Groq API menggunakan API Key yang disimpan pada environment variable backend.
5. Hasil dari layanan AI diproses dan dinormalisasi oleh backend.
6. Backend mengirimkan hasil berupa data transaksi terstruktur ke frontend.
7. Pengguna memeriksa draft transaksi dan mengonfirmasi penyimpanan melalui form transaksi.

### Fitur Catat Transaksi dengan AI

Pengguna dapat memasukkan deskripsi transaksi menggunakan bahasa alami.

Contoh input:

`Tadi saya beli nasi goreng seharga 25 ribu hari ini`

Hasil pemrosesan AI disusun ke dalam struktur data transaksi yang terdiri dari:

- `description`: Keterangan transaksi.
- `amount`: Nominal transaksi.
- `category`: Jenis transaksi berupa `income` atau `expense`.
- `category_name`: Nama kategori transaksi.
- `transaction_date`: Tanggal transaksi.

Hasil tersebut ditampilkan sebagai draft transaksi dan tidak langsung disimpan ke database.

### Endpoint AI

Backend menyediakan endpoint:

`POST http://localhost:3000/ai/parse-transaction`

Endpoint digunakan untuk mengirimkan teks transaksi ke layanan AI dan menerima hasil pemrosesan dalam bentuk JSON.

Endpoint dilindungi menggunakan JWT Guard sehingga hanya pengguna dengan access token yang valid yang dapat mengaksesnya.

Contoh body request:

```json
{
  "text": "Tadi saya beli nasi goreng seharga 25 ribu hari ini"
}
```

Contoh header autentikasi:

`Authorization: Bearer <token>`

### Validasi dan Keamanan

Beberapa mekanisme validasi dan keamanan yang diterapkan:

- **JWT Guard:** Membatasi akses endpoint AI berdasarkan autentikasi pengguna.
- **DTO Validation:** Memastikan teks transaksi berupa string dengan panjang minimal 3 dan maksimal 500 karakter.
- **Output Normalization:** Memeriksa struktur, tipe data, dan nilai hasil AI sebelum dikirim ke frontend. Nilai yang tidak sesuai ditangani menggunakan nilai fallback.
- **Prompt Injection Handling:** Menambahkan pemeriksaan pola input tertentu untuk menangani percobaan prompt injection sederhana. Pemeriksaan ini berbasis pola dan tidak menjamin seluruh bentuk prompt injection dapat dicegah.
- **Rate Limiting:** Membatasi permintaan endpoint AI sebanyak lima kali dalam 60 detik per alamat IP.
- **API Key Protection:** Menyimpan kredensial Groq pada environment variable backend dan tidak meletakkannya di frontend.
- **Error Handling:** Menangani kegagalan layanan AI, termasuk API Key yang tidak valid, dengan pesan error terkontrol tanpa menghentikan server backend.
- **Batas Pemrosesan:** Menggunakan batas token output dan timeout pada permintaan ke layanan AI.

### Human-In-The-Loop

Fitur AI menerapkan pendekatan **Human-In-The-Loop**, yaitu pengguna tetap memiliki kendali terhadap hasil yang dihasilkan oleh AI.

Hasil pemrosesan AI tidak langsung disimpan ke database. Sistem terlebih dahulu menampilkan draft transaksi pada form agar pengguna dapat memeriksa dan memperbaiki data yang dihasilkan.

Transaksi baru disimpan setelah pengguna menekan tombol tambah transaksi dan menyetujui dialog konfirmasi.

Pendekatan ini diterapkan untuk mengurangi risiko kesalahan interpretasi AI terhadap deskripsi transaksi.

### Hasil Pengujian

Pengujian integrasi AI dilakukan menggunakan Postman dan browser.

| Pengujian | Hasil |
|---|---|
| Akses endpoint tanpa JWT | HTTP 401 |
| Generate draft transaksi menggunakan AI | Berhasil |
| Validasi input DTO | HTTP 400 |
| Pengujian pola prompt injection sederhana | Berhasil ditangani |
| API Key tidak valid | HTTP 502 |
| Rate limiting setelah batas permintaan | HTTP 429 |
| Pengisian draft AI ke form transaksi | Berhasil |
| Konfirmasi sebelum menyimpan transaksi | Berhasil |
| Penyimpanan transaksi ke database | Berhasil |

### Risiko Keamanan LLM dan Mitigasi

Implementasi AI memperhatikan beberapa risiko berdasarkan OWASP Top 10 for LLM Applications:

- **LLM01 - Prompt Injection:** Menggunakan instruksi sistem, pemeriksaan pola input tertentu, dan validasi hasil pemrosesan AI. Pemeriksaan pola hanya menangani contoh sederhana dan tidak menjamin seluruh prompt injection dapat dicegah.
- **LLM05 - Improper Output Handling:** Melakukan parsing, normalisasi, dan pemeriksaan struktur serta tipe data output AI sebelum hasil digunakan aplikasi.
- **LLM10 - Unbounded Consumption:** Menerapkan rate limiting, batas panjang input, batas token output, dan timeout permintaan.

### Keputusan Desain

Salah satu keputusan desain adalah menerapkan Human-In-The-Loop daripada menyimpan hasil AI secara otomatis.

Keputusan ini diambil karena hasil interpretasi AI belum tentu selalu sesuai dengan maksud pengguna. Dengan menampilkan draft terlebih dahulu, pengguna dapat memeriksa dan memperbaiki informasi transaksi sebelum menyimpannya.

### Dokumentasi Screenshot

Dokumentasi pengerjaan Minggu 13 disimpan pada folder:

`docs/screenshots/minggu-13/`

Screenshot meliputi:

- Pengujian JWT Guard.
- Pengujian endpoint AI.
- Validasi DTO.
- Penanganan prompt injection sederhana.
- Pengujian API Key tidak valid.
- Hasil generate draft transaksi.
- Pengisian draft AI ke form transaksi.
- Konfirmasi penyimpanan transaksi.
- Hasil penyimpanan transaksi.
- Pengujian rate limiting.

## Implementasi Deployment Full-Stack (Minggu 14)

Pada Minggu 14, NataFin berhasil di-deploy ke lingkungan production. Proses deployment mencakup frontend React + Vite, backend NestJS + Prisma, serta database PostgreSQL menggunakan layanan cloud.

### Arsitektur Deployment

Deployment menggunakan tiga layanan utama:

| Komponen | Platform | Keterangan |
|---|---|---|
| Frontend | Vercel | Hosting aplikasi React + Vite |
| Backend | Render | Hosting REST API menggunakan NestJS |
| Database | Neon | Managed PostgreSQL untuk penyimpanan data |

### URL Production

| Layanan | URL |
|---|---|
| Frontend | https://natafin.vercel.app/ |
| Backend | https://natafin-backend.onrender.com/ |
| GitHub | https://github.com/MuhammadAzka123/tubes_web_natafin |

### Konfigurasi Environment Variable

Konfigurasi aplikasi dipindahkan ke environment variable agar informasi sensitif dan alamat layanan tidak ditulis langsung pada kode.

Environment variable yang digunakan meliputi:

**Frontend (Vercel):**

- `VITE_API_URL`: Alamat backend production.

**Backend (Render):**

- `DATABASE_URL`: Koneksi pooled PostgreSQL.
- `DIRECT_URL`: Koneksi langsung PostgreSQL untuk migrasi.
- `JWT_SECRET`: Secret untuk autentikasi JWT.
- `JWT_EXPIRES_IN`: Masa berlaku access token.
- `CORS_ORIGIN`: Origin frontend yang diizinkan.
- `GROQ_API_KEY`: API Key untuk layanan Groq.
- `GROQ_MODEL`: Model AI yang digunakan.
- `PORT`: Port server yang disediakan oleh platform Render.

File `.env` tidak disimpan dalam repository karena berisi konfigurasi sensitif. Sebagai gantinya, repository menyediakan `.env.example` sebagai template konfigurasi tanpa kredensial asli.

### Implementasi Database Production

Database production menggunakan Neon PostgreSQL. Koneksi aplikasi menggunakan `DATABASE_URL` dengan pooled connection, sedangkan `DIRECT_URL` digunakan untuk koneksi langsung ketika menjalankan migrasi.

Migrasi database production dijalankan menggunakan:

```bash
npx prisma migrate deploy
```

Dua migrasi berhasil diterapkan, yaitu migrasi awal dan migrasi penambahan tabel pengguna. Pemeriksaan menggunakan `npx prisma migrate status` menunjukkan bahwa database sudah up to date.

### Implementasi CORS

Konfigurasi CORS diterapkan pada backend NestJS untuk mengizinkan komunikasi antara frontend Vercel dan backend Render.

Origin frontend yang diizinkan:

`https://natafin.vercel.app`

Method yang diizinkan meliputi GET, POST, PATCH, DELETE, dan OPTIONS, dengan header Content-Type dan Authorization.

Pengujian komunikasi dilakukan menggunakan browser Network dan terminal. Request preflight OPTIONS menghasilkan HTTP 204 No Content, sedangkan request endpoint AI menghasilkan HTTP 201 Created dengan response header `Access-Control-Allow-Origin` yang sesuai.

### Pengujian Aplikasi Production

Setelah deployment selesai, dilakukan pengujian terhadap fitur utama aplikasi:

- Registrasi dan login pengguna.
- Pengelolaan transaksi pemasukan dan pengeluaran.
- Penambahan, pengeditan, dan penghapusan transaksi.
- Pengambilan ringkasan keuangan.
- Pembuatan draft transaksi menggunakan AI.
- Pemeriksaan komunikasi frontend dan backend melalui CORS.
- Pengujian proteksi endpoint menggunakan JWT.

Hasil pengujian menunjukkan bahwa fitur utama NataFin dapat berjalan pada domain production.

### Kendala Deployment

Selama proses deployment, backend sempat mengalami status Timed Out pada Render meskipun proses build berhasil. Pemeriksaan dilakukan melalui deployment logs dan pengujian aplikasi secara lokal.

Health Check Path pada Render kemudian diubah menjadi `/`. Deployment berikutnya berhasil dengan status Deploy Succeeded dalam waktu 15,6 detik. Pengujian endpoint `/` menghasilkan HTTP 200 OK, sedangkan endpoint `/transactions` tanpa token menghasilkan HTTP 401 Unauthorized.

Penyebab internal timeout pertama tidak dapat dipastikan sepenuhnya berdasarkan log yang tersedia, tetapi deployment berikutnya berhasil setelah konfigurasi health check diperbaiki.

### Dokumentasi Screenshot

Dokumentasi pengerjaan Minggu 14 disimpan pada folder:

`docs/screenshots/minggu-14/`

Screenshot meliputi:

- Audit konfigurasi environment variable frontend dan backend.
- Audit konfigurasi JWT secret.
- Dashboard dan tabel database Neon.
- Hasil migrasi database.
- Konfigurasi deployment Render dan Vercel.
- Deployment backend Render yang berhasil.
- Pengujian aplikasi production dan fitur AI.
- Pengujian komunikasi CORS melalui browser Network.
- Bukti kendala deployment Timed Out.

## Cara Menjalankan Aplikasi

Untuk menjalankan versi React dan backend NestJS, gunakan tiga terminal berbeda.

### Persiapan Database PostgreSQL

Pastikan PostgreSQL sudah terinstal dan layanan database sedang berjalan.

Buat database dengan nama:

`natafin_db`

```sql
CREATE DATABASE natafin_db;
```

### Konfigurasi Backend

Masuk ke folder `natafin-backend`:

```bash
cd natafin-backend
npm install
```

Buat file `.env` di dalam folder `natafin-backend` dan isi dengan konfigurasi berikut:

```env
DATABASE_URL="postgresql://postgres:REDACTED@localhost:5432/natafin_db?schema=public"
JWT_SECRET="REDACTED"
JWT_EXPIRES_IN="1d"
GROQ_API_KEY="REDACTED"
GROQ_MODEL="openai/gpt-oss-120b"
```

Ganti setiap nilai `REDACTED` dengan kredensial milik masing-masing pengguna pada file `.env` lokal.

Pastikan:

- `DATABASE_URL` sesuai dengan konfigurasi PostgreSQL lokal.
- `JWT_SECRET` menggunakan secret yang kuat.
- `GROQ_API_KEY` menggunakan API Key Groq yang valid.
- `GROQ_MODEL` menggunakan model yang tersedia pada akun Groq.

Jangan membagikan atau mengunggah file `.env` ke repository publik. API Key Groq hanya digunakan oleh backend dan tidak boleh ditempatkan pada kode frontend.

Jalankan migrasi dan generate Prisma Client:

```bash
npx prisma migrate dev
npx prisma generate
```

Jalankan backend:

```bash
npm run start:dev
```

Backend NestJS berjalan pada port `3000`.

### Menjalankan JSON Server

Buka terminal baru dan masuk ke folder `natafin-react`:

```bash
cd natafin-react
npm install
npm run mock-api
```

JSON Server berjalan pada port `3001`.

### Menjalankan React + Vite

Buka terminal baru dan masuk ke folder `natafin-react`:

```bash
cd natafin-react
npm run dev
```

Aplikasi React berjalan pada port `5173`.

Ketiga server perlu berjalan bersamaan agar fitur Mock API dan integrasi frontend-backend dapat digunakan.

### Menjalankan Unit Testing dan Validasi Frontend

Masuk ke folder `natafin-react`:

```bash
cd natafin-react
```

Install dependency apabila belum dilakukan:

```bash
npm install
```

Jalankan seluruh unit test menggunakan Vitest:

```bash
npm run test
```

Jalankan ESLint untuk memeriksa kualitas kode:

```bash
npm run lint
```

Jalankan production build untuk memastikan aplikasi dapat dikompilasi:

```bash
npm run build
```

### Alamat Aplikasi dan API

| Layanan | Alamat |
|---|---|
| React + Vite | `http://localhost:5173` |
| NestJS Backend | `http://localhost:3000` |
| REST API Transactions | `http://localhost:3000/transactions` |
| JSON Server | `http://localhost:3001/transactions` |
| Auth Register | `http://localhost:3000/auth/register` |
| Auth Login | `http://localhost:3000/auth/login` |
| AI Parse Transaction | `http://localhost:3000/ai/parse-transaction` |

## Dokumentasi Screenshot

Dokumentasi pengembangan NataFin disimpan dalam folder `docs/screenshots/` dan dikelompokkan berdasarkan minggu pengerjaan.

```text
docs/screenshots/
├── minggu-2/
├── minggu-3/
├── minggu-4/
├── minggu-5/
├── minggu-6/
├── minggu-7/
├── minggu-9/
├── minggu-10/
├── minggu-11/
├── minggu-12/
├── minggu-13/
└── minggu-14/
```

Dokumentasi meliputi:

- **Minggu 2–4:** Perancangan aplikasi, HTML, CSS, Bootstrap, dan Tailwind.
- **Minggu 5:** Implementasi JavaScript dan jQuery serta pengujian interaktivitas.
- **Minggu 6:** Setup React dengan Vite, struktur komponen, dan tampilan dashboard.
- **Minggu 7:** Pengujian konsumsi Mock API dengan kondisi loading, success, dan error.
- **Minggu 9:** Setup backend NestJS, struktur resource Transactions, pengujian REST API, validasi data, dan integrasi frontend dengan backend.
- **Minggu 10:** Implementasi PostgreSQL, Prisma ORM, migrasi database, pengujian CRUD, persistensi data, serta dokumentasi tampilan desktop dan mobile.
- **Minggu 11:** Implementasi JWT Authentication, bcrypt, proteksi endpoint, Helmet Security Header, dan pengujian CRUD menggunakan JWT.
- **Minggu 12:** Implementasi unit testing menggunakan Vitest, optimisasi performa dengan useMemo, pagination, lazy loading, optimisasi pemuatan Google Fonts, serta perbandingan hasil audit Lighthouse sebelum dan sesudah optimisasi.
- **Minggu 13:** Implementasi integrasi Groq API, validasi DTO, JWT Guard, normalisasi output AI, Human-In-The-Loop, penanganan prompt injection sederhana, dan rate limiting.
- **Minggu 14:** Implementasi deployment full-stack menggunakan Vercel, Render, dan Neon PostgreSQL, konfigurasi environment variable, migrasi database production, pengaturan CORS, pengujian integrasi AI pada domain publik, serta analisis kendala deployment.

Screenshot disimpan langsung di dalam folder masing-masing minggu dan dapat dilihat melalui repository GitHub.

## Video Demonstrasi

Video demonstrasi interaktivitas NataFin untuk Tugas Minggu 5 tersedia melalui folder Google Drive berikut:

[**Lihat Video Demonstrasi NataFin**](https://drive.google.com/drive/folders/105IiEub5SnkWG1rpdCUArmDDxrm2BUhx?usp=sharing)

Video disimpan dalam folder `Dokumentasi_Web_NataFin` dengan nama file `Demonstrasi_Minggu_5.mp4`.
