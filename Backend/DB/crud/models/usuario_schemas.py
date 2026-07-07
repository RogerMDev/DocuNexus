from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field, model_validator


class UsuarioBase(BaseModel):
    email: EmailStr
    nombre: str = Field(..., min_length=3, max_length=255, description="Nombre de usuario único")


class UsuarioCreate(UsuarioBase):
    password: str = Field(..., min_length=8, max_length=128)


class UsuarioUpdate(BaseModel):
    email: Optional[EmailStr] = None
    nombre: Optional[str] = Field(default=None, min_length=3, max_length=255)
    password: Optional[str] = Field(default=None, min_length=8, max_length=128)


class UsuarioOut(UsuarioBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    created_at: datetime


class UsuarioLogin(BaseModel):
    """
    Login por email o nombre de usuario.
    El campo `identificador` acepta cualquiera de los dos.
    """
    identificador: str = Field(..., description="Email o nombre de usuario")
    email: Optional[EmailStr] = Field(default=None, description="Alias de identificador")
    username: Optional[str] = Field(default=None, description="Alias de identificador")
    password: str

    @model_validator(mode="before")
    @classmethod
    def normalize_identificador(cls, data):
        if not isinstance(data, dict):
            return data

        identificador = data.get("identificador")
        if not identificador:
            identificador = data.get("email") or data.get("username")

        if identificador:
            data["identificador"] = identificador

        return data


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    usuario: UsuarioOut
