from uuid import UUID

from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session

from DB.conexion.database import get_db
from DB.crud.controllers.framework_controller import FrameworkController
from DB.crud.models.framework_schemas import FrameworkCreate, FrameworkOut, FrameworkUpdate

router = APIRouter(prefix="/frameworks", tags=["frameworks"])


@router.post("", response_model=FrameworkOut, status_code=201)
def create_item(payload: FrameworkCreate, db: Session = Depends(get_db)):
    return FrameworkController(db).create(payload)


@router.get("", response_model=list[FrameworkOut])
def list_items(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return FrameworkController(db).list(skip=skip, limit=limit)


@router.get("/{item_id}", response_model=FrameworkOut)
def get_item(item_id: UUID, db: Session = Depends(get_db)):
    return FrameworkController(db).get(item_id)


@router.put("/{item_id}", response_model=FrameworkOut)
def update_item(item_id: UUID, payload: FrameworkUpdate, db: Session = Depends(get_db)):
    return FrameworkController(db).update(item_id, payload)


@router.delete("/{item_id}", status_code=204)
def delete_item(item_id: UUID, db: Session = Depends(get_db)):
    FrameworkController(db).delete(item_id)
    return Response(status_code=204)
