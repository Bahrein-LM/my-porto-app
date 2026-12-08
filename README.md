# Bahrein Giri F.A. — Frontend Portfolio Application

> **Pure Frontend Architecture:** Svelte 5 + Vite 8 + Tailwind CSS v4 + Three.js + Motion.dev + Vercel Web Analytics  
> **Backend REST API:** Dipisahkan ke repository/project tersendiri agar Frontend dan Backend dapat dikembangkan & di-deploy secara independen (*decoupled REST API*).

---

## Struktur Direktori Proyek

```
MY-PORTO-APP/
├── FRONTEND/                        # Aplikasi Svelte 5 + Vite 8
│   ├── public/                      # Aset statis (.webp, .svg)
│   ├── src/
│   │   ├── data/
│   │   │   ├── index.js             # Data utama UI (nav, grid, projects, certifications, experience, social)
│   │   │   ├── backendData.js       # Data sementara hasil migrasi dari backend (stats, services, case studies)
│   │   │   └── globe.json           # Data koordinat 3D Globe
│   │   ├── lib/
│   │   │   ├── api/
│   │   │   │   └── client.js        # REST API client (VITE_API_BASE_URL + fallback lokal otomatis)
│   │   │   ├── components/          # Komponen UI (Hero, About, BentoGrid, Projects, Certifications, Experience, Approach, Footer)
│   │   │   └── utils/               # Motion & SFX utilities
│   │   ├── App.svelte
│   │   └── main.js
│   ├── .env.example                 # Template konfigurasi VITE_API_BASE_URL
│   ├── package.json
│   └── vite.config.js
├── scripts/
│   └── dev.js                       # Runner dev frontend
├── package.json
├── vercel.json                      # Konfigurasi build & security headers Vercel
└── .env.example
```

---

## Menjalankan Secara Lokal

```bash
# Jalankan frontend dev server (http://localhost:5173)
npm run dev

# Build produksi frontend
npm run build:frontend

# Preview hasil build produksi
npm run preview:frontend
```

---

## Koneksi ke Backend REST API Terpisah

Saat project REST API backend sudah aktif, hubungkan frontend dengan langkah berikut:

1. Salin `FRONTEND/.env.example` menjadi `FRONTEND/.env` dan isi:
   ```env
   VITE_API_BASE_URL=https://api.domain-anda.com
   ```
2. Jika deploy ke Vercel, tambahkan origin REST API tersebut ke directive `connect-src` pada `vercel.json` dan pastikan backend mengizinkan CORS dari domain frontend.
3. Gunakan helper di `FRONTEND/src/lib/api/client.js` (`getApiHealth`, `getStats`, `getServices`, `getPortfolioCaseStudies`, `submitLead`). Selama `VITE_API_BASE_URL` masih kosong, endpoint read otomatis menggunakan data lokal yang disinkronkan di `FRONTEND/src/data/backendData.js`.
