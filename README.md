# FADEL.DEV — Portofolio Full-Stack Muhammad Fadel Sentosa

Website portofolio profesional full-stack bertema **futuristik dark-mode** untuk **Muhammad Fadel Sentosa (`FADEL.DEV`)**, dibangun menggunakan **Laravel 12**, **MySQL 8**, **Inertia.js**, **React + TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Three.js**, **Chart.js**, dan **Lucide React**.

> **Status:** Siap dijalankan secara lokal & siap di-push ke GitHub. Belum di-deploy ke hosting mana pun.

---

## Fitur Utama

- **Splash Screen Modern (Shopee-Style Intro)**
  - Monogram heksagonal **`FS`** dengan animasi *elastic bounce-pop* dan kilatan cahaya diagonal (*shimmer sweep*).
  - Reveal teks **`FADEL.DEV`** + progress bar `0% → 100%` (~2.2 detik) + transisi *curtain reveal*.
  - Tombol **`Skip →`**, ikon **Replay Intro** di navbar, dan penyimpanan status di `sessionStorage` agar tidak muncul ulang saat pindah halaman internal.
- **Navigasi Multi-Halaman Inertia.js (`fade + slide`)**
  - `/` — **Beranda**: Hero interaktif dengan **Three.js Cyber-Core** (drag/putar, toggle *Solid/Wireframe*, tema lampu *Cyan / Violet / Emerald*), *Draggable Tech Stack Marquee* (17 teknologi, *drag-only* / non-klik), Visi/Misi/Prinsip Kerja, Highlight Proyek & Pengalaman dari MySQL, serta **GitHub Activity Heatmap** 52 minggu (`@faddelsentosa-star`).
  - `/about` — **About**: Profil S1 Sistem Informasi **Universitas Pamulang (UNPAM)**, domisili Parung, Bogor, ringkasan kemampuan bahasa jujur, dan fokus riset.
  - `/pengalaman` — **Pengalaman**: Timeline interaktif berfilter (*Kerja, Pendidikan, Proyek Mandiri*).
  - `/skill` — **Skill**: Filter kategori (*Backend, Frontend, 3D & Design, DevOps/Automation*) + bagian khusus **Kemampuan Bahasa (`Honest Self-Assessment • Always Growing`)**: Bahasa Indonesia `100%`, Bahasa Arab `80%`, Bahasa Inggris `40%`.
  - `/progres` — **Progres**: 4 KPI *count-up* + Chart.js **Line/Area Chart** (filter tren 2024–2026), **Radar Chart** (6 dimensi), **Bar Chart** (output kuartalan), dan Growth Roadmap.
  - `/proyek` — **Proyek**: Filter kategori + pencarian + modal detail 6 proyek nyata dari MySQL (*DT Furniture Web & WMS*, *Crème & Co. Patisserie*, *Sentosa Lobster Management System*, *Futuristic IoT Sofa 3D Showcase*, *Self-Hosted Private Cloud Homelab*, *Multi-Agent AI & Automation Workflow*).
  - `/kontak` — **Kontak**: Form kontak tersimpan ke tabel `contact_messages` di MySQL dengan validasi dan notifikasi toast.
- **Command Palette (`Ctrl+K` / `Cmd+K`)** — lompat cepat ke halaman mana saja, buka CV, replay intro, atau buka AI Chat.
- **Preview & Cetak CV (ATS-Friendly PDF)** — modal pratinjau CV rapi dengan tombol *Print / Save as PDF*.
- **Fadel AI Assistant (`POST /api/ai-chat`)** — terhubung ke **Google Gemini API** menggunakan `GEMINI_API_KEY` di `.env` backend (aman, tidak terekspos ke frontend). Jika API key kosong/offline, otomatis memakai *smart local fallback* berbasis data profil Fadel.
- **Admin Mini-Dashboard (`/admin`)** — dilindungi Laravel Session Auth untuk melihat/menandai/menghapus pesan masuk dan CRUD proyek.
- **Footer Global Interaktif** — jam **WIB real-time**, sosial media neon (*Instagram `@fdlsnts4_`, GitHub `faddelsentosa-star`, TikTok `@fdlsnts4`, WhatsApp, Email + 1-click copy*), dan mini form kirim pesan cepat (`POST /api/messages`).

