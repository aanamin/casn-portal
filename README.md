
# Portal Formasi CPNS - Frontend

Frontend aplikasi Portal Formasi CPNS yang digunakan untuk menampilkan dan mencari informasi formasi Calon Pegawai Negeri Sipil (CPNS) berdasarkan data dari API BKN.

Aplikasi ini menyediakan fitur pencarian, filter, pengelompokan instansi, serta informasi detail formasi CPNS.

## Tech Stack

- **React** - Library untuk membangun antarmuka pengguna.
- **TypeScript** - JavaScript dengan sistem typing.
- **Vite** - Development server dan build tool.
- **Tailwind CSS** - Styling dan responsive UI.
- **React Router DOM** - Routing dan navigasi halaman.
- **TanStack Query** - Pengelolaan server state dan fetching data.
- **Lucide React** - Icon library.
- **Fetch API** - HTTP request ke backend.

## Features

- Menampilkan daftar instansi yang membuka formasi CPNS.
- Menampilkan statistik jumlah formasi.
- Pencarian instansi berdasarkan nama.
- Pencarian formasi berdasarkan kata kunci.
- Filter berdasarkan:
  - Instansi
  - Pendidikan
  - Lokasi penempatan
  - Jenis formasi
- Pengurutan formasi berdasarkan jumlah kebutuhan.
- Halaman detail instansi.
- Pagination untuk daftar instansi dan formasi.
- Responsive layout untuk desktop, tablet, dan mobile.

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── components/
│   ├── hooks/
│   │   └── useFormations.ts
│   ├── pages/
│   ├── services/
│   │   └── formationService.ts
│   ├── types/
│   │   └── formation.ts
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Requirements

Pastikan perangkat sudah memiliki:

- Node.js
- npm

## Installation

1. Clone repository:

   ```bash
   git clone <repository-url>
   ```

2. Masuk ke direktori frontend:

   ```bash
   cd frontend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Buat file `.env` berdasarkan `.env.example`:

   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

   Sesuaikan URL apabila backend berjalan pada alamat atau port yang berbeda.

## Running the Application

Jalankan development server:

```bash
npm run dev
```

Secara default, aplikasi Vite dapat diakses melalui:

```text
http://localhost:5173
```

## Build for Production

Untuk membuat production build:

```bash
npm run build
```

Hasil build akan disimpan di direktori:

```text
dist/
```

Untuk menjalankan hasil build secara lokal:

```bash
npm run preview
```

## Backend Integration

Frontend mengambil data formasi melalui backend API.

Backend bertugas mengambil data dari API BKN dan menyediakan endpoint yang dapat diakses oleh frontend.

### API Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/formations` | Mengambil data formasi CPNS |

### Environment Variable

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL backend API |

Contoh konfigurasi:

```env
VITE_API_URL=http://localhost:5000/api
```

## Data Source

Data formasi diperoleh melalui API BKN yang diakses oleh backend aplikasi.

Aplikasi ini difokuskan untuk menampilkan formasi dengan jenis pengadaan **CPNS**.

## Notes

- Pastikan backend sudah berjalan sebelum membuka aplikasi frontend.
- Pastikan konfigurasi `VITE_API_URL` sesuai dengan alamat backend.
- File `.env` tidak disertakan dalam repository.
- Gunakan `.env.example` sebagai referensi konfigurasi environment.

## License

This project is developed for educational and informational purposes.
