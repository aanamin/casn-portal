# Design System — Portal Formasi CPNS

## 1. Project Overview

Portal Formasi CPNS merupakan platform informasi yang membantu pengguna mencari dan menjelajahi formasi Calon Pegawai Negeri Sipil (CPNS) berdasarkan instansi, jabatan, pendidikan, lokasi, dan jenis formasi.

Platform ini menggunakan data formasi dari API BKN dan menyajikannya dalam antarmuka yang modern, informatif, responsif, serta mudah digunakan.

### Tujuan Desain

- Mempermudah pengguna menemukan formasi CPNS yang sesuai.
- Menyajikan informasi formasi secara terstruktur dan mudah dibaca.
- Mengurangi kompleksitas ketika pengguna melakukan pencarian dan penyaringan data.
- Memberikan pengalaman penggunaan yang konsisten di desktop, tablet, dan mobile.
- Mengutamakan keterbacaan, kecepatan, dan kemudahan navigasi.

## 2. Design Concept

### Visual Direction

**Modern Government Recruitment Portal**

Desain menggabungkan kesan profesional dari portal pemerintahan dengan pengalaman pengguna modern seperti platform pencarian pekerjaan.

Karakteristik desain:

- Clean and minimalistic.
- Professional and trustworthy.
- Modern card-based layout.
- Clear visual hierarchy.
- Consistent spacing.
- Subtle borders and shadows.
- Responsive layout.

Hindari tampilan yang terlalu ramai, penggunaan warna berlebihan, serta penyajian data dalam bentuk tabel panjang sebagai tampilan utama.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend framework |
| TypeScript | Type safety |
| Vite | Development and build tool |
| Tailwind CSS | Styling |
| Lucide React | Icon library |
| React Router DOM | Client-side routing |
| TanStack Query | Server state and data fetching |
| Fetch API | HTTP requests |
| Express.js | Backend API |
| BKN API | Source of formation data |

## 4. Color System

Gunakan warna yang konsisten di seluruh halaman.

| Token | Color | Usage |
|---|---|---|
| Primary | `#2563EB` | Primary buttons, links, active states |
| Primary Dark | `#1D4ED8` | Hover states |
| Primary Light | `#EFF6FF` | Highlight backgrounds |
| Background | `#F8FAFC` | Main page background |
| Surface | `#FFFFFF` | Cards and panels |
| Text Primary | `#0F172A` | Headings and important text |
| Text Secondary | `#64748B` | Descriptions and secondary information |
| Border | `#E2E8F0` | Card and input borders |
| Success | `#16A34A` | Success indicators |
| Warning | `#D97706` | Warning indicators |
| Danger | `#DC2626` | Error and destructive actions |

### Color Guidelines

- Gunakan primary blue sebagai identitas visual utama.
- Gunakan background putih atau slate-50 untuk menjaga tampilan tetap bersih.
- Gunakan warna secondary untuk informasi pendukung.
- Jangan menggunakan terlalu banyak warna berbeda dalam satu komponen.
- Warna status harus memiliki makna yang konsisten.

## 5. Typography

Gunakan font sans-serif modern yang mudah dibaca.

Rekomendasi: Inter atau font sans-serif bawaan sistem.

| Element | Recommended Style |
|---|---|
| Page Heading | 28–36px, Bold |
| Section Heading | 22–28px, Bold |
| Card Heading | 18–20px, Semibold |
| Body Text | 14–16px, Regular |
| Secondary Text | 12–14px, Regular |
| Label | 13–14px, Medium |
| Badge | 11–12px, Semibold |

### Typography Guidelines

- Gunakan heading untuk membangun hierarki informasi.
- Hindari paragraf yang terlalu panjang.
- Gunakan line-height yang nyaman dibaca.
- Pastikan teks tetap terbaca pada layar mobile.

## 6. Layout and Spacing

### Container

- Maximum content width: `1280px`.
- Main content harus berada di tengah halaman.
- Gunakan padding horizontal yang responsif.
- Jaga jarak antarseksi agar halaman tidak terasa padat.

### Spacing Scale

Gunakan kelipatan 4px sebagai acuan:

