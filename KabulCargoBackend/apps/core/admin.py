from django.contrib import admin
from .models import Company


@admin.register(Company)
class CompanyAdmin(admin.ModelAdmin):
    list_display = ['name', 'founded_year', 'created_at']
    search_fields = ['name', 'description', 'vision', 'mission']
    ordering = ['-updated_at']
