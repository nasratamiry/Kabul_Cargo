from django.contrib import admin
from .models import Project


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ['title', 'slug', 'category', 'client', 'start_date', 'end_date', 'created_at', 'updated_at']
    list_filter = ['category', 'start_date', 'end_date']
    search_fields = ['title', 'slug', 'description', 'client', 'category']
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'start_date'
    readonly_fields = ['created_at', 'updated_at']
    ordering = ['-start_date']
