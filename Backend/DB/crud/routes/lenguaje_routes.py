from uuid import UUID

from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session

from DB.conexion.database import get_db
from DB.crud.controllers.lenguaje_controller import LenguajeController
from DB.crud.models.lenguaje_schemas import LenguajeCreate, LenguajeOut, LenguajeUpdate

router = APIRouter(prefix="/lenguajes", tags=["lenguajes"])


@router.post("", response_model=LenguajeOut, status_code=201)
def create_item(payload: LenguajeCreate, db: Session = Depends(get_db)):
    return LenguajeController(db).create(payload)


@router.get("", response_model=list[LenguajeOut])
def list_items(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return LenguajeController(db).list(skip=skip, limit=limit)


@router.get("/{item_id}", response_model=LenguajeOut)
def get_item(item_id: UUID, db: Session = Depends(get_db)):
    return LenguajeController(db).get(item_id)


@router.put("/{item_id}", response_model=LenguajeOut)
def update_item(item_id: UUID, payload: LenguajeUpdate, db: Session = Depends(get_db)):
    return LenguajeController(db).update(item_id, payload)


@router.delete("/{item_id}", status_code=204)
def delete_item(item_id: UUID, db: Session = Depends(get_db)):
    LenguajeController(db).delete(item_id)
    return Response(status_code=204)
