# 🏛️ AuraPortal: Executive Full-Stack Web Platform

> **Engineered for Top Influencers, Corporate Directors, and High-Growth MSMEs (UMKM)**  
> *Arsitektur Full-Stack Modern: **Svelte 5 (Vite 8)** di Frontend ⮂ **CodeIgniter 4 (v4.7.6)** di Backend*

---

## 💎 1. Visi Produk & Target Persona (High-End & Mahal)

Platform ini tidak dibangun seperti website template biasa. Website ini dirancang dengan standar arsitektur kelas atas (*luxury tech*) untuk memikat tiga segmen klien bernilai tinggi:

```mermaid
flowchart TD
    User["👑 Klien Berkualitas Tinggi"] --> P1["🌟 Top Influencer & Kreator"]
    User --> P2["👔 Direktur Perusahaan & C-Suite"]
    User --> P3["🚀 UMKM & Brand Berkembang"]

    P1 --> V1["Dynamic Media Kit • Auto Sponsor Booking • Digital Store • Viral-Proof CDN"]
    P2 --> V2["Bank-Grade Security • Investor Portal • Enterprise SLA • ESG Showcase"]
    P3 --> V3["Smart WhatsApp Funnel • Sub-second Load • Zero-Drop Conversion • Local SEO"]
```

### A. 🌟 Untuk Top Influencer & Content Creator
* **Problem:** Bergantung pada platform media sosial pihak ketiga dengan risiko shadowban atau pemotongan komisi toko tinggi.
* **Solusi Platform:** 
  * **Interactive Media Kit:** Menampilkan analitik audiens, engagement rate live, dan riwayat kampanye terverifikasi.
  * **Automated Sponsor Booking:** Formulir penawaran brand terintegrasi yang menyaring pengiklan berdasarkan *rate card* resmi.
  * **Digital Merch Hub:** Toko produk digital (preset, ebook, tiket event) tanpa potongan pihak ketiga.
  * **Viral-Proof Traffic Handling:** Halaman tetap berkecepatan 100/100 saat dibanjiri traffic dari Instagram Story / TikTok FYP.

### B. 👔 Untuk Direktur Perusahaan & Eksekutif (C-Suite)
* **Problem:** Website korporasi jadul yang lambat, rentan keamanan, dan tidak memancarkan otoritas bisnis modern.
* **Solusi Platform:**
  * **Bank-Grade Architecture:** Proteksi CSRF, sanitasi input ketat dari CodeIgniter 4, dan pertahanan terhadap XSS/SQLi.
  * **Investor & Governance Portal:** Ruang publikasi laporan keuangan, metrik keberlanjutan (ESG), dan dewan direksi.
  * **Enterprise SLA (99.99% Uptime):** Arsitektur edge dengan monitoring kesehatan API otomatis.

### C. 🚀 Untuk UMKM & Brand Lokal Ambisius
* **Problem:** Pengunjung kabur karena website lambat, form rumit, dan tidak terhubung ke tim penjualan lokal.
* **Solusi Platform:**
  * **Loading di Bawah 1 Detik:** Calon pembeli di jaringan seluler 4G langsung melihat katalog tanpa jeda.
  * **Smart WhatsApp Routing:** Tombol konversi langsung memicu percakapan WhatsApp dengan pesan pemesanan otomatis.
  * **High-Conversion Sales Funnel:** Memaksimalkan rasio klik-ke-order (+340% peningkatan konversi rata-rata).

---

## 🛠️ 2. Arsitektur Teknologi (Full-Stack Blueprint)

