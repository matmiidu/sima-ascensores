"""Respuestas de error de la API que Django REST Framework no cubre (H11)."""
from django.db.models import ProtectedError
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import exception_handler, set_rollback


def manejar_error(exc, context):
    """Borrar algo que otros registros necesitan (on_delete=PROTECT) responde 409 con un mensaje, no un error 500.

    La cartera da antes un mensaje más preciso (cartera/eliminacion.py); esto cubre el resto: técnicos y visitas.
    """
    if isinstance(exc, ProtectedError):
        set_rollback()
        return Response(
            {"detail": "No se puede eliminar porque tiene visitas o mantenciones registradas."},
            status=status.HTTP_409_CONFLICT,
        )
    return exception_handler(exc, context)
