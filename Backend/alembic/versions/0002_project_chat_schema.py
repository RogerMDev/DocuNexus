"""Add project chat tables

Revision ID: 0002_project_chat_schema
Revises: 0001_initial
Create Date: 2026-04-26
"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision: str = "0002_project_chat_schema"
down_revision: Union[str, None] = "0001_initial"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "proyecto_chats",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column(
            "owner_user_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("usuarios.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("nombre_proyecto", sa.String(255), nullable=False),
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
    op.create_index("ix_proyecto_chats_owner_user_id", "proyecto_chats", ["owner_user_id"])
    op.create_index("ix_proyecto_chats_updated_at", "proyecto_chats", ["updated_at"])

    op.create_table(
        "proyecto_chat_mensajes",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column(
            "chat_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("proyecto_chats.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("role", sa.String(20), nullable=False),
        sa.Column("contenido", sa.Text(), nullable=False),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
    )
    op.create_index("ix_proyecto_chat_mensajes_chat_id", "proyecto_chat_mensajes", ["chat_id"])
    op.create_index(
        "ix_proyecto_chat_mensajes_created_at",
        "proyecto_chat_mensajes",
        ["created_at"],
    )


def downgrade() -> None:
    op.drop_index("ix_proyecto_chat_mensajes_created_at", table_name="proyecto_chat_mensajes")
    op.drop_index("ix_proyecto_chat_mensajes_chat_id", table_name="proyecto_chat_mensajes")
    op.drop_table("proyecto_chat_mensajes")

    op.drop_index("ix_proyecto_chats_updated_at", table_name="proyecto_chats")
    op.drop_index("ix_proyecto_chats_owner_user_id", table_name="proyecto_chats")
    op.drop_table("proyecto_chats")
