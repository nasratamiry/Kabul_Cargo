from django.contrib import admin
from .models import Quote


@admin.register(Quote)
class QuoteAdmin(admin.ModelAdmin):
    list_display = [
        'id', 'service_type', 'company_name', 'contact_person',
        'email', 'status', 'created_at'
    ]
    list_filter = ['status', 'service_type', 'created_at']
    search_fields = ['company_name', 'email', 'phone']
    readonly_fields = ['created_at', 'updated_at']
    list_editable = ['status']
    ordering = ['-created_at']
    date_hierarchy = 'created_at'

    fieldsets = (
        ('Shipment Details', {
            'fields': ('service_type', 'origin', 'destination', 'cargo_description', 'weight', 'volume')
        }),
        ('Contact Information', {
            'fields': ('company_name', 'contact_person', 'email', 'phone')
        }),
        ('Status & Timestamps', {
            'fields': ('status', 'created_at', 'updated_at')
        }),
    )
