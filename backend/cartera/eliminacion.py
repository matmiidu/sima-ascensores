"""Eliminar edificios y ascensores de la cartera (H11, RF-10).

Se elimina lo que se registró por error. Si el equipo ya tiene historial (una mantención registrada o una visita
que ya no está solo programada), no se elimina: ese historial es la evidencia del plan de mantención que revisa el
certificador. Las visitas que solo están programadas se borran junto con el ascensor, y se avisa antes cuántas son.
"""
from django.db import transaction
from django.db.models import Q

from planificacion.models import Visita

from .models import Ascensor


class NoSePuedeEliminar(Exception):
    """El edificio o el ascensor tiene historial; el mensaje dice por qué no se elimina."""


def revisar_eliminacion(objeto):
    """Qué pasaría al eliminar un ascensor o un edificio, sin borrar nada."""
    if isinstance(objeto, Ascensor):
        nombre, ascensores = objeto.identificador, 0
        visitas = Visita.objects.filter(ascensor=objeto)
    else:
        nombre, ascensores = objeto.nombre, objeto.ascensores.count()
        visitas = Visita.objects.filter(ascensor__edificio=objeto)
    con_historial = visitas.filter(Q(registro__isnull=False) | ~Q(estado=Visita.Estado.PROGRAMADA)).count()
    motivo = ""
    if con_historial:
        cuantas = "1 visita" if con_historial == 1 else f"{con_historial} visitas"
        motivo = (
            f"No se puede eliminar {nombre}: tiene {cuantas} con historial de mantención. "
            "Ese historial se conserva porque demuestra que se cumplió el plan."
        )
    return {
        "nombre": nombre,
        "se_puede": not con_historial,
        "motivo": motivo,
        "ascensores": ascensores,
        "visitas_programadas": visitas.count() - con_historial,
    }


@transaction.atomic
def eliminar(objeto):
    """Elimina el ascensor o el edificio (con sus ascensores y visitas programadas), o no borra nada."""
    revision = revisar_eliminacion(objeto)
    if not revision["se_puede"]:
        raise NoSePuedeEliminar(revision["motivo"])
    objeto.delete()
