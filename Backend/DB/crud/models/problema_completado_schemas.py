from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict


class ProblemaCompletadoCreate(BaseModel):
    """Payload para marcar un problema como completado por un usuario.

    El `usuario_id` no va aquí porque ya viene en el path de la ruta
    (`/usuarios/{usuario_id}/problemas-completados`). Solo necesitamos
    saber qué problema marcar.
    """

    problema_id: UUID


class ProblemaCompletadoOut(BaseModel):
    """Resumen de un problema completado por un usuario.

    Devuelve los datos del problema (id, titulo, dificultad) junto con
    la fecha en la que el usuario lo completó. No incluye descripcion ni
    casos de prueba para mantener la respuesta ligera.
    """

    id: UUID
    titulo: str
    dificultad: str
    completado_at: datetime

    model_config = ConfigDict(from_attributes=True)
