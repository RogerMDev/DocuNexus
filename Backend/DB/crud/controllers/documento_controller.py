from typing import Optional
from uuid import UUID

from fastapi import HTTPException
from sqlalchemy.orm import Session

from DB.crud.models.documento_schemas import DocumentoCreate, DocumentoUpdate
from DB.crud.repositories.documento_repository import DocumentoRepository
from DB.crud.services.documento_service import DocumentoService


class DocumentoController:
    def __init__(self, db: Session) -> None:
        self.service = DocumentoService(DocumentoRepository(db))
    # Crea un nuevo registro en la entidad correspondiente.
    def create(self, payload: DocumentoCreate):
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
    # Lista documentos recientes (por updated_at desc), opcionalmente filtrados por autor.
    def list_recent(self, autor_id: Optional[UUID] = None, limit: int = 10):
        return self.service.list_recent(autor_id=autor_id, limit=limit)
    # Actualiza un registro existente con los campos recibidos.
    def update(self, item_id: UUID, payload: DocumentoUpdate):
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





