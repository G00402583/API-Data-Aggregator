"""
CoinGecko API integration for fetching cryptocurrency prices.
"""

import logging
from datetime import datetime
from typing import Optional, List, Dict, Any
from backend.api_modules.base_api import BaseAPI

logger = logging.getLogger(__name__)

class CoinGeckoAPI(BaseAPI):
    """Handler for CoinGecko API integration."""

    BASE_URL = "https://api.coingecko.com/api/v3/simple/price"

    CRYPTO_MAP = {
        'bitcoin': 'BTC',
        'ethereum': 'ETH'
    }

    def __init__(self):
        """Initialize CoinGecko API handler."""
        super().__init__('coingecko')

    def fetch_and_store_crypto(self) -> bool:
        """
        Fetch cryptocurrency prices and store in database.

        Returns:
            bool: True if successful, False otherwise
        """
        logger.info("Fetching cryptocurrency prices for Bitcoin and Ethereum")

        params = {
            'ids': 'bitcoin,ethereum',
            'vs_currencies': 'usd'
        }

        data = self.make_request(self.BASE_URL, params=params)

        if not data:
            logger.error("Failed to fetch cryptocurrency data")
            return False

        try:
            timestamp = datetime.utcnow().isoformat()
            crypto_records = []

            for coin_id, symbol in self.CRYPTO_MAP.items():
                if coin_id in data and 'usd' in data[coin_id]:
                    crypto_record = {
                        'timestamp': timestamp,
                        'coin_name': coin_id.title(),
                        'symbol': symbol,
                        'price_usd': round(data[coin_id]['usd'], 2)
                    }
                    crypto_records.append(crypto_record)

            if crypto_records:
                self.supabase.table('crypto_data').insert(crypto_records).execute()
                logger.info(f"Successfully stored {len(crypto_records)} cryptocurrency prices")
                return True
            else:
                logger.warning("No valid cryptocurrency data to store")
                return False

        except KeyError as e:
            logger.error(f"Invalid response format: missing key {e}")
            return False
        except Exception as e:
            logger.error(f"Failed to store crypto data: {e}", exc_info=True)
            return False

    def get_latest_crypto(self) -> List[Dict[str, Any]]:
        """
        Get the most recent cryptocurrency prices from database.

        Returns:
            List of cryptocurrency price dictionaries
        """
        try:
            response = self.supabase.table('crypto_data')\
                .select('*')\
                .order('timestamp', desc=True)\
                .limit(2)\
                .execute()

            return response.data if response.data else []

        except Exception as e:
            logger.error(f"Failed to fetch latest crypto: {e}")
            return []

    def get_crypto_history(self, hours: int = 24) -> List[Dict[str, Any]]:
        """
        Get cryptocurrency price history for the specified time period.

        Args:
            hours: Number of hours of history to retrieve

        Returns:
            List of cryptocurrency price dictionaries
        """
        try:
            response = self.supabase.table('crypto_data')\
                .select('*')\
                .gte('timestamp', f'now() - interval \'{hours} hours\'')\
                .order('timestamp', desc=False)\
                .execute()

            return response.data if response.data else []

        except Exception as e:
            logger.error(f"Failed to fetch crypto history: {e}")
            return []
