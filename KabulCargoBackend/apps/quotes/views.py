import logging
import smtplib
import socket
from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters

from config.throttling import QuoteSubmissionThrottle
from .models import Quote
from .serializers import QuoteCreateSerializer, QuoteSerializer

logger = logging.getLogger('api')


class QuoteCreateView(APIView):
    """
    Public endpoint: POST only.
    Anonymous users can submit quote requests.
    Rate limited: 20 requests per hour per IP.
    """
    permission_classes = [AllowAny]
    throttle_classes = [QuoteSubmissionThrottle]

    def post(self, request):
        serializer = QuoteCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        instance = serializer.save()
        logger.info(
            'Quote submitted: id=%s company=%s service_type=%s',
            instance.id,
            instance.company_name,
            instance.service_type,
            extra={'request': request},
        )
        # Queue email notifications (non-blocking)
        from apps.core.tasks import send_quote_notification_email, send_quote_confirmation_email
        try:
            send_quote_notification_email.delay(instance.id)
            send_quote_confirmation_email.delay(instance.id)
        except (smtplib.SMTPException, socket.timeout, ConnectionRefusedError, TimeoutError):
            logger.exception(
                'Quote email queue/send failed for quote id=%s; request accepted',
                instance.id,
                extra={'request': request},
            )
        except Exception:
            logger.exception(
                'Unexpected quote email failure for quote id=%s; request accepted',
                instance.id,
                extra={'request': request},
            )
        return Response(
            {
                'success': True,
                'data': None,
                'message': 'Quote request submitted successfully. We will contact you shortly.',
            },
            status=status.HTTP_200_OK
        )


class AdminQuoteViewSet(viewsets.ModelViewSet):
    """
    Admin-only endpoint: GET list, PATCH.
    Requires staff authentication.
    """
    queryset = Quote.objects.all()
    serializer_class = QuoteSerializer
    permission_classes = [IsAdminUser]
    http_method_names = ['get', 'patch', 'head', 'options']
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'service_type']
    search_fields = ['company_name', 'contact_person', 'email', 'origin', 'destination']
    ordering_fields = ['created_at', 'updated_at', 'status']
    ordering = ['-created_at']
