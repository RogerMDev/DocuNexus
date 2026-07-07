# Buffalo

Buffalo es un framework full-stack de Go que aporta convenciones para crear aplicaciones web completas.

![Logo de Buffalo](https://raw.githubusercontent.com/gobuffalo/buffalo/main/logo.svg)

## Puntos clave

- Generadores para arrancar proyectos rapido.
- Integracion con templates, migraciones y assets.
- Convenciones utiles para equipos de producto.
- Buena base para apps web de negocio.

## Instalacion rapida

```bash
go install github.com/gobuffalo/cli/cmd/buffalo@latest
buffalo new myapp
cd myapp
buffalo dev
```

## Ejemplo minimo

```go
package actions

import "github.com/gobuffalo/buffalo"

func Health(c buffalo.Context) error {
  return c.Render(200, r.JSON(map[string]string{"status": "ok"}))
}
```

## Estructura recomendada

- `actions/`: rutas y controladores.
- `models/`: entidades y persistencia.
- `grifts/`: tareas automatizadas.
- `migrations/`: cambios de base de datos.
- `templates/`: vistas cuando aplique.

## Buenas practicas para DocuNexus

- Mantener acciones finas y servicios desacoplados.
- Estandarizar errores HTTP para frontend.
- Controlar migraciones en CI/CD.
- Auditar dependencias y versiones.

## Casos de uso recomendados

- Aplicaciones web completas en Go.
- Backoffice interno con CRUD y auth.
- Proyectos que priorizan convencion y velocidad.

## Errores comunes

- Usar Buffalo para microservicios ultraligeros.
- Acoplar logica de negocio en handlers.
- No documentar rutas y contratos.

## Enlaces utiles

- [Documentacion oficial](https://gobuffalo.io/)
- [Repositorio GitHub](https://github.com/gobuffalo/buffalo)
