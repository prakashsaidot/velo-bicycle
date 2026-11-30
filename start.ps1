# Velo Commuter Storefront Launcher
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "  VELO COMMUTER - STOREFRONT & CUSTOM BUILDER" -ForegroundColor Green
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Starting local web server at http://localhost:3000 ..." -ForegroundColor Yellow
Write-Host "Press Ctrl+C to terminate the server." -ForegroundColor Gray
Write-Host ""

# Launch default browser
Start-Process "http://localhost:3000"

# Start Python local server
python -m http.server 3000
