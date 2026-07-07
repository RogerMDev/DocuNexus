# Django

Django es un framework de Python de alto nivel para crear aplicaciones web seguras y mantenibles de forma rapida.

![Logo de Django](https://cdn.simpleicons.org/django/092E20)

## Puntos clave

- Incluye ORM, panel de administracion, autenticacion y sistema de plantillas.
- Arquitectura MVT para separar responsabilidades.
- Muy buena seguridad por defecto (CSRF, XSS, SQL injection).
- Ideal para aplicaciones de negocio con modelos de datos complejos.

## Instalacion rapida

```bash
pip install django
django-admin startproject mysite
cd mysite
python manage.py runserver
```

## Ejemplo minimo

```python
from django.http import JsonResponse

def health(request):
    return JsonResponse({"status": "ok"})
```

## Estructura recomendada

- `project/settings.py`: configuracion global.
- `apps/`: apps por dominio (usuarios, proyectos, documentos).
- `apps/*/models.py`: entidades y relaciones.
- `apps/*/views.py`: endpoints y logica de vistas.
- `apps/*/urls.py`: rutas por modulo.

## Buenas practicas para DocuNexus

- Dividir el dominio en apps pequenas y coherentes.
- Usar migraciones controladas y revisadas en equipo.
- Aplicar permisos por vista y por objeto cuando aplique.
- Centralizar serializacion si expones API con DRF.
- Mantener `settings` por entorno (dev, test, prod).

## Errores comunes

- Meter toda la logica de negocio en `views.py`.
- No optimizar consultas con `select_related`/`prefetch_related`.
- No versionar APIs cuando hay cambios de contrato.
- Mezclar configuracion sensible en el repositorio.

## Enlaces utiles

- [Documentacion oficial](https://docs.djangoproject.com/)
- [Django Tutorial](https://docs.djangoproject.com/en/stable/intro/tutorial01/)
- [Django REST Framework](https://www.django-rest-framework.org/)

