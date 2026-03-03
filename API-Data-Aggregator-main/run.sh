#!/bin/bash

echo "Starting Multi-API Data Aggregator"
echo "=================================="
echo ""

if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

echo "Activating virtual environment..."
source venv/bin/activate

if [ ! -f "venv/bin/gunicorn" ]; then
    echo "Installing Python dependencies..."
    pip install -r backend/requirements.txt
fi

echo "Checking environment variables..."
if [ ! -f ".env" ]; then
    echo "ERROR: .env file not found!"
    echo "Please copy .env.example to .env and configure your API keys"
    exit 1
fi

echo ""
echo "Starting Flask backend on port 5001..."
echo "Press Ctrl+C to stop"
echo ""

python -m backend.app
