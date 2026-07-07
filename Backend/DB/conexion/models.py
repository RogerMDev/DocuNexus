import uuid
from datetime import datetime
from typing import Optional, List, Any
from sqlalchemy import String, Text, DateTime, JSON, ForeignKey, UniqueConstraint, Enum as SQLEnum
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship
from sqlalchemy.sql import func
import enum


# 1. Base y Enums (Definición de Tipos)
class Base(DeclarativeBase):
    pass

class TipoFramework(str, enum.Enum):
    FRAMEWORK = "framework"
    LIBRARY = "library"
    TOOL = "tool"

class DificultadEjercicio(str, enum.Enum):
    EASY = "easy"
    MEDIUM = "medium"
    HARD = "hard"

class TipoMensaje(str, enum.Enum):
    CONVERSATION = "conversation"
    MESSAGE = "message"
    AI_OUTPUT = "ai_output"

# 2. Modelos Originales Mejorados
class Usuario(Base):
    __tablename__ = "usuarios"

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False, index=True)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    # `nombre` actúa como nombre de usuario (username). Es único para poder usarlo
    # como identificador alternativo de login junto con el email.
    nombre: Mapped[str] = mapped_column(String(255), unique=True, nullable=False, index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    # Relaciones
    proyectos: Mapped[List["Proyecto"]] = relationship(back_populates="owner", cascade="all, delete-orphan")
    chats_proyecto: Mapped[List["ProyectoChat"]] = relationship(
        back_populates="owner", cascade="all, delete-orphan"
    )
    documentos: Mapped[List["Documento"]] = relationship(back_populates="autor")
    problemas_completados: Mapped[List["ProblemaCompletado"]] = relationship(
        back_populates="usuario", cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<Usuario email={self.email!r}>"

class Lenguaje(Base):
    __tablename__ = "lenguajes"

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    nombre: Mapped[str] = mapped_column(String(120), unique=True, nullable=False)
    slug: Mapped[Optional[str]] = mapped_column(String(140), unique=True)
    descripcion: Mapped[Optional[str]] = mapped_column(Text)

    frameworks: Mapped[List["Framework"]] = relationship(back_populates="lenguaje")
    documentos: Mapped[List["Documento"]] = relationship(back_populates="lenguaje")

class Framework(Base):
    __tablename__ = "frameworks"

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    lenguaje_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("lenguajes.id", ondelete="RESTRICT"))
    nombre: Mapped[str] = mapped_column(String(180), nullable=False)
    tipo: Mapped[Optional[TipoFramework]] = mapped_column(SQLEnum(TipoFramework))
    slug: Mapped[Optional[str]] = mapped_column(String(200), unique=True)
    url_oficial: Mapped[Optional[str]] = mapped_column(Text)
    descripcion: Mapped[Optional[str]] = mapped_column(Text)
    tags: Mapped[Optional[Any]] = mapped_column(JSON)
    relaciones: Mapped[Optional[Any]] = mapped_column(JSON)

    lenguaje: Mapped["Lenguaje"] = relationship(back_populates="frameworks")

class Proyecto(Base):
    __tablename__ = "proyectos"

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    owner_user_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("usuarios.id", ondelete="CASCADE"))
    nombre: Mapped[str] = mapped_column(String(255), nullable=False)
    descripcion: Mapped[Optional[str]] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    owner: Mapped["Usuario"] = relationship(back_populates="proyectos")
    documentos: Mapped[List["Documento"]] = relationship(back_populates="proyecto")

    def __repr__(self) -> str:
        return f"<Proyecto nombre={self.nombre!r} owner={self.owner_user_id!r}>"


class ProyectoChat(Base):
    __tablename__ = "proyecto_chats"

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    owner_user_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("usuarios.id", ondelete="CASCADE"))
    nombre_proyecto: Mapped[str] = mapped_column(String(255), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    owner: Mapped["Usuario"] = relationship(back_populates="chats_proyecto")
    mensajes: Mapped[List["ProyectoChatMensaje"]] = relationship(
        back_populates="chat", cascade="all, delete-orphan", order_by="ProyectoChatMensaje.created_at"
    )


class ProyectoChatMensaje(Base):
    __tablename__ = "proyecto_chat_mensajes"

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    chat_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("proyecto_chats.id", ondelete="CASCADE"))
    role: Mapped[str] = mapped_column(String(20), nullable=False)
    contenido: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    chat: Mapped["ProyectoChat"] = relationship(back_populates="mensajes")


