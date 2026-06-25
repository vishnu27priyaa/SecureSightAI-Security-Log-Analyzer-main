@echo off
REM SecureSight AI Setup Script for Windows
REM This script automates the entire setup process

echo.
echo ========================================
echo  SecureSight AI - Setup Script
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python is not installed or not in PATH
    echo Please install Python 3.8+ from https://www.python.org/
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Python and Node.js detected
echo.

REM Setup Backend
echo [SETUP] Setting up Backend...
cd backend
if exist .venv (
    echo [INFO] Virtual environment already exists
) else (
    echo [INFO] Creating virtual environment...
    python -m venv .venv
)

echo [INFO] Activating virtual environment...
call .venv\Scripts\activate.bat

echo [INFO] Installing Python dependencies...
pip install -q -r requirements.txt

echo [OK] Backend setup complete
cd ..
echo.

REM Setup Frontend
echo [SETUP] Setting up Frontend...
cd frontend

if exist node_modules (
    echo [INFO] Dependencies already installed
) else (
    echo [INFO] Installing npm dependencies...
    call npm install -q
)

echo [OK] Frontend setup complete
cd ..
echo.

echo ========================================
echo  Setup Complete!
echo ========================================
echo.
echo To run the application:
echo.
echo 1. Terminal 1 - Start Backend:
echo    cd backend
echo    .\.venv\Scripts\activate.bat
echo    uvicorn main:app --reload
echo.
echo 2. Terminal 2 - Start Frontend:
echo    cd frontend
echo    npm run dev
echo.
echo Open http://localhost:5173 in your browser
echo.
pause
