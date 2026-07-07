from uuid import UUID

from fastapi import HTTPException
from sqlalchemy.orm import Session

from DB.crud.models.framework_schemas import FrameworkCreate, FrameworkUpdate
from DB.crud.repositories.framework_repository import FrameworkRepository
from DB.crud.services.framework_service import FrameworkService


class FrameworkController:
    def __init__(self, db: Session) -> None:
        self.service = FrameworkService(FrameworkRepository(db))
    # Crea un nuevo registro en la entidad correspondiente.
    def create(self, payload: FrameworkCreate):
        try:
            return self.service.create(payload)
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
    # Obtiene un registro por su identificador.
    def get(self, item_id: UUID):
        try:
            return self.service.get(item_id)
        except ValueError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc
    # Lista registros con paginacion basica (skip/limit).
    def list(self, skip: int = 0, limit: int = 100):
        return self.service.list(skip=skip, limit=limit)
    # Actualiza un registro existente con los campos recibidos.
    def update(self, item_id: UUID, payload: FrameworkUpdate):
        try:
            return self.service.update(item_id, payload)
        except ValueError as exc:
            message = str(exc)
            status_code = 404 if message == "Framework not found" else 400
            raise HTTPException(status_code=status_code, detail=message) from exc
    # Elimina un registro existente por ID o por instancia.
    def delete(self, item_id: UUID):
        try:
            self.service.delete(item_id)
        except ValueError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc





