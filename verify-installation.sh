#!/bin/bash

# NilaiMath Installation Verification Script

echo ""
echo "╔══════════════════════════════════════════════════════════╗"
echo "║  📊 NilaiMath Installation Verification                 ║"
echo "╚══════════════════════════════════════════════════════════╝"
echo ""

# Counter
PASSED=0
FAILED=0

# Check Node.js
echo "🔍 Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "   ✅ Node.js installed: $NODE_VERSION"
    ((PASSED++))
else
    echo "   ❌ Node.js not found"
    echo "   Install from: https://nodejs.org"
    ((FAILED++))
fi

# Check npm
echo ""
echo "🔍 Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "   ✅ npm installed: $NPM_VERSION"
    ((PASSED++))
else
    echo "   ❌ npm not found"
    ((FAILED++))
fi

# Check pnpm
echo ""
echo "🔍 Checking pnpm..."
if command -v pnpm &> /dev/null; then
    PNPM_VERSION=$(pnpm --version)
    echo "   ✅ pnpm installed: $PNPM_VERSION"
    ((PASSED++))
else
    echo "   ⚠️  pnpm not found (but npm is available)"
    echo "   You can install: npm install -g pnpm"
    ((FAILED++))
fi

# Check project files
echo ""
echo "🔍 Checking project structure..."

if [ -f "package.json" ]; then
    echo "   ✅ package.json found"
    ((PASSED++))
else
    echo "   ❌ package.json not found"
    ((FAILED++))
fi

if [ -d "src" ]; then
    echo "   ✅ src/ directory found"
    ((PASSED++))
else
    echo "   ❌ src/ directory not found"
    ((FAILED++))
fi

if [ -f "src/App.tsx" ]; then
    echo "   ✅ App.tsx found"
    ((PASSED++))
else
    echo "   ❌ App.tsx not found"
    ((FAILED++))
fi

if [ -d "src/components" ]; then
    echo "   ✅ src/components/ found"
    ((PASSED++))
else
    echo "   ❌ src/components/ not found"
    ((FAILED++))
fi

# Check configuration files
echo ""
echo "🔍 Checking configuration files..."

if [ -f "vite.config.ts" ]; then
    echo "   ✅ vite.config.ts found"
    ((PASSED++))
else
    echo "   ❌ vite.config.ts not found"
    ((FAILED++))
fi

if [ -f "tsconfig.json" ]; then
    echo "   ✅ tsconfig.json found"
    ((PASSED++))
else
    echo "   ❌ tsconfig.json not found"
    ((FAILED++))
fi

# Check documentation
echo ""
echo "🔍 Checking documentation..."

DOCS=("README.md" "GUIDE.md" "ARCHITECTURE.md" "CHECKLIST.md" "PROJECT_SUMMARY.md")
for doc in "${DOCS[@]}"; do
    if [ -f "$doc" ]; then
        echo "   ✅ $doc found"
        ((PASSED++))
    else
        echo "   ⚠️  $doc not found"
        ((FAILED++))
    fi
done

# Check setup files
echo ""
echo "🔍 Checking setup files..."

if [ -f ".env.local.example" ]; then
    echo "   ✅ .env.local.example found"
    ((PASSED++))
else
    echo "   ⚠️  .env.local.example not found"
fi

if [ -f "SETUP_SUPABASE.sql" ]; then
    echo "   ✅ SETUP_SUPABASE.sql found"
    ((PASSED++))
else
    echo "   ⚠️  SETUP_SUPABASE.sql not found"
fi

# Check dependencies
echo ""
echo "🔍 Checking dependencies..."

if [ -d "node_modules" ]; then
    echo "   ✅ node_modules/ found"
    ((PASSED++))
else
    echo "   ⚠️  node_modules/ not found (run: npm install)"
    ((FAILED++))
fi

if grep -q '"react"' package.json; then
    echo "   ✅ React dependency found"
    ((PASSED++))
else
    echo "   ❌ React dependency not found"
    ((FAILED++))
fi

if grep -q '"@supabase/supabase-js"' package.json; then
    echo "   ✅ Supabase dependency found"
    ((PASSED++))
else
    echo "   ⚠️  Supabase dependency not in package.json"
fi

# Check environment
echo ""
echo "🔍 Checking environment setup..."

if [ -f ".env.local" ]; then
    if grep -q "VITE_SUPABASE_URL" .env.local; then
        echo "   ✅ .env.local with Supabase URL found"
        ((PASSED++))
    else
        echo "   ⚠️  .env.local exists but missing VITE_SUPABASE_URL"
        ((FAILED++))
    fi
else
    echo "   ⚠️  .env.local not found (copy from .env.local.example)"
    ((FAILED++))
fi

# Summary
echo ""
echo "╔══════════════════════════════════════════════════════════╗"
echo "║                   Verification Summary                   ║"
echo "╠══════════════════════════════════════════════════════════╣"
echo "║  ✅ Passed:  $PASSED                                      ║"
echo "║  ❌ Failed:  $FAILED                                      ║"
echo "╚══════════════════════════════════════════════════════════╝"
echo ""

if [ $FAILED -eq 0 ]; then
    echo "🎉 All checks passed! Ready to develop."
    echo ""
    echo "Next steps:"
    echo "  1. npm install (if not done)"
    echo "  2. Setup Supabase project"
    echo "  3. Create .env.local with API keys"
    echo "  4. npm run dev"
    echo ""
    exit 0
else
    echo "⚠️  Some checks failed. Please review above."
    echo ""
    echo "Troubleshooting:"
    echo "  - Node.js: https://nodejs.org"
    echo "  - pnpm: npm install -g pnpm"
    echo "  - Dependencies: npm install"
    echo "  - Docs: Check README.md"
    echo ""
    exit 1
fi
