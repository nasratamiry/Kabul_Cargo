from rest_framework import serializers
from config.serializer_utils import FullUrlImageField
from .models import NewsArticle


class NewsArticleListSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source='author.get_full_name', read_only=True)
    featured_image = FullUrlImageField(required=False, allow_null=True)

    class Meta:
        model = NewsArticle
        fields = ['id', 'title', 'slug', 'excerpt', 'featured_image', 'published_date', 'author_name', 'status', 'meta_title', 'meta_description', 'created_at']


class NewsArticleDetailSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source='author.get_full_name', read_only=True)
    author_email = serializers.EmailField(source='author.email', read_only=True)
    featured_image = FullUrlImageField(required=False, allow_null=True)

    class Meta:
        model = NewsArticle
        fields = '__all__'