---

## Tech Stack

| Layer | Teknologi |
| --- | --- |
| **Backend** | PHP 8.2+, Laravel 12, Inertia Laravel |
| **Database** | MySQL 8.0 (`projects`, `experiences`, `contact_messages`, `users`) |
| **Frontend** | React, TypeScript, Inertia.js, Tailwind CSS v4 (tanpa konflik Bootstrap) |
| **Animasi & 3D** | Framer Motion, Three.js (WebGL) |
| **Visualisasi Data** | Chart.js (`react-chartjs-2`) |
| **Ikon** | `lucide-react` |

---

## Cara Menjalankan Secara Lokal

> Mendukung penuh **`php artisan serve` (`http://127.0.0.1:8000`)** maupun **Laragon Virtual Host (`http://fadel-portfolio.test`)** tanpa *hardcoded URL* di frontend dan tanpa redirect HTTPS paksa saat `APP_ENV=local`.

### 1. Clone & Instal Dependensi
```bash
git clone https://github.com/faddelsentosa-star/fadel-portfolio.git
cd fadel-portfolio

composer install
npm install
```

### 2. Konfigurasi `.env`
```bash
cp .env.example .env
php artisan key:generate
```

Sesuaikan konfigurasi database MySQL, CORS origin lokal, dan opsional API key Gemini di `.env`:
```env
APP_URL=http://fadel-portfolio.test
FRONTEND_URL=http://fadel-portfolio.test
CORS_ALLOWED_ORIGINS=http://fadel-portfolio.test,http://127.0.0.1:8000,http://localhost:8000,http://127.0.0.1:5173,http://localhost:5173

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=fadel_portfolio
DB_USERNAME=root
DB_PASSWORD=

GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash

ADMIN_EMAIL=faddelsentosa@gmail.com
ADMIN_PASSWORD=FadelAdmin2026!
```

---

## REST API v1 Endpoints & Auth Guide

Semua endpoint REST API v1 berada di bawah prefix `/api/v1/...` menggunakan **Laravel API Resources**, **FormRequest validation + sanitasi input**, **SecurityHeaders**, **CORS allowlist**, dan **rate limiting**. Seluruh error `401`, `403`, `404`, `422`, dan `429` selalu dikembalikan dalam format **JSON** terstruktur (bukan HTML).

### Format Response Konsisten
```json
{
  "status": "success",
  "message": "Projects retrieved successfully.",
  "data": [],
  "meta": { "total": 6 }
}
```

### Daftar Endpoint

