from typing import Optional
from uuid import UUID

from DB.crud.models.usuario_schemas import UsuarioCreate, UsuarioUpdate
from DB.crud.repositories.usuario_repository import UsuarioRepository
from core.security import hash_password, password_needs_rehash, verify_password


class UsuarioService:
    def __init__(self, repository: UsuarioRepository) -> None:
        self.repository = repository

    # Crea un nuevo registro en la entidad correspondiente.
    def create(self, payload: UsuarioCreate):
        if self.repository.get_by_email(payload.email):
            raise ValueError("El email ya existe")
        if self.repository.get_by_nombre(payload.nombre):
            raise ValueError("El nombre de usuario ya existe")

        return self.repository.create(
            email=payload.email,
            password_hash=hash_password(payload.password),
            nombre=payload.nombre,
        )

    # Obtiene un registro por su identificador.
    def get(self, usuario_id: UUID):
        usuario = self.repository.get_by_id(usuario_id)
        if not usuario:
            raise ValueError("Usuario no encontrado")
        return usuario

    # Lista registros con paginacion basica (skip/limit).
    def list(self, skip: int = 0, limit: int = 100):
        return self.repository.list(skip=skip, limit=limit)

    # Actualiza un registro existente con los campos recibidos.
    def update(self, usuario_id: UUID, payload: UsuarioUpdate):
        usuario = self.repository.get_by_id(usuario_id)
        if not usuario:
            raise ValueError("Usuario no encontrado")

        if payload.email and payload.email != usuario.email:
            if self.repository.get_by_email(payload.email):
                raise ValueError("El email ya existe")

        if payload.nombre and payload.nombre != usuario.nombre:
            if self.repository.get_by_nombre(payload.nombre):
                raise ValueError("El nombre de usuario ya existe")

        password_hash: Optional[str] = None
        if payload.password:
            password_hash = hash_password(payload.password)

        return self.repository.update(
            usuario,
            email=payload.email,
            nombre=payload.nombre,
            password_hash=password_hash,
        )

    # Elimina un registro existente por ID o por instancia.
    def delete(self, usuario_id: UUID) -> None:
        usuario = self.repository.get_by_id(usuario_id)
        if not usuario:
            raise ValueError("Usuario no encontrado")
        self.repository.delete(usuario)

    # Autentica un usuario por email o por nombre de usuario.
    def autenticar(self, identificador: str, password: str):
        usuario = self.repository.get_by_email_or_nombre(identificador)
        if not usuario:
            raise ValueError("Credenciales incorrectas")

        if not verify_password(password, usuario.password_hash):
            raise ValueError("Credenciales incorrectas")

        if password_needs_rehash(usuario.password_hash):
            usuario = self.repository.update(
                usuario,
                password_hash=hash_password(password),
            )

        return usuario
