-- NilaiMath Database Setup Script
-- Run this in Supabase SQL Editor

-- ==========================================
-- 1. CREATE TABLES
-- ==========================================

CREATE TABLE siswa (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nama VARCHAR NOT NULL,
  nis VARCHAR NOT NULL UNIQUE,
  kelas VARCHAR NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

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

-- ==========================================
-- 2. CREATE INDEXES
-- ==========================================

CREATE INDEX idx_siswa_nis ON siswa(nis);
CREATE INDEX idx_siswa_nama ON siswa(nama);
CREATE INDEX idx_nilai_nis ON nilai(nis);
CREATE INDEX idx_nilai_penilaian ON nilai(jenis_penilaian);

-- ==========================================
-- 3. ENABLE ROW LEVEL SECURITY
-- ==========================================

ALTER TABLE siswa ENABLE ROW LEVEL SECURITY;
ALTER TABLE nilai ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- 4. CREATE POLICIES FOR SISWA
-- ==========================================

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

-- ==========================================
-- 5. CREATE POLICIES FOR NILAI
-- ==========================================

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

-- ==========================================
-- 6. SUCCESS MESSAGE
-- ==========================================

-- All tables and policies have been created successfully!
-- You can now start using the NilaiMath application.
