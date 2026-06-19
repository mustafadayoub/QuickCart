# QuickCart - Frontend startup script (Windows PowerShell)

Write-Host "=== QuickCart Frontend ===" -ForegroundColor Cyan

Set-Location $PSScriptRoot\..\frontend

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    npm install
}

Write-Host "Starting frontend at http://localhost:3000" -ForegroundColor Cyan
npm run dev
