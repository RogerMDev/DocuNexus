# Migraciones Alembic

## Uso habitual

Desde `Backend/` (con el venv activado y `.env` cargado):

```bash
# Crear una migracion automatica a partir de cambios en los modelos
alembic revision --autogenerate -m "mensaje breve"

# Aplicar migraciones pendientes
alembic upgrade head

# Revertir la ultima migracion
alembic downgrade -1

# Ver el estado actual
alembic current
alembic history
```

## Primer uso sobre una BD que ya tiene tablas (creadas con `create_all`)

Si la base de datos ya existe (por ejemplo en Neon), NO ejecutar `upgrade head`
directamente: fallaria intentando crear tablas duplicadas. En su lugar:

```bash
# Marcar la BD existente como si ya estuviera en la revision inicial
alembic stamp 0001_initial

# A partir de aqui las migraciones nuevas se aplican con normalidad
alembic upgrade head
```

## En Docker

El `entrypoint.sh` ejecuta `alembic upgrade head` automaticamente al arrancar,
de modo que no hace falta correrlo a mano en produccion.
