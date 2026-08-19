# Use PyMySQL as drop-in replacement for mysqlclient (no C compilation needed on Windows)
import pymysql
pymysql.install_as_MySQLdb()

# Load Celery app when Django starts (optional - requires celery package)
try:
    from .celery import app as celery_app
    __all__ = ('celery_app',)
except ImportError:
    celery_app = None
    __all__ = ()
