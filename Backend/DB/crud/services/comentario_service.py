from uuid import UUID

from DB.crud.models.comentario_schemas import ComentarioCreate, ComentarioUpdate
from DB.crud.repositories.comentario_repository import ComentarioRepository


class ComentarioService:
    def __init__(self, repository: ComentarioRepository) -> None:
        self.repository = repository
    # Crea un nuevo registro en la entidad correspondiente.
    def create(self, payload: ComentarioCreate):
        return self.repository.create(**payload.model_dump())
    # Obtiene un registro por su identificador.
    def get(self, item_id: UUID):
        item = self.repository.get_by_id(item_id)
        if not item:
            raise ValueError("Comment not found")
        return item
    # Lista registros con paginacion basica (skip/limit).
    def list(self, skip: int = 0, limit: int = 100):
        return self.repository.list(skip=skip, limit=limit)
    # Actualiza un registro existente con los campos recibidos.
    def update(self, item_id: UUID, payload: ComentarioUpdate):
        item = self.repository.get_by_id(item_id)
        if not item:
            raise ValueError("Comment not found")
        return self.repository.update(item, **payload.model_dump(exclude_unset=True))
    # Elimina un registro existente por ID o por instancia.
    def delete(self, item_id: UUID) -> None:
        item = self.repository.get_by_id(item_id)
        if not item:
            raise ValueError("Comment not found")
        self.repository.delete(item)





