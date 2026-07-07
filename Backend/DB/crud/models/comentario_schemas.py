from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, ConfigDict


class ComentarioBase(BaseModel):
    version_id: UUID
    usuario_id: UUID
    contenido: str


class ComentarioCreate(ComentarioBase):
    pass


class ComentarioUpdate(BaseModel):
    version_id: Optional[UUID] = None
    usuario_id: Optional[UUID] = None
    contenido: Optional[str] = None


class ComentarioOut(ComentarioBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    created_at: datetime
