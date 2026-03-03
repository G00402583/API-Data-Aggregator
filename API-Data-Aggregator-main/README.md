# Multi-API Data Aggregator

A production-ready web application that aggregates data from multiple APIs and displays them in a beautiful, real-time dashboard. The application fetches weather data, news headlines, and cryptocurrency prices, stores them in a Supabase database, and provides historical trend visualization.

## Features

- **Real-time Data Aggregation**: Automatically fetches data from OpenWeatherMap, NewsAPI, and CoinGecko every 60 minutes
- **Modern Dashboard**: Beautiful React frontend with real-time data cards and status monitoring
- **Historical Trends**: Interactive charts showing temperature and cryptocurrency price trends over 24 hours
- **Robust Error Handling**: Comprehensive retry logic with exponential backoff for failed API requests
- **API Monitoring**: Track API health, success rates, and last fetch times
- **Auto-refresh**: Dashboard automatically refreshes every 5 minutes
- **Manual Triggers**: Fetch new data on-demand with a single click

## Tech Stack

### Backend
- **Python Flask**: RESTful API server
- **Supabase**: PostgreSQL database for data persistence
- **APScheduler**: Automated background job scheduling
- **Requests**: HTTP library for API calls

### Frontend
- **React + TypeScript**: Modern UI framework
- **Vite**: Fast build tool and dev server
- **Recharts**: Data visualization library
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **Python** (v3.9 or higher)
- **pip** (Python package manager)

