import logging
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Company
from .serializers import CompanySerializer

logger = logging.getLogger('api')


class SettingsView(APIView):
    def get(self, request):
        try:
            company = Company.objects.first()
            if company:
                serializer = CompanySerializer(company)
                return Response(serializer.data)
            return Response(
                {"success": False, "data": None, "message": "Company settings not configured"},
                status=status.HTTP_404_NOT_FOUND
            )
        except Exception as e:
            logger.exception('Settings view error: %s', e)
            return Response(
                {"success": False, "data": None, "message": "An error occurred"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class HealthCheckView(APIView):
    """Health check for deployment testing. GET /api/v1/health/ returns {"status": "ok"}."""

    def get(self, request):
        return Response({"status": "ok"})
