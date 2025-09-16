#!/bin/bash

# GymForce Setup Script
echo "🏋️ Setting up GymForce Gym Management System..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ and try again."
    exit 1
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8+ and try again."
    exit 1
fi

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL 12+ and try again."
    exit 1
fi

echo "✅ Prerequisites check passed!"

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
npm install

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
pip install -r requirements.txt
cd ..

# Create environment file if it doesn't exist
if [ ! -f backend/.env ]; then
    echo "📝 Creating environment file..."
    cp backend/env.example backend/.env
    echo "⚠️  Please edit backend/.env with your configuration before running the application."
fi

# Create database
echo "🗄️ Setting up database..."
createdb gymforce 2>/dev/null || echo "Database 'gymforce' already exists or creation failed."

# Run database migrations
echo "🔄 Running database migrations..."
cd backend
alembic upgrade head
cd ..

echo "🎉 Setup complete!"
echo ""
echo "To start the application:"
echo "1. Edit backend/.env with your configuration"
echo "2. Start the backend: cd backend && python main.py"
echo "3. Start the frontend: npm run dev"
echo ""
echo "Or use Docker: docker-compose up"
echo ""
echo "Access the application at:"
echo "- Frontend: http://localhost:3000"
echo "- Backend API: http://localhost:8000"
echo "- API Documentation: http://localhost:8000/docs"
