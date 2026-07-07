from uuid import UUID

from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session

from DB.conexion.database import get_db
from DB.crud.controllers.problema_completado_controller import (
    ProblemaCompletadoController,
)
from DB.crud.models.problema_completado_schemas import (
    ProblemaCompletadoCreate,
    ProblemaCompletadoOut,
)

# Mantengo el prefix `/usuarios` (igual que usuario_routes) para que la URL
# final sea /usuarios/{usuario_id}/problemas-completados, y uso un tag distinto
# para que aparezca como un grupo propio en /docs.
router = APIRouter(prefix="/usuarios", tags=["problemas-completados"])


@router.get(
    "/{usuario_id}/problemas-completados",
    response_model=list[ProblemaCompletadoOut],
)
def list_problemas_completados(
    usuario_id: UUID,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    """Devuelve la lista de problemas que un usuario ha completado.

    Cada elemento incluye id, titulo y dificultad del problema, más la
    fecha en la que el usuario lo completó. Ordenado por fecha de
    completado descendente (lo más reciente primero).

    Devuelve 404 si el usuario no existe; lista vacía si existe pero
    no ha completado ningún problema.
    """
    controller = ProblemaCompletadoController(db)
    return controller.list_by_usuario(usuario_id, skip=skip, limit=limit)


@router.post(
    "/{usuario_id}/problemas-completados",
    response_model=ProblemaCompletadoOut,
    status_code=201,
)
def marcar_problema_completado(
    usuario_id: UUID,
    payload: ProblemaCompletadoCreate,
    response: Response,
    db: Session = Depends(get_db),
):
    """Marca un problema como completado por el usuario.

    Idempotente: si el usuario ya tenía ese problema marcado como
    completado, devuelve el registro existente con `200 OK` y la
    fecha original (no se sobreescribe). Si es nuevo, se crea con
    `201 Created` y `completado_at = NOW()`.

    Devuelve `404` si el usuario o el problema no existen.
    """
    controller = ProblemaCompletadoController(db)
    resultado, ya_existia = controller.marcar_completado(
        usuario_id=usuario_id, problema_id=payload.problema_id
    )
    if ya_existia:
        # Ajustamos el status a 200 cuando el registro ya estaba.
        response.status_code = 200
    return resultado
