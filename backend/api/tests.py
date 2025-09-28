# /backend/api/tests.py
import pytest
from django.contrib.auth.models import User
from rest_framework.test import APIClient
from .models import Destination, FlightRequest
from datetime import date, timedelta

# ----------------- FIXTURES (Piezas reutilizables) -----------------

@pytest.fixture
def api_client():
    """Un fixture que devuelve un cliente de API no autenticado."""
    return APIClient()

@pytest.fixture
def normal_user():
    """Un fixture que crea y devuelve un usuario normal."""
    return User.objects.create_user(username='normaluser', password='password123')

@pytest.fixture
def operator_user():
    """Un fixture que crea y devuelve un usuario operador (staff)."""
    return User.objects.create_user(username='operator', password='password123', is_staff=True)

@pytest.fixture
def destination():
    """Un fixture que crea y devuelve un destino de prueba."""
    return Destination.objects.create(name='Islas Galápagos')

# ----------------- PRUEBAS -----------------

@pytest.mark.django_db
class TestFlightRequestAPI:
    
    def test_unauthenticated_user_cannot_list_requests(self, api_client):
        """Verifica que un usuario anónimo no puede listar solicitudes."""
        response = api_client.get('/api/v1/requests/')
        assert response.status_code == 401 # 401 Unauthorized

    def test_user_can_only_list_own_requests(self, api_client, normal_user, operator_user, destination):
        """Verifica que un usuario normal solo ve sus propias solicitudes."""
        # Creamos una solicitud para el usuario normal
        FlightRequest.objects.create(user=normal_user, destination=destination, travel_date=date.today())
        # Creamos una solicitud para el operador
        FlightRequest.objects.create(user=operator_user, destination=destination, travel_date=date.today())
        
        # Autenticamos como el usuario normal
        api_client.force_authenticate(user=normal_user)
        response = api_client.get('/api/v1/requests/')
        
        assert response.status_code == 200
        # La respuesta solo debe contener 1 solicitud, la suya
        assert len(response.data) == 1
        assert response.data[0]['user'] == normal_user.username

    def test_operator_can_list_all_requests(self, api_client, normal_user, operator_user, destination):
        """Verifica que un operador puede ver las solicitudes de todos los usuarios."""
        FlightRequest.objects.create(user=normal_user, destination=destination, travel_date=date.today())
        FlightRequest.objects.create(user=operator_user, destination=destination, travel_date=date.today())
        
        # Autenticamos como el operador
        api_client.force_authenticate(user=operator_user)
        response = api_client.get('/api/v1/requests/')
        
        assert response.status_code == 200
        # El operador debe ver las 2 solicitudes
        assert len(response.data) == 2

    def test_create_flight_request_with_invalid_data(self, api_client, normal_user):
        """Verifica que la API devuelve un error si se envían datos inválidos."""
        api_client.force_authenticate(user=normal_user)
        payload = {
            'destination': 999,  # Un ID de destino que no existe
            'travel_date': 'fecha-invalida'
        }
        response = api_client.post('/api/v1/requests/', payload)
        assert response.status_code == 400 # 400 Bad Request

    def test_regular_user_cannot_reserve_request(self, api_client, normal_user, destination):
        """Verifica que un usuario normal no puede usar el endpoint de reservar."""
        request_obj = FlightRequest.objects.create(user=normal_user, destination=destination, travel_date=date.today())
        
        api_client.force_authenticate(user=normal_user)
        # Intenta reservar su propia solicitud
        response = api_client.post(f'/api/v1/requests/{request_obj.id}/reserve/')
        
        assert response.status_code == 403 # 403 Forbidden (Permiso denegado)

    def test_operator_can_reserve_request(self, api_client, operator_user, normal_user, destination):
        """Verifica que un operador SÍ puede reservar una solicitud."""
        request_obj = FlightRequest.objects.create(user=normal_user, destination=destination, travel_date=date.today())
        
        # Autenticamos como el operador
        api_client.force_authenticate(user=operator_user)
        response = api_client.post(f'/api/v1/requests/{request_obj.id}/reserve/')
        
        assert response.status_code == 200
        
        # Refrescamos el objeto desde la BD para verificar que el estado cambió
        request_obj.refresh_from_db()
        assert request_obj.status == 'RESERVED'