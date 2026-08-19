from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from django_filters.rest_framework import DjangoFilterBackend
from config.cache_mixin import CacheListMixin
from .models import NewsArticle
from .serializers import NewsArticleListSerializer, NewsArticleDetailSerializer


class NewsArticleViewSet(CacheListMixin, viewsets.ModelViewSet):
    cache_endpoint_name = 'news'
    queryset = NewsArticle.objects.select_related('author').all()
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field = 'slug'
    lookup_url_kwarg = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['status']
    search_fields = ['title', 'content', 'excerpt']

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return NewsArticleDetailSerializer
        return NewsArticleListSerializer

    def get_queryset(self):
        queryset = super().get_queryset().filter(status='published').order_by('-published_date')
        limit = self.request.query_params.get('limit', None)
        
        if limit:
            try:
                limit = int(limit)
                queryset = queryset[:limit]
            except ValueError:
                pass
        
        return queryset
