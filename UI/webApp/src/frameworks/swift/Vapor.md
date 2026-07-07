# Vapor

Vapor es un framework backend de Swift para construir APIs y servicios web con alto rendimiento.

![Logo de Vapor](https://cdn.simpleicons.org/vapor/0D8BFF)

## Puntos clave

- Framework server-side idiomatico en Swift.
- Soporte para routing, middleware, auth y websockets.
- Integracion con Fluent ORM y migraciones.
- Buen rendimiento para APIs modernas.

## Instalacion rapida

```bash
brew install vapor
vapor new my-api
cd my-api
vapor run
```

## Ejemplo minimo

```swift
import Vapor

func routes(_ app: Application) throws {
    app.get("health") { _ in
        ["status": "ok"]
    }
}
```

## Estructura recomendada

- `Sources/App/Controllers`: endpoints.
- `Sources/App/Models`: modelos y dominio.
- `Sources/App/Services`: logica de negocio.
- `Sources/App/Routes`: rutas.
- `Migrations/`: cambios de base de datos.

## Buenas practicas para DocuNexus

- Validar request DTOs antes de persistir.
- Centralizar errores de API.
- Configurar secretos por entorno.
- Añadir observabilidad y tracing.

## Casos de uso recomendados

- APIs Swift-first en backend.
- Microservicios y BFF.
- Equipos Apple que quieren compartir lenguaje.

## Errores comunes

- Mezclar reglas de negocio en routes.
- No controlar validaciones de entrada.
- No definir limites y timeouts.

## Enlaces utiles

- [Documentacion oficial](https://docs.vapor.codes/)
- [Repositorio GitHub](https://github.com/vapor/vapor)
