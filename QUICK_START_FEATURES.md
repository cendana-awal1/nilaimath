# 🚀 QUICK START - Fitur Baru NilaiMath

## Instalasi & Setup

```bash
# 1. Pastikan sudah di folder project
cd D:\copilotdev\nilaimath

# 2. Install dependencies (atau npm install)
npm install

# 3. Jalankan development server
npm run dev

# 4. Buka browser
# http://localhost:5173
```

---

## 📖 CARA PAKAI FITUR BARU

### 1️⃣ MENGGUNAKAN MODAL (Tambah Data)

**Data Siswa:**
```
1. Klik tombol "📚 Data Siswa"
2. Klik "➕ Tambah Siswa"
3. Modal muncul dengan form
4. Isi: Nama, NIS, Kelas
5. Klik "✓ Simpan" atau bisa juga klik tombol "X" untuk batal
6. Modal otomatis tutup
7. Data muncul di tabel
```

**Input Nilai:**
```
1. Klik tombol "📝 Input Nilai"
2. Klik "➕ Tambah Nilai"
3. Modal muncul dengan form
4. Ketik nama siswa di search box → pilih dari dropdown
5. NIS & Kelas auto-fill
6. Pilih jenis penilaian: UTS, UAS, Tugas, Quiz, Praktik
7. Masukkan nilai (0-100)
8. Klik "✓ Simpan"
9. Modal tutup, data muncul di tabel, grade auto-calculated
```

### 2️⃣ PENCARIAN (SEARCH BOX) - BARU!

**Di Data Siswa:**
```
1. Lihat search box: "🔍 Cari nama, NIS, atau kelas..."
2. Ketik nama: "Adi" → tabel filter otomatis
3. Ketik NIS: "001" → tabel filter otomatis
4. Ketik kelas: "X A" → tabel filter otomatis
5. Klik tombol "X" untuk clear search
6. Tabel kembali normal
```

**Di Input Nilai:**
```
1. Lihat search box: "🔍 Cari nama, NIS, kelas, atau jenis penilaian..."
2. Ketik apa saja → tabel filter otomatis
3. Contoh: ketik "UTS" → hanya nilai UTS yang muncul
4. Contoh: ketik "90" → hanya nilai 90 yang muncul
5. Klik tombol "X" untuk clear
```

### 3️⃣ EXPORT KE EXCEL - BARU!

**Data Siswa:**
```
1. Klik tombol "📥 Export Excel" (tombol biru di sebelah "Tambah Siswa")
2. File akan auto-download: "data_siswa_[waktu].csv"
3. Buka file dengan Excel atau Google Sheets
4. Data siap untuk digunakan/print

File berisi kolom:
- No
- Nama
- NIS
- Kelas
- Tanggal Dibuat
```

**Input Nilai:**
```
1. Klik tombol "📥 Export Excel" (tombol biru di sebelah "Tambah Nilai")
2. File akan auto-download: "data_nilai_[waktu].csv"
3. Buka dengan Excel atau Google Sheets
4. Data siap digunakan

File berisi kolom:
- No
- Nama
- NIS
- Kelas
- Jenis Penilaian
- Nilai
- Grade
- Tanggal Dibuat
```

**Tips Export:**
- Jika ada filter/search aktif, hanya data yang terlihat yang di-export
- Semua grade sudah dihitung otomatis di file
- Format CSV compatible dengan Excel, Google Sheets, LibreOffice

### 4️⃣ PAGINATION - BARU!

**Menggunakan Pagination:**
```
1. Default: menampilkan 20 data per halaman
2. Ada info: "Menampilkan 1 hingga 20 dari 150 data"

Tombol Navigation:
- "<<" = Jump ke halaman 1
- "<" = Halaman sebelumnya
- "[1] [2] [3] ..." = Klik nomor untuk jump ke halaman
- ">" = Halaman berikutnya
- ">>" = Jump ke halaman terakhir (terakhir)
```

**Mengubah Ukuran:**
```
1. Lihat dropdown: "20 per halaman" (di sebelah tombol navigasi)
2. Klik dropdown
3. Pilih salah satu:
   - 10 per halaman (untuk detail lebih jelas)
   - 20 per halaman (default, balanced)
   - 50 per halaman (untuk melihat lebih banyak)
   - 100 per halaman (untuk data besar)
4. Tabel otomatis update
5. Halaman reset ke halaman 1
```

**Contoh Pagination:**
```
Jika ada 150 siswa dan pilih "10 per halaman":
- Halaman 1: siswa 1-10
- Halaman 2: siswa 11-20
- Halaman 3: siswa 21-30
- ... dst
- Halaman 15: siswa 141-150

Tombol navigasi:
[<<] [<] [1] [2] [3] [4] [5] [>] [>>]

Info: Menampilkan 1 hingga 10 dari 150 data
```

---

## 💡 PRO TIPS

