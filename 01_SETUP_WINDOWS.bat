@echo off
setlocal
cd /d "%~dp0"
echo CodePulse SRIT - first-time setup
echo.
where node.exe >nul 2>&1 || (echo Node.js not found. Install Node.js LTS first. & goto :fail)
where npm.cmd >nul 2>&1 || (echo npm not found. Install Node.js LTS first. & goto :fail)
if not exist "backend\.venv\Scripts\python.exe" (
  py -3.12 --version >nul 2>&1
  if not errorlevel 1 (
    py -3.12 -m venv backend\.venv
  ) else (
    py -3.13 --version >nul 2>&1
    if errorlevel 1 (echo Install Python 3.12 or 3.13 first. & goto :fail)
    py -3.13 -m venv backend\.venv
  )
)
if not exist "backend\.venv\Scripts\python.exe" goto :fail
pushd backend
".venv\Scripts\python.exe" -m pip install -r requirements.txt
if errorlevel 1 (popd & goto :fail)
if not exist ".env" copy ".env.example" ".env" >nul
".venv\Scripts\python.exe" manage.py migrate
if errorlevel 1 (popd & goto :fail)
echo Choose a local demo password when prompted. Do NOT use your real password.
".venv\Scripts\python.exe" manage.py seed_demo
if errorlevel 1 (popd & goto :fail)
popd
pushd frontend
call npm.cmd install --include=optional
if errorlevel 1 (popd & goto :fail)
popd
echo.
echo Setup complete. Start 02_START_BACKEND.bat and 03_START_FRONTEND.bat.
pause
exit /b 0
:fail
echo.
echo Setup stopped. Read the error above.
pause
exit /b 1
