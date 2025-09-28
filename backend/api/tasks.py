# /backend/api/tasks.py
from celery import shared_task
from django.core.mail import send_mail
from django.utils import timezone
from datetime import timedelta
from django.conf import settings

@shared_task
def send_flight_reminder_email(flight_request_id):
    from .models import FlightRequest
    """
    Tarea que envía un correo de recordatorio para un vuelo específico.
    """
    try:
        flight_request = FlightRequest.objects.get(id=flight_request_id)
        if flight_request.user.email:
            subject = f"Recordatorio de tu vuelo a {flight_request.destination.name}"
            message = (
                f"Hola {flight_request.user.username},\n\n"
                f"Este es un recordatorio de que tu vuelo a {flight_request.destination.name} "
                f"está programado para el {flight_request.travel_date.strftime('%d-%m-%Y')}.\n\n"
                "¡Que tengas un excelente viaje!\n\n"
                "Plataforma de Vuelos"
            )
            from_email = settings.EMAIL_HOST_USER 
            recipient_list = [flight_request.user.email]

            send_mail(subject, message, from_email, recipient_list)
            return f"Correo de recordatorio enviado a {flight_request.user.email}"
        return "El usuario no tiene un correo electrónico."
    except FlightRequest.DoesNotExist:
        return f"No se encontró la solicitud de vuelo con ID {flight_request_id}"

@shared_task
def schedule_daily_reminders():
    # now_local es aware en la tz activa
    now_local = timezone.localtime()              # ⇐ localtime, no now()
    today_local = timezone.localdate()            # ⇐ fecha local directa
    target_date = today_local + timedelta(days=2)

    from .models import FlightRequest
    upcoming_flights = FlightRequest.objects.filter(
        travel_date=target_date,
        status='RESERVED'
    )

    for flight in upcoming_flights:
        send_flight_reminder_email.delay(flight.id)
        print(f"Encolando recordatorio para la solicitud #{flight.id}")

    return f"Se encolaron recordatorios para {upcoming_flights.count()} vuelos."
