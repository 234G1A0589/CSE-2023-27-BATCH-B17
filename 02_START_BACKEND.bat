@echo off
cd /d "%~dp0backend"
if not exist ".venv\Scripts\python.exe" (echo Run 01_SETUP_WINDOWS.bat first. & pause & exit /b 1)
echo CodePulse SRIT backend: http://127.0.0.1:8000/api/health/
".venv\Scripts\python.exe" manage.py runserver 127.0.0.1:8000
pause
