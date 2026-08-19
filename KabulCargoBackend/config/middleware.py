"""
Logging middleware for request path and timestamp.
"""
import logging
import time

logger = logging.getLogger('api')


class RequestLoggingMiddleware:
    """Log API requests with path and timestamp."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if request.path.startswith('/api/'):
            start = time.time()
            response = self.get_response(request)
            duration = time.time() - start
            logger.info(
                '%s %s %s %.2fs',
                request.method,
                request.path,
                response.status_code,
                duration,
            )
            return response
        return self.get_response(request)
