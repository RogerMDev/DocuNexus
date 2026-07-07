# CodeIgniter

CodeIgniter es un framework de PHP ligero para crear aplicaciones web y APIs con una estructura simple.

![Logo de CodeIgniter](https://cdn.simpleicons.org/codeigniter/EF4223)

## Puntos clave

- Curva de aprendizaje corta.
- Buen rendimiento con baja sobrecarga.
- Enrutado y MVC faciles de adoptar.
- Adecuado para proyectos pequenos y medianos.

## Instalacion rapida

```bash
composer create-project codeigniter4/appstarter my-app
cd my-app
php spark serve
```

## Ejemplo minimo

```php
// app/Config/Routes.php
$routes->get("health", "Health::index");
```

```php
// app/Controllers/Health.php
namespace App\Controllers;

class Health extends BaseController
{
    public function index()
    {
        return $this->response->setJSON(["status" => "ok"]);
    }
}
```

## Estructura recomendada

- `app/Controllers`: endpoints HTTP.
- `app/Models`: modelos de datos.
- `app/Services`: logica reutilizable.
- `app/Config/Routes.php`: rutas.
- `app/Database/Migrations`: migraciones.

## Buenas practicas para DocuNexus

- Validar payloads antes de acceder a servicios.
- Mantener respuestas consistentes en JSON.
- Centralizar config por entorno.
- Usar tests basicos para endpoints criticos.

## Casos de uso recomendados

- APIs pequenas o medianas con tiempos de entrega cortos.
- Proyectos con equipos que empiezan en PHP.
- Migraciones graduales desde proyectos legacy.

## Errores comunes

- No estructurar el proyecto por dominios funcionales.
- Repetir validaciones en varios controladores.
- Ignorar limites de paginacion en listados.

## Enlaces utiles

- [Documentacion oficial](https://codeigniter.com/user_guide/)
- [CodeIgniter 4 GitHub](https://github.com/codeigniter4/CodeIgniter4)
