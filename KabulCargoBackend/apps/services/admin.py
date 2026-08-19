from django.contrib import admin
from .models import Service, ServiceTranslation


class ServiceTranslationInline(admin.TabularInline):
    model = ServiceTranslation
    extra = 0
    verbose_name_plural = 'Translations'


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'active', 'created_at']
    list_filter = ['active']
    search_fields = ['slug', 'name', 'description']
    prepopulated_fields = {'slug': ('name',)}
    ordering = ['name']
    inlines = [ServiceTranslationInline]

    def get_queryset(self, request):
        return super().get_queryset(request).prefetch_related('translations')