### Kombinasi Fitur
```
🔥 Pro Tip 1: Search + Pagination
- Search untuk filter data (misal: cari "X A")
- Gunakan pagination untuk navigasi
- Export hasil search saja!

🔥 Pro Tip 2: Modal Workflow
- Tambah data dalam modal (tidak mengganggu tabel)
- Data muncul di tabel otomatis
- Bisa langsung tambah lagi tanpa refresh

🔥 Pro Tip 3: Export untuk Report
- Filter data dengan search
- Export ke Excel
- Buka di Excel untuk format/print
- Kirim ke admin/orang tua siswa

🔥 Pro Tip 4: Performance
- Gunakan search untuk filter besar dataset
- Ubah pagination ke 50/100 untuk lihat lebih banyak
- Jangan export semua data, filter dulu
```

---

## ⌨️ KEYBOARD SHORTCUTS

| Action | Shortcut |
|--------|----------|
| Open search | Click search box |
| Clear search | Click X button |
| Close modal | Press Escape atau click X |
| Go to first page | Click << |
| Go to last page | Click >> |
| Change page | Click page number |

---

## 🎯 COMMON WORKFLOWS

### Workflow 1: Tambah & Lihat Siswa
```
1. Klik "Tambah Siswa"
2. Isi form di modal
3. Klik "Simpan"
4. Modal tutup, siswa muncul di tabel
5. Search untuk cari siswa tertentu
6. Edit/Hapus dengan icon di tabel
```

### Workflow 2: Input Nilai Siswa
```
1. Klik "Input Nilai"
2. Klik "Tambah Nilai"
3. Search & pilih siswa dari dropdown
4. NIS & Kelas auto-fill
5. Pilih penilaian & masukkan nilai
6. Klik "Simpan"
7. Grade auto-calculated & muncul di tabel
```

### Workflow 3: Laporan/Report
```
1. Di "Data Siswa" atau "Input Nilai"
2. Gunakan search box untuk filter
3. Klik "Export Excel"
4. File download otomatis
5. Buka di Excel
6. Format/customize sesuai kebutuhan
7. Print atau share
```

### Workflow 4: Cari Siswa Tertentu
```
1. Di "Data Siswa"
2. Ketik nama siswa di search box
3. Tabel filter otomatis
4. Bisa lihat/edit/hapus siswa tertentu
5. Klik X untuk clear search
```

---

## 🚨 TROUBLESHOOTING

### Modal tidak muncul?
✅ Solusi: Refresh halaman (F5) atau cek browser console

### Search tidak bekerja?
✅ Solusi: Pastikan minimal 1 karakter diketik, jangan spasi

### Export file tidak download?
✅ Solusi: 
- Check jika download diblock browser
- Coba browser lain
- Pastikan ada minimal 1 data

### Pagination tidak berubah?
✅ Solusi:
- Refresh halaman
- Pastikan ada lebih dari 20 data
- Check dropdown "per halaman"

### Data tidak muncul setelah tambah?
✅ Solusi:
- Tunggu 1 detik, data mungkin masih loading
- Refresh F5
- Check Supabase connection

---

## 📱 MOBILE USAGE

### Fitur di Mobile
```
✅ Semua fitur berfungsi di mobile
✅ Modal full width (minus padding)
✅ Search box responsive
✅ Pagination stacked vertical
✅ Tombol ukuran touch-friendly
✅ Smooth swipe di table
```

### Tips Mobile
```
1. Gunakan portrait mode untuk lebih nyaman
2. Scroll horizontal untuk lihat seluruh tabel
3. Tap lama untuk lihat tooltip
4. Gunakan search untuk filter (lebih cepat)
5. Export dari mobile bisa langsung buka di Excel app
```

---

## ✅ CHECKLIST PEMBELAJARAN

- [ ] Bisa membuka modal form
- [ ] Bisa menggunakan search box
- [ ] Bisa menavigasi pagination
- [ ] Bisa export ke Excel
- [ ] Bisa kombinasi fitur (search + export)
- [ ] Bisa menggunakan di mobile
- [ ] Memahami workflow lengkap

---

## 🎓 NEXT STEPS

1. **Explore Fitur**: Coba semua fitur di dev server
2. **Test Data**: Tambah beberapa data dummy
3. **Search Testing**: Test pencarian berbagai kombinasi
4. **Export Testing**: Download file & buka di Excel
5. **Mobile Test**: Buka di mobile/tablet
6. **Feel Confident**: Siap untuk production!

---

## 📞 HELP NEEDED?

- **Setup issues?** → Baca INSTALLATION.md
- **Want more details?** → Baca UPDATE_FEATURES.md
- **Visual guide?** → Baca VISUAL_GUIDE.txt
- **Everything?** → Baca FINAL_SUMMARY.md

---

## 🎉 YOU'RE ALL SET!

Semua fitur baru sudah siap digunakan! Nikmati pengalaman menggunakan NilaiMath V2.0.0! 🚀

Happy grading! 📊✨
