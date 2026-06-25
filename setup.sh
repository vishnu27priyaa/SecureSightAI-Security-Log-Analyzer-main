#!/bin/bash

# SecureSight AI Setup Script for Linux/macOS

echo ""
echo "========================================"
echo " SecureSight AI - Setup Script"
echo "========================================"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "[ERROR] Python 3 is not installed or not in PATH"
    echo "Please install Python 3.8+ from https://www.python.org/"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed or not in PATH"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "[OK] Python and Node.js detected"
echo ""

# Setup Backend
echo "[SETUP] Setting up Backend..."
cd backend

if [ -d ".venv" ]; then
    echo "[INFO] Virtual environment already exists"
else
    echo "[INFO] Creating virtual environment..."
    python3 -m venv .venv
fi

echo "[INFO] Activating virtual environment..."
source .venv/bin/activate

echo "[INFO] Installing Python dependencies..."
pip install -q -r requirements.txt

echo "[OK] Backend setup complete"
cd ..
echo ""

# Setup Frontend
echo "[SETUP] Setting up Frontend..."
cd frontend

if [ -d "node_modules" ]; then
    echo "[INFO] Dependencies already installed"
else
    echo "[INFO] Installing npm dependencies..."
    npm install -q
fi

echo "[OK] Frontend setup complete"
cd ..
echo ""

echo "========================================"
echo " Setup Complete!"
echo "========================================"
echo ""
echo "To run the application:"
echo ""
echo "1. Terminal 1 - Start Backend:"
echo "   cd backend"
echo "   source .venv/bin/activate"
echo "   uvicorn main:app --reload"
echo ""
echo "2. Terminal 2 - Start Frontend:"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "Open http://localhost:5173 in your browser"
echo ""
