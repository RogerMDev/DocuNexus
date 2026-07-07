from uuid import UUID

from DB.crud.models.framework_schemas import FrameworkCreate, FrameworkUpdate
from DB.crud.repositories.framework_repository import FrameworkRepository


class FrameworkService:
    def __init__(self, repository: FrameworkRepository) -> None:
        self.repository = repository
    # Crea un nuevo registro en la entidad correspondiente.
    def create(self, payload: FrameworkCreate):
        if payload.slug and self.repository.get_by_slug(payload.slug):
            raise ValueError("Framework slug already exists")
        return self.repository.create(**payload.model_dump())
    # Obtiene un registro por su identificador.
    def get(self, item_id: UUID):
        item = self.repository.get_by_id(item_id)
        if not item:
            raise ValueError("Framework not found")
        return item
    # Lista registros con paginacion basica (skip/limit).
    def list(self, skip: int = 0, limit: int = 100):
        return self.repository.list(skip=skip, limit=limit)
    # Actualiza un registro existente con los campos recibidos.
    def update(self, item_id: UUID, payload: FrameworkUpdate):
        item = self.repository.get_by_id(item_id)
        if not item:
            raise ValueError("Framework not found")

        if payload.slug and payload.slug != item.slug:
            if self.repository.get_by_slug(payload.slug):
                raise ValueError("Framework slug already exists")

        return self.repository.update(item, **payload.model_dump(exclude_unset=True))
    # Elimina un registro existente por ID o por instancia.
    def delete(self, item_id: UUID) -> None:
        item = self.repository.get_by_id(item_id)
        if not item:
            raise ValueError("Framework not found")
        self.repository.delete(item)





