@echo off
title PRNG Toolkit Dev Server
echo ===================================================
echo   PRNG Toolkit: The Science of Chaos
echo   Starting Next.js Server on http://localhost:3040
echo ===================================================
echo.

cd /d "%~dp0"

if not exist node_modules (
  echo node_modules not found. Running npm install...
  call npm install
)

echo Starting development server on port 3040...
call npm run dev

if errorlevel 1 (
  echo.
  echo Server stopped or encountered an error.
  pause
)
