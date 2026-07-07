from typing import Optional
from uuid import UUID

from fastapi import APIRouter, Depends, Query, Response
from sqlalchemy.orm import Session

from DB.conexion.database import get_db
from DB.crud.controllers.documento_controller import DocumentoController
from DB.crud.models.documento_schemas import DocumentoCreate, DocumentoOut, DocumentoUpdate

router = APIRouter(prefix="/documentos", tags=["documentos"])


@router.post("", response_model=DocumentoOut, status_code=201)
def create_item(payload: DocumentoCreate, db: Session = Depends(get_db)):
    return DocumentoController(db).create(payload)


@router.get("", response_model=list[DocumentoOut])
def list_items(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return DocumentoController(db).list(skip=skip, limit=limit)


# IMPORTANTE: esta ruta debe ir ANTES de "/{item_id}" para que FastAPI no
# intente interpretar "recientes" como un UUID.
@router.get("/recientes", response_model=list[DocumentoOut])
def list_recent_items(
    autor_id: Optional[UUID] = None,
    limit: int = Query(10, ge=1, le=50),
    db: Session = Depends(get_db),
):
    return DocumentoController(db).list_recent(autor_id=autor_id, limit=limit)


@router.get("/{item_id}", response_model=DocumentoOut)
def get_item(item_id: UUID, db: Session = Depends(get_db)):
    return DocumentoController(db).get(item_id)


@router.put("/{item_id}", response_model=DocumentoOut)
def update_item(item_id: UUID, payload: DocumentoUpdate, db: Session = Depends(get_db)):
    return DocumentoController(db).update(item_id, payload)


@router.delete("/{item_id}", status_code=204)
def delete_item(item_id: UUID, db: Session = Depends(get_db)):
    DocumentoController(db).delete(item_id)
    return Response(status_code=204)
