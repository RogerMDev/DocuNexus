from uuid import UUID

from fastapi import HTTPException
from sqlalchemy.orm import Session

from DB.crud.models.proyecto_schemas import ProyectoCreate, ProyectoUpdate
from DB.crud.repositories.proyecto_repository import ProyectoRepository
from DB.crud.services.proyecto_service import ProyectoService


class ProyectoController:
    def __init__(self, db: Session) -> None:
        self.service = ProyectoService(ProyectoRepository(db))
    # Crea un nuevo registro en la entidad correspondiente.
    def create(self, payload: ProyectoCreate):
        return self.service.create(payload)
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
    def update(self, item_id: UUID, payload: ProyectoUpdate):
        try:
            return self.service.update(item_id, payload)
        except ValueError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc
    # Elimina un registro existente por ID o por instancia.
    def delete(self, item_id: UUID):
        try:
            self.service.delete(item_id)
        except ValueError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc





