"""Utilidades de seguridad: hashing de contrasenas y tokens JWT."""
from __future__ import annotations

import hashlib
import hmac
import os
from datetime import datetime, timedelta, timezone
from typing import Any, Optional
from uuid import UUID

import bcrypt
from jose import JWTError, jwt


def _is_bcrypt_hash(password_hash: str) -> bool:
    return password_hash.startswith(("$2a$", "$2b$", "$2y$"))


def _verify_legacy_sha256_password(plain_password: str, password_hash: str) -> bool:
    legacy_hash = hashlib.sha256(plain_password.encode("utf-8")).hexdigest()
    return hmac.compare_digest(legacy_hash, password_hash)


def hash_password(password: str) -> str:
    """Genera un hash bcrypt seguro de la contrasena en texto plano."""
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain_password: str, password_hash: str) -> bool:
    """Compara una contrasena en texto plano con su hash almacenado."""
    try:
        if _is_bcrypt_hash(password_hash):
            return bcrypt.checkpw(
                plain_password.encode("utf-8"),
                password_hash.encode("utf-8"),
            )
        return _verify_legacy_sha256_password(plain_password, password_hash)
    except ValueError:
        return False
    except TypeError:
        return False


def password_needs_rehash(password_hash: str) -> bool:
    """Indica si el hash no esta en el formato bcrypt actual."""
    return not _is_bcrypt_hash(password_hash)


# ==========================================
# JWT
# ==========================================
_JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")
_JWT_ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")
_JWT_EXPIRE_MINUTES = int(os.getenv("JWT_EXPIRE_MINUTES", "60"))


def _get_secret() -> str:
    if not _JWT_SECRET_KEY:
        raise RuntimeError(
            "Falta la variable JWT_SECRET_KEY en el .env. "
            "Generar con: python -c \"import secrets; print(secrets.token_urlsafe(64))\""
        )
    return _JWT_SECRET_KEY


def create_access_token(
    subject: str | UUID,
    extra_claims: Optional[dict[str, Any]] = None,
    expires_minutes: Optional[int] = None,
) -> str:
    """Crea un JWT firmado con el `sub` = id del usuario."""
    minutes = expires_minutes if expires_minutes is not None else _JWT_EXPIRE_MINUTES
    now = datetime.now(timezone.utc)
    payload: dict[str, Any] = {
        "sub": str(subject),
        "iat": int(now.timestamp()),
        "exp": int((now + timedelta(minutes=minutes)).timestamp()),
    }
    if extra_claims:
        payload.update(extra_claims)
    return jwt.encode(payload, _get_secret(), algorithm=_JWT_ALGORITHM)


def decode_access_token(token: str) -> dict[str, Any]:
    """Decodifica y verifica un JWT. Lanza `JWTError` si no es valido."""
    return jwt.decode(token, _get_secret(), algorithms=[_JWT_ALGORITHM])


__all__ = [
    "hash_password",
    "verify_password",
    "password_needs_rehash",
    "create_access_token",
    "decode_access_token",
    "JWTError",
]
