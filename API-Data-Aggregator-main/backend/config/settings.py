"""
Application configuration settings loaded from environment variables.
"""

import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    """Application configuration class."""

    SUPABASE_URL = os.getenv('SUPABASE_URL')
    SUPABASE_KEY = os.getenv('SUPABASE_KEY')

    OPENWEATHER_API_KEY = os.getenv('OPENWEATHER_API_KEY')
    NEWS_API_KEY = os.getenv('NEWS_API_KEY')

    FLASK_PORT = int(os.getenv('FLASK_PORT', 5001))
    FETCH_INTERVAL_SECONDS = int(os.getenv('FETCH_INTERVAL_SECONDS', 3600))
    WEATHER_CITY = os.getenv('WEATHER_CITY', 'New York')
    FLASK_ENV = os.getenv('FLASK_ENV', 'development')

    MAX_RETRIES = 3
    INITIAL_RETRY_DELAY = 1
    MAX_RETRY_DELAY = 30
    REQUEST_TIMEOUT = 10

    @staticmethod
    def validate():
        """Validate that required configuration values are present."""
        required = [
            'SUPABASE_URL',
            'SUPABASE_KEY',
            'OPENWEATHER_API_KEY',
            'NEWS_API_KEY'
        ]
        missing = [key for key in required if not os.getenv(key)]
        if missing:
            raise ValueError(f"Missing required environment variables: {', '.join(missing)}")