You'll also need API keys from:
1. **OpenWeatherMap**: [Sign up here](https://openweathermap.org/api)
2. **NewsAPI**: [Get your key here](https://newsapi.org/register)
3. **CoinGecko**: No API key required (free tier)

Your Supabase database is already configured and available.

## Installation

### 1. Clone and Setup Environment

```bash
# Navigate to project directory
cd project

# Copy environment example file
cp .env.example .env
```

### 2. Configure Environment Variables

Edit the `.env` file and add your API keys:

```env
# Supabase Configuration (already configured)
SUPABASE_URL=your_supabase_url_here
SUPABASE_KEY=your_supabase_anon_key_here

# API Keys (you need to obtain these)
OPENWEATHER_API_KEY=your_openweathermap_api_key_here
NEWS_API_KEY=your_newsapi_key_here

# Application Configuration (optional, has defaults)
FLASK_PORT=5001
FETCH_INTERVAL_SECONDS=3600
WEATHER_CITY=New York
FLASK_ENV=development
```

### 3. Install Backend Dependencies

```bash
# Create Python virtual environment
python3 -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate

# Install Python packages
pip install -r backend/requirements.txt
```

### 4. Install Frontend Dependencies

```bash
# Install Node packages (already done if you're in the project)
npm install
```

## Running the Application

You'll need to run both the Flask backend and React frontend simultaneously in separate terminal windows.

### Terminal 1: Start Flask Backend

```bash
# Activate virtual environment (if not already activated)
source venv/bin/activate

# Start Flask server
python -m backend.app
```

The Flask server will start on `http://localhost:5001` and immediately:
- Validate your configuration
- Initialize the scheduler
- Fetch initial data from all APIs
- Begin scheduled fetching every 60 minutes

### Terminal 2: Start React Frontend

```bash
# Start Vite dev server
npm run dev
```

The React app will start on `http://localhost:5173`

### Access the Application

Open your browser and navigate to `http://localhost:5173`

## API Endpoints

The Flask backend provides the following REST API endpoints:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check endpoint |
| `/api/weather/latest` | GET | Get most recent weather data |
| `/api/news/latest?limit=10` | GET | Get latest news headlines |
| `/api/crypto/latest` | GET | Get current cryptocurrency prices |
| `/api/history/weather?hours=24` | GET | Get weather data history |
| `/api/history/crypto?hours=24` | GET | Get crypto price history |
| `/api/status` | GET | Get API health status and statistics |
| `/api/fetch/trigger` | POST | Manually trigger data fetch from all APIs |

### Example API Response

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "timestamp": "2024-03-01T12:00:00Z",
    "city": "New York",
    "temperature": 72.5,
    "conditions": "Clear Sky"
  },
  "error": null
}
```

## Database Schema

The application uses Supabase (PostgreSQL) with the following tables:

### `weather_data`
- `id` (uuid): Unique identifier
- `timestamp` (timestamptz): Fetch timestamp
- `city` (text): City name
- `temperature` (decimal): Temperature in Fahrenheit
- `conditions` (text): Weather description
- `created_at` (timestamptz): Record creation time

### `news_data`
- `id` (uuid): Unique identifier
- `timestamp` (timestamptz): Fetch timestamp
- `headline` (text): Article headline
- `source` (text): News source name
- `url` (text): Article URL
- `published_at` (timestamptz): Publication time
- `created_at` (timestamptz): Record creation time

### `crypto_data`
- `id` (uuid): Unique identifier
- `timestamp` (timestamptz): Fetch timestamp
- `coin_name` (text): Cryptocurrency name
- `symbol` (text): Symbol (BTC, ETH)
- `price_usd` (decimal): Price in USD
- `created_at` (timestamptz): Record creation time

### `api_logs`
- `id` (uuid): Unique identifier
- `api_name` (text): API name
- `timestamp` (timestamptz): Call timestamp
- `status` (text): Success or error
- `response_time` (decimal): Response time in seconds
- `error_message` (text): Error details if failed
- `created_at` (timestamptz): Record creation time

## Configuration Options

All configuration is managed through environment variables in the `.env` file:

- **FLASK_PORT**: Port for Flask server (default: 5001)
- **FETCH_INTERVAL_SECONDS**: How often to fetch API data (default: 3600 = 60 minutes)
- **WEATHER_CITY**: City for weather data (default: "New York")
- **FLASK_ENV**: Environment mode - "development" or "production"

## Logging

The application uses comprehensive logging:

- **Console Logs**: Real-time logging output in terminal
- **backend/logs/app.log**: General application logs (max 10MB, 5 backups)
- **backend/logs/error.log**: Error-only logs with full tracebacks

Logs include:
- API request attempts and results
- Scheduler job executions
- Database operations
- Error details with timestamps

## Error Handling

The application implements robust error handling:

1. **Retry Logic**: Failed API requests retry up to 3 times with exponential backoff
2. **Graceful Degradation**: UI shows friendly error messages when data is unavailable
3. **Independent Fetches**: Each API fetch is independent - one failure doesn't affect others
4. **Rate Limit Handling**: Respects API rate limits and logs issues
5. **Database Error Recovery**: Continues operation even if logging fails

## Production Deployment

For production deployment:

1. **Update Environment**:
   ```bash
   FLASK_ENV=production
   ```

2. **Use Gunicorn** (instead of Flask dev server):
   ```bash
   gunicorn -w 4 -b 0.0.0.0:5001 backend.app:app
   ```

3. **Build Frontend**:
   ```bash
   npm run build
   ```

4. **Serve Static Files**: Use nginx or similar to serve the built frontend

5. **Process Management**: Use systemd, supervisor, or PM2 to keep the backend running

## Troubleshooting

### Backend won't start
- **Check API keys**: Ensure all required API keys are set in `.env`
- **Check Supabase credentials**: Verify SUPABASE_URL and SUPABASE_KEY are correct
- **Check Python version**: Ensure Python 3.9 or higher is installed
- **Activate virtual environment**: Make sure venv is activated

### No data appearing
- **Check API quotas**: Some APIs have rate limits or daily quotas
- **Check logs**: Review `backend/logs/app.log` for error messages
- **Trigger manual fetch**: Use the "Fetch New Data" button in the UI
- **Check network**: Ensure your machine can reach external APIs

### Frontend can't connect to backend
- **Check backend is running**: Verify Flask is running on port 5001
- **Check CORS**: Flask CORS is configured to allow all origins
- **Check API URL**: Frontend expects backend at `http://localhost:5001`

### Database errors
- **Check Supabase credentials**: Verify credentials in `.env` are correct
- **Check network**: Ensure you can reach Supabase servers
- **Check RLS policies**: Ensure Row Level Security policies allow operations

## License

MIT License - feel free to use this project for any purpose.

## Support

For issues, questions, or contributions, please refer to the project repository.

---

**Built with Flask, React, and Supabase**
