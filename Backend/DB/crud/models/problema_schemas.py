from typing import Optional
from uuid import UUID
from pydantic import BaseModel, ConfigDict

# --- CASOS DE PRUEBA ---
class CasoPruebaBase(BaseModel):
    entrada: str
    salida_esperada: str
    es_oculto: bool = False

class CasoPruebaCreate(CasoPruebaBase):
    pass

class CasoPruebaOut(CasoPruebaBase):
    id: UUID
    problema_id: UUID

    # Permite leer datos directamente de los modelos de SQLAlchemy
    model_config = ConfigDict(from_attributes=True)

# --- PROBLEMAS ---
class ProblemaBase(BaseModel):
    titulo: str
    descripcion: str
    dificultad: str

class ProblemaCreate(ProblemaBase):
    casos_prueba: list[CasoPruebaCreate] = []

class ProblemaUpdate(BaseModel):
    titulo: Optional[str] = None
    descripcion: Optional[str] = None
    dificultad: Optional[str] = None

class ProblemaOut(ProblemaBase):
    id: UUID
    casos_prueba: list[CasoPruebaOut] = []

    model_config = ConfigDict(from_attributes=True)

class EvaluacionRequest(BaseModel):
    codigo: str
    lenguaje: str = "python" # Por defecto Python, luego podéis añadir más

class ResultadoCaso(BaseModel):
    es_correcto: bool
    es_oculto: bool
    salida_obtenida: Optional[str] = None
    error: Optional[str] = None

class EvaluacionResponse(BaseModel):
    aprobado: bool
    resultados: list[ResultadoCaso]