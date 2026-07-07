from uuid import UUID

from DB.crud.models.problema_completado_schemas import ProblemaCompletadoOut
from DB.crud.repositories.problema_completado_repository import (
    ProblemaCompletadoRepository,
)


def _dificultad_to_str(dificultad) -> str:
    """Helper: el campo dificultad puede venir como Enum o str según contexto."""
    return dificultad.value if hasattr(dificultad, "value") else dificultad


class ProblemaCompletadoService:
    def __init__(self, repository: ProblemaCompletadoRepository) -> None:
        self.repository = repository

    # Lista los problemas completados por un usuario.
    # Lanza ValueError si el usuario no existe (lo traduce el controller a 404).
    def list_by_usuario(
        self, usuario_id: UUID, skip: int = 0, limit: int = 100
    ) -> list[ProblemaCompletadoOut]:
        if not self.repository.usuario_existe(usuario_id):
            raise ValueError("Usuario no encontrado")

        filas = self.repository.list_by_usuario(
            usuario_id=usuario_id, skip=skip, limit=limit
        )

        return [
            ProblemaCompletadoOut(
                id=problema.id,
                titulo=problema.titulo,
                dificultad=_dificultad_to_str(problema.dificultad),
                completado_at=completado.completado_at,
            )
            for problema, completado in filas
        ]

    # Marca un problema como completado por un usuario.
    # Idempotente: si ya existe, devuelve el registro existente sin tocar la fecha.
    # Devuelve una tupla (resultado, ya_existia) para que el controller pueda
    # decidir el status code (201 si nuevo, 200 si ya existía).
    def marcar_completado(
        self, usuario_id: UUID, problema_id: UUID
    ) -> tuple[ProblemaCompletadoOut, bool]:
        if not self.repository.usuario_existe(usuario_id):
            raise ValueError("Usuario no encontrado")

        problema = self.repository.get_problema(problema_id)
        if problema is None:
            raise ValueError("Problema no encontrado")

        existente = self.repository.get_completado(usuario_id, problema_id)
        if existente is not None:
            ya_existia = True
            registro = existente
        else:
            ya_existia = False
            registro = self.repository.create(usuario_id, problema_id)

        out = ProblemaCompletadoOut(
            id=problema.id,
            titulo=problema.titulo,
            dificultad=_dificultad_to_str(problema.dificultad),
            completado_at=registro.completado_at,
        )
        return out, ya_existia
