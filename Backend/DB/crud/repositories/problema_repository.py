from typing import Optional
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from DB.conexion.models import Problema, CasoPrueba

class ProblemaRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    # Crea un problema y sus casos de prueba al mismo tiempo
    def create(self, titulo: str, descripcion: str, dificultad: str, casos_prueba_data: list[dict]) -> Problema:
        problema = Problema(titulo=titulo, descripcion=descripcion, dificultad=dificultad)
        
        # Añadimos los casos de prueba si vienen en la petición
        for cp_data in casos_prueba_data:
            caso = CasoPrueba(**cp_data)
            problema.casos_prueba.append(caso)
            
        self.db.add(problema)
        self.db.commit()
        self.db.refresh(problema)
        return problema

    # Busca un registro por ID
    def get_by_id(self, problema_id: UUID) -> Optional[Problema]:
        return self.db.get(Problema, problema_id)

    # Lista registros con paginación
    def list(self, skip: int = 0, limit: int = 100) -> list[Problema]:
        stmt = select(Problema).offset(skip).limit(limit)
        return list(self.db.execute(stmt).scalars().all())

    # Elimina un registro (gracias al cascade en models, borrará sus casos de prueba)
    def delete(self, problema: Problema) -> None:
        self.db.delete(problema)
        self.db.commit()