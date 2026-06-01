@echo off
echo Starting AlgoDriven Compress Setup...

REM Check if node is installed
node -v >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed or not in your PATH. Please install Node.js to run this project.
    pause
    exit /b
)

REM Check if node_modules exists, if not run npm install
IF NOT EXIST "node_modules\" (
    echo Installing project dependencies... This may take a minute.
    call npm install
) ELSE (
    echo Dependencies are already installed. Skipping npm install.
)

echo Starting development server...
echo The app will open in your default browser shortly.
call npm run dev -- --open

pause
