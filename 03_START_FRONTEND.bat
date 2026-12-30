@echo off
cd /d "%~dp0frontend"
if not exist "node_modules" (echo Run 01_SETUP_WINDOWS.bat first. & pause & exit /b 1)
echo Open http://localhost:5173/ when Vite is ready.
call npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort
pause
