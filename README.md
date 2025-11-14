# 📊 NilaiMath - Sistem Manajemen Nilai Matematika

Aplikasi web modern untuk mengelola nilai siswa matematika dengan fitur autocomplete dan design yang responsif.

## 🎯 Fitur Utama

- ✅ **Autentikasi Aman** - Login/Register dengan Supabase Auth
- 📚 **Manajemen Data Siswa** - CRUD lengkap untuk data siswa
- 📝 **Input Nilai** - Form dengan autocomplete siswa
- 🔍 **Autocomplete Smart** - Autocomplete berdasarkan nama atau NIS
- 🎨 **UI Modern** - Design responsif dan mobile-friendly
- 📊 **Grading System** - Otomatis menghitung grade A-E
- 📱 **Mobile Optimized** - Bekerja sempurna di semua perangkat

## 🛠️ Stack Teknologi

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **Backend**: Supabase (PostgreSQL)
- **UI Icons**: Lucide React
- **Styling**: CSS3 (Modern Grid & Flexbox)

## 📋 Prasyarat

- Node.js >= 16
- Akun Supabase (gratis di https://supabase.com)
- npm atau pnpm

## 🚀 Setup Awal

### 1. Buat Project Supabase

1. Kunjungi https://app.supabase.com
2. Buat project baru
3. Copy URL dan API Key ke `.env.local` nanti

### 2. Buat Tabel di Supabase

Jalankan SQL queries di Supabase SQL Editor:

#### Tabel Siswa
```sql
CREATE TABLE siswa (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nama VARCHAR NOT NULL,
  nis VARCHAR NOT NULL UNIQUE,
  kelas VARCHAR NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_siswa_nis ON siswa(nis);
CREATE INDEX idx_siswa_nama ON siswa(nama);
```

#### Tabel Nilai
```sql
CREATE TABLE nilai (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  siswa_id UUID REFERENCES siswa(id) ON DELETE CASCADE,
  nama VARCHAR NOT NULL,
  nis VARCHAR NOT NULL,
  kelas VARCHAR NOT NULL,
  jenis_penilaian VARCHAR NOT NULL,
  nilai DECIMAL(5, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_nilai_nis ON nilai(nis);
CREATE INDEX idx_nilai_penilaian ON nilai(jenis_penilaian);
```

#### Row Level Security (RLS)

```sql
ALTER TABLE siswa ENABLE ROW LEVEL SECURITY;
ALTER TABLE nilai ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all siswa"
  ON siswa FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Users can insert siswa"
  ON siswa FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Users can update siswa"
  ON siswa FOR UPDATE
  USING (auth.role() = 'authenticated');

CREATE POLICY "Users can delete siswa"
  ON siswa FOR DELETE
  USING (auth.role() = 'authenticated');

CREATE POLICY "Users can view all nilai"
  ON nilai FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Users can insert nilai"
  ON nilai FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Users can update nilai"
  ON nilai FOR UPDATE
  USING (auth.role() = 'authenticated');

CREATE POLICY "Users can delete nilai"
  ON nilai FOR DELETE
  USING (auth.role() = 'authenticated');
```

### 3. Install Dependencies

```bash
npm install
```

atau jika sudah punya pnpm:

```bash
pnpm install
```

⚠️ **IMPORTANT**: Jika mendapat error "Failed to resolve import lucide-react":
1. Pastikan sudah menjalankan `npm install` (atau `pnpm install`)
2. Tunggu hingga selesai (tidak ada error)
3. Baru jalankan `npm run dev`
4. Cek INSTALLATION.md untuk troubleshooting lebih detail

**Semua dependencies sudah di package.json:**
- ✅ react 19.2.0
- ✅ @supabase/supabase-js 2.38.0
- ✅ lucide-react 0.294.0

### 4. Setup Environment Variables

Buat file `.env.local` di root project:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 5. Jalankan Development Server

```bash
pnpm dev
```

## 📚 Penggunaan

### 1. Registrasi & Login
- Klik tombol "Daftar" untuk membuat akun baru
- Atau gunakan akun yang sudah ada untuk login

### 2. Manage Data Siswa
- Klik "Data Siswa" di navbar
- Klik "Tambah Siswa" untuk menambah data
- Edit atau hapus siswa yang sudah ada

### 3. Input Nilai
- Klik "Input Nilai" di navbar
- Klik "Tambah Nilai"
- Ketik nama atau NIS siswa untuk autocomplete
- Isi jenis penilaian dan nilai
- Grade otomatis dihitung

## 🎨 Design Features

- **Gradient Purple**: Modern color scheme
- **Responsive Layout**: Mobile, tablet, desktop
- **Smooth Animations**: Transisi yang smooth
- **Accessible**: Keyboard navigation support

## 📊 Grade System

- **A**: 85-100
- **B**: 70-84
- **C**: 60-69
- **D**: 50-59
- **E**: < 50

## 📦 Build untuk Production

```bash
pnpm build
```

---

**Dibuat dengan ❤️ menggunakan React + Supabase**
