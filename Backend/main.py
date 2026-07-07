from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.orm import Session

from DB.conexion.database import get_db
from DB.crud.routes.comentario_routes import router as comentario_router
from DB.crud.routes.documento_routes import router as documento_router
from DB.crud.routes.documento_version_routes import router as documento_version_router
from DB.crud.routes.framework_routes import router as framework_router
from DB.crud.routes.lenguaje_routes import router as lenguaje_router
from DB.crud.routes.proyecto_routes import router as proyecto_router
from DB.crud.routes.proyecto_chat_routes import router as proyecto_chat_router
from DB.crud.routes.usuario_routes import router as usuario_router
from DB.crud.routes.problema_routes import router as problema_router
from DB.crud.routes.recomendacion_stack_routes import router as recomendacion_stack_router
from DB.crud.routes.problema_completado_routes import router as problema_completado_router

app = FastAPI(title="API Gestor Documental DocuNexus", version="1.0")

# ==========================================
# CONFIGURACION DE CORS
# ==========================================
# Aqui se definen que dominios tienen permiso para hacer peticiones al API.
# Anadir los puertos que se esten usando en frontend (React, Vue, Angular, etc.)
origenes_permitidos = [
    "http://localhost:3000",   # Tipico de React (Create React App)
    "http://localhost:5173",   # Tipico de Vite (Vue, React, Svelte)
    "http://localhost:8080",   # Tipico de otros servidores de desarrollo
    "http://127.0.0.1:5500",   # Tipico de Live Server (VS Code)
    # "https://app-en-produccion.com"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origenes_permitidos,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# ==========================================

# Routers
app.include_router(usuario_router)
app.include_router(proyecto_router)
app.include_router(proyecto_chat_router)
app.include_router(lenguaje_router)
app.include_router(framework_router)
app.include_router(documento_router)
app.include_router(documento_version_router)
app.include_router(comentario_router)
app.include_router(problema_router)
app.include_router(problema_completado_router)
app.include_router(recomendacion_stack_router)


# ==========================================
# Health check
# ==========================================
@app.get("/health", tags=["infra"])
def health(db: Session = Depends(get_db)) -> dict:
    """
    Endpoint de liveness/readiness.
    Hace un SELECT 1 contra la DB para comprobar que la conexion esta viva.
    Usado por Docker / load balancers.
    """
    try:
        db.execute(text("SELECT 1"))
        return {"status": "ok", "database": "ok"}
    except Exception as exc:
        return {"status": "degraded", "database": f"error: {type(exc).__name__}"}


@app.get("/", tags=["infra"])
def root() -> dict:
    return {"name": "DocuNexus API", "version": "1.0", "docs": "/docs"}
