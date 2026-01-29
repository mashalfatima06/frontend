#!/bin/bash
# Quick Start Script for ERP Frontend

echo "🚀 ERP Frontend - Quick Start"
echo "=============================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Navigate to project directory
cd "$(dirname "$0")" || exit 1

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed"
    echo ""
fi

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "⚙️  Creating .env.local from template..."
    cp .env.example .env.local
    echo "✅ .env.local created"
    echo ""
    echo "📝 Configure your backend API URL in .env.local:"
    echo "   NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api"
    echo ""
fi

echo "🎯 Starting development server..."
echo ""
echo "📱 Access the application at:"
echo "   Local:    http://localhost:3000"
echo "   Network:  http://$(hostname -I | awk '{print $1}'):3000"
echo ""
echo "📧 Demo Credentials:"
echo "   Email:    demo@example.com"
echo "   Password: password123"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
