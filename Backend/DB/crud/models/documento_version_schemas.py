from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class DocumentoVersionBase(BaseModel):
    documento_id: UUID
    numero_version: int = Field(default=1, ge=1)
    contenido_codigo: str
    explicacion_ia: Optional[str] = None
    puntuacion_calidad: Optional[int] = Field(default=None, ge=0, le=100)


class DocumentoVersionCreate(DocumentoVersionBase):
    pass


class DocumentoVersionUpdate(BaseModel):
    documento_id: Optional[UUID] = None
    numero_version: Optional[int] = Field(default=None, ge=1)
    contenido_codigo: Optional[str] = None
    explicacion_ia: Optional[str] = None
    puntuacion_calidad: Optional[int] = Field(default=None, ge=0, le=100)


class DocumentoVersionOut(DocumentoVersionBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    created_at: datetime
