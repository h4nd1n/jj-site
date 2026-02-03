from django.contrib import admin
from .models import Property

@admin.register(Property)
class PropertyAdmin(admin.ModelAdmin):
    list_display = ('title', 'type', 'property_type', 'price', 'location', 'created_at')
    list_filter = ('type', 'property_type', 'location')
    search_fields = ('title', 'location', 'description')
    ordering = ('-created_at',)
    fieldsets = (
        (None, {
            'fields': ('title', 'location', 'price', 'type', 'property_type')
        }),
        ('Детали', {
            'fields': ('beds', 'baths', 'area', 'description', 'features')
        }),
        ('Медиа', {
            'fields': ('image', 'images')
        }),
    )
