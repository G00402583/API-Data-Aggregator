"""
OpenWeatherMap API integration for fetching weather data.
"""

import logging
from datetime import datetime
from typing import Optional, Dict, Any
from backend.api_modules.base_api import BaseAPI
from backend.config.settings import Config

logger = logging.getLogger(__name__)

class OpenWeatherAPI(BaseAPI):
    """Handler for OpenWeatherMap API integration."""

    BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

    def __init__(self):
        """Initialize OpenWeatherMap API handler."""
        super().__init__('openweather')
        self.api_key = Config.OPENWEATHER_API_KEY

    def fetch_and_store_weather(self, city: Optional[str] = None) -> bool:
        """
        Fetch current weather data and store in database.

        Args:
            city: City name (defaults to Config.WEATHER_CITY)

        Returns:
            bool: True if successful, False otherwise
        """
        city = city or Config.WEATHER_CITY

        logger.info(f"Fetching weather data for {city}")

        params = {
            'q': city,
            'appid': self.api_key,
            'units': 'imperial'
        }

        data = self.make_request(self.BASE_URL, params=params)

        if not data:
            logger.error(f"Failed to fetch weather data for {city}")
            return False

        try:
            weather_record = {
                'timestamp': datetime.utcnow().isoformat(),
                'city': city,
                'temperature': round(data['main']['temp'], 2),
                'conditions': data['weather'][0]['description'].title()
            }

            self.supabase.table('weather_data').insert(weather_record).execute()
            logger.info(f"Successfully stored weather data for {city}: {weather_record['temperature']}°F, {weather_record['conditions']}")
            return True

        except KeyError as e:
            logger.error(f"Invalid response format: missing key {e}")
            return False
        except Exception as e:
            logger.error(f"Failed to store weather data: {e}", exc_info=True)
            return False

    def get_latest_weather(self) -> Optional[Dict[str, Any]]:
        """
        Get the most recent weather data from database.

        Returns:
            Dict containing latest weather data or None
        """
        try:
            response = self.supabase.table('weather_data')\
                .select('*')\
                .order('timestamp', desc=True)\
                .limit(1)\
                .execute()

            if response.data:
                return response.data[0]
            return None

        except Exception as e:
            logger.error(f"Failed to fetch latest weather: {e}")
            return None
