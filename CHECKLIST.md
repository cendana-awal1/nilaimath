# ✅ NilaiMath Setup Checklist

## Pre-Setup
- [ ] Node.js installed (v16 or higher)
- [ ] pnpm installed (or npm)
- [ ] Supabase account (free at supabase.com)

## 1. Clone/Download Project
- [ ] Project folder ready at `D:\copilotdev\nilaimath`
- [ ] All source files present in `src/` folder

## 2. Database Setup
- [ ] Logged into Supabase dashboard
- [ ] Created new project
- [ ] Project setup complete (wait ~1 minute)
- [ ] Ran SQL from `SETUP_SUPABASE.sql` in SQL Editor
- [ ] Tables created:
  - [ ] `siswa` table exists
  - [ ] `nilai` table exists
- [ ] Indexes created:
  - [ ] `idx_siswa_nis`
  - [ ] `idx_siswa_nama`
  - [ ] `idx_nilai_nis`
  - [ ] `idx_nilai_penilaian`
- [ ] RLS (Row Level Security) enabled on both tables
- [ ] Policies created for all operations (SELECT, INSERT, UPDATE, DELETE)

## 3. Get API Keys
- [ ] Opened Settings > API in Supabase
- [ ] Copied Project URL
- [ ] Copied anon public key (NOT service role key)

## 4. Environment Setup
- [ ] Copied `.env.local.example` to `.env.local`
- [ ] Updated `VITE_SUPABASE_URL` with Project URL
- [ ] Updated `VITE_SUPABASE_ANON_KEY` with anon key
- [ ] `.env.local` file NOT committed to git (check .gitignore)

## 5. Install Dependencies
- [ ] Ran `pnpm install` successfully
- [ ] No npm warnings or errors
- [ ] `node_modules` folder created

## 6. Verify Installation
- [ ] Ran `pnpm dev`
- [ ] Dev server started on http://localhost:5173
- [ ] No build errors in console
- [ ] Page loads without blank screen

## 7. First Time Login
- [ ] Opened http://localhost:5173 in browser
- [ ] Clicked "Daftar" (Register) tab
- [ ] Entered name, email, password
- [ ] Account created successfully
- [ ] Redirected to dashboard
- [ ] Can see "Data Siswa" and "Input Nilai" tabs

## 8. Test Features
### Data Siswa
- [ ] Clicked "Tambah Siswa"
- [ ] Form appeared with fields: Nama, NIS, Kelas
- [ ] Entered test student data
- [ ] Clicked "Simpan"
- [ ] Student appeared in table
- [ ] Can click Edit button
- [ ] Can click Delete button

### Input Nilai
- [ ] Clicked "Input Nilai" tab
- [ ] Clicked "Tambah Nilai"
- [ ] Typed in search box (autocomplete field)
- [ ] Dropdown appeared with student suggestions
- [ ] Selected student from dropdown
- [ ] NIS and Kelas auto-filled
- [ ] Selected Jenis Penilaian
- [ ] Entered Nilai (0-100)
- [ ] Clicked "Simpan"
- [ ] Grade automatically calculated
- [ ] Data appeared in table with color-coded grade

## 9. Responsive Testing
- [ ] Tested on desktop (full width)
- [ ] Tested on tablet view (resize browser to 768px)
- [ ] Tested on mobile view (resize browser to 480px)
- [ ] Layout adapts correctly
- [ ] Navigation menu works on mobile

## 10. Authentication Testing
- [ ] Logged out (clicked logout button)
- [ ] Returned to login screen
- [ ] Can login with created account
- [ ] Session persists on page refresh
- [ ] Logout clears session

## Deployment Checklist (Optional)
- [ ] Built project: `pnpm build`
- [ ] Build successful, no errors
- [ ] `dist/` folder created
- [ ] Can deploy `dist/` to:
  - [ ] Vercel
  - [ ] Netlify
  - [ ] GitHub Pages
  - [ ] Other hosting

## Troubleshooting Checklist
If something doesn't work:
- [ ] Checked browser console (F12) for errors
- [ ] Checked `.env.local` for correct values
- [ ] Restarted dev server
- [ ] Cleared browser cache
- [ ] Checked Supabase project is running
- [ ] Verified RLS policies in Supabase
- [ ] Checked network tab for failed API calls

## Documentation Review
- [ ] Read README.md for overview
- [ ] Read GUIDE.md for usage instructions
- [ ] Read ARCHITECTURE.md for technical details
- [ ] Bookmarked these files for reference

---

## 🎉 Setup Complete!

If all checkboxes are checked, your NilaiMath application is ready to use!

### Quick Commands
```bash
# Development
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Lint code
pnpm lint
```

### Need Help?
1. Check GUIDE.md - Troubleshooting section
2. Check browser console (F12) for error messages
3. Check Supabase dashboard for database status
4. Review ARCHITECTURE.md for technical details

---

**Happy grading! 📊✨**
