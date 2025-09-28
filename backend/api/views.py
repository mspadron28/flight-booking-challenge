# /backend/api/views.py
from django.core.cache import cache
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action          
from rest_framework.response import Response 
from .models import Destination, FlightRequest
from .serializers import DestinationSerializer, FlightRequestSerializer

class DestinationViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Destination.objects.all()
    serializer_class = DestinationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def list(self, request, *args, **kwargs):
        cache_key = 'destinations_list'
        cached_destinations = cache.get(cache_key)

        if cached_destinations:
            print("CACHE HIT: Devolviendo destinos desde Redis.")
            return Response(cached_destinations)

        print("CACHE MISS: Obteniendo destinos desde la base de datos.")
        queryset = self.get_queryset()
        serializer = self.get_serializer(queryset, many=True)
        destinations_data = serializer.data

        # Guardamos los datos en el caché por 1 hora (3600 segundos)
        cache.set(cache_key, destinations_data, timeout=3600)

        return Response(destinations_data)

class FlightRequestViewSet(viewsets.ModelViewSet):
    """
    Este endpoint permite a los usuarios crear y ver sus solicitudes de vuelo.
    Los administradores/operadores pueden ver todas las solicitudes.
    """
    serializer_class = FlightRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        """
        Filtra las solicitudes para que los usuarios normales solo vean las suyas,
        mientras que los superusuarios/staff ven todas.
        """
        user = self.request.user
        if user.is_staff or user.is_superuser:
            return FlightRequest.objects.all().order_by('-created_at')
        return FlightRequest.objects.filter(user=user).order_by('-created_at')

    def perform_create(self, serializer):
        """Asigna automáticamente el usuario logueado al crear una nueva solicitud."""
        serializer.save(user=self.request.user)

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAdminUser])
    def reserve(self, request, pk=None):
        """Acción para que un operador marque una solicitud como reservada."""
        flight_request = self.get_object()
        if flight_request.status == 'PENDING':
            flight_request.status = 'RESERVED'
            flight_request.save()
            serializer = self.get_serializer(flight_request)
            return Response(serializer.data, status=status.HTTP_200_OK)
        else:
            return Response(
                {'error': 'Esta solicitud ya no está pendiente.'},
                status=status.HTTP_400_BAD_REQUEST
            )
    