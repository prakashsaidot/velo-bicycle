@echo off
cd /d "%~dp0"
title Velo Commuter Storefront Server
echo ========================================================
echo   VELO COMMUTER - STOREFRONT, BUILDER & ADMIN PORTAL
echo   Multi-Payment (Online, COD, EMI, UPI) & Store Dashboard
echo ========================================================
echo.
echo Storefront:  http://localhost:3000/
echo Admin Log:   http://localhost:3000/admin.html
echo Login Page:  http://localhost:3000/login.html
echo.
echo Starting local web server at http://localhost:3000 ...
echo Press Ctrl+C in this terminal window to stop the server.
echo.

:: Open default browser to the login page first
start "" "http://localhost:3000/login.html"

:: Start python HTTP server on port 3000
python -m http.server 3000 --bind 0.0.0.0

pause
