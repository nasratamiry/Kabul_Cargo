#!/usr/bin/env python
"""
Celery worker launcher. Run with: python celery_worker.py
Equivalent to: celery -A config worker -l info
"""
import os
import subprocess
import sys

if __name__ == '__main__':
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
    sys.exit(subprocess.call([
        sys.executable, '-m', 'celery', 'worker',
        '-A', 'config', '-l', 'info'
    ] + sys.argv[1:]))
