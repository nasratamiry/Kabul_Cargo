from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from django_filters.rest_framework import DjangoFilterBackend
from config.cache_mixin import CacheListMixin
from .models import Project
from .serializers import ProjectSerializer


class ProjectViewSet(CacheListMixin, viewsets.ModelViewSet):
    cache_endpoint_name = 'projects'
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field = 'slug'
    lookup_url_kwarg = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['category', 'client']
    search_fields = ['title', 'description', 'client']

    def get_queryset(self):
        queryset = super().get_queryset().order_by('-start_date')
        limit = self.request.query_params.get('limit', None)
        
        if limit:
            try:
                limit = int(limit)
                queryset = queryset[:limit]
            except ValueError:
                pass
        
        return queryset
