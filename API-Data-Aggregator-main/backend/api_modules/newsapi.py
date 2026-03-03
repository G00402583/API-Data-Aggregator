"""
NewsAPI integration for fetching top news headlines.
"""

import logging
from datetime import datetime
from typing import Optional, List, Dict, Any
from backend.api_modules.base_api import BaseAPI
from backend.config.settings import Config

logger = logging.getLogger(__name__)

class NewsAPIClient(BaseAPI):
    """Handler for NewsAPI integration."""

    BASE_URL = "https://newsapi.org/v2/top-headlines"

    def __init__(self):
        """Initialize NewsAPI handler."""
        super().__init__('newsapi')
        self.api_key = Config.NEWS_API_KEY

    def fetch_and_store_news(self, country: str = 'us', page_size: int = 10) -> bool:
        """
        Fetch top news headlines and store in database.

        Args:
            country: Country code for news (default: 'us')
            page_size: Number of articles to fetch (default: 10)

        Returns:
            bool: True if successful, False otherwise
        """
        logger.info(f"Fetching top {page_size} news headlines from {country.upper()}")

        params = {
            'country': country,
            'pageSize': page_size,
            'apiKey': self.api_key
        }

        data = self.make_request(self.BASE_URL, params=params)

        if not data:
            logger.error("Failed to fetch news data")
            return False

        try:
            if data.get('status') != 'ok':
                logger.error(f"NewsAPI error: {data.get('message', 'Unknown error')}")
                return False

            articles = data.get('articles', [])
            if not articles:
                logger.warning("No articles returned from NewsAPI")
                return False

            timestamp = datetime.utcnow().isoformat()
            news_records = []

            for article in articles:
                if article.get('title') and article.get('url'):
                    news_record = {
                        'timestamp': timestamp,
                        'headline': article['title'],
                        'source': article.get('source', {}).get('name', 'Unknown'),
                        'url': article['url'],
                        'published_at': article.get('publishedAt')
                    }
                    news_records.append(news_record)

            if news_records:
                self.supabase.table('news_data').insert(news_records).execute()
                logger.info(f"Successfully stored {len(news_records)} news articles")
                return True
            else:
                logger.warning("No valid articles to store")
                return False

        except KeyError as e:
            logger.error(f"Invalid response format: missing key {e}")
            return False
        except Exception as e:
            logger.error(f"Failed to store news data: {e}", exc_info=True)
            return False

    def get_latest_news(self, limit: int = 10) -> List[Dict[str, Any]]:
        """
        Get the most recent news articles from database.

        Args:
            limit: Maximum number of articles to return

        Returns:
            List of news article dictionaries
        """
        try:
            response = self.supabase.table('news_data')\
                .select('*')\
                .order('timestamp', desc=True)\
                .limit(limit)\
                .execute()

            return response.data if response.data else []

        except Exception as e:
            logger.error(f"Failed to fetch latest news: {e}")
            return []
