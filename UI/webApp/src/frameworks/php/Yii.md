# Yii

Yii es un framework de PHP de alto rendimiento para construir aplicaciones web robustas con rapidez.

![Logo de Yii](https://cdn.simpleicons.org/yii/40B3D8)

## Puntos clave

- Generacion de codigo con Gii para acelerar desarrollo.
- ORM Active Record para acceso a datos.
- Soporte integrado para RBAC, cache y validaciones.
- Buena opcion para paneles administrativos y sistemas internos.

## Instalacion rapida

```bash
composer create-project --prefer-dist yiisoft/yii2-app-basic my-app
cd my-app
php yii serve
```

## Ejemplo minimo

```php
use yii\web\Controller;

class SiteController extends Controller
{
    public function actionHealth()
    {
        return $this->asJson(["status" => "ok"]);
    }
}
```

## Estructura recomendada

- `controllers/`: controladores y acciones.
- `models/`: modelos y formularios.
- `services/`: logica de negocio.
- `config/`: bootstrap y settings.
- `migrations/`: cambios de base de datos.

## Buenas practicas para DocuNexus

- Evitar logica pesada dentro de controladores.
- Estandarizar respuesta de errores de API.
- Mantener secretos fuera del repositorio.
- Revisar permisos y roles desde el inicio.

## Casos de uso recomendados

- Backends con panel administrativo y formularios complejos.
- Sistemas CRUD con muchas entidades relacionadas.
- Aplicaciones que requieren generacion rapida de modulos.

## Errores comunes

- Usar Gii sin revisar despues el codigo generado.
- No separar validaciones por contexto de uso.
- Mezclar reglas de negocio con controladores.

## Enlaces utiles

- [Documentacion oficial](https://www.yiiframework.com/doc/guide/2.0/en)
- [Yii Extensions](https://www.yiiframework.com/extensions)
