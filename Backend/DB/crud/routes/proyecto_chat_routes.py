import os
from uuid import UUID

import requests
from dotenv import load_dotenv
from fastapi import APIRouter, Depends, HTTPException, Response
from pydantic import BaseModel, Field
from sqlalchemy import desc, func, select
from sqlalchemy.orm import Session

from DB.conexion.database import get_db
from DB.conexion.models import ProyectoChat, ProyectoChatMensaje, Usuario
from core.deps import get_current_user

router = APIRouter(prefix="/proyectos-chat", tags=["proyectos-chat"])
load_dotenv()


class ProyectoChatCreateRequest(BaseModel):
    nombre_proyecto: str = Field(min_length=2, max_length=255)


class ProyectoChatPreguntaRequest(BaseModel):
    pregunta: str = Field(min_length=1, max_length=6000)


class ProyectoChatMensajeOut(BaseModel):
    id: UUID
    role: str
    contenido: str
    created_at: str


class ProyectoChatOut(BaseModel):
    id: UUID
    nombre_proyecto: str
    created_at: str
    updated_at: str
    total_mensajes: int
    ultimo_mensaje: str | None = None


class ProyectoChatPreguntaResponse(BaseModel):
    reply: str


def _extract_output_text(payload: dict) -> str:
    output_text = payload.get("output_text")
    if isinstance(output_text, str) and output_text.strip():
        return output_text.strip()

    chunks: list[str] = []
    for item in payload.get("output", []):
        for content in item.get("content", []):
            text = content.get("text")
            if isinstance(text, str) and text.strip():
                chunks.append(text.strip())
    return "\n".join(chunks).strip()


def _format_dt(value) -> str:
    if value is None:
        return ""
    return value.isoformat()


@router.get("", response_model=list[ProyectoChatOut])
def list_project_chats(
    db: Session = Depends(get_db),
    current_user: Usuario = Depends(get_current_user),
):
    chats = (
        db.query(ProyectoChat)
        .filter(ProyectoChat.owner_user_id == current_user.id)
        .order_by(desc(ProyectoChat.updated_at))
        .all()
    )
    if not chats:
        return []

    chat_ids = [chat.id for chat in chats]

    count_rows = (
        db.query(
            ProyectoChatMensaje.chat_id,
            func.count(ProyectoChatMensaje.id).label("total_mensajes"),
        )
        .filter(ProyectoChatMensaje.chat_id.in_(chat_ids))
        .group_by(ProyectoChatMensaje.chat_id)
        .all()
    )
    counts_by_chat = {row.chat_id: int(row.total_mensajes or 0) for row in count_rows}

    latest_ranked_subquery = (
        select(
            ProyectoChatMensaje.chat_id.label("chat_id"),
            ProyectoChatMensaje.contenido.label("contenido"),
            func.row_number()
            .over(
                partition_by=ProyectoChatMensaje.chat_id,
                order_by=(ProyectoChatMensaje.created_at.desc(), ProyectoChatMensaje.id.desc()),
            )
            .label("rn"),
        )
        .where(ProyectoChatMensaje.chat_id.in_(chat_ids))
        .subquery()
    )

    latest_rows = db.execute(
        select(latest_ranked_subquery.c.chat_id, latest_ranked_subquery.c.contenido).where(
            latest_ranked_subquery.c.rn == 1
        )
    ).all()
    latest_by_chat = {row.chat_id: row.contenido for row in latest_rows}

    return [
        ProyectoChatOut(
            id=chat.id,
            nombre_proyecto=chat.nombre_proyecto,
            created_at=_format_dt(chat.created_at),
            updated_at=_format_dt(chat.updated_at),
            total_mensajes=counts_by_chat.get(chat.id, 0),
            ultimo_mensaje=latest_by_chat.get(chat.id),
        )
        for chat in chats
    ]


@router.post("", response_model=ProyectoChatOut, status_code=201)
def create_project_chat(
    payload: ProyectoChatCreateRequest,
    db: Session = Depends(get_db),
    current_user: Usuario = Depends(get_current_user),
):
    chat = ProyectoChat(
        owner_user_id=current_user.id,
        nombre_proyecto=payload.nombre_proyecto.strip(),
    )
    db.add(chat)
    db.commit()
    db.refresh(chat)

    return ProyectoChatOut(
        id=chat.id,
        nombre_proyecto=chat.nombre_proyecto,
        created_at=_format_dt(chat.created_at),
        updated_at=_format_dt(chat.updated_at),
        total_mensajes=0,
        ultimo_mensaje=None,
    )


