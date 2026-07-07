from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, ConfigDict


class ProyectoBase(BaseModel):
    owner_user_id: UUID
    nombre: str
    descripcion: Optional[str] = None


class ProyectoCreate(ProyectoBase):
    pass


class ProyectoUpdate(BaseModel):
    owner_user_id: Optional[UUID] = None
    nombre: Optional[str] = None
    descripcion: Optional[str] = None


class ProyectoOut(ProyectoBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    created_at: datetime
    updated_at: datetime
