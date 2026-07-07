from __future__ import annotations

from typing import Optional
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from DB.conexion.models import Documento


class DocumentoRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    # Crea un nuevo registro en la entidad correspondiente.
    def create(self, **kwargs) -> Documento:
        item = Documento(**kwargs)
        self.db.add(item)
        self.db.commit()
        self.db.refresh(item)
        return item

    # Busca un registro por ID en base de datos.
    def get_by_id(self, item_id: UUID) -> Optional[Documento]:
        return self.db.get(Documento, item_id)

    # Lista registros con paginacion basica (skip/limit).
    def list(self, skip: int = 0, limit: int = 100) -> list[Documento]:
        stmt = select(Documento).offset(skip).limit(limit)
        return list(self.db.execute(stmt).scalars().all())

    # Lista los documentos mas recientes ordenados por updated_at desc.
    # Si se pasa autor_id, filtra solo los del autor indicado.
    def list_recent(
        self, autor_id: Optional[UUID] = None, limit: int = 10
    ) -> list[Documento]:
        stmt = select(Documento).order_by(Documento.updated_at.desc()).limit(limit)
        if autor_id is not None:
            stmt = stmt.where(Documento.autor_id == autor_id)
        return list(self.db.execute(stmt).scalars().all())

    # Actualiza un registro existente con los campos recibidos.
    def update(self, item: Documento, **kwargs) -> Documento:
        for key, value in kwargs.items():
            if value is not None:
                setattr(item, key, value)
        self.db.add(item)
        self.db.commit()
        self.db.refresh(item)
        return item

    # Elimina un registro existente por ID o por instancia.
    def delete(self, item: Documento) -> None:
        self.db.delete(item)
        self.db.commit()