@router.delete("/{chat_id}", status_code=204)
def delete_project_chat(
    chat_id: UUID,
    db: Session = Depends(get_db),
    current_user: Usuario = Depends(get_current_user),
):
    chat = db.get(ProyectoChat, chat_id)
    if not chat or chat.owner_user_id != current_user.id:
        raise HTTPException(status_code=404, detail="Chat no encontrado.")

    db.delete(chat)
    db.commit()
    return Response(status_code=204)


@router.get("/{chat_id}/mensajes", response_model=list[ProyectoChatMensajeOut])
def list_project_chat_messages(
    chat_id: UUID,
    db: Session = Depends(get_db),
    current_user: Usuario = Depends(get_current_user),
):
    chat = db.get(ProyectoChat, chat_id)
    if not chat or chat.owner_user_id != current_user.id:
        raise HTTPException(status_code=404, detail="Chat no encontrado.")

    messages = (
        db.query(ProyectoChatMensaje)
        .filter(ProyectoChatMensaje.chat_id == chat.id)
        .order_by(ProyectoChatMensaje.created_at.asc())
        .all()
    )
    return [
        ProyectoChatMensajeOut(
            id=message.id,
            role=message.role,
            contenido=message.contenido,
            created_at=_format_dt(message.created_at),
        )
        for message in messages
    ]


@router.post("/{chat_id}/mensajes", response_model=ProyectoChatPreguntaResponse)
def ask_project_chat(
    chat_id: UUID,
    payload: ProyectoChatPreguntaRequest,
    db: Session = Depends(get_db),
    current_user: Usuario = Depends(get_current_user),
):
    chat = db.get(ProyectoChat, chat_id)
    if not chat or chat.owner_user_id != current_user.id:
        raise HTTPException(status_code=404, detail="Chat no encontrado.")

    question = payload.pregunta.strip()
    if not question:
        raise HTTPException(status_code=400, detail="La pregunta no puede estar vacia.")

    openai_api_key = os.getenv("OPENAI_API_KEY")
    if not openai_api_key:
        raise HTTPException(status_code=500, detail="Falta OPENAI_API_KEY en el entorno.")

    previous_messages = (
        db.query(ProyectoChatMensaje)
        .filter(ProyectoChatMensaje.chat_id == chat.id)
        .order_by(ProyectoChatMensaje.created_at.asc())
        .limit(24)
        .all()
    )

    system_prompt = (
        "Eres un asistente tecnico y generalista. "
        "Responde en espanol de forma precisa y corta. "
        "Por defecto, responde en 3 a 6 lineas. "
        "Si falta contexto, pide una sola aclaracion breve. "
        f"Proyecto activo: {chat.nombre_proyecto}."
    )

    input_items = [{"role": "system", "content": system_prompt}]
    for message in previous_messages:
        mapped_role = "assistant" if message.role == "assistant" else "user"
        input_items.append(
            {
                "role": mapped_role,
                "content": message.contenido,
            }
        )
    input_items.append({"role": "user", "content": question})

    try:
        response = requests.post(
            "https://api.openai.com/v1/responses",
            headers={
                "Authorization": f"Bearer {openai_api_key}",
                "Content-Type": "application/json",
            },
            json={
                "model": "gpt-4o-mini",
                "input": input_items,
                "temperature": 0.5,
                "max_output_tokens": 1000,
            },
            timeout=60,
        )
    except requests.RequestException as exc:
        raise HTTPException(status_code=502, detail=f"Error de conexion con OpenAI: {exc}") from exc

    if response.status_code >= 400:
        detail = "Error al consultar OpenAI."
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

    assistant_reply = _extract_output_text(response_json)
    if not assistant_reply:
        raise HTTPException(status_code=502, detail="OpenAI no devolvio respuesta.")

    db.add(ProyectoChatMensaje(chat_id=chat.id, role="user", contenido=question))
    db.add(ProyectoChatMensaje(chat_id=chat.id, role="assistant", contenido=assistant_reply))
    chat.updated_at = func.now()
    db.add(chat)
    db.commit()

    return ProyectoChatPreguntaResponse(reply=assistant_reply)
