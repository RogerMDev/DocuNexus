"""Dependencias FastAPI compartidas (autenticación, etc.)."""
from __future__ import annotations

from uuid import UUID

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from DB.conexion.database import get_db
from DB.conexion.models import Usuario
from core.security import JWTError, decode_access_token

# tokenUrl apunta al endpoint de login para que Swagger sepa dónde obtener el token.
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/usuarios/login", auto_error=True)


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> Usuario:
    """Decodifica el JWT del header Authorization y devuelve el usuario."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Credenciales inválidas",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = decode_access_token(token)
        user_id_raw = payload.get("sub")
        if user_id_raw is None:
            raise credentials_exception
        user_id = UUID(user_id_raw)
    except (JWTError, ValueError):
        raise credentials_exception

    usuario = db.get(Usuario, user_id)
    if usuario is None:
        raise credentials_exception
    return usuario
