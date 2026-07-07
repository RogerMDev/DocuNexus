from typing import Any, Optional
from uuid import UUID

from pydantic import BaseModel, ConfigDict

from DB.conexion.models import TipoFramework


class FrameworkBase(BaseModel):
    lenguaje_id: UUID
    nombre: str
    tipo: Optional[TipoFramework] = None
    slug: Optional[str] = None
    url_oficial: Optional[str] = None
    descripcion: Optional[str] = None
    tags: Optional[Any] = None
    relaciones: Optional[Any] = None


class FrameworkCreate(FrameworkBase):
    pass


class FrameworkUpdate(BaseModel):
    lenguaje_id: Optional[UUID] = None
    nombre: Optional[str] = None
    tipo: Optional[TipoFramework] = None
    slug: Optional[str] = None
    url_oficial: Optional[str] = None
    descripcion: Optional[str] = None
    tags: Optional[Any] = None
    relaciones: Optional[Any] = None


class FrameworkOut(FrameworkBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
