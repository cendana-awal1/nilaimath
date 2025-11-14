# ⚡ NilaiMath - Quick Reference Card

## 🚀 One-Minute Setup

```bash
# 1. Install
pnpm install

# 2. Setup Supabase project (web)
# - Create at supabase.com
# - Run SETUP_SUPABASE.sql in SQL Editor

# 3. Configure
cp .env.local.example .env.local
# Edit with Supabase keys

# 4. Run
pnpm dev
# → http://localhost:5173
```

## 📚 Essential Docs

| Need | File |
|------|------|
| Setup | README.md |
| Usage | GUIDE.md |
| Tech | ARCHITECTURE.md |
| Verify | CHECKLIST.md |
| Features | PROJECT_SUMMARY.md |

## 🎯 Key URLs

| Purpose | URL |
|---------|-----|
| Supabase | https://app.supabase.com |
| Dev Server | http://localhost:5173 |
| React Docs | https://react.dev |
| Vite Docs | https://vitejs.dev |

## 🔑 Environment Variables

```env
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJxxx...
```

## 📊 Database Tables

### siswa
```sql
id | nama | nis | kelas | created_at
```

### nilai
```sql
id | nama | nis | kelas | jenis_penilaian | nilai | created_at
```

## 🎨 Design

- **Primary Color**: #667eea (Purple)
- **Theme**: Modern, gradient-based
- **Mobile**: Fully responsive
- **Grade Colors**: A(Green) B(Blue) C(Orange) D(Red) E(Purple)

## 🔐 Grade Scale

| Grade | Range | Color |
|-------|-------|-------|
| A | 85-100 | 🟢 |
| B | 70-84 | 🔵 |
| C | 60-69 | 🟠 |
| D | 50-59 | 🔴 |
| E | <50 | 🟣 |

## 🧩 Components

```
App
├── Auth (Login/Register)
└── Dashboard
    ├── DataSiswa (Student CRUD)
    └── InputNilai (Grade Input + Autocomplete)
```

## ⚙️ Tech Stack

- **React 19** - UI
- **TypeScript 5.9** - Types
- **Vite 7.2** - Build
- **Supabase** - Backend
- **Lucide** - Icons
- **CSS3** - Styling

## 🚦 Common Commands

```bash
pnpm dev         # Dev server
pnpm build       # Production build
pnpm preview     # Preview build
pnpm lint        # Check code style
```

## 🔧 File Structure

```
src/
├── components/
│   ├── Auth.tsx
│   ├── Dashboard.tsx
│   ├── DataSiswa.tsx
│   └── InputNilai.tsx
├── App.tsx
├── supabaseConfig.ts
└── index.css
```

## ✨ Features Checklist

- ✅ Authentication (login/register)
- ✅ Student CRUD (create, read, update, delete)
- ✅ Grade input with autocomplete
- ✅ Auto grade calculation (A-E)
- ✅ Responsive design
- ✅ Real-time database sync
- ✅ Row Level Security
- ✅ Form validation

## 🚨 Emergency Help

| Problem | Solution |
|---------|----------|
| White screen | Check console (F12) for errors |
| Can't connect Supabase | Verify .env.local keys |
| No suggestions in search | Add students first |
| Grade not calculating | Check value is 0-100 |
| Mobile menu not working | Clear cache (Ctrl+Shift+Del) |

## 📱 Responsive Sizes

- **Desktop**: ≥ 1024px
- **Tablet**: 768px - 1023px
- **Mobile**: < 768px

## 🎓 Workflow Examples

### Add Student
```
Data Siswa → Tambah Siswa 
→ Fill Form → Simpan
```

### Input Grade
```
Input Nilai → Tambah Nilai
→ Search Student → Select
→ Pick Type → Enter Grade → Simpan
```

### Edit Grade
```
Input Nilai → Click Edit Icon
→ Modify → Click Update
```

### Delete
```
Click Delete Icon → Confirm
```

## 🔒 Security Features

- JWT authentication
- Password hashing (bcrypt)
- Row Level Security (RLS)
- HTTPS enforced
- Environment variables protected

## 📞 Getting Help

1. Check INDEX.md for docs map
2. Search GUIDE.md for troubleshooting
3. Review ARCHITECTURE.md for tech
4. Check browser console (F12)
5. Verify .env.local setup

## ✅ Pre-Launch Checklist

- [ ] Node.js installed
- [ ] Dependencies installed (pnpm install)
- [ ] Supabase project created
- [ ] Database tables created
- [ ] API keys in .env.local
- [ ] Dev server running (pnpm dev)
- [ ] Can login
- [ ] Can add student
- [ ] Can input grade
- [ ] Autocomplete works

## 💾 Important Files

| File | Purpose |
|------|---------|
| .env.local | Supabase credentials |
| src/supabaseConfig.ts | Client setup |
| SETUP_SUPABASE.sql | Database script |
| GUIDE.md | Help & troubleshooting |

## 🎉 You're Ready!

Your NilaiMath app is ready to manage grades! 📊

---

**Built with React + Supabase** ❤️
