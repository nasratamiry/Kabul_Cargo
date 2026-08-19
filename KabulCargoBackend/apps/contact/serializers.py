from rest_framework import serializers
from .models import ContactMessage


class ContactMessageSerializer(serializers.ModelSerializer):
    service_name = serializers.SerializerMethodField()

    def get_service_name(self, obj):
        return obj.service.name if obj.service else None
    
    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'phone', 'company', 'service', 'service_name', 'message', 'status', 'created_at']
        read_only_fields = ['status', 'created_at']


class ContactMessageCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['name', 'email', 'phone', 'company', 'service', 'message']
        extra_kwargs = {'service': {'required': False}, 'phone': {'required': False}, 'company': {'required': False}}
