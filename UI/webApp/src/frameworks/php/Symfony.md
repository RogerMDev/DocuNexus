# Symfony

Symfony es un framework de PHP modular y mantenible para aplicaciones web complejas y servicios backend.

![Logo de Symfony](https://cdn.simpleicons.org/symfony/000000)

## Puntos clave

- Arquitectura basada en componentes reutilizables.
- Soporte solido para patrones enterprise.
- Herramientas CLI y profiler para desarrollo.
- Integracion con Doctrine, Messenger y Security.

## Instalacion rapida

```bash
composer create-project symfony/skeleton my-app
cd my-app
symfony server:start
```

## Ejemplo minimo

```php
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route("/health", methods: ["GET"])]
public function health(): JsonResponse
{
    return new JsonResponse(["status" => "ok"]);
}
```

## Estructura recomendada

- `src/Controller`: controladores HTTP.
- `src/Service`: logica de negocio.
- `src/Entity`: entidades del dominio.
- `src/Repository`: acceso a datos.
- `config/`: configuraciones por entorno.

## Buenas practicas para DocuNexus

- Definir DTOs para entrada y salida de API.
- Aplicar validacion con `Validator` component.
- Separar capa de aplicacion y dominio.
- Versionar endpoints para cambios de contrato.

## Casos de uso recomendados

- Aplicaciones empresariales con reglas complejas.
- APIs robustas con necesidades de escalabilidad.
- Sistemas modulares donde se reutilizan componentes.

## Errores comunes

- Acoplar demasiado controladores con infraestructura.
- No definir contratos claros de entrada/salida.
- Subestimar configuraciones de cache y entorno.

## Enlaces utiles

- [Documentacion oficial](https://symfony.com/doc/current/index.html)
- [Symfony Components](https://symfony.com/components)
