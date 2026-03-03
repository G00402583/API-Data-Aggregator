"""
Flask application main entry point.
"""

from flask import Flask, jsonify
from flask_cors import CORS
from backend.config.settings import Config
from backend.config.logging_config import setup_logging
from backend.routes.api_routes import api_bp
from backend.scheduler.scheduler import start_scheduler, stop_scheduler
import logging
import atexit

logger = setup_logging()

app = Flask(__name__)
CORS(app)

try:
    Config.validate()
    logger.info("Configuration validated successfully")
except ValueError as e:
    logger.error(f"Configuration validation failed: {e}")

app.register_blueprint(api_bp)

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint."""
    return jsonify({
        'success': True,
        'data': {'status': 'healthy'},
        'error': None
    })

@app.route('/')
def index():
    """Root endpoint."""
    return jsonify({
        'message': 'Flask API Aggregator',
        'version': '1.0.0',
        'endpoints': {
            'health': '/api/health',
            'weather': '/api/weather/latest',
            'news': '/api/news/latest',
            'crypto': '/api/crypto/latest',
            'weather_history': '/api/history/weather?hours=24',
            'crypto_history': '/api/history/crypto?hours=24',
            'status': '/api/status',
            'trigger_fetch': '/api/fetch/trigger (POST)'
        }
    })

start_scheduler()
atexit.register(stop_scheduler)

if __name__ == '__main__':
    logger.info(f"Starting Flask application on port {Config.FLASK_PORT}")
    app.run(
        host='0.0.0.0',
        port=Config.FLASK_PORT,
        debug=(Config.FLASK_ENV == 'development')
    )