# 3. NUEVOS MODELOS CORE (Documentación y Versiones)
class Documento(Base):
    """Agrupa las versiones de un fragmento de código o documentación técnica."""
    __tablename__ = "documentos"

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    proyecto_id: Mapped[Optional[uuid.UUID]] = mapped_column(ForeignKey("proyectos.id", ondelete="SET NULL"))
    autor_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("usuarios.id", ondelete="CASCADE"))
    lenguaje_id: Mapped[Optional[uuid.UUID]] = mapped_column(ForeignKey("lenguajes.id", ondelete="SET NULL"))
    
    titulo: Mapped[str] = mapped_column(String(255), nullable=False)
    descripcion_corta: Mapped[Optional[str]] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    proyecto: Mapped["Proyecto"] = relationship(back_populates="documentos")
    autor: Mapped["Usuario"] = relationship(back_populates="documentos")
    lenguaje: Mapped["Lenguaje"] = relationship(back_populates="documentos")
    versiones: Mapped[List["DocumentoVersion"]] = relationship(back_populates="documento", cascade="all, delete-orphan", order_by="DocumentoVersion.numero_version")

    def __repr__(self) -> str:
        return f"<Documento titulo={self.titulo!r} proyecto={self.proyecto_id!r}>"

class DocumentoVersion(Base):
    """Guarda el historial de cambios, las explicaciones de la IA y el código."""
    __tablename__ = "documento_versiones"
    __table_args__ = (
        UniqueConstraint("documento_id", "numero_version", name="uq_documento_version"),
    )

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    documento_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("documentos.id", ondelete="CASCADE"))
    numero_version: Mapped[int] = mapped_column(nullable=False, default=1)
    
    # Contenido principal
    contenido_codigo: Mapped[str] = mapped_column(Text, nullable=False)
    
    # Resultados de la IA
    explicacion_ia: Mapped[Optional[str]] = mapped_column(Text)
    puntuacion_calidad: Mapped[Optional[int]] = mapped_column() # Puntuación de calidad del código (0-100)
    
    # NOTA PARA EL FUTURO: Aquí es donde añadiríamos el campo Vector para pgvector (visualizarlo mejor en pgadmin)
    # embedding_ia = mapped_column(Vector(1536)) 
    
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    documento: Mapped["Documento"] = relationship(back_populates="versiones")
    comentarios: Mapped[List["Comentario"]] = relationship(back_populates="version", cascade="all, delete-orphan")

class Comentario(Base):
    __tablename__ = "comentarios"

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    version_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("documento_versiones.id", ondelete="CASCADE"))
    usuario_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("usuarios.id", ondelete="CASCADE"))
    contenido: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())  # <-- nuevo

    version: Mapped["DocumentoVersion"] = relationship(back_populates="comentarios")
    usuario: Mapped["Usuario"] = relationship()

class Problema(Base):
    """Ejercicios de programación para que los usuarios resuelvan."""
    __tablename__ = "problemas"

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    titulo: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    descripcion: Mapped[str] = mapped_column(Text, nullable=False) # Guardado en formato Markdown
    dificultad: Mapped[DificultadEjercicio] = mapped_column(SQLEnum(DificultadEjercicio), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    
    # Relaciones
    casos_prueba: Mapped[List["CasoPrueba"]] = relationship(back_populates="problema", cascade="all, delete-orphan")
    completados_por: Mapped[List["ProblemaCompletado"]] = relationship(
        back_populates="problema", cascade="all, delete-orphan"
    )

class CasoPrueba(Base):
    """Inputs y Outputs esperados para evaluar la solución de un problema."""
    __tablename__ = "casos_prueba"

    id: Mapped[uuid.UUID] = mapped_column(primary_key=True, default=uuid.uuid4)
    problema_id: Mapped[uuid.UUID] = mapped_column(ForeignKey("problemas.id", ondelete="CASCADE"))

    entrada: Mapped[str] = mapped_column(Text, nullable=False)
    salida_esperada: Mapped[str] = mapped_column(Text, nullable=False)
    es_oculto: Mapped[bool] = mapped_column(default=False)

    # Relaciones
    problema: Mapped["Problema"] = relationship(back_populates="casos_prueba")


class ProblemaCompletado(Base):
    """Tabla puente que registra qué problemas ha completado cada usuario.

    PK compuesta (usuario_id, problema_id) -> un mismo problema solo puede
    figurar una vez como 'completado' por el mismo usuario.
    """
    __tablename__ = "problemas_completados"

    usuario_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("usuarios.id", ondelete="CASCADE"), primary_key=True
    )
    problema_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("problemas.id", ondelete="CASCADE"), primary_key=True
    )
    completado_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )

    # Relaciones
    usuario: Mapped["Usuario"] = relationship(back_populates="problemas_completados")
    problema: Mapped["Problema"] = relationship(back_populates="completados_por")
