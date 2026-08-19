from rest_framework import serializers
from config.serializer_utils import FullUrlImageField
from .models import Project


class ProjectSerializer(serializers.ModelSerializer):
    image = FullUrlImageField(required=False, allow_null=True)

    class Meta:
        model = Project
        fields = ['id', 'title', 'slug', 'category', 'description', 'image', 'client', 'start_date', 'end_date', 'meta_title', 'meta_description', 'created_at']
