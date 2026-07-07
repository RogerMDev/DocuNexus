from uuid import UUID

from DB.crud.models.documento_version_schemas import DocumentoVersionCreate, DocumentoVersionUpdate
from DB.crud.repositories.documento_version_repository import DocumentoVersionRepository


class DocumentoVersionService:
    def __init__(self, repository: DocumentoVersionRepository) -> None:
        self.repository = repository
    # Crea un nuevo registro en la entidad correspondiente.
    def create(self, payload: DocumentoVersionCreate):
        return self.repository.create(**payload.model_dump())
    # Obtiene un registro por su identificador.
    def get(self, item_id: UUID):
        item = self.repository.get_by_id(item_id)
        if not item:
            raise ValueError("Document version not found")
        return item
    # Lista registros con paginacion basica (skip/limit).
    def list(self, skip: int = 0, limit: int = 100):
        return self.repository.list(skip=skip, limit=limit)
    # Actualiza un registro existente con los campos recibidos.
    def update(self, item_id: UUID, payload: DocumentoVersionUpdate):
        item = self.repository.get_by_id(item_id)
        if not item:
            raise ValueError("Document version not found")
        return self.repository.update(item, **payload.model_dump(exclude_unset=True))
    # Elimina un registro existente por ID o por instancia.
    def delete(self, item_id: UUID) -> None:
        item = self.repository.get_by_id(item_id)
        if not item:
            raise ValueError("Document version not found")
        self.repository.delete(item)





