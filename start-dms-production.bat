@echo off
REM DMS Production Mode - Single Server Startup
REM This runs DMS with the built frontend served by the backend

pushd "%~dp0"

echo ========================================
echo    DMS - Production Mode
echo ========================================
echo.

REM Check if build folder exists
if not exist "%~dp0build" (
    echo ERROR: Build folder not found!
    echo.
    echo Please build the frontend first:
    echo   npm run build
    echo.
    pause
    exit /b 1
)

echo.
echo Backend + Frontend: http://10.163.253.16:5000
echo.

REM Start the server
if not exist "node_modules\cors" (
    echo Installing server dependencies...
    call npm install --prefix "%~dp0server"
    if errorlevel 1 (
        echo ERROR: Failed to install server dependencies.
        pause
        popd
        exit /b 1
    )
)
start "DMS Production" /D "%~dp0server" cmd /k "npm start"

echo.
echo ===========================================
echo DMS is starting in production mode...
echo.
echo Open your browser to: http://10.163.253.16:5000
echo.
echo Keep the server window open while using DMS.
echo ===========================================
echo.
popd
pause
