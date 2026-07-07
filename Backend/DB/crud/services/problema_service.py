import os
import requests

from uuid import UUID

from DB.crud.models.problema_schemas import ProblemaCreate
from DB.crud.repositories.problema_repository import ProblemaRepository

class ProblemaService:
    def __init__(self, repository: ProblemaRepository) -> None:
        self.repository = repository

    # Crea un problema extrayendo los datos del payload
    def create(self, payload: ProblemaCreate):
        # Convertimos los objetos Pydantic de los casos de prueba a diccionarios
        casos_prueba_data = [cp.model_dump() for cp in payload.casos_prueba]
        
        return self.repository.create(
            titulo=payload.titulo,
            descripcion=payload.descripcion,
            dificultad=payload.dificultad,
            casos_prueba_data=casos_prueba_data
        )

    # Obtiene un problema, lanzando error si no existe
    def get(self, problema_id: UUID):
        problema = self.repository.get_by_id(problema_id)
        if not problema:
            raise ValueError("Problema no encontrado")
        return problema

    # Lista de problemas
    def list(self, skip: int = 0, limit: int = 100):
        return self.repository.list(skip=skip, limit=limit)

    # Elimina un problema
    def delete(self, problema_id: UUID) -> None:
        problema = self.repository.get_by_id(problema_id)
        if not problema:
            raise ValueError("Problema no encontrado")
        self.repository.delete(problema)

    def evaluar_codigo(self, problema_id: UUID, codigo: str, lenguaje: str):
        problema = self.repository.get_by_id(problema_id)
        if not problema:
            raise ValueError("Problema no encontrado")

        client_id = os.getenv("JDOODLE_CLIENT_ID")
        client_secret = os.getenv("JDOODLE_CLIENT_SECRET")
        
        if not client_id or not client_secret:
            raise ValueError("Faltan las credenciales de JDoodle en el archivo .env")

        resultados = []
        todos_correctos = True
        
        # En JDoodle, python3 se llama 'python3' (versión index 4 = Python 3.9+)
        j_language = "python3" if lenguaje.lower() == "python" else "python3"

        for caso in problema.casos_prueba:
            payload = {
                "clientId": client_id,
                "clientSecret": client_secret,
                "script": codigo,
                "language": j_language,
                "versionIndex": "4",
                "stdin": caso.entrada
            }

            try:
                # 1. Enviamos a JDoodle
                response = requests.post("https://api.jdoodle.com/v1/execute", json=payload)
                data = response.json()

                if response.status_code != 200:
                    raise ValueError(f"JDoodle falló: {data.get('error', str(data))}")

                # 2. Obtenemos el resultado
                salida_real = data.get("output", "").strip()
                salida_esperada = caso.salida_esperada.strip()

                # JDoodle no separa stderr de stdout, si hay error sintáctico, viene en 'output'
                # y el campo 'memory' o 'cpuTime' suele faltar o ser null.
                # Para simplificar, asumiremos que si la salida real coincide con la esperada, está bien.
                es_correcto = (salida_real == salida_esperada)

                if not es_correcto:
                    todos_correctos = False

                resultados.append({
                    "es_correcto": es_correcto,
                    "es_oculto": caso.es_oculto,
                    "salida_obtenida": salida_real if not caso.es_oculto else "Resultado Oculto",
                    "error": None if es_correcto else ("Error de salida o sintaxis" if not caso.es_oculto else "Error Oculto")
                })

            except Exception as e:
                raise ValueError(f"Error al evaluar con JDoodle: {str(e)}")

        return {
            "aprobado": todos_correctos,
            "resultados": resultados
        }