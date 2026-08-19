"""
Custom throttle classes for API rate limiting.
"""
from rest_framework.throttling import AnonRateThrottle, UserRateThrottle


class AnonBurstThrottle(AnonRateThrottle):
    """Anonymous users: 100 requests per hour."""
    scope = 'anon'


class UserBurstThrottle(UserRateThrottle):
    """Authenticated users: 500 requests per hour."""
    scope = 'user'


class QuoteSubmissionThrottle(AnonRateThrottle):
    """Quote submission: 20 requests per hour per IP."""
    scope = 'quote_submit'