```mermaid
flowchart LR
    Client["🌐 Web Browser / Mobile Device"]
    
    subgraph Frontend ["🎨 FRONTEND (Svelte 5 + Vite 8)"]
        SvelteApp["Svelte 5 App (Runes State)"]
        Components["Hero • Personas • LeadsForm • Stats"]
        Styles["Ultra-Luxury CSS Tokens & Glassmorphism"]
    end

    subgraph Backend ["⚙️ BACKEND (CodeIgniter 4.7.6)"]
        Routes["API Routes (/api/*)"]
        Cors["CORS Filter (Origin Whitelist)"]
        ApiController["ApiController (Validation & Logic)"]
    end

    subgraph Database ["🗄️ PERSISTENCE (SQLite3 / Edge)"]
        LeadsTable[("Tabel Leads: SQLite3")]
    end

    Client -->|HTTP 5173| Frontend
    Frontend -->|REST API JSON| Routes
    Routes --> Cors
    Cors --> ApiController
    ApiController -->|PDO Transactions| Database
```

| Layer | Framework & Versi | Peran & Keunggulan |
| :--- | :--- | :--- |
| **Frontend** | [Svelte 5](https://svelte.dev/) + [Vite 8](https://vite.dev/) | Reaktivitas *Runes* (`$state`), kompilasi murni tanpa overhead Virtual DOM, bobot JS 70% lebih ramping, dan UI *glassmorphism* mewah. |
| **Backend** | [CodeIgniter 4](https://github.com/codeigniter4/CodeIgniter4) (v4.7.6) | Framework PHP ultra-ringan dengan arsitektur MVC terstruktur, performa eksekusi sub-milidetik, sanitasi keamanan bawaan, dan CORS terintegrasi. |
| **Database** | SQLite3 Engine | Penyimpanan terisolasi bebas dependensi server eksternal, siap dimigrasikan ke Cloudflare D1 / MySQL / PostgreSQL kapan saja. |
| **Multi-Agent** | 6 Karyawan AI ([`AGENTS/`](file:///G:/CODING%20LESSON/MY-PORTO-APP/AGENTS)) | Tim agen otonom (Desain, Frontend, Backend, Database, QA, Deployer) penjaga standar kualitas kode. |

---

## 📂 3. Struktur Direktori Proyek

```
MY-PORTO-APP/
├── FRONTEND/                        # 🎨 SVELTE 5 APPLICATION LAYER
│   ├── src/
│   │   ├── assets/                 # Aset gambar & ikon
│   │   ├── app.css                 # Sistem token warna mewah & glassmorphism
│   │   ├── App.svelte              # Aplikasi utama (Hero, Persona Tabs, Live Leads Form)
│   │   └── main.js                 # Entrypoint bootstrap Svelte 5
│   ├── package.json                # Dependencies Svelte 5 & Vite 8
│   └── vite.config.js              # Konfigurasi compiler Vite
│
├── BACKEND/                         # ⚙️ CODEIGNITER 4 APPLICATION LAYER
│   ├── app/
│   │   ├── Config/
│   │   │   ├── Routes.php          # Pendaftaran endpoint API (/api/*)
│   │   │   ├── Cors.php            # Konfigurasi Access-Control-Allow-Origin
│   │   │   └── Filters.php         # Global middleware filter
│   │   └── Controllers/Api/
│   │       └── ApiController.php   # Controller RESTful (Health, Stats, Services, Leads)
│   ├── writable/
│   │   └── database.sqlite         # Database persisten SQLite3 otomatis
│   ├── spark                       # CLI resmi CodeIgniter 4
│   ├── composer.json               # Dependensi PHP & framework CI4
│   └── .env                        # Konfigurasi environment (development)
│
├── AGENTS/                          # 🤖 6 KARYAWAN AI ROSTER & SOP
│   ├── AGENTS_DESAINER_UI.md       # Spesifikasi Desain Visual & Tokens
│   ├── AGENTS_FRONTEND.md          # Spesifikasi Komponen Next/Svelte & Animasi
│   ├── AGENTS_BACKEND.md           # Spesifikasi API & Validasi Input
│   ├── AGENTS_DATABASE.md          # Spesifikasi Skema Database & Migrasi
│   ├── AGENTS_PENGUJI.md           # Spesifikasi QA Testing & Playwright
│   └── AGENTS_DEPLOYER.md          # Spesifikasi Cloudflare & Vercel Release
│
├── scripts/
│   ├── dev.js                      # ⚡ Runner dev bersamaan (Svelte + CI4)
│   └── team_orchestrator.js        # CLI orchestrator tim AI
│
├── package.json                     # 📦 Root package manager & npm run dev
└── README.md                        # 📖 Dokumentasi Arsitektur Utama
```

---

## 🔌 4. Kontrak API Backend (CodeIgniter 4)

Backend menyediakan API RESTful yang bersih dengan filter CORS aktif untuk frontend:

### 1. `GET /api/health`
* **Tujuan:** Healthcheck status server.
* **Respons:**
  ```json
  {
    "status": "online",
    "framework": "CodeIgniter 4.7.6",
    "php_version": "8.4.11",
    "environment": "development"
  }
  ```

### 2. `GET /api/stats`
* **Tujuan:** Menyediakan metrik performa untuk banner stats live.
* **Metrik:** SLA Uptime 99.99%, 120M+ Audience Reach, +340% Conversion Lift, 100/100 Core Web Vitals.

### 3. `GET /api/services`
* **Tujuan:** Mengambil detail spesifikasi fitur untuk 3 persona klien (Influencer, Direktur, UMKM).

### 4. `POST /api/leads`
* **Tujuan:** Menyimpan data konsultasi masuk ke database SQLite.
* **Payload:**
  ```json
  {
    "name": "Sarah Wijaya",
    "email": "sarah@creator.id",
    "company_or_brand": "@sarahwijaya",
    "client_type": "influencer",
    "budget_range": "IDR 25 Juta - 75 Juta",
    "message": "Permintaan pembuatan media kit interaktif."
  }
  ```
* **Status Code:** `201 Created` (sukses) atau `422 Unprocessable Entity` (jika validasi gagal).

### 5. `GET /api/leads`
* **Tujuan:** Mengambil 50 inquiry terbaru untuk dashboard administrasi internal.

---

## ⚡ 5. Cara Menjalankan Aplikasi (Root Runner)

Anda dapat menjalankan **seluruh ekosistem Full-Stack (Frontend Svelte + Backend CodeIgniter 4)** hanya dengan satu perintah dari root folder:

### 🚀 Menjalankan Bersamaan:
```bash
npm run dev
```
* **Frontend Svelte 5:** Aktif di [http://localhost:5173](http://localhost:5173)
* **Backend CodeIgniter 4:** Aktif di [http://localhost:8080](http://localhost:8080)
* Menekan `Ctrl + C` akan mematikan kedua server secara bersih (*graceful shutdown*).

---

### 🔧 Perintah Tambahan:
```bash
# Menjalankan frontend Svelte saja
npm run dev:frontend

# Menjalankan backend CodeIgniter 4 saja
npm run dev:backend

# Menguji build produksi frontend Svelte
npm run build:frontend

# Cek status & kesiapan 6 Karyawan AI
npm run team:status
```

---

## 🧭 6. Rencana Pengembangan Berkelanjutan (Roadmap)

Karena ini adalah proyek berlanjut (*ongoing project*), fondasi telah disiapkan agar fitur-fitur berikut dapat diintegrasikan dengan mulus:
1. **Fase 1 (Selesai):** Fondasi Full-Stack Svelte 5 + CodeIgniter 4, koneksi API, filter CORS, skema leads SQLite, dan UI luxury persona.
2. **Fase 2 (Berikutnya):** Integrasi sistem otentikasi admin (JWT / Session) untuk membaca leads yang masuk melalui dashboard tertutup.
3. **Fase 3:** Webhook otomatis pengirim notifikasi leads ke WhatsApp Bisnis / Telegram bot.
4. **Fase 4:** Migrasi database ke Cloudflare D1 / PostgreSQL jika skala data melampaui ratusan ribu leads per bulan.
