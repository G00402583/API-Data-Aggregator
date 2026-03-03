"""
Base API class with common retry logic and error handling.
"""

import time
import requests
import logging
from datetime import datetime
from typing import Dict, Any, Optional
from backend.config.settings import Config
from backend.database.supabase_client import get_supabase_client

logger = logging.getLogger(__name__)

class BaseAPI:
    """Base class for API integrations with retry logic and logging."""

    def __init__(self, api_name: str):
        """
        Initialize base API handler.

        Args:
            api_name: Name of the API for logging purposes
        """
        self.api_name = api_name
        self.supabase = get_supabase_client()

    def make_request(
        self,
        url: str,
        params: Optional[Dict[str, Any]] = None,
        headers: Optional[Dict[str, str]] = None
    ) -> Optional[Dict[str, Any]]:
        """
        Make HTTP request with retry logic and exponential backoff.

        Args:
            url: API endpoint URL
            params: Query parameters
            headers: Request headers

        Returns:
            JSON response data or None if all retries failed
        """
        retry_delay = Config.INITIAL_RETRY_DELAY
        start_time = time.time()

        for attempt in range(Config.MAX_RETRIES):
            try:
                logger.info(f"{self.api_name}: Making request (attempt {attempt + 1}/{Config.MAX_RETRIES})")

                response = requests.get(
                    url,
                    params=params,
                    headers=headers,
                    timeout=Config.REQUEST_TIMEOUT
                )
                response.raise_for_status()

                response_time = time.time() - start_time
                self._log_api_call('success', response_time)

                logger.info(f"{self.api_name}: Request successful in {response_time:.2f}s")
                return response.json()

            except requests.exceptions.Timeout:
                error_msg = f"Request timeout (attempt {attempt + 1})"
                logger.warning(f"{self.api_name}: {error_msg}")

                if attempt == Config.MAX_RETRIES - 1:
                    self._log_api_call('error', time.time() - start_time, error_msg)
                    return None

            except requests.exceptions.HTTPError as e:
                error_msg = f"HTTP error: {e.response.status_code}"
                logger.error(f"{self.api_name}: {error_msg}")
                self._log_api_call('error', time.time() - start_time, error_msg)
                return None

            except requests.exceptions.RequestException as e:
                error_msg = f"Request failed: {str(e)}"
                logger.error(f"{self.api_name}: {error_msg}")

                if attempt == Config.MAX_RETRIES - 1:
                    self._log_api_call('error', time.time() - start_time, error_msg)
                    return None

            except Exception as e:
                error_msg = f"Unexpected error: {str(e)}"
                logger.error(f"{self.api_name}: {error_msg}", exc_info=True)
                self._log_api_call('error', time.time() - start_time, error_msg)
                return None

            if attempt < Config.MAX_RETRIES - 1:
                time.sleep(retry_delay)
                retry_delay = min(retry_delay * 2, Config.MAX_RETRY_DELAY)

        return None

    def _log_api_call(
        self,
        status: str,
        response_time: float,
        error_message: Optional[str] = None
    ) -> None:
        """
        Log API call to database.

        Args:
            status: Call status ('success' or 'error')
            response_time: Response time in seconds
            error_message: Error message if call failed
        """
        try:
            self.supabase.table('api_logs').insert({
                'api_name': self.api_name,
                'timestamp': datetime.utcnow().isoformat(),
                'status': status,
                'response_time': round(response_time, 4),
                'error_message': error_message
            }).execute()
        except Exception as e:
            logger.error(f"Failed to log API call: {e}")
