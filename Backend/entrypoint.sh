#!/bin/sh
set -e

echo "Esperando a que PostgreSQL este disponible..."

# Reintenta la conexion hasta 30 veces con 1 segundo de espera entre intentos
MAX_RETRIES=30
COUNT=0

until python -c "
import os, sys
import psycopg2
try:
    psycopg2.connect(os.environ['DATABASE_URL'])
    sys.exit(0)
except Exception:
    sys.exit(1)
" 2>/dev/null; do
  COUNT=$((COUNT + 1))
  if [ "$COUNT" -ge "$MAX_RETRIES" ]; then
    echo "PostgreSQL no respondio tras $MAX_RETRIES intentos. Abortando."
    exit 1
  fi
  echo "   Intento $COUNT/$MAX_RETRIES - reintentando en 1s..."
  sleep 1
done

echo "PostgreSQL listo."

# Aplicar migraciones Alembic (crea o actualiza el esquema)
echo "Aplicando migraciones Alembic..."
alembic upgrade head

echo "Arrancando servidor..."
exec uvicorn main:app --host 0.0.0.0 --port 8000
