from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from DB.conexion.models import Problema, ProblemaCompletado, Usuario


class ProblemaCompletadoRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def usuario_existe(self, usuario_id: UUID) -> bool:
        """Comprueba que el usuario existe (para devolver 404 limpio)."""
        return self.db.get(Usuario, usuario_id) is not None

    def get_problema(self, problema_id: UUID) -> Problema | None:
        """Devuelve el problema o None (para validar antes de insertar)."""
        return self.db.get(Problema, problema_id)

    def get_completado(
        self, usuario_id: UUID, problema_id: UUID
    ) -> ProblemaCompletado | None:
        """Devuelve el registro existente si el usuario ya completó el problema."""
        return self.db.get(ProblemaCompletado, (usuario_id, problema_id))

    def create(
        self, usuario_id: UUID, problema_id: UUID
    ) -> ProblemaCompletado:
        """Crea el registro de completado. `completado_at` lo pone el server."""
        registro = ProblemaCompletado(
            usuario_id=usuario_id,
            problema_id=problema_id,
        )
        self.db.add(registro)
        self.db.commit()
        self.db.refresh(registro)
        return registro

    def list_by_usuario(
        self, usuario_id: UUID, skip: int = 0, limit: int = 100
    ) -> list[tuple[Problema, ProblemaCompletado]]:
        """Devuelve los problemas que un usuario ha completado.

        Hace JOIN entre `problemas_completados` y `problemas` para devolver
        en una sola consulta los datos del problema + la fecha de completado.
        Ordena por fecha de completado descendente (los más recientes primero).
        """
        stmt = (
            select(Problema, ProblemaCompletado)
            .join(
                ProblemaCompletado,
                ProblemaCompletado.problema_id == Problema.id,
            )
            .where(ProblemaCompletado.usuario_id == usuario_id)
            .order_by(ProblemaCompletado.completado_at.desc())
            .offset(skip)
            .limit(limit)
        )
        return list(self.db.execute(stmt).all())
