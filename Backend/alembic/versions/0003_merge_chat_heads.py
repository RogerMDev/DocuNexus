"""Merge heads for completed problems and project chat schema

Revision ID: 0003_merge_chat_heads
Revises: 0002_problemas_completados, 0002_project_chat_schema
Create Date: 2026-04-26
"""

from typing import Sequence, Union

# revision identifiers, used by Alembic.
revision: str = "0003_merge_chat_heads"
down_revision: Union[str, Sequence[str], None] = (
    "0002_problemas_completados",
    "0002_project_chat_schema",
)
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    pass


def downgrade() -> None:
    pass
