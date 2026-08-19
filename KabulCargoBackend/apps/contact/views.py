import logging
import smtplib
import socket
from rest_framework import viewsets, status
from rest_framework.permissions import IsAuthenticatedOrReadOnly, AllowAny
from rest_framework.response import Response
from .models import ContactMessage
from .serializers import ContactMessageSerializer, ContactMessageCreateSerializer

logger = logging.getLogger('api')


class ContactMessageViewSet(viewsets.ModelViewSet):
    queryset = ContactMessage.objects.select_related('service').all()
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_serializer_class(self):
        if self.action == 'create':
            return ContactMessageCreateSerializer
        return ContactMessageSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [AllowAny()]
        return super().get_permissions()

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        instance = serializer.save()
        # Queue email notifications (non-blocking)
        from apps.core.tasks import send_contact_notification_email, send_contact_confirmation_email
        try:
            send_contact_notification_email.delay(instance.id)
            send_contact_confirmation_email.delay(instance.id)
        except (smtplib.SMTPException, socket.timeout, ConnectionRefusedError, TimeoutError):
            logger.exception(
                'Contact email queue/send failed for message id=%s; request accepted',
                instance.id,
                extra={'request': request},
            )
        except Exception:
            logger.exception(
                'Unexpected contact email failure for message id=%s; request accepted',
                instance.id,
                extra={'request': request},
            )
        response_serializer = ContactMessageSerializer(instance)
        return Response(response_serializer.data, status=status.HTTP_200_OK)
