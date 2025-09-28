from django.contrib import admin

# Register your models here.
# /backend/api/admin.py
from django.contrib import admin
from .models import Destination, FlightRequest

@admin.register(Destination)
class DestinationAdmin(admin.ModelAdmin):
    """Configuración del admin para el modelo Destination."""
    list_display = ('name', 'created_at')
    search_fields = ('name',)

@admin.register(FlightRequest)
class FlightRequestAdmin(admin.ModelAdmin):
    """Configuración del admin para el modelo FlightRequest."""
    list_display = ('user', 'destination', 'travel_date', 'status', 'updated_at')
    list_filter = ('status', 'travel_date')
    search_fields = ('user__username', 'destination__name')
    list_editable = ('status',)
    date_hierarchy = 'travel_date'