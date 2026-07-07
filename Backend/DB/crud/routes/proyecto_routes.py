from uuid import UUID

from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session

from DB.conexion.database import get_db
from DB.crud.controllers.proyecto_controller import ProyectoController
from DB.crud.models.proyecto_schemas import ProyectoCreate, ProyectoOut, ProyectoUpdate

router = APIRouter(prefix="/proyectos", tags=["proyectos"])


@router.post("", response_model=ProyectoOut, status_code=201)
def create_item(payload: ProyectoCreate, db: Session = Depends(get_db)):
    return ProyectoController(db).create(payload)


@router.get("", response_model=list[ProyectoOut])
def list_items(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return ProyectoController(db).list(skip=skip, limit=limit)


@router.get("/{item_id}", response_model=ProyectoOut)
def get_item(item_id: UUID, db: Session = Depends(get_db)):
    return ProyectoController(db).get(item_id)


@router.put("/{item_id}", response_model=ProyectoOut)
def update_item(item_id: UUID, payload: ProyectoUpdate, db: Session = Depends(get_db)):
    return ProyectoController(db).update(item_id, payload)


@router.delete("/{item_id}", status_code=204)
def delete_item(item_id: UUID, db: Session = Depends(get_db)):
    ProyectoController(db).delete(item_id)
    return Response(status_code=204)
