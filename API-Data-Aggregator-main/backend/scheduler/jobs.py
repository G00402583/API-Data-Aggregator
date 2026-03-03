"""
Scheduled jobs for fetching data from APIs.
"""

import logging
from backend.api_modules.openweather import OpenWeatherAPI
from backend.api_modules.newsapi import NewsAPIClient
from backend.api_modules.coingecko import CoinGeckoAPI

logger = logging.getLogger(__name__)

def fetch_all_data():
    """
    Fetch data from all APIs (weather, news, cryptocurrency).

    This function is called by the scheduler at regular intervals.
    Each API call is independent, so failures don't affect other APIs.
    """
    logger.info("Starting scheduled data fetch from all APIs")

    weather_api = OpenWeatherAPI()
    news_api = NewsAPIClient()
    crypto_api = CoinGeckoAPI()

    results = {
        'weather': False,
        'news': False,
        'crypto': False
    }

    try:
        results['weather'] = weather_api.fetch_and_store_weather()
    except Exception as e:
        logger.error(f"Weather fetch failed: {e}", exc_info=True)

    try:
        results['news'] = news_api.fetch_and_store_news()
    except Exception as e:
        logger.error(f"News fetch failed: {e}", exc_info=True)

    try:
        results['crypto'] = crypto_api.fetch_and_store_crypto()
    except Exception as e:
        logger.error(f"Crypto fetch failed: {e}", exc_info=True)

    success_count = sum(results.values())
    logger.info(f"Scheduled fetch completed: {success_count}/3 APIs successful - {results}")

    return results

def fetch_weather():
    """Fetch weather data only."""
    logger.info("Fetching weather data")
    weather_api = OpenWeatherAPI()
    return weather_api.fetch_and_store_weather()

def fetch_news():
    """Fetch news data only."""
    logger.info("Fetching news data")
    news_api = NewsAPIClient()
    return news_api.fetch_and_store_news()

def fetch_crypto():
    """Fetch cryptocurrency data only."""
    logger.info("Fetching cryptocurrency data")
    crypto_api = CoinGeckoAPI()
    return crypto_api.fetch_and_store_crypto()
