from uuid import UUID

from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session

from DB.conexion.database import get_db
from DB.crud.controllers.usuario_controller import UsuarioController
from DB.crud.models.usuario_schemas import (
    TokenResponse,
    UsuarioCreate,
    UsuarioLogin,
    UsuarioOut,
    UsuarioUpdate,
)

router = APIRouter(prefix="/usuarios", tags=["usuarios"])


@router.post("", response_model=UsuarioOut, status_code=201)
def create_usuario(payload: UsuarioCreate, db: Session = Depends(get_db)):
    controller = UsuarioController(db)
    return controller.create(payload)


@router.get("", response_model=list[UsuarioOut])
def list_usuarios(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    controller = UsuarioController(db)
    return controller.list(skip=skip, limit=limit)


@router.get("/{usuario_id}", response_model=UsuarioOut)
def get_usuario(usuario_id: UUID, db: Session = Depends(get_db)):
    controller = UsuarioController(db)
    return controller.get(usuario_id)


@router.put("/{usuario_id}", response_model=UsuarioOut)
def update_usuario(
    usuario_id: UUID,
    payload: UsuarioUpdate,
    db: Session = Depends(get_db),
):
    controller = UsuarioController(db)
    return controller.update(usuario_id, payload)


@router.delete("/{usuario_id}", status_code=204)
def delete_usuario(usuario_id: UUID, db: Session = Depends(get_db)):
    controller = UsuarioController(db)
    controller.delete(usuario_id)
    return Response(status_code=204)


@router.post("/login", response_model=TokenResponse)
def login_usuario(payload: UsuarioLogin, db: Session = Depends(get_db)):
    """
    Inicio de sesión.

    `identificador` acepta email o nombre de usuario indistintamente.
    Devuelve un access_token JWT que el frontend debe enviar en
    el header `Authorization: Bearer <token>` en siguientes peticiones.
    """
    controller = UsuarioController(db)
    return controller.login(payload)
