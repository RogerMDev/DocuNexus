import os
from pathlib import Path
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

BASE_DIR = Path(__file__).resolve().parents[2]
DEFAULT_ENV_PATH = BASE_DIR / ".env"
LEGACY_ENV_PATH = Path(__file__).resolve().parent / ".env"

if DEFAULT_ENV_PATH.exists():
    load_dotenv(DEFAULT_ENV_PATH)
else:
    load_dotenv(LEGACY_ENV_PATH)

# 1. Leemos la URL completa directamente del .env
SQLALCHEMY_DATABASE_URL = os.getenv("DATABASE_URL")

if not SQLALCHEMY_DATABASE_URL:
    raise ValueError("¡Falta la variable DATABASE_URL en el archivo .env!")

# Neon (y la nube en general) suele requerir conexiones seguras. 
# Si la URL empieza por "postgres://", SQLAlchemy a veces se queja, debe ser "postgresql://"
if SQLALCHEMY_DATABASE_URL.startswith("postgres://"):
    SQLALCHEMY_DATABASE_URL = SQLALCHEMY_DATABASE_URL.replace("postgres://", "postgresql://", 1)

# 2. Crear el Engine
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, 
    pool_pre_ping=True,
    pool_size=5,
    max_overflow=10,
    pool_timeout=30
)

# 3. Sesiones y Dependencia
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
