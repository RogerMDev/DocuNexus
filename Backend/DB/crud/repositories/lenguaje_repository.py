from typing import Optional
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from DB.conexion.models import Lenguaje


class LenguajeRepository:
    def __init__(self, db: Session) -> None:
        self.db = db
    # Crea un nuevo registro en la entidad correspondiente.
    def create(self, **kwargs) -> Lenguaje:
        item = Lenguaje(**kwargs)
        self.db.add(item)
        self.db.commit()
        self.db.refresh(item)
        return item
    # Busca un registro por ID en base de datos.
    def get_by_id(self, item_id: UUID) -> Optional[Lenguaje]:
        return self.db.get(Lenguaje, item_id)
    # Busca un registro por nombre para evitar duplicados.
    def get_by_nombre(self, nombre: str) -> Optional[Lenguaje]:
        stmt = select(Lenguaje).where(Lenguaje.nombre == nombre)
        return self.db.execute(stmt).scalar_one_or_none()
    # Busca un registro por slug para evitar duplicados.
    def get_by_slug(self, slug: str) -> Optional[Lenguaje]:
        stmt = select(Lenguaje).where(Lenguaje.slug == slug)
        return self.db.execute(stmt).scalar_one_or_none()
    # Lista registros con paginacion basica (skip/limit).
    def list(self, skip: int = 0, limit: int = 100) -> list[Lenguaje]:
        stmt = select(Lenguaje).offset(skip).limit(limit)
        return list(self.db.execute(stmt).scalars().all())
    # Actualiza un registro existente con los campos recibidos.
    def update(self, item: Lenguaje, **kwargs) -> Lenguaje:
        for key, value in kwargs.items():
            if value is not None:
                setattr(item, key, value)
        self.db.add(item)
        self.db.commit()
        self.db.refresh(item)
        return item
    # Elimina un registro existente por ID o por instancia.
    def delete(self, item: Lenguaje) -> None:
        self.db.delete(item)
        self.db.commit()





