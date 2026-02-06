@echo off
title Task Management - Backend Server
color 0B
echo.
echo ========================================
echo   Starting Backend Server
echo ========================================
echo.
cd /d "%~dp0backend"
echo Current directory: %CD%
echo.
echo Installing/Checking dependencies...
call npm install
echo.
echo Starting development server...
echo Backend will run on: http://localhost:3000
echo.
call npm run start:dev
pause
