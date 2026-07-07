from typing import Optional
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from DB.conexion.models import Comentario


class ComentarioRepository:
    def __init__(self, db: Session) -> None:
        self.db = db
    # Crea un nuevo registro en la entidad correspondiente.
    def create(self, **kwargs) -> Comentario:
        item = Comentario(**kwargs)
        self.db.add(item)
        self.db.commit()
        self.db.refresh(item)
        return item
    # Busca un registro por ID en base de datos.
    def get_by_id(self, item_id: UUID) -> Optional[Comentario]:
        return self.db.get(Comentario, item_id)
    # Lista registros con paginacion basica (skip/limit).
    def list(self, skip: int = 0, limit: int = 100) -> list[Comentario]:
        stmt = select(Comentario).offset(skip).limit(limit)
        return list(self.db.execute(stmt).scalars().all())
    # Actualiza un registro existente con los campos recibidos.
    def update(self, item: Comentario, **kwargs) -> Comentario:
        for key, value in kwargs.items():
            if value is not None:
                setattr(item, key, value)
        self.db.add(item)
        self.db.commit()
        self.db.refresh(item)
        return item
    # Elimina un registro existente por ID o por instancia.
    def delete(self, item: Comentario) -> None:
        self.db.delete(item)
        self.db.commit()





