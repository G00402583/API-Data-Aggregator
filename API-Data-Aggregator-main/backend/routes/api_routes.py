"""
Flask API routes for accessing aggregated data.
"""

import logging
from flask import Blueprint, jsonify, request
from datetime import datetime, timedelta
from backend.api_modules.openweather import OpenWeatherAPI
from backend.api_modules.newsapi import NewsAPIClient
from backend.api_modules.coingecko import CoinGeckoAPI
from backend.scheduler.jobs import fetch_all_data
from backend.database.supabase_client import get_supabase_client

logger = logging.getLogger(__name__)

api_bp = Blueprint('api', __name__, url_prefix='/api')

def success_response(data, message=None):
    """Create standardized success response."""
    return jsonify({
        'success': True,
        'data': data,
        'error': None,
        'message': message
    })

def error_response(error, status_code=500):
    """Create standardized error response."""
    return jsonify({
        'success': False,
        'data': None,
        'error': str(error)
    }), status_code

@api_bp.route('/weather/latest', methods=['GET'])
def get_latest_weather():
    """Get the most recent weather data."""
    try:
        weather_api = OpenWeatherAPI()
        data = weather_api.get_latest_weather()

        if data:
            return success_response(data)
        else:
            return error_response("No weather data available", 404)

    except Exception as e:
        logger.error(f"Error fetching latest weather: {e}", exc_info=True)
        return error_response(str(e))

@api_bp.route('/news/latest', methods=['GET'])
def get_latest_news():
    """Get the most recent news headlines."""
    try:
        limit = request.args.get('limit', default=10, type=int)
        news_api = NewsAPIClient()
        data = news_api.get_latest_news(limit=limit)

        return success_response(data)

    except Exception as e:
        logger.error(f"Error fetching latest news: {e}", exc_info=True)
        return error_response(str(e))

@api_bp.route('/crypto/latest', methods=['GET'])
def get_latest_crypto():
    """Get the most recent cryptocurrency prices."""
    try:
        crypto_api = CoinGeckoAPI()
        data = crypto_api.get_latest_crypto()

        if data:
            return success_response(data)
        else:
            return error_response("No cryptocurrency data available", 404)

    except Exception as e:
        logger.error(f"Error fetching latest crypto: {e}", exc_info=True)
        return error_response(str(e))

@api_bp.route('/history/weather', methods=['GET'])
def get_weather_history():
    """Get weather data history for specified time period."""
    try:
        hours = request.args.get('hours', default=24, type=int)
        supabase = get_supabase_client()

        cutoff_time = datetime.utcnow() - timedelta(hours=hours)

        response = supabase.table('weather_data')\
            .select('*')\
            .gte('timestamp', cutoff_time.isoformat())\
            .order('timestamp', desc=False)\
            .execute()

        return success_response(response.data if response.data else [])

    except Exception as e:
        logger.error(f"Error fetching weather history: {e}", exc_info=True)
        return error_response(str(e))

@api_bp.route('/history/crypto', methods=['GET'])
def get_crypto_history():
    """Get cryptocurrency price history for specified time period."""
    try:
        hours = request.args.get('hours', default=24, type=int)
        crypto_api = CoinGeckoAPI()
        data = crypto_api.get_crypto_history(hours=hours)

        return success_response(data)

    except Exception as e:
        logger.error(f"Error fetching crypto history: {e}", exc_info=True)
        return error_response(str(e))

@api_bp.route('/status', methods=['GET'])
def get_api_status():
    """Get status of all APIs including last successful fetch times."""
    try:
        supabase = get_supabase_client()

        api_names = ['openweather', 'newsapi', 'coingecko']
        status_data = {}

        for api_name in api_names:
            success_response_db = supabase.table('api_logs')\
                .select('*')\
                .eq('api_name', api_name)\
                .eq('status', 'success')\
                .order('timestamp', desc=True)\
                .limit(1)\
                .execute()

            error_response_db = supabase.table('api_logs')\
                .select('*')\
                .eq('api_name', api_name)\
                .eq('status', 'error')\
                .order('timestamp', desc=True)\
                .limit(1)\
                .execute()

            total_response = supabase.table('api_logs')\
                .select('*', count='exact')\
                .eq('api_name', api_name)\
                .execute()

            success_count_response = supabase.table('api_logs')\
                .select('*', count='exact')\
                .eq('api_name', api_name)\
                .eq('status', 'success')\
                .execute()

            error_count_response = supabase.table('api_logs')\
                .select('*', count='exact')\
                .eq('api_name', api_name)\
                .eq('status', 'error')\
                .execute()

            status_data[api_name] = {
                'last_success': success_response_db.data[0] if success_response_db.data else None,
                'last_error': error_response_db.data[0] if error_response_db.data else None,
                'total_calls': total_response.count if hasattr(total_response, 'count') else 0,
                'success_count': success_count_response.count if hasattr(success_count_response, 'count') else 0,
                'error_count': error_count_response.count if hasattr(error_count_response, 'count') else 0
            }

        return success_response(status_data)

    except Exception as e:
        logger.error(f"Error fetching API status: {e}", exc_info=True)
        return error_response(str(e))

@api_bp.route('/fetch/trigger', methods=['POST'])
def trigger_fetch():
    """Manually trigger data fetch from all APIs."""
    try:
        logger.info("Manual data fetch triggered")
        results = fetch_all_data()
        return success_response(results, message="Data fetch triggered successfully")

    except Exception as e:
        logger.error(f"Error triggering data fetch: {e}", exc_info=True)
        return error_response(str(e))
