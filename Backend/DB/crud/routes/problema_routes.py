from uuid import UUID

from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session

from DB.conexion.database import get_db
from DB.crud.controllers.problema_controller import ProblemaController
from DB.crud.models.problema_schemas import ProblemaCreate, ProblemaOut
from DB.crud.models.problema_schemas import EvaluacionResponse, EvaluacionRequest

router = APIRouter(prefix="/problemas", tags=["problemas"])

@router.post("", response_model=ProblemaOut, status_code=201)
def create_problema(payload: ProblemaCreate, db: Session = Depends(get_db)):
    controller = ProblemaController(db)
    return controller.create(payload)

@router.get("", response_model=list[ProblemaOut])
def list_problemas(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    controller = ProblemaController(db)
    return controller.list(skip=skip, limit=limit)

@router.get("/{problema_id}", response_model=ProblemaOut)
def get_problema(problema_id: UUID, db: Session = Depends(get_db)):
    controller = ProblemaController(db)
    return controller.get(problema_id)

@router.delete("/{problema_id}", status_code=204)
def delete_problema(problema_id: UUID, db: Session = Depends(get_db)):
    controller = ProblemaController(db)
    controller.delete(problema_id)
    return Response(status_code=204)

@router.post("/{problema_id}/evaluar", response_model=EvaluacionResponse)
def evaluar_problema(
    problema_id: UUID, 
    payload: EvaluacionRequest, 
    db: Session = Depends(get_db)
):
    controller = ProblemaController(db)
    return controller.evaluar(problema_id, payload)