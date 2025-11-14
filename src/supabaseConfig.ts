import { createClient } from '@supabase/supabase-js'

// Ganti dengan URL dan KEY Supabase Anda
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || ''
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export interface Siswa {
  id?: string
  nama: string
  nis: string
  kelas: string
  created_at?: string
}

export interface Nilai {
  id?: string
  siswa_id?: string
  nama: string
  nis: string
  kelas: string
  jenis_penilaian: string
  nilai: number
  created_at?: string
}
