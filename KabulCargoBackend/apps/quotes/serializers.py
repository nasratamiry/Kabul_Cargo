from rest_framework import serializers
from .models import Quote


class QuoteCreateSerializer(serializers.ModelSerializer):
    """Public serializer for submitting quote requests."""

    class Meta:
        model = Quote
        fields = [
            'service_type', 'origin', 'destination', 'cargo_description',
            'weight', 'volume', 'company_name', 'contact_person', 'email', 'phone',
        ]


class QuoteSerializer(serializers.ModelSerializer):
    """Admin serializer with full fields including status."""

    class Meta:
        model = Quote
        fields = [
            'id', 'service_type', 'origin', 'destination', 'cargo_description',
            'weight', 'volume', 'company_name', 'contact_person', 'email', 'phone',
            'status', 'created_at', 'updated_at',
        ]
        read_only_fields = ['created_at', 'updated_at']
