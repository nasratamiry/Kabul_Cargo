from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from apps.news.views import NewsArticleViewSet
from apps.services.views import ServiceViewSet
from apps.projects.views import ProjectViewSet
from apps.contact.views import ContactMessageViewSet
from apps.quotes.views import QuoteCreateView, AdminQuoteViewSet
from apps.core.views import SettingsView, HealthCheckView

# Public API router
router = DefaultRouter()
router.register(r'news', NewsArticleViewSet, basename='news')
router.register(r'services', ServiceViewSet, basename='services')
router.register(r'projects', ProjectViewSet, basename='projects')
router.register(r'contact', ContactMessageViewSet, basename='contact')

# Admin-only router (requires staff auth)
admin_router = DefaultRouter()
admin_router.register(r'quotes', AdminQuoteViewSet, basename='admin-quotes')

urlpatterns = [
    path('quotes/', QuoteCreateView.as_view(), name='quotes-create'),
    path('admin/', include(admin_router.urls)),
    path('', include(router.urls)),
    path('settings/', SettingsView.as_view(), name='settings'),
    path('health/', HealthCheckView.as_view(), name='health'),
    path('auth/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
