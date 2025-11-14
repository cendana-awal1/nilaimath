#!/bin/bash
# 🚀 NilaiMath Quick Start Script

echo "================================================"
echo "  📊 NilaiMath - Sistem Manajemen Nilai"
echo "================================================"
echo ""

# Check Node.js
echo "✓ Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "✗ Node.js not found. Please install from https://nodejs.org"
    exit 1
fi
echo "  Node.js version: $(node --version)"

# Check pnpm
echo ""
echo "✓ Checking pnpm..."
if ! command -v pnpm &> /dev/null; then
    echo "  pnpm not found. Installing globally..."
    npm install -g pnpm
fi
echo "  pnpm version: $(pnpm --version)"

# Install dependencies
echo ""
echo "✓ Installing dependencies..."
pnpm install

# Setup instructions
echo ""
echo "================================================"
echo "  📝 Setup Instructions"
echo "================================================"
echo ""
echo "1. Create Supabase Project:"
echo "   - Visit: https://app.supabase.com"
echo "   - Create new project"
echo ""
echo "2. Setup Database:"
echo "   - Open Supabase SQL Editor"
echo "   - Run SQL from: SETUP_SUPABASE.sql"
echo ""
echo "3. Get API Keys:"
echo "   - Go to Settings > API"
echo "   - Copy Project URL"
echo "   - Copy anon public key"
echo ""
echo "4. Create .env.local:"
echo "   cp .env.local.example .env.local"
echo "   # Edit and paste your Supabase keys"
echo ""
echo "5. Run Development Server:"
echo "   pnpm dev"
echo ""
echo "6. Open Browser:"
echo "   http://localhost:5173"
echo ""
echo "================================================"
echo "  📚 Documentation"
echo "================================================"
echo ""
echo "- README.md       - Main documentation"
echo "- GUIDE.md        - User guide & troubleshooting"
echo "- ARCHITECTURE.md - Technical architecture"
echo ""
echo "Happy grading! 🎉"