| Token | Value |
|---|---:|
| XS | 4px |
| SM | 8px |
| MD | 12px |
| LG | 16px |
| XL | 24px |
| 2XL | 32px |
| 3XL | 48px |
| 4XL | 64px |

### Border Radius

| Component | Radius |
|---|---:|
| Small Badge | 6px |
| Input | 10–12px |
| Button | 10–12px |
| Card | 16px |
| Main Panel | 16–20px |

Gunakan shadow secara minimal. Prioritaskan border dan perbedaan warna surface untuk membedakan elemen.

## 7. Application Structure

Struktur halaman utama:

```text
Application
├── Navbar
├── Main Content
│   ├── Home Page
│   │   ├── Hero Section
│   │   ├── Statistics
│   │   ├── Formation Search
│   │   ├── Formation Filters
│   │   ├── Formation Results
│   │   ├── Pagination
│   │   └── Institution Preview
│   │
│   ├── Institution Page
│   │   ├── Page Header
│   │   ├── Institution Search
│   │   ├── Institution Statistics
│   │   └── Institution List
│   │
│   └── Institution Detail Page
│       ├── Institution Header
│       ├── Institution Statistics
│       ├── Formation Filters
│       ├── Formation Results
│       └── Pagination
│
└── Footer
```

## 8. Page Design Guidelines

### 8.1 Home Page

Home Page merupakan halaman utama untuk menemukan formasi CPNS.

#### Hero Section

Tujuan:
- Menjelaskan fungsi utama platform.
- Menarik perhatian pengguna.
- Mengarahkan pengguna untuk mulai mencari formasi.

Elemen:
- Main headline.
- Supporting description.
- Primary search input atau CTA.
- Optional decorative background.

Contoh headline:

> Temukan Peluang Kariermu Melalui Seleksi CPNS

Deskripsi:

> Jelajahi informasi formasi CPNS dari berbagai instansi berdasarkan pendidikan, jabatan, dan lokasi yang kamu inginkan.

#### Statistics Section

Menampilkan ringkasan data formasi.

Informasi yang dapat ditampilkan:
- Total instansi.
- Total formasi.
- Total kebutuhan ASN.
- Informasi statistik lain yang memang tersedia dari data API.

Desain:
- Compact statistic cards.
- Icon yang relevan.
- Angka sebagai elemen visual utama.
- Label yang jelas.

Statistik harus menggunakan keseluruhan data, bukan hanya hasil filter.

#### Formation Search

Search input menjadi elemen utama untuk pencarian.

Kriteria:
- Lebar penuh pada area konten.
- Placeholder yang informatif.
- Search icon.
- Clear button ketika input terisi.
- Debounce untuk mengurangi proses pencarian berulang.

Pencarian dapat mencakup:
- Nama jabatan.
- Pendidikan.
- Instansi.
- Lokasi.
- Jenis formasi.
- Deskripsi pekerjaan.

#### Formation Filters

Desktop:
- Filter ditempatkan pada sidebar kiri.
- Sidebar memiliki lebar sekitar 280–300px.
- Gunakan panel putih dengan border dan rounded corners.
- Filter dapat menggunakan sticky positioning jika sesuai.

Mobile:
- Filter ditampilkan melalui tombol.
- Panel filter dapat dibuka dan ditutup.
- Pastikan seluruh input tetap mudah digunakan.

Filter:
- Instansi (multi-select autocomplete).
- Pendidikan atau jurusan.
- Lokasi formasi.
- Jenis formasi.
- Sorting berdasarkan jumlah kebutuhan.

Sediakan tombol reset ketika terdapat filter aktif.

#### Formation Result Cards

Gunakan card-based layout, bukan tabel sebagai tampilan utama.

Informasi pada card:

1. Nama instansi.
2. Nama jabatan.
3. Jenis pengadaan.
4. Jenis formasi.
5. Jumlah kebutuhan.
6. Pendidikan.
7. Lokasi formasi.
8. Rentang usia.
9. Rentang penghasilan.
10. Deskripsi pekerjaan jika tersedia.

Hierarki informasi:
- Nama jabatan menjadi heading utama.
- Nama instansi menjadi informasi sekunder yang tetap mudah ditemukan.
- Jumlah kebutuhan menjadi informasi yang menonjol.
- Pendidikan dan lokasi ditampilkan sebagai informasi pendukung.
- Deskripsi pekerjaan dibatasi beberapa baris agar card tetap ringkas.

