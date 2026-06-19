# QuickCart - Backend startup script (Windows PowerShell)

Write-Host "=== QuickCart Backend ===" -ForegroundColor Cyan

# Check if MongoDB is reachable
$mongoReady = $false
try {
    $tcp = New-Object System.Net.Sockets.TcpClient
    $tcp.Connect("127.0.0.1", 27017)
    $tcp.Close()
    $mongoReady = $true
    Write-Host "MongoDB is running on port 27017" -ForegroundColor Green
} catch {
    Write-Host "MongoDB is NOT running on port 27017" -ForegroundColor Yellow
}

if (-not $mongoReady) {
    # Try starting MongoDB Windows service
    $mongoService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue
    if ($mongoService) {
        Write-Host "Starting MongoDB service..." -ForegroundColor Yellow
        Start-Service MongoDB
        Start-Sleep -Seconds 3
        $mongoReady = $true
        Write-Host "MongoDB service started" -ForegroundColor Green
    }
}

if (-not $mongoReady) {
    # Try Docker
    $dockerRunning = docker info 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Starting MongoDB via Docker..." -ForegroundColor Yellow
        Set-Location $PSScriptRoot\..
        docker compose up -d
        Start-Sleep -Seconds 5
        Write-Host "MongoDB Docker container started" -ForegroundColor Green
        $mongoReady = $true
    }
}

if (-not $mongoReady) {
    Write-Host ""
    Write-Host "ERROR: MongoDB is not available!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Choose ONE of these options:" -ForegroundColor Yellow
    Write-Host "  1. Install MongoDB:  winget install MongoDB.Server"
    Write-Host "  2. Use Docker:       Start Docker Desktop, then run: docker compose up -d"
    Write-Host "  3. Use memory mode:  Set USE_MEMORY_DB=true in backend/.env (first run downloads ~600MB)"
    Write-Host ""
    exit 1
}

Set-Location $PSScriptRoot\..\backend

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    npm install
}

Write-Host "Starting backend server..." -ForegroundColor Cyan
npm run dev