| Method | Endpoint | Auth | Throttle | Keterangan |
| --- | --- | --- | --- | --- |
| `GET` | `/api/v1/profile` | Public | `60/min` | Profil publik, bahasa (`ID 100%`, `AR 80%`, `EN 40%`), dan tautan sosial |
| `GET` | `/api/v1/projects` | Public | `60/min` | Daftar proyek (mendukung `?category=`, `?search=`, `?featured=1`) |
| `GET` | `/api/v1/projects/{slug}` | Public | `60/min` | Detail proyek berdasarkan `slug` |
| `GET` | `/api/v1/experiences` | Public | `60/min` | Daftar pengalaman (mendukung `?type=Kerja\|Pendidikan\|Proyek Mandiri`) |
| `GET` | `/api/v1/skills` | Public | `60/min` | Skill terkelompok + kemampuan bahasa |
| `GET` | `/api/v1/progress` | Public | `60/min` | KPI, seri grafik 2024–2026, radar, output kuartalan, dan roadmap |
| `POST` | `/api/v1/messages` | Public | `5/min` | Kirim pesan kontak ke `contact_messages` (validasi ketat + sanitasi) |
| `POST` | `/api/v1/ai-chat` | Public | `15/min` | Fadel AI Assistant (Gemini API / smart fallback) |
| `POST` | `/api/v1/auth/login` | Public | `5/min` | Login admin → mengembalikan Bearer token **Laravel Sanctum** |
| `GET` | `/api/v1/auth/me` | `auth:sanctum` | `60/min` | Info akun admin yang sedang terautentikasi |
| `POST` | `/api/v1/auth/logout` | `auth:sanctum` | `60/min` | Mencabut (revoke) token Sanctum saat ini |
| `POST` | `/api/v1/admin/projects` | `auth:sanctum` | `60/min` | Tambah proyek baru |
| `PUT/PATCH` | `/api/v1/admin/projects/{project}` | `auth:sanctum` | `60/min` | Perbarui proyek |
| `DELETE` | `/api/v1/admin/projects/{project}` | `auth:sanctum` | `60/min` | Hapus proyek |
| `GET` | `/api/v1/admin/messages` | `auth:sanctum` | `60/min` | Daftar pesan masuk (mendukung `?unread=1&per_page=20`) |
| `PATCH` | `/api/v1/admin/messages/{message}/read` | `auth:sanctum` | `60/min` | Tandai pesan sudah/belum dibaca |
| `DELETE` | `/api/v1/admin/messages/{message}` | `auth:sanctum` | `60/min` | Hapus pesan |

> Endpoint legacy `POST /api/messages` dan `POST /api/ai-chat` tetap dipertahankan demi kompatibilitas penuh dengan frontend yang sudah ada.

### Security Headers Global
Middleware `App\Http\Middleware\SecurityHeaders` menyertakan header berikut di seluruh response:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

### Contoh Penggunaan (`curl`)

```bash
# 1. Public Read — Profil & Proyek Terfilter
curl -s http://127.0.0.1:8000/api/v1/profile
curl -s "http://127.0.0.1:8000/api/v1/projects?category=Web%20Full-Stack&search=Laravel"

# 2. Public Write — Kirim Pesan Kontak
curl -X POST http://127.0.0.1:8000/api/v1/messages \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"name":"Budi","email":"budi@example.com","subject":"Kolaborasi","message":"Halo Fadel, mari diskusi proyek web Laravel."}'

# 3. Login Admin (Laravel Sanctum) untuk mendapatkan Bearer Token
curl -X POST http://127.0.0.1:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"email":"faddelsentosa@gmail.com","password":"YOUR_ADMIN_PASSWORD","device_name":"cli"}'

# 4. Akses Admin Protected Endpoint dengan Bearer Token
curl -s http://127.0.0.1:8000/api/v1/admin/messages \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"

# 5. Logout (Revoke Token)
curl -X POST http://127.0.0.1:8000/api/v1/auth/logout \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"
```

---

### 3. Notifikasi Email Otomatis (Gmail SMTP & Filter Label `Web Portfolio`)

Setiap pesan yang masuk dari **`/kontak`**, **form Footer (`POST /api/messages`)**, maupun **`POST /api/v1/messages`** diproses oleh `App\Services\ContactMessageService`:
1. Pesan **selalu disimpan terlebih dahulu** ke tabel MySQL `contact_messages`.
2. Mengirim email HTML via Mailable `App\Mail\ContactMessageReceived` dengan:
   - **Subject:** `[FADEL.DEV] Pesan Baru dari {Nama Pengirim}`
   - **Reply-To:** alamat email pengirim (bisa langsung klik **Reply** di Gmail)
   - **Graceful fallback:** jika `MAIL_PASSWORD=` masih kosong atau SMTP gagal, pesan tetap sukses tersimpan (warning/error tercatat di `storage/logs/laravel.log`, pengunjung tidak terkena error `500`).

