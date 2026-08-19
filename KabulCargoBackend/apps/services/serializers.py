from rest_framework import serializers
from .models import Service


class ServiceSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    description = serializers.SerializerMethodField()

    class Meta:
        model = Service
        fields = ['id', 'name', 'description', 'icon', 'slug', 'active', 'created_at']

    def get_name(self, obj):
        lang = self.context.get('lang')
        if lang:
            return obj.get_translation(lang)[0]
        return obj.name

    def get_description(self, obj):
        lang = self.context.get('lang')
        if lang:
            return obj.get_translation(lang)[1]
        return obj.description
