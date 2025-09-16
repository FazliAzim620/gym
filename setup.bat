@echo off
echo 🏋️ Setting up GymForce Gym Management System...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ and try again.
    pause
    exit /b 1
)

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python 3 is not installed. Please install Python 3.8+ and try again.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed!

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
npm install

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
pip install -r requirements.txt
cd ..

REM Create environment file if it doesn't exist
if not exist backend\.env (
    echo 📝 Creating environment file...
    copy backend\env.example backend\.env
    echo ⚠️  Please edit backend\.env with your configuration before running the application.
)

echo 🎉 Setup complete!
echo.
echo To start the application:
echo 1. Edit backend\.env with your configuration
echo 2. Start the backend: cd backend ^&^& python main.py
echo 3. Start the frontend: npm run dev
echo.
echo Or use Docker: docker-compose up
echo.
echo Access the application at:
echo - Frontend: http://localhost:3000
echo - Backend API: http://localhost:8000
echo - API Documentation: http://localhost:8000/docs
pause
