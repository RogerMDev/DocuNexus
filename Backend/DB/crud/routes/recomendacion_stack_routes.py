import os

import requests
from fastapi import APIRouter, HTTPException
from dotenv import load_dotenv
from pydantic import BaseModel, Field

router = APIRouter(prefix="/recomendacion-stack", tags=["recomendacion-stack"])
load_dotenv()


class RecomendacionStackRequest(BaseModel):
    descripcion_proyecto: str = Field(min_length=5, max_length=4000)


class RecomendacionStackResponse(BaseModel):
    recommendation: str


def _extract_output_text(payload: dict) -> str:
    output_text = payload.get("output_text")
    if isinstance(output_text, str) and output_text.strip():
        return output_text.strip()

    output_items = payload.get("output", [])
    chunks: list[str] = []

    for item in output_items:
        for content in item.get("content", []):
            text = content.get("text")
            if isinstance(text, str) and text.strip():
                chunks.append(text.strip())

    return "\n".join(chunks).strip()


@router.post("", response_model=RecomendacionStackResponse)
def recomendar_stack(payload: RecomendacionStackRequest):
    openai_api_key = os.getenv("OPENAI_API_KEY")
    if not openai_api_key:
        raise HTTPException(status_code=500, detail="Falta OPENAI_API_KEY en el entorno.")

    descripcion = payload.descripcion_proyecto.strip()
    if not descripcion:
        raise HTTPException(status_code=400, detail="La descripcion del proyecto no puede estar vacia.")

    system_prompt = (
        "Eres un arquitecto de software senior. "
        "Recibes la descripcion de un proyecto y debes recomendar un stack tecnologico "
        "enfocado en lenguajes y frameworks adecuados para ese proyecto. "
        "Responde solo en espanol, sin markdown, de forma clara y directa. "
        "Incluye: 1) Lenguajes recomendados, 2) Frameworks recomendados por capa (frontend/backend), "
        "3) Una breve justificacion practica. "
        "No des informacion fuera de la recomendacion del proyecto enviado."
    )

    try:
        response = requests.post(
            "https://api.openai.com/v1/responses",
            headers={
                "Authorization": f"Bearer {openai_api_key}",
                "Content-Type": "application/json",
            },
            json={
                "model": "gpt-4o-mini",
                "input": [
                    {
                        "role": "system",
                        "content": system_prompt,
                    },
                    {
                        "role": "user",
                        "content": descripcion,
                    },
                ],
                "temperature": 0.4,
                "max_output_tokens": 600,
            },
            timeout=45,
        )
    except requests.RequestException as exc:
        raise HTTPException(status_code=502, detail=f"Error de conexion con OpenAI: {exc}") from exc

    if response.status_code >= 400:
        detail = "Error al solicitar recomendacion a OpenAI."
        try:
            error_json = response.json()
            detail = error_json.get("error", {}).get("message") or detail
        except ValueError:
            pass
        raise HTTPException(status_code=502, detail=detail)

    try:
        response_json = response.json()
    except ValueError as exc:
        raise HTTPException(status_code=502, detail="Respuesta invalida de OpenAI.") from exc

    recommendation = _extract_output_text(response_json)
    if not recommendation:
        raise HTTPException(status_code=502, detail="OpenAI no devolvio recomendacion.")

    return RecomendacionStackResponse(recommendation=recommendation)