Gunakan badge untuk jenis pengadaan dan jenis formasi.

#### Pagination

- Default: 20 data per halaman.
- Pilihan: 20, 50, dan 100 data.
- Sediakan tombol Previous dan Next.
- Tampilkan nomor halaman.
- Tampilkan informasi rentang data.
- Reset halaman ke halaman pertama ketika filter berubah.

### 8.2 Institution Page

Halaman ini menampilkan daftar instansi yang menyediakan formasi CPNS.

Elemen:
- Page heading.
- Deskripsi singkat.
- Search instansi.
- Statistik instansi.
- Daftar instansi dalam bentuk cards.
- Pagination jika jumlah instansi cukup banyak.

Institution Card:
- Nama instansi.
- Total formasi.
- Total kebutuhan.
- CTA untuk melihat detail instansi.

Gunakan grid responsif:

- Mobile: 1 kolom.
- Tablet: 2 kolom.
- Desktop: 3 kolom atau lebih sesuai ruang.

### 8.3 Institution Detail Page

Halaman ini menampilkan formasi dari satu instansi tertentu.

Elemen:
- Breadcrumb navigation.
- Nama instansi.
- Ringkasan statistik.
- Search formasi.
- Filter pendidikan.
- Filter lokasi.
- Filter jenis formasi.
- Sorting.
- Formation result cards.
- Pagination.

Pastikan pengguna dapat memahami bahwa seluruh hasil yang ditampilkan berasal dari instansi yang sedang dibuka.

## 9. Component Design System

Gunakan komponen yang reusable agar desain dan perilaku konsisten.

| Component | Responsibility |
|---|---|
| Navbar | Main navigation |
| Footer | Footer information |
| HeroSection | Main introduction |
| Statistics | Summary statistics |
| SearchInput | Search interface |
| FilterPanel | Formation filters |
| InstitutionAutocomplete | Multi-select institution |
| FormationCard | Formation information |
| InstitutionCard | Institution information |
| Badge | Formation labels |
| Pagination | Page navigation |
| EmptyState | No search results |
| Loading | Loading indicator |
| ErrorState | Error information |
| Breadcrumb | Page navigation |

### Component Guidelines

- Hindari duplikasi markup.
- Pisahkan komponen berdasarkan tanggung jawab.
- Gunakan props dengan TypeScript interfaces.
- Pertahankan konsistensi visual.
- Hindari membuat komponen terlalu besar dengan terlalu banyak tanggung jawab.

## 10. Interaction and UX Guidelines

### Search

- Gunakan debounce sekitar 300ms.
- Sediakan tombol untuk menghapus input.
- Tampilkan empty state jika hasil tidak ditemukan.
- Jangan menghapus filter lain ketika pengguna melakukan pencarian.

### Filters

- Filter dapat digunakan bersamaan.
- Multi-select instansi harus mendukung lebih dari satu pilihan.
- Filter aktif harus dapat dihapus.
- Reset filter harus mengembalikan seluruh filter ke kondisi awal.

### Cards

- Gunakan hover state yang subtle.
- Jangan membuat seluruh card clickable jika terdapat beberapa aksi berbeda di dalamnya.
- Link detail instansi harus jelas.
- Pastikan informasi utama tetap terlihat tanpa hover.

### Loading and Error

Loading:
- Gunakan loading indicator yang konsisten.
- Hindari tampilan halaman kosong.

Error:
- Berikan pesan yang mudah dipahami.
- Hindari menampilkan technical error kepada pengguna sebagai pesan utama.
- Sediakan aksi untuk mencoba kembali jika memungkinkan.

Empty State:
- Tampilkan pesan bahwa data tidak ditemukan.
- Berikan penjelasan singkat.
- Sediakan tombol reset pencarian.

## 11. Responsive Design

Gunakan pendekatan mobile-first.

| Device | Layout |
|---|---|
| Mobile (<640px) | Single column, collapsible filters |
| Tablet (640–1023px) | Flexible layout, 2-column cards when suitable |
| Desktop (≥1024px) | Filter sidebar and results content |
| Large Desktop | Centered container with maximum width |

