from django.db import models
from django.conf import settings

class Destination(models.Model):
    """Representa un destino de vuelo (una ciudad)."""
    name = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class FlightRequest(models.Model):
    """Representa la solicitud de un vuelo por parte de un usuario."""

    STATUS_CHOICES = [
        ('PENDING', 'Pendiente'),
        ('RESERVED', 'Reservada'),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='flight_requests'
    )
    destination = models.ForeignKey(
        Destination,
        on_delete=models.PROTECT,
        related_name='flight_requests'
    )
    travel_date = models.DateField()
    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        default='PENDING'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Solicitud de {self.user.username} a {self.destination.name} para el {self.travel_date}"