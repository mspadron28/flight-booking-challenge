# /backend/api/serializers.py
from rest_framework import serializers
from .models import Destination, FlightRequest
from django.contrib.auth.models import User

class DestinationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Destination
        fields = ['id', 'name']

class FlightRequestSerializer(serializers.ModelSerializer):
    # Campo para LEER: Muestra el nombre del usuario (no su ID)
    user = serializers.StringRelatedField(read_only=True)
    # Campo para LEER: Muestra el nombre del destino
    destination_name = serializers.CharField(source='destination.name', read_only=True)

    class Meta:
        model = FlightRequest
        fields = [
            'id',
            'user',
            'destination', # Este campo se usará para ESCRIBIR
            'destination_name', # Este campo se usará para LEER
            'travel_date',
            'status',
            'created_at',
            'updated_at'
        ]
        # Hacemos que el campo 'destination' solo se use para escribir (recibir el ID),
        # pero no para mostrarse en la respuesta de la API.
        extra_kwargs = {
            'destination': {'write_only': True}
        }
class CustomUserDetailsSerializer(serializers.ModelSerializer):
    """
    Serializador personalizado para los detalles del usuario que incluye el status de staff.
    """
    class Meta:
        model = User
        fields = ('pk', 'username', 'email', 'is_staff', 'is_superuser')