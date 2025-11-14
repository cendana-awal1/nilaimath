# 🚀 NilaiMath - Panduan Lengkap

## 📖 Daftar Isi
1. [Setup Awal](#setup-awal)
2. [Fitur Aplikasi](#fitur-aplikasi)
3. [Cara Menggunakan](#cara-menggunakan)
4. [Troubleshooting](#troubleshooting)

---

## Setup Awal

### Step 1: Persiapan
```bash
# Clone atau download project
cd nilaimath

# Install dependencies
pnpm install

# atau jika menggunakan npm
npm install
```

### Step 2: Setup Supabase
1. Buka https://app.supabase.com
2. Buat project baru (tunggu proses selesai ~1 menit)
3. Di sidebar kiri, klik "SQL Editor"
4. Klik "New Query"
5. Copy-paste isi file `SETUP_SUPABASE.sql`
6. Klik "Run" atau Ctrl+Enter

### Step 3: Dapatkan API Keys
1. Di sidebar Supabase, klik "Settings" > "API"
2. Copy nilai berikut:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public** → `VITE_SUPABASE_ANON_KEY`

### Step 4: Buat .env.local
```bash
# Copy template
cp .env.local.example .env.local

# Edit .env.local dan isi dengan values dari Supabase
```

### Step 5: Jalankan Aplikasi
```bash
pnpm dev
```

Buka http://localhost:5173

---

## Fitur Aplikasi

### 🔐 Authentication
- **Registrasi**: Email dan password, tidak perlu verifikasi email untuk development
- **Login**: Gunakan email & password yang didaftarkan
- **Logout**: Klik ikon logout di navbar kanan

### 📚 Data Siswa
- **Tambah Siswa**: Klik tombol "Tambah Siswa"
  - Isi: Nama, NIS (unik), Kelas
  - Klik "Simpan"
- **Edit Siswa**: Klik ikon edit di tabel
  - Update data
  - Klik "Update"
- **Hapus Siswa**: Klik ikon hapus
  - Konfirmasi hapus
  - Data nilai siswa akan ikut terhapus (cascade delete)

### 📝 Input Nilai
- **Tambah Nilai**:
  1. Klik "Tambah Nilai"
  2. Ketik nama atau NIS siswa di search box
  3. Dropdown otomatis muncul → pilih siswa
  4. NIS dan Kelas otomatis terisi
  5. Pilih Jenis Penilaian (UTS, UAS, Tugas, Quiz, Praktik)
  6. Isi Nilai (0-100)
  7. Klik "Simpan"
  8. Grade A-E otomatis muncul di tabel

- **Edit Nilai**: Klik ikon edit → ubah → klik "Update"
- **Hapus Nilai**: Klik ikon hapus → konfirmasi

### 🎯 Grade System
| Grade | Range | Keterangan |
|-------|-------|-----------|
| **A** | 85-100 | Sangat Baik |
| **B** | 70-84 | Baik |
| **C** | 60-69 | Cukup |
| **D** | 50-59 | Kurang |
| **E** | <50 | Gagal |

---

## Cara Menggunakan

### Workflow Typical

#### 1️⃣ Setup Data Siswa (First Time)
```
Dashboard → Data Siswa → Tambah Siswa
↓
Input nama, NIS, kelas
↓
Klik Simpan
↓
Ulangi untuk semua siswa
```

#### 2️⃣ Input Nilai Siswa
```
Dashboard → Input Nilai → Tambah Nilai
↓
Cari siswa (ketik nama/NIS)
↓
Pilih dari dropdown
↓
NIS & Kelas otomatis terisi
↓
Pilih jenis penilaian
↓
Input nilai
↓
Klik Simpan
↓
Grade otomatis muncul
```

#### 3️⃣ Update Nilai
```
Input Nilai → Klik ikon edit
↓
Ubah data yang diperlukan
↓
Klik Update
↓
Data terupdate + grade recalculate
```

---

## Tips & Tricks

### 🎨 Interface Tips
- Gunakan **dark mode** browser untuk reading yang lebih nyaman
- Responsive di **semua ukuran layar** (mobile, tablet, desktop)
- Tombol hover effects menunjukkan interaktif

### ⚡ Performance Tips
- Data disimpan **real-time** ke Supabase
- Autocomplete search bekerja **instant**
- Tidak perlu manual refresh, UI update otomatis

### 🔒 Security Tips
- Setiap user login terisolasi (Row Level Security)
- Password tidak pernah dikirim ke front-end
- Session auto-logout jika tab ditutup

---

## Troubleshooting

### ❌ Error: "Can't reach Supabase URL"
**Solusi:**
1. Cek `.env.local` path benar
2. Cek VITE_SUPABASE_URL tidak ada typo
3. Restart development server: `pnpm dev`

### ❌ Error: "Invalid API Key"
**Solusi:**
1. Login ke https://app.supabase.com
2. Klik Settings > API
3. Copy ulang `anon key` (bukan `service_role key`)
4. Paste ke `.env.local` VITE_SUPABASE_ANON_KEY
5. Restart server

### ❌ Login gagal padahal email benar
**Solusi:**
1. Cek tabel `auth.users` di Supabase sudah ada user
2. Pastikan password tepat (case-sensitive)
3. Coba register email baru
4. Jika perlu reset, buka Supabase > Auth > Users > delete user

### ❌ Data tidak muncul di tabel
**Solusi:**
1. Cek tabel `siswa` & `nilai` sudah dibuat (jalankan SQL di SETUP_SUPABASE.sql)
2. Cek sudah login (token valid)
3. Buka browser console (F12) lihat error
4. Cek RLS policies di Supabase > Authentication > Policies

### ❌ Autocomplete tidak bekerja
**Solusi:**
1. Pastikan sudah ada data siswa (Data Siswa tab)
2. Cek nilai di search box cocok dengan nama/NIS
3. Refresh halaman (F5)
4. Clear browser cache (Ctrl+Shift+Delete)

### ❌ Nilai tidak bisa disimpan
**Solusi:**
1. Cek nilai harus 0-100
2. Cek semua field sudah diisi
3. Cek siswa sudah dipilih dari dropdown
4. Buka F12 console lihat error message

---

## 📞 Support

Jika masalah berlanjut:
1. Buka Supabase dashboard
2. Cek status project di bagian "Project Status"
3. Cek error log di sidebar

---

**Happy grading! 🎉**
