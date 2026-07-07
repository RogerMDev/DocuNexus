# Flask

Flask es un microframework de Python para construir APIs y aplicaciones web ligeras con gran flexibilidad.

![Logo de Flask](https://cdn.simpleicons.org/flask/000000)

## Puntos clave

- Nucleo pequeno y facil de entender.
- Enrutamiento simple y rapido para APIs.
- Gran ecosistema de extensiones (auth, ORM, migraciones).
- Muy util para servicios pequenos y prototipos.

## Instalacion rapida

```bash
pip install flask
```

Ejecutar app minima:

```bash
flask --app app run --debug
```

## Ejemplo minimo

```python
from flask import Flask, jsonify

app = Flask(__name__)

@app.get("/")
def health():
    return jsonify({"status": "ok"})
```

## Estructura recomendada

- `app.py` o `wsgi.py`: punto de entrada.
- `routes/`: definicion de endpoints.
- `services/`: logica de negocio.
- `models/`: entidades y acceso a datos.
- `extensions.py`: inicializacion de db, auth, cache, etc.

## Buenas practicas para DocuNexus

- Usar application factory para configurar por entorno.
- Separar rutas de la logica de negocio.
- Validar payloads con esquemas (pydantic/marshmallow).
- Integrar blueprints para mantener modularidad.
- Aplicar logging estructurado y manejo central de errores.

## Errores comunes

- Crecer sin modularizar y terminar con un `app.py` gigante.
- Mezclar configuracion sensible en el codigo.
- No manejar correctamente transacciones de base de datos.
- No proteger endpoints con autenticacion/autorizacion.

## Enlaces utiles

- [Documentacion oficial](https://flask.palletsprojects.com/)
- [Quickstart](https://flask.palletsprojects.com/en/stable/quickstart/)
- [Blueprints](https://flask.palletsprojects.com/en/stable/blueprints/)

