"""
Celery tasks for email notifications.
"""
import logging
from celery import shared_task
from django.conf import settings
from django.core.mail import send_mail

logger = logging.getLogger('api')


@shared_task(bind=True, max_retries=3)
def send_quote_notification_email(self, quote_id):
    """Send admin notification when new quote is submitted."""
    from apps.quotes.models import Quote

    try:
        quote = Quote.objects.get(id=quote_id)
    except Quote.DoesNotExist:
        logger.warning('Quote %s not found for email notification', quote_id)
        return

    subject = f'New Quote Request: {quote.company_name}'
    message = f"""
New quote request received:

Company: {quote.company_name}
Contact: {quote.contact_person}
Email: {quote.email}
Phone: {quote.phone}
Service Type: {quote.get_service_type_display()}
Origin: {quote.origin}
Destination: {quote.destination}
Cargo: {quote.cargo_description}
Weight: {quote.weight} kg
Volume: {quote.volume or "N/A"} m³

Submitted at: {quote.created_at}
"""
    recipient = getattr(settings, 'CONTACT_EMAIL_RECIPIENT', '')
    if not recipient:
        logger.warning('CONTACT_EMAIL_RECIPIENT not configured')
        return

    try:
        send_mail(
            subject,
            message.strip(),
            settings.DEFAULT_FROM_EMAIL,
            [recipient],
            fail_silently=False,
        )
        logger.info('Quote notification email sent for quote id=%s', quote_id)
    except Exception as exc:
        logger.exception('Failed to send quote notification: %s', exc)
        raise self.retry(exc=exc, countdown=60 * (2 ** self.request.retries))


@shared_task(bind=True, max_retries=3)
def send_quote_confirmation_email(self, quote_id):
    """Send user confirmation when quote is submitted."""
    from apps.quotes.models import Quote

    try:
        quote = Quote.objects.get(id=quote_id)
    except Quote.DoesNotExist:
        logger.warning('Quote %s not found for confirmation email', quote_id)
        return

    subject = 'Quote Request Received - Kabul Cargo'
    message = f"""
Dear {quote.contact_person},

Thank you for your quote request. We have received your inquiry and our team will review it shortly.

Request details:
- Service: {quote.get_service_type_display()}
- Route: {quote.origin} to {quote.destination}

We will contact you within 24-48 hours.

Best regards,
Kabul Cargo Team
"""
    try:
        send_mail(
            subject,
            message.strip(),
            settings.DEFAULT_FROM_EMAIL,
            [quote.email],
            fail_silently=False,
        )
        logger.info('Quote confirmation email sent to %s', quote.email)
    except Exception as exc:
        logger.exception('Failed to send quote confirmation: %s', exc)
        raise self.retry(exc=exc, countdown=60 * (2 ** self.request.retries))


@shared_task(bind=True, max_retries=3)
def send_contact_notification_email(self, contact_id):
    """Send admin notification when contact form is submitted."""
    from apps.contact.models import ContactMessage

    try:
        contact = ContactMessage.objects.select_related('service').get(id=contact_id)
    except ContactMessage.DoesNotExist:
        logger.warning('Contact %s not found for email notification', contact_id)
        return

    subject = f'New Contact Message from {contact.name}'
    message = f"""
New contact message received:

Name: {contact.name}
Email: {contact.email}
Phone: {contact.phone}
Company: {contact.company}
Service: {contact.service.name if contact.service else 'N/A'}

Message:
{contact.message}
"""
    recipient = getattr(settings, 'CONTACT_EMAIL_RECIPIENT', '')
    if not recipient:
        logger.warning('CONTACT_EMAIL_RECIPIENT not configured')
        return

    try:
        send_mail(
            subject,
            message.strip(),
            settings.DEFAULT_FROM_EMAIL,
            [recipient],
            fail_silently=False,
        )
        logger.info('Contact notification email sent for message id=%s', contact_id)
    except Exception as exc:
        logger.exception('Failed to send contact notification: %s', exc)
        raise self.retry(exc=exc, countdown=60 * (2 ** self.request.retries))


@shared_task(bind=True, max_retries=3)
def send_contact_confirmation_email(self, contact_id):
    """Send user confirmation when contact form is submitted."""
    from apps.contact.models import ContactMessage

    try:
        contact = ContactMessage.objects.get(id=contact_id)
    except ContactMessage.DoesNotExist:
        logger.warning('Contact %s not found for confirmation email', contact_id)
        return

    subject = 'Message Received - Kabul Cargo'
    message = f"""
Dear {contact.name},

Thank you for contacting us. We have received your message and will get back to you as soon as possible.

Best regards,
Kabul Cargo Team
"""
    try:
        send_mail(
            subject,
            message.strip(),
            settings.DEFAULT_FROM_EMAIL,
            [contact.email],
            fail_silently=False,
        )
        logger.info('Contact confirmation email sent to %s', contact.email)
    except Exception as exc:
        logger.exception('Failed to send contact confirmation: %s', exc)
        raise self.retry(exc=exc, countdown=60 * (2 ** self.request.retries))
