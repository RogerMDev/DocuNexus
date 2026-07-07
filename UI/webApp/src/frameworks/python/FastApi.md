# FastAPI

FastAPI es un framework moderno para construir APIs con Python basado en tipado de datos y ejecuciÃ³n asÃ­ncrona.

![Logo de FastAPI](https://cdn.simpleicons.org/fastapi/009688)

## Puntos clave

- Alto rendimiento con ASGI (Starlette + Uvicorn).
- ValidaciÃ³n automÃ¡tica de entrada/salida con Pydantic.
- DocumentaciÃ³n interactiva automÃ¡tica con Swagger UI y ReDoc.
- CÃ³digo mÃ¡s mantenible gracias al tipado estÃ¡tico.

## InstalaciÃ³n rÃ¡pida

```bash
pip install fastapi uvicorn
```

Entorno recomendado:

```bash
python -m venv .venv
source .venv/bin/activate  # En Windows: .venv\Scripts\activate
pip install --upgrade pip
```

## Ejemplo mÃ­nimo

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def health():
    return {"status": "ok"}
```

Arranque local:

```bash
uvicorn main:app --reload
```

## GestiÃ³n de parÃ¡metros y validaciÃ³n

FastAPI aprovecha type hints para validar automÃ¡ticamente:

```python
from fastapi import FastAPI, Query

app = FastAPI()

@app.get("/items")
def list_items(limit: int = Query(default=10, ge=1, le=100)):
    return {"limit": limit}
```

- Si `limit` no cumple reglas, devuelve error 422.
- La validaciÃ³n aparece tambiÃ©n en Swagger UI.

## Request/response models con Pydantic

```python
from pydantic import BaseModel

class UserIn(BaseModel):
    email: str
    password: str

class UserOut(BaseModel):
    id: str
    email: str
```

- `UserIn` para entrada.
- `UserOut` para salida, evitando exponer campos sensibles.

## Estructura recomendada

- `main.py`: punto de entrada de la app.
- `routers/`: rutas por dominio (`users`, `docs`, `projects`).
- `schemas/`: modelos de entrada/salida (Pydantic).
- `services/`: lÃ³gica de negocio.
- `repositories/`: acceso a datos.

## Dependencias y seguridad

PatrÃ³n muy usado:

- Dependencia para sesiÃ³n de base de datos (`Depends(get_db)`).
- Dependencia para usuario autenticado (`Depends(get_current_user)`).
- Middleware o dependencias para autorizaciÃ³n por roles.

## Rendimiento y despliegue

- Para local: `uvicorn main:app --reload`.
- Para producciÃ³n: workers detrÃ¡s de un reverse proxy.
- Evitar operaciones bloqueantes en endpoints `async`.
- Usar pooling de DB y paginaciÃ³n en endpoints de listado.

## Buenas prÃ¡cticas para DocuNexus

- Separar validaciÃ³n (schemas) de la lÃ³gica de negocio (services).
- Centralizar manejo de errores con `HTTPException`.
- Proteger endpoints con JWT cuando se active autenticaciÃ³n.
- Definir tests para rutas crÃ­ticas (`/auth`, `/documentos`, `/proyectos`).
- Versionar endpoints crÃ­ticos (`/api/v1/...`) para cambios sin romper frontend.
- AÃ±adir logging estructurado en operaciones de negocio importantes.

## Errores frecuentes

- Mezclar lÃ³gica SQL en la capa de rutas.
- Devolver entidades ORM completas sin un schema de salida.
- No validar payloads opcionales en updates parciales.
- No limitar `skip/limit` en endpoints de listado.

## Enlaces Ãºtiles

- [DocumentaciÃ³n oficial](https://fastapi.tiangolo.com/)
- [Tutorial SQL Databases](https://fastapi.tiangolo.com/tutorial/sql-databases/)
- [Background Tasks](https://fastapi.tiangolo.com/tutorial/background-tasks/)

