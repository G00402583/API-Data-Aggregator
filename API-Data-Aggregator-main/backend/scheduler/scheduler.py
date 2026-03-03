"""
APScheduler configuration and initialization.
"""

import logging
from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.interval import IntervalTrigger
from backend.config.settings import Config
from backend.scheduler.jobs import fetch_all_data

logger = logging.getLogger(__name__)

_scheduler = None

def get_scheduler():
    """
    Get or create scheduler instance (singleton pattern).

    Returns:
        BackgroundScheduler: The scheduler instance
    """
    global _scheduler

    if _scheduler is None:
        _scheduler = BackgroundScheduler()
        logger.info("Scheduler initialized")

    return _scheduler

def start_scheduler():
    """
    Start the background scheduler with configured jobs.

    The scheduler runs fetch_all_data() at the interval specified
    in Config.FETCH_INTERVAL_SECONDS (default: 3600 seconds / 60 minutes).
    """
    scheduler = get_scheduler()

    if scheduler.running:
        logger.warning("Scheduler already running")
        return

    scheduler.add_job(
        func=fetch_all_data,
        trigger=IntervalTrigger(seconds=Config.FETCH_INTERVAL_SECONDS),
        id='fetch_all_data',
        name='Fetch data from all APIs',
        replace_existing=True,
        max_instances=1
    )

    scheduler.start()
    logger.info(f"Scheduler started - fetching data every {Config.FETCH_INTERVAL_SECONDS} seconds")

    logger.info("Running initial data fetch...")
    try:
        fetch_all_data()
    except Exception as e:
        logger.error(f"Initial data fetch failed: {e}", exc_info=True)

def stop_scheduler():
    """Stop the background scheduler."""
    global _scheduler

    if _scheduler and _scheduler.running:
        _scheduler.shutdown()
        logger.info("Scheduler stopped")
        _scheduler = None
