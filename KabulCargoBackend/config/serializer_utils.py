"""
Serializer utilities for media URL handling.
"""
from django.conf import settings
from rest_framework import serializers


class FullUrlImageField(serializers.ImageField):
    """ImageField that returns full URL in API responses."""

    def to_representation(self, value):
        if not value:
            return None
        url = super().to_representation(value)
        if not url:
            return None
        if url.startswith(('http://', 'https://')):
            return url
        request = self.context.get('request')
        if request:
            path = url if url.startswith('/') else (settings.MEDIA_URL + url).replace('//', '/')
            return request.build_absolute_uri(path)
        return url
