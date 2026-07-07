from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, ConfigDict


class DocumentoBase(BaseModel):
    proyecto_id: Optional[UUID] = None
    autor_id: UUID
    lenguaje_id: Optional[UUID] = None
    titulo: str
    descripcion_corta: Optional[str] = None


class DocumentoCreate(DocumentoBase):
    pass


class DocumentoUpdate(BaseModel):
    proyecto_id: Optional[UUID] = None
    autor_id: Optional[UUID] = None
    lenguaje_id: Optional[UUID] = None
    titulo: Optional[str] = None
    descripcion_corta: Optional[str] = None


class DocumentoOut(DocumentoBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    created_at: datetime
    updated_at: datetime
