@echo off
title Task Management - Frontend Server
color 0E
echo.
echo ========================================
echo   Starting Frontend Server
echo ========================================
echo.
cd /d "%~dp0frontend"
echo Current directory: %CD%
echo.
echo Installing/Checking dependencies...
call npm install
echo.
echo Starting development server...
echo Frontend will run on: http://localhost:5173
echo.
call npm run dev
pause
