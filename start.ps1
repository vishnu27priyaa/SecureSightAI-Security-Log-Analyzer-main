# Start Backend and Frontend in separate terminals

param(
    [switch]$Backend,
    [switch]$Frontend,
    [switch]$Both
)

function Start-Backend {
    Write-Host "Starting Backend..." -ForegroundColor Cyan
    Set-Location backend
    
    if (-not (Test-Path .venv)) {
        Write-Host "Creating virtual environment..." -ForegroundColor Yellow
        python -m venv .venv
    }
    
    Write-Host "Activating virtual environment..." -ForegroundColor Yellow
    & .\.venv\Scripts\Activate.ps1
    
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    pip install -q -r requirements.txt
    
    Write-Host "Starting FastAPI server on http://localhost:8000" -ForegroundColor Green
    uvicorn main:app --reload --host 0.0.0.0 --port 8000
}

function Start-Frontend {
    Write-Host "Starting Frontend..." -ForegroundColor Cyan
    Set-Location frontend
    
    if (-not (Test-Path node_modules)) {
        Write-Host "Installing npm dependencies..." -ForegroundColor Yellow
        npm install
    }
    
    Write-Host "Starting Vite dev server on http://localhost:5173" -ForegroundColor Green
    npm run dev
}

if ($Backend) {
    Start-Backend
}
elseif ($Frontend) {
    Start-Frontend
}
elseif ($Both) {
    Write-Host "Opening Backend in new terminal..." -ForegroundColor Cyan
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$(Get-Location)'; & '$(Get-Location)\start.ps1' -Backend"
    
    Start-Sleep -Seconds 3
    
    Write-Host "Opening Frontend in new terminal..." -ForegroundColor Cyan
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$(Get-Location)'; & '$(Get-Location)\start.ps1' -Frontend"
}
else {
    Write-Host "Usage: .\start.ps1 -Backend | -Frontend | -Both" -ForegroundColor Yellow
    Write-Host "  -Backend: Start only the backend server" -ForegroundColor Gray
    Write-Host "  -Frontend: Start only the frontend dev server" -ForegroundColor Gray
    Write-Host "  -Both: Start both in separate terminals (Windows only)" -ForegroundColor Gray
}
