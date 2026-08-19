"""
Production settings for Kabul Cargo API (cPanel / WSGI).
Use: set DJANGO_SETTINGS_MODULE=config.settings_production (or in WSGI file).

Imports base settings and overrides for production:
- DEBUG = False
- ALLOWED_HOSTS from env (kabulcargo.com, www.kabulcargo.com)
- CORS for production frontend
- HTTPS / secure cookie options (when behind HTTPS)
- Logging to file (no change to behavior)
"""
from pathlib import Path

from decouple import config

# Import base settings (everything from settings.py)
from config.settings import *  # noqa: F401,F403

# -----------------------------------------------------------------------------
# Production overrides
# -----------------------------------------------------------------------------

DEBUG = False

ALLOWED_HOSTS = [
    h.strip()
    for h in config(
        "ALLOWED_HOSTS",
        default="api.kabulcargo.com,kabulcargo.com,www.kabulcargo.com",
    ).split(",")
    if h.strip()
]

# CORS: production frontend + API subdomain
_CORS_ORIGINS = config(
    "CORS_ALLOWED_ORIGINS",
    default="https://api.kabulcargo.com,https://kabulcargo.com,https://www.kabulcargo.com",
)
CORS_ALLOWED_ORIGINS = [o.strip() for o in _CORS_ORIGINS.split(",") if o.strip()]
CORS_ALLOW_CREDENTIALS = True

# HTTPS / security (enable when behind SSL termination, e.g. cPanel)
# If your host redirects HTTP→HTTPS at proxy, set to True
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
SECURE_SSL_REDIRECT = config("SECURE_SSL_REDIRECT", default=False, cast=bool)
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
SECURE_HSTS_SECONDS = config("SECURE_HSTS_SECONDS", default=0, cast=int)
SECURE_HSTS_INCLUDE_SUBDOMAINS = False
SECURE_HSTS_PRELOAD = False

# Existing secure headers from base settings remain
# SECURE_BROWSER_XSS_FILTER, SECURE_CONTENT_TYPE_NOSNIFF, X_FRAME_OPTIONS

# -----------------------------------------------------------------------------
# Production email (env-driven only)
# -----------------------------------------------------------------------------
EMAIL_BACKEND = config("EMAIL_BACKEND", default="django.core.mail.backends.smtp.EmailBackend")
EMAIL_HOST = config("EMAIL_HOST", default="mail.kabulcargo.com")
EMAIL_PORT = config("EMAIL_PORT", default=587, cast=int)
EMAIL_USE_TLS = config("EMAIL_USE_TLS", default=True, cast=bool)
EMAIL_USE_SSL = config("EMAIL_USE_SSL", default=False, cast=bool)
EMAIL_HOST_USER = config("EMAIL_HOST_USER", default="info@kabulcargo.com")
EMAIL_HOST_PASSWORD = config("EMAIL_HOST_PASSWORD", default="")
DEFAULT_FROM_EMAIL = config("DEFAULT_FROM_EMAIL", default="info@kabulcargo.com")
CONTACT_EMAIL_RECIPIENT = config("CONTACT_EMAIL_RECIPIENT", default="info@kabulcargo.com")
EMAIL_TIMEOUT = config("EMAIL_TIMEOUT", default=10, cast=int)
EMAIL_USE_LOCALTIME = config("EMAIL_USE_LOCALTIME", default=True, cast=bool)
