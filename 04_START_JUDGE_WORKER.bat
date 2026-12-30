@echo off
cd /d "%~dp0backend"
if not exist ".venv\Scripts\python.exe" (echo Run 01_SETUP_WINDOWS.bat first. & pause & exit /b 1)
echo Configure JUDGE0_URL in backend\.env before running this.
".venv\Scripts\python.exe" manage.py process_submissions
pause
