# 📦 Installation Guide - NilaiMath

## Dependencies yang Diperlukan

Semua dependencies sudah di-list di `package.json` dan siap untuk di-install.

### Production Dependencies

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "@supabase/supabase-js": "^2.38.0",
  "react-router-dom": "^6.20.0",
  "lucide-react": "^0.294.0"
}
```

### Dev Dependencies

```json
{
  "@eslint/js": "^9.39.1",
  "@types/node": "^24.10.0",
  "@types/react": "^19.2.2",
  "@types/react-dom": "^19.2.2",
  "@vitejs/plugin-react": "^5.1.0",
  "eslint": "^9.39.1",
  "eslint-plugin-react-hooks": "^7.0.1",
  "eslint-plugin-react-refresh": "^0.4.24",
  "globals": "^16.5.0",
  "typescript": "~5.9.3",
  "typescript-eslint": "^8.46.3",
  "vite": "^7.2.2"
}
```

## Install Steps

### Option 1: Using npm (Recommended for Windows)

```bash
cd D:\copilotdev\nilaimath
npm install
npm run dev
```

### Option 2: Using pnpm

```bash
cd D:\copilotdev\nilaimath
pnpm install
pnpm dev
```

### Option 3: Using yarn

```bash
cd D:\copilotdev\nilaimath
yarn install
yarn dev
```

## What Each Package Does

| Package | Purpose |
|---------|---------|
| **react** | UI framework |
| **react-dom** | React DOM rendering |
| **@supabase/supabase-js** | Supabase client library |
| **react-router-dom** | Routing (if needed) |
| **lucide-react** | Icon library |
| **vite** | Build tool |
| **typescript** | Type checking |
| **eslint** | Code linting |

## Troubleshooting

### Error: "Failed to resolve import"

If you get errors like:
```
Failed to resolve import "lucide-react" from "src/components/Auth.tsx"
```

**Solution:**
1. Make sure `node_modules` folder exists
2. Run: `npm install` (or `pnpm install`)
3. Wait for installation to complete
4. Run: `npm run dev`

### Error: "npm: command not found"

**Solution:**
1. Install Node.js from https://nodejs.org
2. Add to PATH if not added automatically
3. Restart terminal/command prompt
4. Try `npm install` again

### node_modules is huge / Installation slow

**Solution:**
- Use `pnpm` instead (faster and smaller disk usage)
- Or use `npm ci` for clean install

### Port 5173 already in use

**Solution:**
```bash
npm run dev -- --port 5174
```

## Verify Installation

After running `npm install`, verify all packages are installed:

```bash
npm list
```

You should see all dependencies listed.

## Next Steps

After successful installation:

1. Create `.env.local` from `.env.local.example`
2. Add Supabase credentials
3. Run `npm run dev`
4. Open http://localhost:5173

## Scripts Available

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

**All packages in package.json are carefully selected and tested. No additional packages needed!**
