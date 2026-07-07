from uuid import UUID

from fastapi import HTTPException
from sqlalchemy.orm import Session

from DB.crud.models.usuario_schemas import (
    UsuarioCreate,
    UsuarioLogin,
    UsuarioUpdate,
    TokenResponse,
)
from DB.crud.repositories.usuario_repository import UsuarioRepository
from DB.crud.services.usuario_service import UsuarioService
from core.security import create_access_token


class UsuarioController:
    def __init__(self, db: Session) -> None:
        repository = UsuarioRepository(db)
        self.service = UsuarioService(repository)

    # Crea un nuevo registro en la entidad correspondiente.
    def create(self, payload: UsuarioCreate):
        try:
            return self.service.create(payload)
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc

    # Obtiene un registro por su identificador.
    def get(self, usuario_id: UUID):
        try:
            return self.service.get(usuario_id)
        except ValueError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc

    # Lista registros con paginacion basica (skip/limit).
    def list(self, skip: int = 0, limit: int = 100):
        return self.service.list(skip=skip, limit=limit)

    # Actualiza un registro existente con los campos recibidos.
    def update(self, usuario_id: UUID, payload: UsuarioUpdate):
        try:
            return self.service.update(usuario_id, payload)
        except ValueError as exc:
            message = str(exc)
            status_code = 404 if message == "Usuario no encontrado" else 400
            raise HTTPException(status_code=status_code, detail=message) from exc

    # Elimina un registro existente por ID o por instancia.
    def delete(self, usuario_id: UUID):
        try:
            self.service.delete(usuario_id)
        except ValueError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc

    # Procesa la solicitud de inicio de sesión.
    # Acepta email o nombre de usuario en `identificador`.
    def login(self, payload: UsuarioLogin) -> TokenResponse:
        try:
            usuario = self.service.autenticar(payload.identificador, payload.password)
        except ValueError as exc:
            raise HTTPException(status_code=401, detail=str(exc)) from exc

        token = create_access_token(
            subject=usuario.id,
            extra_claims={"email": usuario.email, "nombre": usuario.nombre},
        )
        return TokenResponse(access_token=token, usuario=usuario)
