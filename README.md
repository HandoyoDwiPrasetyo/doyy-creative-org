# doyy creative — Official Company Website & App Publishing Hub (GitHub Pages)

Website resmi **doyy creative** berbasis static HTML/CSS/JS (zero-build) yang dirancang khusus untuk **GitHub Pages**, guna memenuhi:

1. **Company Branding & App Showcase** — Profil studio **doyy creative** beserta halaman produk resmi **Fundoy** dan **BarberPOS**.
2. **Google Cloud OAuth Consent Screen — Publish App (In Production)** — Dilengkapi halaman *Application Home Page*, *Privacy Policy* (dengan pernyataan resmi **Google API Services User Data Policy & Limited Use** serta detail scope `drive.appdata`), dan *Terms of Service* dalam HTML statis berbahasa Inggris default (+ toggle Bahasa Indonesia) agar langsung lolos crawler & reviewer Google.
3. **Google Play Console & Apple App Store** — Dilengkapi halaman *Account & Data Deletion Guide*, *Privacy Policy* per aplikasi, dan *Support Center*.

---

## Struktur Halaman

| Path | Fungsi |
| :--- | :--- |
| `/` (`index.html`) | Homepage branding **doyy creative** + showcase **Fundoy** & **BarberPOS** |
| `/apps/fundoy/` | **Application Home Page** resmi **Fundoy** (`com.fundoy.fundoy`) + transparansi Google Drive `drive.appdata` |
| `/apps/fundoy/privacy/` | **Privacy Policy Fundoy** (SQLite lokal, Google Sign-In, `drive.appdata` Limited Use, ML Kit OCR lokal, biometrik, lisensi) |
| `/apps/fundoy/terms/` | **Terms of Service Fundoy** (Trial 7 hari, Lisensi Lifetime Rp 50.000, soft-lock ramah, kepemilikan data) |
| `/apps/fundoy/data-deletion/` | **Panduan Penghapusan Akun & Data Fundoy** (Wajib untuk Google Play Data Safety & OAuth transparency) |
| `/apps/barberpos/` | Halaman produk resmi **BarberPOS** (`cashier-app`) |
| `/apps/barberpos/privacy/` | **Privacy Policy BarberPOS** |
| `/apps/barberpos/terms/` | **Terms of Service BarberPOS** |
| `/privacy/` | Kebijakan Privasi tingkat perusahaan + indeks privasi semua aplikasi |
| `/terms/` | Ketentuan Layanan tingkat perusahaan |
| `/support/` | Pusat Bantuan, Kontak Email/WhatsApp & FAQ |

> **Catatan Teknis GitHub Pages:** Seluruh path aset dan tautan internal menggunakan **relative path**, sehingga website langsung berjalan mulus baik di URL proyek (`https://<username>.github.io/<repo>/`), URL utama (`https://<username>.github.io/`), maupun custom domain (`https://doyycreative.com/`).

---

## Langkah 1: Sesuaikan Data Kontak Resmi Anda

Sebelum deploy ke produksi, perbarui kontak placeholder berikut agar sesuai dengan email/WhatsApp developer Anda:

1. Edit `assets/js/site-config.js`:
   - `supportEmail` (contoh: email developer yang sama dengan di Google Cloud / Play Console)
   - `privacyEmail`
   - `whatsappNumber` & `whatsappDisplay`
   - `githubOrgUrl` & `websiteUrl`
2. **Penting untuk Google Crawler (non-JS):** Lakukan *Find & Replace* di seluruh file `.html` untuk mengganti teks fallback `support@doyycreative.com` dan `privacy@doyycreative.com` dengan email resmi Anda, serta perbarui `USERNAME.github.io/company-profile` di `sitemap.xml`.

---

## Langkah 2: Deploy ke GitHub Pages

```bash
git init
git add .
git commit -m "Initial commit: doyy creative company profile & app legal hub"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPO>.git
git push -u origin main
```

