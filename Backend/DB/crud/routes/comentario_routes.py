from uuid import UUID

from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session

from DB.conexion.database import get_db
from DB.crud.controllers.comentario_controller import ComentarioController
from DB.crud.models.comentario_schemas import ComentarioCreate, ComentarioOut, ComentarioUpdate

router = APIRouter(prefix="/comentarios", tags=["comentarios"])


@router.post("", response_model=ComentarioOut, status_code=201)
def create_item(payload: ComentarioCreate, db: Session = Depends(get_db)):
    return ComentarioController(db).create(payload)


@router.get("", response_model=list[ComentarioOut])
def list_items(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return ComentarioController(db).list(skip=skip, limit=limit)


@router.get("/{item_id}", response_model=ComentarioOut)
def get_item(item_id: UUID, db: Session = Depends(get_db)):
    return ComentarioController(db).get(item_id)


@router.put("/{item_id}", response_model=ComentarioOut)
def update_item(item_id: UUID, payload: ComentarioUpdate, db: Session = Depends(get_db)):
    return ComentarioController(db).update(item_id, payload)


@router.delete("/{item_id}", status_code=204)
def delete_item(item_id: UUID, db: Session = Depends(get_db)):
    ComentarioController(db).delete(item_id)
    return Response(status_code=204)
