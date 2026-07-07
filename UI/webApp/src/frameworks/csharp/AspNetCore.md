# ASP.NET Core

ASP.NET Core es el framework de C# para construir APIs y aplicaciones web modernas, multiplataforma y de alto rendimiento.

![Logo de ASP.NET Core](https://cdn.simpleicons.org/dotnet/512BD4)

## Puntos clave

- Framework unificado para APIs, MVC y aplicaciones web.
- Excelente rendimiento y soporte multiplataforma.
- Integracion nativa con inyeccion de dependencias.
- Buen ecosistema para seguridad, logging y observabilidad.

## Instalacion rapida

```bash
dotnet new webapi -n MyApi
cd MyApi
dotnet run
```

## Ejemplo minimo

```csharp
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/health", () => Results.Ok(new { status = "ok" }));

app.Run();
```

## Estructura recomendada

- `Controllers/` o endpoints minimal API.
- `Services/`: logica de negocio.
- `Repositories/`: acceso a datos.
- `Models/` y `Dtos/`: entidades y contratos.
- `Middlewares/`: cross-cutting concerns.

## Buenas practicas para DocuNexus

- Mantener separadas capas de API y dominio.
- Validar entrada y estandarizar respuestas de error.
- Versionar endpoints cuando haya cambios de contrato.
- Configurar autenticacion/autorizacion desde inicio.
- Definir pruebas para endpoints y casos de negocio.

## Errores comunes

- Acoplar controladores directamente a ORM.
- No limitar payloads ni paginacion en listados.
- No tratar excepciones de forma centralizada.
- Olvidar configurar CORS para frontend.

## Enlaces utiles

- [Documentacion oficial](https://learn.microsoft.com/aspnet/core/)
- [Minimal APIs](https://learn.microsoft.com/aspnet/core/fundamentals/minimal-apis)
- [Web API](https://learn.microsoft.com/aspnet/core/web-api/)
