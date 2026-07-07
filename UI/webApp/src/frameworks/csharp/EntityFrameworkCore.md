# Entity Framework Core

Entity Framework Core es el ORM de .NET para mapear clases de C# a base de datos relacionales de forma productiva.

![Logo de Entity Framework Core](https://cdn.simpleicons.org/dotnet/512BD4)

## Puntos clave

- Mapeo objeto-relacional con LINQ.
- Migraciones para versionar esquema de base de datos.
- Soporte para SQL Server, PostgreSQL, SQLite y mas.
- Buen equilibrio entre productividad y control.

## Instalacion rapida

```bash
dotnet add package Microsoft.EntityFrameworkCore
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
dotnet add package Microsoft.EntityFrameworkCore.Tools
```

## Ejemplo minimo

```csharp
public class AppDbContext : DbContext
{
    public DbSet<Usuario> Usuarios => Set<Usuario>();
}
```

Consulta simple:

```csharp
var activos = await db.Usuarios
    .Where(u => u.Activo)
    .OrderBy(u => u.Nombre)
    .ToListAsync();
```

## Estructura recomendada

- `Data/AppDbContext.cs`: contexto principal.
- `Data/Configurations/`: configuracion Fluent API.
- `Migrations/`: historial de cambios de esquema.
- `Repositories/`: consultas encapsuladas.
- `Entities/`: modelos persistidos.

## Buenas practicas para DocuNexus

- Usar migraciones en cada cambio de modelo.
- Definir indices y constraints explicitamente.
- Aplicar `AsNoTracking` en consultas de solo lectura.
- Evitar `Include` excesivos sin medir impacto.
- Manejar transacciones en operaciones criticas.

## Errores comunes

- Ejecutar consultas sin paginacion en tablas grandes.
- No revisar SQL generado en queries complejas.
- Acoplar entidades de persistencia a contratos API.
- Ignorar concurrencia y control de version de datos.

## Enlaces utiles

- [Documentacion oficial](https://learn.microsoft.com/ef/core/)
- [Getting Started](https://learn.microsoft.com/ef/core/get-started/overview/first-app)
- [Migrations](https://learn.microsoft.com/ef/core/managing-schemas/migrations/)
