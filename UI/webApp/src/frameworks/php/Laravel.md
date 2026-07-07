# Laravel

Laravel es un framework de PHP para crear aplicaciones web y APIs con una experiencia de desarrollo productiva.

![Logo de Laravel](https://cdn.simpleicons.org/laravel/FF2D20)

## Puntos clave

- Enrutado claro y controladores organizados.
- ORM Eloquent para trabajar con base de datos.
- Sistema de migraciones y seeders para versionar esquema.
- Buen ecosistema con colas, cache, auth y testing.

## Instalacion rapida

```bash
composer create-project laravel/laravel my-app
cd my-app
php artisan serve
```

## Ejemplo minimo

```php
use Illuminate\Support\Facades\Route;

Route::get("/health", function () {
    return ["status" => "ok"];
});
```

## Estructura recomendada

- `app/Http/Controllers`: endpoints y capa HTTP.
- `app/Services`: logica de negocio.
- `app/Models`: modelos Eloquent.
- `routes/`: rutas web y API.
- `database/migrations`: cambios de esquema.

## Buenas practicas para DocuNexus

- Validar entrada con `FormRequest`.
- Mantener servicios desacoplados de controladores.
- Usar paginacion en endpoints de listado.
- Centralizar manejo de errores.

## Casos de uso recomendados

- APIs REST para productos con crecimiento rapido.
- Paneles administrativos con autenticacion y roles.
- Backends con colas, jobs y notificaciones.

## Errores comunes

- Colocar logica de negocio compleja en controladores.
- No usar transacciones en operaciones criticas.
- Exponer modelos sin transformar la salida de API.

## Enlaces utiles

- [Documentacion oficial](https://laravel.com/docs)
- [Laravel Starter Kits](https://laravel.com/docs/starter-kits)
