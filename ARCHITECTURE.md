<!-- 📊 NilaiMath Architecture & Features -->

# Project Structure

```
nilaimath/
├── src/
│   ├── components/
│   │   ├── Auth.tsx              # Login & Register
│   │   ├── Auth.css              # Auth styling
│   │   ├── Dashboard.tsx          # Main app shell
│   │   ├── Dashboard.css          # Dashboard styling
│   │   ├── DataSiswa.tsx          # Student data management
│   │   ├── DataSiswa.css          # Student table styling
│   │   ├── InputNilai.tsx         # Grade input with autocomplete
│   │   └── InputNilai.css         # Grade input styling
│   ├── App.tsx                    # Main app component
│   ├── App.css                    # Global app styles
│   ├── main.tsx                   # React entry point
│   ├── index.css                  # Global styles
│   └── supabaseConfig.ts          # Supabase client setup
├── .env.local.example             # Environment template
├── SETUP_SUPABASE.sql             # Database setup SQL
├── GUIDE.md                       # User guide
├── README.md                      # Main documentation
└── vite.config.ts                 # Vite configuration
```

## Component Architecture

### Auth Component
```
┌─────────────────────────────────┐
│         Auth Component           │
├─────────────────────────────────┤
│                                 │
│  Tabs: Login | Register         │
│                                 │
│  Form Fields:                   │
│  - Email                        │
│  - Password (toggle show/hide)  │
│  - Name (register only)         │
│                                 │
│  Integration: Supabase Auth     │
└─────────────────────────────────┘
```

### Dashboard Component
```
┌──────────────────────────────────────┐
│            Navbar                     │
│  Logo | Data Siswa | Input Nilai | Logout │
├──────────────────────────────────────┤
│                                      │
│     DataSiswa OR InputNilai          │
│     (Based on active tab)            │
│                                      │
└──────────────────────────────────────┘
```

### DataSiswa Component
```
┌──────────────────────────────────────┐
│     Header: Data Siswa | + Tambah    │
├──────────────────────────────────────┤
│                                      │
│  [Optional Form] - Add/Edit Siswa   │
│  - Nama input                        │
│  - NIS input                         │
│  - Kelas select                      │
│  - Buttons: Save, Cancel             │
│                                      │
│  [Table]                            │
│  No | Nama | NIS | Kelas | Aksi    │
│  1  | Adi  | 001 | X A   | ✏️ 🗑️ |
│     | ...  | ... | ...   | ... |
│                                      │
└──────────────────────────────────────┘
```

### InputNilai Component
```
┌──────────────────────────────────────┐
│     Header: Input Nilai | + Tambah   │
├──────────────────────────────────────┤
│                                      │
│  [Optional Form] - Add/Edit Nilai   │
│  - Search Siswa (autocomplete)      │
│    └─ Dropdown: Nama | NIS | Kelas  │
│  - NIS (readonly, auto-filled)      │
│  - Kelas (readonly, auto-filled)    │
│  - Jenis Penilaian (select)         │
│  - Nilai (0-100 number)             │
│  - Buttons: Save, Cancel             │
│                                      │
│  [Table]                            │
│  No | Nama | NIS | Kelas | Penilaian │ Nilai | Grade | Aksi │
│  1  | Adi  | 001 | X A   | UTS      │ 85    | A    │ ✏️ 🗑️ │
│     | ...  | ... | ...   | ...      │ ...   | ...  │ ... │
│                                      │
└──────────────────────────────────────┘
```

## Database Schema

### Table: siswa
```sql
id (UUID, PK)
├── nama (VARCHAR)
├── nis (VARCHAR, UNIQUE)
├── kelas (VARCHAR)
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)

Indexes: idx_siswa_nis, idx_siswa_nama
RLS: ✓ Enabled
```

### Table: nilai
```sql
id (UUID, PK)
├── siswa_id (UUID, FK → siswa.id)
├── nama (VARCHAR)
├── nis (VARCHAR)
├── kelas (VARCHAR)
├── jenis_penilaian (VARCHAR)
├── nilai (DECIMAL)
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)

Indexes: idx_nilai_nis, idx_nilai_penilaian
RLS: ✓ Enabled
```

