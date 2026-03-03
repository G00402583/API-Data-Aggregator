# Quick Setup Guide

This guide will help you get the API Data Aggregator running in minutes.

## Step 1: Get Your API Keys

### OpenWeatherMap API
1. Go to https://openweathermap.org/api
2. Click "Sign Up" (top right)
3. Create a free account
4. Navigate to "API keys" section
5. Copy your API key

### NewsAPI
1. Go to https://newsapi.org/register
2. Fill out the registration form
3. Check your email for confirmation
4. Copy your API key from the dashboard

### CoinGecko
No API key needed! CoinGecko's free tier doesn't require authentication.

## Step 2: Configure Your Environment

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` in your text editor

3. Add your API keys:
   ```env
   OPENWEATHER_API_KEY=paste_your_key_here
   NEWS_API_KEY=paste_your_key_here
   ```

4. Your Supabase credentials should already be configured

## Step 3: Install Dependencies

### Backend (Python)
```bash
# Create virtual environment
python3 -m venv venv

# Activate it
source venv/bin/activate  # On macOS/Linux
# OR
venv\Scripts\activate  # On Windows

# Install packages
pip install -r backend/requirements.txt
```

### Frontend (Node.js)
```bash
npm install
```

## Step 4: Run the Application

### Option A: Using the Run Script (Recommended)
```bash
# In terminal 1 - Start backend
./run.sh

# In terminal 2 - Start frontend
npm run dev
```

### Option B: Manual Start
```bash
# Terminal 1 - Backend
source venv/bin/activate
python -m backend.app

# Terminal 2 - Frontend
npm run dev
```

## Step 5: Access the Dashboard

Open your browser and go to:
```
http://localhost:5173
```

You should see:
- Weather data for New York
- Latest news headlines
- Bitcoin and Ethereum prices
- API status indicators

## Troubleshooting

### "Missing required environment variables"
- Make sure you've added your API keys to the `.env` file
- Check that you copied `.env.example` to `.env`

### "Connection refused" or "Network error"
- Make sure the Flask backend is running on port 5001
- Check that you activated the virtual environment
- Verify your Supabase credentials are correct

### "No data appearing"
- Click the "Fetch New Data" button to trigger an immediate fetch
- Check `backend/logs/app.log` for error messages
- Verify your API keys are valid

### API quota exceeded
- OpenWeatherMap free tier: 60 calls/minute, 1M calls/month
- NewsAPI free tier: 100 requests/day
- The app fetches every 60 minutes to stay well within limits

## What Happens When You Start

1. **Backend starts** on port 5001
2. **Scheduler initializes** and immediately fetches data from all APIs
3. **Data is stored** in Supabase database
4. **Frontend connects** to backend at port 5001
5. **Dashboard loads** and displays the fetched data
6. **Auto-refresh** updates every 5 minutes
7. **Scheduled fetching** runs every 60 minutes in background

## Next Steps

- Customize `WEATHER_CITY` in `.env` to track your city
- Adjust `FETCH_INTERVAL_SECONDS` for more/less frequent updates
- View historical trends in the "Historical Data" tab
- Monitor API health in the status panel

Enjoy your data aggregator!
