from django.contrib import admin
from config.cache_utils import invalidate_news_cache
from .models import NewsArticle


@admin.register(NewsArticle)
class NewsArticleAdmin(admin.ModelAdmin):
    list_display = ['title', 'slug', 'author', 'status', 'published_date', 'created_at', 'updated_at']
    list_filter = ['status', 'author', 'published_date']
    search_fields = ['title', 'slug', 'content', 'excerpt']
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'published_date'
    list_editable = ['status']
    readonly_fields = ['created_at', 'updated_at']
    ordering = ['-published_date']

    def save_model(self, request, obj, form, change):
        super().save_model(request, obj, form, change)
        invalidate_news_cache()
