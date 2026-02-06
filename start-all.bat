@echo off
title Task Management App - Startup
color 0A
echo.
echo ========================================
echo   Task Management Application
echo ========================================
echo.
echo Starting Backend Server...
start "Backend Server" cmd /k "cd /d %~dp0backend && npm run start:dev"
echo Waiting for backend to initialize...
timeout /t 8 /nobreak >nul
echo.
echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d %~dp0frontend && npm run dev"
echo Waiting for frontend to initialize...
timeout /t 5 /nobreak >nul
echo.
echo Opening application in browser...
start "" http://localhost:5173
echo.
echo ========================================
echo   Application Started Successfully!
echo ========================================
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:3000
echo.
echo Press any key to close this window...
pause >nul
