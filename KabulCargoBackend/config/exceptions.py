"""
Custom exception handler for consistent API error responses.
Production-safe: never crashes, always returns valid DRF Response.
"""
import logging

from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status

logger = logging.getLogger('api')


def api_exception_handler(exc, context):
    """
    Return {success: false, data: null, message: "..."} for API errors.
    Handles: ValidationError, Http404, PermissionDenied, Throttled, generic Exception.
    Always returns JSON. Never raises.
    """
    try:
        from rest_framework.exceptions import Throttled

        response = exception_handler(exc, context)

        if response is not None:
            if isinstance(exc, Throttled):
                response.data = {
                    'success': False,
                    'data': None,
                    'message': 'Request was throttled. Please try again later.',
                }
                _log_api_error(exc, context, 429)
                return response

            message = _get_error_message(response, exc)
            custom_response = {
                'success': False,
                'data': None,
                'message': message,
            }
            if response.data and isinstance(response.data, dict):
                if 'detail' in response.data:
                    detail = response.data['detail']
                    custom_response['message'] = (
                        str(detail) if isinstance(detail, str)
                        else (detail[0] if isinstance(detail, list) and detail else str(detail))
                    )
                elif response.status_code == status.HTTP_400_BAD_REQUEST:
                    custom_response['errors'] = response.data
                if response.status_code == status.HTTP_404_NOT_FOUND:
                    custom_response['message'] = custom_response.get('message') or 'Resource not found'

            response.data = custom_response
            _log_api_error(exc, context, response.status_code)
            return response
        else:
            _log_server_exception(exc, context)
            return Response(
                {'success': False, 'data': None, 'message': 'An error occurred.'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )
    except Exception as handler_exc:
        logger.exception('Exception handler failed: %s', handler_exc)
        return Response(
            {'success': False, 'data': None, 'message': 'An error occurred.'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )


def _get_error_message(response, exc):
    """Extract user-facing message from exception. Safe for any response.data shape."""
    try:
        if response and response.data is not None:
            if isinstance(response.data, dict):
                detail = response.data.get('detail')
                if detail is not None:
                    if isinstance(detail, str):
                        return detail
                    if isinstance(detail, list) and len(detail) > 0:
                        return str(detail[0])
                    return str(detail)
            elif isinstance(response.data, list) and len(response.data) > 0:
                return str(response.data[0])
    except (AttributeError, IndexError, TypeError):
        pass
    return str(exc) if exc and str(exc) else 'An error occurred'


def _log_api_error(exc, context, status_code):
    """Log API errors (4xx)."""
    try:
        request = context.get('request') if context else None
        path = request.path if request else 'unknown'
        if status_code == 401:
            logger.warning('Authentication failure: %s - %s', path, str(exc), extra={'request': request})
        else:
            logger.warning(
                'API error: %s %s - %s - %s',
                status_code, path, exc.__class__.__name__, str(exc),
                extra={'request': request},
            )
    except Exception:
        logger.warning('API error: %s - %s', status_code, str(exc))


def _log_server_exception(exc, context):
    """Log unhandled server exceptions (5xx)."""
    try:
        request = context.get('request') if context else None
        path = request.path if request else 'unknown'
        logger.exception('Server exception: %s - %s', path, str(exc), extra={'request': request})
    except Exception:
        logger.exception('Server exception: %s', str(exc))
