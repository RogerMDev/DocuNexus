from uuid import UUID

from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session

from DB.conexion.database import get_db
from DB.crud.controllers.documento_version_controller import DocumentoVersionController
from DB.crud.models.documento_version_schemas import (
    DocumentoVersionCreate,
    DocumentoVersionOut,
    DocumentoVersionUpdate,
)

router = APIRouter(prefix="/documento-versiones", tags=["documento-versiones"])


@router.post("", response_model=DocumentoVersionOut, status_code=201)
def create_item(payload: DocumentoVersionCreate, db: Session = Depends(get_db)):
    return DocumentoVersionController(db).create(payload)


@router.get("", response_model=list[DocumentoVersionOut])
def list_items(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return DocumentoVersionController(db).list(skip=skip, limit=limit)


@router.get("/{item_id}", response_model=DocumentoVersionOut)
def get_item(item_id: UUID, db: Session = Depends(get_db)):
    return DocumentoVersionController(db).get(item_id)


@router.put("/{item_id}", response_model=DocumentoVersionOut)
def update_item(item_id: UUID, payload: DocumentoVersionUpdate, db: Session = Depends(get_db)):
    return DocumentoVersionController(db).update(item_id, payload)


@router.delete("/{item_id}", status_code=204)
def delete_item(item_id: UUID, db: Session = Depends(get_db)):
    DocumentoVersionController(db).delete(item_id)
    return Response(status_code=204)
