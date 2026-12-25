@echo off
title Money_Tracker v2.0
echo Starting Money_Tracker development server...
cd /d "%~dp0"
if not exist "node_modules" (
  echo Installing dependencies...
  call npm install
)
call npm run dev
pause
