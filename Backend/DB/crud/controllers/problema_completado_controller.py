from uuid import UUID

from fastapi import HTTPException
from sqlalchemy.orm import Session

from DB.crud.repositories.problema_completado_repository import (
    ProblemaCompletadoRepository,
)
from DB.crud.services.problema_completado_service import (
    ProblemaCompletadoService,
)


class ProblemaCompletadoController:
    def __init__(self, db: Session) -> None:
        repository = ProblemaCompletadoRepository(db)
        self.service = ProblemaCompletadoService(repository)

    def list_by_usuario(self, usuario_id: UUID, skip: int = 0, limit: int = 100):
        try:
            return self.service.list_by_usuario(
                usuario_id=usuario_id, skip=skip, limit=limit
            )
        except ValueError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc

    def marcar_completado(self, usuario_id: UUID, problema_id: UUID):
        """Devuelve (resultado, ya_existia) para que la route ajuste el status."""
        try:
            return self.service.marcar_completado(
                usuario_id=usuario_id, problema_id=problema_id
            )
        except ValueError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc
