# Gin

Gin es un framework web de Go centrado en rendimiento para construir APIs REST y servicios HTTP.

![Logo de Gin](https://cdn.simpleicons.org/gin/008ECF)

## Puntos clave

- Router rapido basado en `httprouter`.
- Middleware sencillo para auth, logs y recovery.
- Muy buen rendimiento para APIs de alto trafico.
- Facil de combinar con ORM, cache y mensajeria.

## Instalacion rapida

```bash
go get github.com/gin-gonic/gin
```

## Ejemplo minimo

```go
package main

import "github.com/gin-gonic/gin"

func main() {
  r := gin.Default()
  r.GET("/health", func(c *gin.Context) {
    c.JSON(200, gin.H{"status": "ok"})
  })
  _ = r.Run(":8080")
}
```

## Estructura recomendada

- `cmd/api/`: entrada de la aplicacion.
- `internal/handlers`: controladores HTTP.
- `internal/services`: logica de negocio.
- `internal/repository`: acceso a datos.
- `pkg/`: utilidades compartidas.

## Buenas practicas para DocuNexus

- Validar payloads en handlers antes del servicio.
- Estandarizar respuestas y errores JSON.
- Añadir timeouts para llamadas externas.
- Medir latencia por endpoint con middleware.

## Casos de uso recomendados

- APIs REST de alto rendimiento.
- Microservicios con baja latencia.
- Gateways internos con middlewares.

## Errores comunes

- Meter logica de negocio en handlers.
- No controlar context cancellation.
- No limitar tamaño de requests.

## Enlaces utiles

- [Documentacion oficial](https://gin-gonic.com/)
- [Repositorio GitHub](https://github.com/gin-gonic/gin)
