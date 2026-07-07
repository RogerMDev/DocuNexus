# Echo

Echo es un framework minimalista de Go para APIs con middleware flexible y excelente rendimiento.

![Logo de Echo](https://echo.labstack.com/img/logo-dark.svg)

## Puntos clave

- Router rapido y limpio para APIs.
- Middleware para JWT, CORS, gzip y logging.
- Soporte para data binding y validacion.
- Facil integracion con OpenAPI y observabilidad.

## Instalacion rapida

```bash
go get github.com/labstack/echo/v4
```

## Ejemplo minimo

```go
package main

import (
  "net/http"
  "github.com/labstack/echo/v4"
)

func main() {
  e := echo.New()
  e.GET("/health", func(c echo.Context) error {
    return c.JSON(http.StatusOK, map[string]string{"status": "ok"})
  })
  _ = e.Start(":8080")
}
```

## Estructura recomendada

- `cmd/api/`: bootstrap y config.
- `internal/http`: handlers y middleware.
- `internal/app`: casos de uso.
- `internal/domain`: entidades/reglas.
- `internal/infra`: db y servicios externos.

## Buenas practicas para DocuNexus

- Validar entrada antes de invocar servicios.
- Definir contratos claros de respuesta.
- Registrar trazas y request IDs.
- Proteger endpoints criticos con rate limiting.

## Casos de uso recomendados

- APIs REST y backends de microservicios.
- Pasarelas internas con middlewares custom.
- Servicios con foco en rendimiento.

## Errores comunes

- Repetir middleware por ruta sin necesidad.
- No gestionar errores de binding.
- Falta de timeouts en dependencias externas.

## Enlaces utiles

- [Documentacion oficial](https://echo.labstack.com/)
- [Repositorio GitHub](https://github.com/labstack/echo)
