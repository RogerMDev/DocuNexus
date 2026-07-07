# Fiber

Fiber es un framework de Go inspirado en Express, enfocado en velocidad y DX para APIs modernas.

![Logo de Fiber](https://raw.githubusercontent.com/gofiber/docs/master/static/img/logo.svg)

## Puntos clave

- API ergonomica y familiar para equipos de Node.js.
- Alto rendimiento con motor basado en `fasthttp`.
- Middleware extenso para auth, CORS, rate-limit y mas.
- Buen soporte para validacion, testing y despliegue.

## Instalacion rapida

```bash
go get github.com/gofiber/fiber/v2
```

## Ejemplo minimo

```go
package main

import "github.com/gofiber/fiber/v2"

func main() {
  app := fiber.New()
  app.Get("/health", func(c *fiber.Ctx) error {
    return c.JSON(fiber.Map{"status": "ok"})
  })
  _ = app.Listen(":8080")
}
```

## Estructura recomendada

- `cmd/server/`: arranque de app.
- `internal/routes`: registro de rutas.
- `internal/controllers`: capa HTTP.
- `internal/services`: casos de uso.
- `internal/store`: persistencia.

## Buenas practicas para DocuNexus

- Definir DTOs para entrada y salida.
- Usar middleware global de errores.
- Versionar rutas (`/api/v1`).
- Aplicar limites y protecciones anti abuso.

## Casos de uso recomendados

- APIs internas y publicas de baja latencia.
- Servicios backend con desarrollo rapido.
- BFF para apps web y mobile.

## Errores comunes

- No separar validacion de logica.
- Ignorar propagacion de errores.
- Acoplar rutas con acceso a datos.

## Enlaces utiles

- [Documentacion oficial](https://docs.gofiber.io/)
- [Repositorio GitHub](https://github.com/gofiber/fiber)
