@echo off
echo ========================================
echo MEDIS Backend Server Starter
echo ========================================
echo.

cd backend

echo Checking .env configuration...
if not exist .env (
    echo ERROR: .env file not found!
    echo Please create backend/.env file with your MySQL credentials
    pause
    exit /b 1
)

echo.
echo Starting backend server...
echo Backend will run on http://localhost:5000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

npm run dev
