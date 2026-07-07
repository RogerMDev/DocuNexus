from typing import Optional
from uuid import UUID

from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from DB.conexion.models import Usuario


class UsuarioRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    # Crea un nuevo registro en la entidad correspondiente.
    def create(self, email: str, password_hash: str, nombre: str) -> Usuario:
        usuario = Usuario(email=email, password_hash=password_hash, nombre=nombre)
        self.db.add(usuario)
        self.db.commit()
        self.db.refresh(usuario)
        return usuario

    # Busca un registro por ID en base de datos.
    def get_by_id(self, usuario_id: UUID) -> Optional[Usuario]:
        return self.db.get(Usuario, usuario_id)

    # Busca un usuario por email para validaciones de unicidad.
    def get_by_email(self, email: str) -> Optional[Usuario]:
        stmt = select(Usuario).where(Usuario.email == email)
        return self.db.execute(stmt).scalar_one_or_none()

    # Busca un usuario por nombre para validaciones de unicidad.
    def get_by_nombre(self, nombre: str) -> Optional[Usuario]:
        stmt = select(Usuario).where(Usuario.nombre == nombre)
        return self.db.execute(stmt).scalar_one_or_none()

    # Busca un usuario por email o por nombre (login flexible).
    def get_by_email_or_nombre(self, identificador: str) -> Optional[Usuario]:
        stmt = select(Usuario).where(
            or_(Usuario.email == identificador, Usuario.nombre == identificador)
        )
        return self.db.execute(stmt).scalar_one_or_none()

    # Lista registros con paginacion basica (skip/limit).
    def list(self, skip: int = 0, limit: int = 100) -> list[Usuario]:
        stmt = select(Usuario).offset(skip).limit(limit)
        return list(self.db.execute(stmt).scalars().all())

    # Actualiza un registro existente con los campos recibidos.
    def update(
        self,
        usuario: Usuario,
        *,
        email: Optional[str] = None,
        nombre: Optional[str] = None,
        password_hash: Optional[str] = None,
    ) -> Usuario:
        if email is not None:
            usuario.email = email
        if nombre is not None:
            usuario.nombre = nombre
        if password_hash is not None:
            usuario.password_hash = password_hash

        self.db.add(usuario)
        self.db.commit()
        self.db.refresh(usuario)
        return usuario

    # Elimina un registro existente por ID o por instancia.
    def delete(self, usuario: Usuario) -> None:
        self.db.delete(usuario)
        self.db.commit()
