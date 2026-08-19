from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from django.conf import settings
from django_filters.rest_framework import DjangoFilterBackend
from config.cache_mixin import CacheListMixin
from .models import Service
from .serializers import ServiceSerializer

SUPPORTED_LANGUAGES = frozenset(getattr(settings, 'API_LANGUAGES', ['en', 'fa', 'ps']))


class ServiceViewSet(CacheListMixin, viewsets.ModelViewSet):
    cache_endpoint_name = 'services'
    queryset = Service.objects.filter(active=True)
    serializer_class = ServiceSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field = 'slug'
    lookup_url_kwarg = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    search_fields = ['name', 'description']

    def get_queryset(self):
        queryset = (
            Service.objects
            .filter(active=True)
            .prefetch_related('translations')
            .order_by('name')
        )
        limit = self.request.query_params.get('limit', None)
        if limit:
            try:
                limit = int(limit)
                queryset = queryset[:limit]
            except ValueError:
                pass
        return queryset

    def get_serializer_context(self):
        context = super().get_serializer_context()
        lang = self.request.query_params.get('lang', '').lower()
        if lang in SUPPORTED_LANGUAGES:
            context['lang'] = lang
        return context
