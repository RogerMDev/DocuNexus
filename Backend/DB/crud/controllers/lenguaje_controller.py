from uuid import UUID

from fastapi import HTTPException
from sqlalchemy.orm import Session

from DB.crud.models.lenguaje_schemas import LenguajeCreate, LenguajeUpdate
from DB.crud.repositories.lenguaje_repository import LenguajeRepository
from DB.crud.services.lenguaje_service import LenguajeService


class LenguajeController:
    def __init__(self, db: Session) -> None:
        self.service = LenguajeService(LenguajeRepository(db))
    # Crea un nuevo registro en la entidad correspondiente.
    def create(self, payload: LenguajeCreate):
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
    def update(self, item_id: UUID, payload: LenguajeUpdate):
        try:
            return self.service.update(item_id, payload)
        except ValueError as exc:
            message = str(exc)
            status_code = 404 if message == "Language not found" else 400
            raise HTTPException(status_code=status_code, detail=message) from exc
    # Elimina un registro existente por ID o por instancia.
    def delete(self, item_id: UUID):
        try:
            self.service.delete(item_id)
        except ValueError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc





