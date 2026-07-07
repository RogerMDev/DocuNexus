"""Tabla problemas_completados

Tabla puente que registra los problemas que cada usuario ha completado.
Clave primaria compuesta (usuario_id, problema_id) -> un mismo problema solo
puede aparecer una vez como completado por el mismo usuario.

Revision ID: 0002_problemas_completados
Revises: 0001_initial
Create Date: 2026-04-25

"""
from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision: str = "0002_problemas_completados"
down_revision: Union[str, None] = "0001_initial"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "problemas_completados",
        sa.Column(
            "usuario_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("usuarios.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "problema_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("problemas.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "completado_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
        sa.PrimaryKeyConstraint(
            "usuario_id", "problema_id", name="pk_problemas_completados"
        ),
    )
    op.create_index(
        "ix_problemas_completados_usuario_id",
        "problemas_completados",
        ["usuario_id"],
    )
    op.create_index(
        "ix_problemas_completados_problema_id",
        "problemas_completados",
        ["problema_id"],
    )


def downgrade() -> None:
    op.drop_index(
        "ix_problemas_completados_problema_id", table_name="problemas_completados"
    )
    op.drop_index(
        "ix_problemas_completados_usuario_id", table_name="problemas_completados"
    )
    op.drop_table("problemas_completados")