## Authentication Flow

```
┌────────────────┐
│  User Visits   │
│   nilaimath    │
└────────┬───────┘
         │
         ▼
┌──────────────────────┐
│  Check Session       │
│  supabase.auth       │
│  .getSession()       │
└──────────┬───────────┘
           │
    ┌──────┴──────┐
    │             │
    ▼             ▼
  ✓ User      ✗ No User
  │           │
  │           ▼
  │       Auth Screen
  │       (Login/Register)
  │           │
  │           ▼
  │       supabase.auth
  │       .signInWithPassword()
  │           │
  │           ▼
  │       ✓ Success
  │           │
  └───────────┴─────┐
                    ▼
            Dashboard Screen
            - DataSiswa Tab
            - InputNilai Tab
```

## API Interactions

### Read Data
```typescript
// Get all siswa
supabase
  .from('siswa')
  .select('*')
  .order('created_at', { ascending: false })

// Get all nilai
supabase
  .from('nilai')
  .select('*')
  .order('created_at', { ascending: false })
```

### Create Data
```typescript
// Add siswa
supabase
  .from('siswa')
  .insert([{ nama, nis, kelas }])

// Add nilai
supabase
  .from('nilai')
  .insert([{ nama, nis, kelas, jenis_penilaian, nilai }])
```

### Update Data
```typescript
// Update siswa
supabase
  .from('siswa')
  .update(formData)
  .eq('id', editId)

// Update nilai
supabase
  .from('nilai')
  .update(formData)
  .eq('id', editId)
```

### Delete Data
```typescript
// Delete siswa
supabase
  .from('siswa')
  .delete()
  .eq('id', id)

// Delete nilai
supabase
  .from('nilai')
  .delete()
  .eq('id', id)
```

## Features Breakdown

### 🔍 Autocomplete Search
```
User Types "Adi"
    ▼
Filter siswa list
(nama OR nis LIKE "Adi")
    ▼
Show suggestions dropdown
    ▼
User clicks suggestion
    ▼
Auto-fill: nama, nis, kelas
```

### 📊 Grade Calculation
```
Input nilai: 85
    ▼
Calculate grade:
- 85-100 → A
- 70-84  → B
- 60-69  → C
- 50-59  → D
- < 50   → E
    ▼
Display in table with color
- A: Green
- B: Blue
- C: Orange
- D: Red
- E: Purple
```

### 🔐 Row Level Security
```
User logs in
    ▼
Supabase creates JWT token
    ▼
All queries include:
WHERE auth.uid() = current_user
    ▼
Only user's data accessible
No cross-user data leaks
```

## Responsive Design

### Desktop (≥1024px)
- Navbar: horizontal with all buttons
- Table: full width
- Form: side-by-side inputs

### Tablet (768px - 1023px)
- Navbar: horizontal but compact
- Table: scrollable
- Form: responsive grid

### Mobile (<768px)
- Navbar: hamburger menu
- Table: stacked cards or scrollable
- Form: full-width inputs stacked
- Font: smaller for better fit

## Performance Optimizations

1. **React Hooks**
   - `useState`: Component state management
   - `useEffect`: Data fetching on mount

2. **Code Splitting**
   - Separate components for maintainability

3. **Database**
   - Indexes on frequently searched columns
   - RLS prevents unnecessary data transfer

4. **UI**
   - CSS transitions (hardware accelerated)
   - No heavy animations on initial load

## Security Features

1. **Authentication**
   - Supabase Auth (JWT tokens)
   - Secure password hashing (bcrypt)

2. **Authorization**
   - Row Level Security (RLS)
   - User can only see own data

3. **Validation**
   - Client-side: form validation
   - Server-side: Supabase constraints

4. **API**
   - HTTPS only (Supabase default)
   - CORS configured
   - API keys rotatable

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile Safari (iOS 14+)
- Mobile Chrome (Android 9+)

---

**Architecture designed for scalability, security, and user experience! 🚀**
