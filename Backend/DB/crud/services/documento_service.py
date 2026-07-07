from typing import Optional
from uuid import UUID

from DB.crud.models.documento_schemas import DocumentoCreate, DocumentoUpdate
from DB.crud.repositories.documento_repository import DocumentoRepository


class DocumentoService:
    def __init__(self, repository: DocumentoRepository) -> None:
        self.repository = repository
    # Crea un nuevo registro en la entidad correspondiente.
    def create(self, payload: DocumentoCreate):
        return self.repository.create(**payload.model_dump())
    # Obtiene un registro por su identificador.
    def get(self, item_id: UUID):
        item = self.repository.get_by_id(item_id)
        if not item:
            raise ValueError("Document not found")
        return item
    # Lista registros con paginacion basica (skip/limit).
    def list(self, skip: int = 0, limit: int = 100):
        return self.repository.list(skip=skip, limit=limit)
    # Lista los documentos mas recientes (ordenados por updated_at desc).
    def list_recent(self, autor_id: Optional[UUID] = None, limit: int = 10):
        return self.repository.list_recent(autor_id=autor_id, limit=limit)
    # Actualiza un registro existente con los campos recibidos.
    def update(self, item_id: UUID, payload: DocumentoUpdate):
        item = self.repository.get_by_id(item_id)
        if not item:
            raise ValueError("Document not found")
        return self.repository.update(item, **payload.model_dump(exclude_unset=True))
    # Elimina un registro existente por ID o por instancia.
    def delete(self, item_id: UUID) -> None:
        item = self.repository.get_by_id(item_id)
        if not item:
            raise ValueError("Document not found")
        self.repository.delete(item)