### Mobile Guidelines

- Navbar harus tetap ringkas.
- Input memiliki lebar penuh.
- Filter dapat dibuka melalui tombol.
- Card menggunakan satu kolom.
- Informasi penting tidak boleh terpotong.
- Pagination harus tetap dapat digunakan.
- Hindari horizontal scrolling pada halaman utama.

## 12. Accessibility

- Gunakan semantic HTML.
- Setiap input harus memiliki label.
- Button harus menggunakan elemen button.
- Link navigasi harus menggunakan elemen anchor atau React Router Link.
- Gunakan aria-label untuk tombol yang hanya berisi icon.
- Pastikan kontras warna mencukupi.
- Jangan hanya mengandalkan warna untuk menunjukkan status.
- Pastikan seluruh kontrol dapat diakses menggunakan keyboard.
- Berikan focus state yang terlihat.

## 13. Performance Guidelines

Karena data formasi BKN dapat berjumlah besar, performa menjadi salah satu prioritas desain dan implementasi.

Ketentuan:
- Gunakan TanStack Query untuk mengelola data API.
- Gunakan `useMemo` untuk kalkulasi data yang relevan.
- Gunakan debounce pada input pencarian.
- Batasi jumlah card yang dirender menggunakan pagination.
- Batasi hasil autocomplete instansi.
- Hindari kalkulasi berulang di dalam render.
- Hindari penggunaan komponen yang tidak diperlukan.
- Pertimbangkan server-side filtering dan pagination apabila ukuran data terus bertambah.

Catatan: Pagination frontend mengurangi jumlah elemen DOM yang dirender, tetapi tidak mengurangi ukuran data yang sudah diunduh dari API.

## 14. Data Integrity

Data formasi bersumber dari API BKN.

Ketentuan:
- Jangan mengubah nilai data asli tanpa alasan.
- Jangan membuat informasi formasi yang tidak tersedia.
- Tangani nilai `null`, string kosong, dan data yang tidak valid.
- Pendidikan yang dipisahkan dengan karakter `|` harus diproses agar dapat digunakan untuk pencarian dan tampilan.
- Format angka dan mata uang secara konsisten.
- Statistik harus dihitung berdasarkan data yang benar.

## 15. Design Consistency Rules

Semua halaman wajib mengikuti prinsip berikut:

1. Menggunakan color system yang sama.
2. Menggunakan typography scale yang konsisten.
3. Menggunakan spacing scale yang konsisten.
4. Menggunakan border radius yang seragam.
5. Menggunakan gaya button dan input yang konsisten.
6. Menggunakan icon dari Lucide React.
7. Memiliki loading, error, dan empty state.
8. Mendukung responsive layout.
9. Mengutamakan informasi yang relevan bagi pengguna.
10. Menghindari elemen dekoratif yang tidak memberikan nilai UX.

## 16. Development Priority

Pengembangan desain dilakukan secara bertahap.

| Priority | Page / Feature | Goal |
|---|---|---|
| 1 | Home Page | Search experience and formation discovery |
| 2 | Formation Card | Clear and structured information |
| 3 | Filter Panel | Easy filtering experience |
| 4 | Institution Page | Easy institution discovery |
| 5 | Institution Detail | Detailed formation exploration |
| 6 | Navbar and Footer | Consistent navigation |
| 7 | Responsive refinement | Mobile and tablet experience |
| 8 | Performance refinement | Smooth experience with large datasets |

## 17. Final Design Principles

Portal Formasi CPNS harus mengikuti lima prinsip utama:

**1. Clarity**

Informasi harus mudah ditemukan dan dipahami.

**2. Simplicity**

Hindari elemen yang tidak diperlukan dan kompleksitas visual.

**3. Consistency**

Seluruh halaman harus menggunakan sistem desain yang sama.

**4. Accessibility**

Platform harus mudah digunakan oleh berbagai pengguna dan perangkat.

**5. Performance**

Pengalaman pengguna harus tetap responsif meskipun jumlah data formasi besar.

---

**Design Direction:** Modern, Clean, Professional, Responsive, and User-Centered.

**Primary Goal:** Membantu pengguna menemukan formasi CPNS yang sesuai dengan cepat, mudah, dan nyaman.