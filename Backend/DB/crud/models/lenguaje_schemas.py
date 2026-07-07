from typing import Optional
from uuid import UUID

from pydantic import BaseModel, ConfigDict


class LenguajeBase(BaseModel):
    nombre: str
    slug: Optional[str] = None
    descripcion: Optional[str] = None


class LenguajeCreate(LenguajeBase):
    pass


class LenguajeUpdate(BaseModel):
    nombre: Optional[str] = None
    slug: Optional[str] = None
    descripcion: Optional[str] = None


class LenguajeOut(LenguajeBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
