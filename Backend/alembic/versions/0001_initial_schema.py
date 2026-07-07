"""Esquema inicial de DocuNexus

Revision ID: 0001_initial
Revises:
Create Date: 2026-04-23

"""
from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision: str = "0001_initial"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


tipo_framework_enum = sa.Enum("framework", "library", "tool", name="tipoframework")
dificultad_enum = sa.Enum("easy", "medium", "hard", name="dificultadejercicio")
tipo_mensaje_enum = sa.Enum(
    "conversation", "message", "ai_output", name="tipomensaje"
)


def upgrade() -> None:
    # Enums
    tipo_framework_enum.create(op.get_bind(), checkfirst=True)
    dificultad_enum.create(op.get_bind(), checkfirst=True)
    tipo_mensaje_enum.create(op.get_bind(), checkfirst=True)

    # usuarios
    op.create_table(
        "usuarios",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("email", sa.String(255), nullable=False),
        sa.Column("password_hash", sa.String(255), nullable=False),
        sa.Column("nombre", sa.String(255), nullable=False),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
        sa.UniqueConstraint("email", name="uq_usuarios_email"),
        sa.UniqueConstraint("nombre", name="uq_usuarios_nombre"),
    )
    op.create_index("ix_usuarios_email", "usuarios", ["email"])
    op.create_index("ix_usuarios_nombre", "usuarios", ["nombre"])

    # lenguajes
    op.create_table(
        "lenguajes",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("nombre", sa.String(120), nullable=False),
        sa.Column("slug", sa.String(140), nullable=True),
        sa.Column("descripcion", sa.Text, nullable=True),
        sa.UniqueConstraint("nombre", name="uq_lenguajes_nombre"),
        sa.UniqueConstraint("slug", name="uq_lenguajes_slug"),
    )

    # frameworks
    op.create_table(
        "frameworks",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column(
            "lenguaje_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("lenguajes.id", ondelete="RESTRICT"),
            nullable=False,
        ),
        sa.Column("nombre", sa.String(180), nullable=False),
        sa.Column("tipo", tipo_framework_enum, nullable=True),
        sa.Column("slug", sa.String(200), nullable=True),
        sa.Column("url_oficial", sa.Text, nullable=True),
        sa.Column("descripcion", sa.Text, nullable=True),
        sa.Column("tags", postgresql.JSON, nullable=True),
        sa.Column("relaciones", postgresql.JSON, nullable=True),
        sa.UniqueConstraint("slug", name="uq_frameworks_slug"),
    )
    op.create_index("ix_frameworks_lenguaje_id", "frameworks", ["lenguaje_id"])

    # proyectos
    op.create_table(
        "proyectos",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column(
            "owner_user_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("usuarios.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("nombre", sa.String(255), nullable=False),
        sa.Column("descripcion", sa.Text, nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
    )
    op.create_index("ix_proyectos_owner_user_id", "proyectos", ["owner_user_id"])

    # documentos
    op.create_table(
        "documentos",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column(
            "proyecto_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("proyectos.id", ondelete="SET NULL"),
            nullable=True,
        ),
        sa.Column(
            "autor_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("usuarios.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "lenguaje_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("lenguajes.id", ondelete="SET NULL"),
            nullable=True,
        ),
        sa.Column("titulo", sa.String(255), nullable=False),
        sa.Column("descripcion_corta", sa.Text, nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
    )
    op.create_index("ix_documentos_proyecto_id", "documentos", ["proyecto_id"])
    op.create_index("ix_documentos_autor_id", "documentos", ["autor_id"])
    op.create_index("ix_documentos_lenguaje_id", "documentos", ["lenguaje_id"])

    # documento_versiones
    op.create_table(
        "documento_versiones",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column(
            "documento_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("documentos.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("numero_version", sa.Integer, nullable=False, server_default="1"),
        sa.Column("contenido_codigo", sa.Text, nullable=False),
        sa.Column("explicacion_ia", sa.Text, nullable=True),
        sa.Column("puntuacion_calidad", sa.Integer, nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
        sa.UniqueConstraint(
            "documento_id", "numero_version", name="uq_documento_version"
        ),
    )
    op.create_index(
        "ix_documento_versiones_documento_id",
        "documento_versiones",
        ["documento_id"],
    )

    # comentarios
    op.create_table(
        "comentarios",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column(
            "version_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("documento_versiones.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "usuario_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("usuarios.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("contenido", sa.Text, nullable=False),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
    )
    op.create_index("ix_comentarios_version_id", "comentarios", ["version_id"])
    op.create_index("ix_comentarios_usuario_id", "comentarios", ["usuario_id"])

    # problemas
    op.create_table(
        "problemas",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("titulo", sa.String(255), nullable=False),
        sa.Column("descripcion", sa.Text, nullable=False),
        sa.Column("dificultad", dificultad_enum, nullable=False),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
    )
    op.create_index("ix_problemas_titulo", "problemas", ["titulo"])

    # casos_prueba
    op.create_table(
        "casos_prueba",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column(
            "problema_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("problemas.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("entrada", sa.Text, nullable=False),
        sa.Column("salida_esperada", sa.Text, nullable=False),
        sa.Column("es_oculto", sa.Boolean, nullable=False, server_default=sa.false()),
    )
    op.create_index("ix_casos_prueba_problema_id", "casos_prueba", ["problema_id"])


def downgrade() -> None:
    op.drop_index("ix_casos_prueba_problema_id", table_name="casos_prueba")
    op.drop_table("casos_prueba")

    op.drop_index("ix_problemas_titulo", table_name="problemas")
    op.drop_table("problemas")

    op.drop_index("ix_comentarios_usuario_id", table_name="comentarios")
    op.drop_index("ix_comentarios_version_id", table_name="comentarios")
    op.drop_table("comentarios")

    op.drop_index(
        "ix_documento_versiones_documento_id", table_name="documento_versiones"
    )
    op.drop_table("documento_versiones")

    op.drop_index("ix_documentos_lenguaje_id", table_name="documentos")
    op.drop_index("ix_documentos_autor_id", table_name="documentos")
    op.drop_index("ix_documentos_proyecto_id", table_name="documentos")
    op.drop_table("documentos")

    op.drop_index("ix_proyectos_owner_user_id", table_name="proyectos")
    op.drop_table("proyectos")

    op.drop_index("ix_frameworks_lenguaje_id", table_name="frameworks")
    op.drop_table("frameworks")

    op.drop_table("lenguajes")

    op.drop_index("ix_usuarios_nombre", table_name="usuarios")
    op.drop_index("ix_usuarios_email", table_name="usuarios")
    op.drop_table("usuarios")

    tipo_mensaje_enum.drop(op.get_bind(), checkfirst=True)
    dificultad_enum.drop(op.get_bind(), checkfirst=True)
    tipo_framework_enum.drop(op.get_bind(), checkfirst=True)
