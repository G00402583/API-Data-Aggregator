"""
Logging configuration for the application.
"""

import logging
from logging.handlers import RotatingFileHandler
import os

def setup_logging():
    """
    Configure application logging with rotating file handlers.

    Sets up two loggers:
    - app.log: General application logs (INFO level)
    - error.log: Error logs only (ERROR level)
    """
    log_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'logs')
    os.makedirs(log_dir, exist_ok=True)

    logging.basicConfig(
        level=logging.INFO,
        format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
        datefmt='%Y-%m-%d %H:%M:%S'
    )

    app_log_path = os.path.join(log_dir, 'app.log')
    error_log_path = os.path.join(log_dir, 'error.log')

    app_handler = RotatingFileHandler(
        app_log_path,
        maxBytes=10 * 1024 * 1024,
        backupCount=5
    )
    app_handler.setLevel(logging.INFO)
    app_handler.setFormatter(
        logging.Formatter('%(asctime)s - %(name)s - %(levelname)s - %(message)s')
    )

    error_handler = RotatingFileHandler(
        error_log_path,
        maxBytes=10 * 1024 * 1024,
        backupCount=5
    )
    error_handler.setLevel(logging.ERROR)
    error_handler.setFormatter(
        logging.Formatter('%(asctime)s - %(name)s - %(levelname)s - %(message)s\n%(exc_info)s')
    )

    root_logger = logging.getLogger()
    root_logger.addHandler(app_handler)
    root_logger.addHandler(error_handler)

    console_handler = logging.StreamHandler()
    console_handler.setLevel(logging.INFO)
    console_handler.setFormatter(
        logging.Formatter('%(asctime)s - %(levelname)s - %(message)s')
    )
    root_logger.addHandler(console_handler)

    return logging.getLogger(__name__)