Lalu di repository GitHub Anda:
1. Buka **Settings → Pages**.
2. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions** (workflow `.github/workflows/pages.yml` sudah siap pakai) — *atau* pilih **Deploy from a branch** → branch `main` → folder `/ (root)`.
3. Tunggu ~1 menit hingga URL aktif, misalnya:
   `https://<USERNAME>.github.io/<REPO>/`

*(Opsional)* Jika Anda memiliki custom domain (mis. `doyycreative.com`), tambahkan di **Settings → Pages → Custom domain** dan aktifkan **Enforce HTTPS**.

---

## Langkah 3: Konfigurasi Google Cloud Console → Publish App (In Production) untuk Fundoy

Buka **Google Cloud Console → APIs & Services → OAuth consent screen** (atau **Google Auth Platform → Branding / Audience**):

Misalkan base URL GitHub Pages Anda adalah `BASE_URL` (contoh: `https://<USERNAME>.github.io/<REPO>`):

| Kolom Google OAuth Consent Screen | Nilai yang Diisi |
| :--- | :--- |
| **App name** | `Fundoy` |
| **User support email** | Email Google / developer Anda (harus sama dengan di website) |
| **App logo** | Upload logo Fundoy (PNG/JPG 120×120 px) |
| **Application home page** | `BASE_URL/apps/fundoy/` *(atau `BASE_URL/`)* |
| **Application privacy policy link** | `BASE_URL/apps/fundoy/privacy/` |
| **Application terms of service link** | `BASE_URL/apps/fundoy/terms/` |
| **Authorized domains** | `github.io` *(atau custom domain Anda, mis. `doyycreative.com`)* |
| **Scopes** | `https://www.googleapis.com/auth/drive.appdata` |
| **Publishing status** | Klik **PUBLISH APP** → konfirmasi **In Production** |

### Tips Verifikasi Domain (Google Search Console)
Jika Google meminta verifikasi kepemilikan URL:
1. Buka [Google Search Console](https://search.google.com/search-console/) → **Add Property** → pilih **URL prefix** (`https://<USERNAME>.github.io/<REPO>/`).
2. Pilih metode **HTML tag**, lalu uncomment dan tempel `<meta name="google-site-verification" content="..." />` di `<head>` file `index.html`, lalu `git push`.
3. Atau unduh file `googleXXXXXXXX.html` dari Search Console dan simpan langsung di folder root repository ini, lalu `git push`.

> **Catatan Scope `drive.appdata`:** Karena Fundoy **hanya** menggunakan scope non-sensitif `https://www.googleapis.com/auth/drive.appdata` (folder tersembunyi khusus aplikasi), proses *Publish App (In Production)* jauh lebih cepat dan tidak memerlukan audit keamanan berbayar CASA Tier 2 seperti scope Drive penuh.

---

## Langkah 4: Mapping URL untuk Google Play Console & Apple App Store

### Fundoy (`com.fundoy.fundoy`)
- **Privacy Policy URL:** `BASE_URL/apps/fundoy/privacy/`
- **Delete Account / Data Deletion URL (Play Data Safety):** `BASE_URL/apps/fundoy/data-deletion/`
- **App Support / Website URL:** `BASE_URL/apps/fundoy/`
- **Developer Website:** `BASE_URL/`

### BarberPOS (`cashier-app`)
- **Privacy Policy URL:** `BASE_URL/apps/barberpos/privacy/`
- **Terms of Service URL:** `BASE_URL/apps/barberpos/terms/`
- **App Support / Website URL:** `BASE_URL/apps/barberpos/`

---

## Menambah Aplikasi Baru di Masa Depan

1. Buat folder `apps/<nama-app>/` beserta `index.html`, `privacy/index.html`, dan `terms/index.html` (bisa duplikat dari `apps/barberpos/`).
2. Tambahkan kartu aplikasi di bagian `#products` pada `index.html`, link di `privacy/index.html`, `terms/index.html`, dan `sitemap.xml`.
3. Push ke branch `main` — GitHub Pages otomatis ter-update.
