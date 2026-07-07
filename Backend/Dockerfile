FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

# Dependencias del sistema necesarias para psycopg2
RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Dependencias Python
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copiar codigo del backend
COPY . .

# Permisos de ejecucion al entrypoint
RUN chmod +x entrypoint.sh

EXPOSE 8000

# El entrypoint espera a Postgres, aplica migraciones Alembic y arranca uvicorn
ENTRYPOINT ["./entrypoint.sh"]
