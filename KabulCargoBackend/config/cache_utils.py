"""
Cache utilities for API response caching and invalidation.
"""
from django.core.cache import cache
import hashlib

CACHE_TTL = 300  # 5 minutes
CACHE_PREFIX = 'api'


def _param_hash(params):
    """Create hash of query params for cache key."""
    if not params:
        return 'default'
    s = '_'.join(f'{k}={v}' for k, v in sorted(params.items()))
    return hashlib.md5(s.encode()).hexdigest()[:16]


def get_list_cache_key(endpoint, request):
    """Generate cache key for list endpoint including query params and version."""
    version = cache.get(f'{CACHE_PREFIX}:{endpoint}:version') or 1
    param_hash = _param_hash(dict(request.GET))
    return f'{CACHE_PREFIX}:{endpoint}:v{version}:{param_hash}'


def invalidate_services_cache():
    """Invalidate services cache by bumping version."""
    try:
        v = cache.get(f'{CACHE_PREFIX}:services:version') or 0
        cache.set(f'{CACHE_PREFIX}:services:version', v + 1, timeout=None)
    except Exception:
        pass


def invalidate_news_cache():
    """Invalidate news cache by bumping version."""
    try:
        v = cache.get(f'{CACHE_PREFIX}:news:version') or 0
        cache.set(f'{CACHE_PREFIX}:news:version', v + 1, timeout=None)
    except Exception:
        pass


def invalidate_projects_cache():
    """Invalidate projects cache by bumping version."""
    try:
        v = cache.get(f'{CACHE_PREFIX}:projects:version') or 0
        cache.set(f'{CACHE_PREFIX}:projects:version', v + 1, timeout=None)
    except Exception:
        pass
