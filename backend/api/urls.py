# /backend/api/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DestinationViewSet, FlightRequestViewSet

router = DefaultRouter()
router.register(r'destinations', DestinationViewSet, basename='destination')
router.register(r'requests', FlightRequestViewSet, basename='flightrequest')

urlpatterns = [
    path('', include(router.urls)),
]