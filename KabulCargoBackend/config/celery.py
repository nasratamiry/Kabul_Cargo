"""
Celery configuration for background tasks.
"""
from celery import Celery
from django.conf import settings

import os

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')

app = Celery('KabulCargo')
app.config_from_object('django.conf:settings', namespace='CELERY')
app.autodiscover_tasks()


@app.task(bind=True)
def debug_task(self):
    """Optional debug task; use logger in production."""
    import logging
    logging.getLogger('api').debug('Debug task: %s', self.request)