#### Cara Mengisi Gmail App Password (16 Digit)
1. Aktifkan **2-Step Verification** pada akun Google Anda.
2. Buka **Google Account → Security → App passwords** (atau cari *App passwords*).
3. Buat App Password baru bernama `FADEL.DEV Portfolio` → salin 16 karakter yang dihasilkan.
4. Tempel ke file `.env` lokal (jangan pernah commit `.env` ke GitHub):
   ```env
   MAIL_MAILER=smtp
   MAIL_HOST=smtp.gmail.com
   MAIL_PORT=587
   MAIL_USERNAME=faddelsentosa@gmail.com
   MAIL_PASSWORD=xxxxxxxxxxxxxxxx
   MAIL_SCHEME=tls
   MAIL_ENCRYPTION=tls
   MAIL_FROM_ADDRESS="faddelsentosa@gmail.com"
   MAIL_FROM_NAME="FADEL.DEV Portfolio"
   MAIL_CONTACT_TO="faddelsentosa+portfolio@gmail.com"
   ```
   *(Catatan Laravel 12: `config/mail.php` otomatis menormalkan `MAIL_SCHEME=tls` pada port `587` ke STARTTLS agar kompatibel dengan Symfony Mailer.)*
5. Jalankan `php artisan config:clear`.

#### Cara Membuat Label & Filter Otomatis di Gmail
1. Buka **Gmail → Settings (ikon gerigi) → See all settings → Labels → Create new label** → beri nama **`Web Portfolio`**.
2. Buka tab **Filters and Blocked Addresses → Create a new filter**:
   - **Has the words / Query:** `to:faddelsentosa+portfolio@gmail.com OR subject:"[FADEL.DEV]"`
3. Klik **Create filter** dan centang:
   - **Skip the Inbox (Archive it)**
   - **Apply the label:** `Web Portfolio`
   - **Never send it to Spam**
4. Klik **Create filter**.

---

### 4. Migrasi & Seeder MySQL
Pastikan MySQL aktif dan database `fadel_portfolio` sudah dibuat (`utf8mb4_unicode_ci`):
```sql
CREATE DATABASE fadel_portfolio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Lalu jalankan migrasi dan seeder:
```bash
php artisan migrate --seed
```

### 4. Build & Jalankan Aplikasi
```bash
# Build frontend produksi
npm run build

# Jalankan server Laravel lokal
php artisan serve
```

Untuk mode pengembangan interaktif:
```bash
# Terminal 1
php artisan serve

# Terminal 2
npm run dev
```

Akses di browser: `http://127.0.0.1:8000`
Admin Mini-Dashboard: `http://127.0.0.1:8000/admin/login`

---

## Verifikasi & Pengujian

```bash
# Type-check TypeScript
npx tsc --noEmit

# Build aset frontend Vite
npm run build

# Automated Feature Tests Laravel
php artisan test
```

---

## Push ke GitHub

Pastikan `.env`, `/vendor`, `/node_modules`, dan `/public/build` tidak ikut ter-commit (sudah diatur pada `.gitignore`):
```bash
git init
git add .
git commit -m "feat: build FADEL.DEV full-stack portfolio with Laravel 12, React, TS, Inertia & MySQL"
git branch -M main
git remote add origin https://github.com/faddelsentosa-star/fadel-portfolio.git
git push -u origin main
```

---

## Kontak

- **Nama:** Muhammad Fadel Sentosa
- **Email:** faddelsentosa@gmail.com
- **GitHub:** [faddelsentosa-star](https://github.com/faddelsentosa-star)
- **Instagram:** [@fdlsnts4_](https://instagram.com/fdlsnts4_)
- **TikTok:** [@fdlsnts4](https://tiktok.com/@fdlsnts4)
- **Lokasi:** Parung, Bogor, Jawa Barat
