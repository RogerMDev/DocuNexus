from uuid import UUID

from fastapi import HTTPException
from sqlalchemy.orm import Session

from DB.crud.models.problema_schemas import ProblemaCreate
from DB.crud.repositories.problema_repository import ProblemaRepository
from DB.crud.services.problema_service import ProblemaService
from DB.crud.models.problema_schemas import ProblemaCreate, EvaluacionRequest

class ProblemaController:
    def __init__(self, db: Session) -> None:
        repository = ProblemaRepository(db)
        self.service = ProblemaService(repository)

    def create(self, payload: ProblemaCreate):
        try:
            return self.service.create(payload)
        except Exception as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc

    def get(self, problema_id: UUID):
        try:
            return self.service.get(problema_id)
        except ValueError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc

    def list(self, skip: int = 0, limit: int = 100):
        return self.service.list(skip=skip, limit=limit)

    def delete(self, problema_id: UUID):
        try:
            self.service.delete(problema_id)
        except ValueError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc
        
    def evaluar(self, problema_id: UUID, payload: EvaluacionRequest):
        try:
            return self.service.evaluar_codigo(problema_id, payload.codigo, payload.lenguaje)
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc