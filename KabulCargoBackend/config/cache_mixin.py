"""
Caching mixin for API ViewSets.
Caches list responses for anonymous users only.
"""
from django.core.cache import cache
from rest_framework.response import Response

from config.cache_utils import CACHE_TTL, get_list_cache_key


class CacheListMixin:
    """Mixin to cache list() responses for anonymous users."""

    cache_endpoint_name = None  # Override in subclass: 'services', 'news', 'projects'

    def list(self, request, *args, **kwargs):
        # Only cache for anonymous users
        if request.user and request.user.is_authenticated:
            return super().list(request, *args, **kwargs)

        if not self.cache_endpoint_name:
            return super().list(request, *args, **kwargs)

        cache_key = get_list_cache_key(self.cache_endpoint_name, request)
        cached = cache.get(cache_key)
        if cached is not None:
            return Response(cached)

        response = super().list(request, *args, **kwargs)
        if response.status_code == 200:
            cache.set(cache_key, response.data, timeout=CACHE_TTL)

        return response
