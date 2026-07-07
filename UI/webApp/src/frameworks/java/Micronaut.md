# Micronaut

Micronaut es un framework moderno para Java orientado a microservicios y serverless con enfoque en rendimiento y tiempo de arranque.

![Logo de Micronaut](https://objectcomputing.com/download_file/5214)

## Puntos clave

- Inyeccion de dependencias y AOP en tiempo de compilacion.
- Bajo consumo de memoria para servicios ligeros.
- Soporte para Java, Kotlin y Groovy.
- Buen encaje para microservicios y funciones serverless.

## Instalacion rapida

```bash
# Crear proyecto con CLI
mn create-app com.example.myapp
cd myapp
./gradlew run
```

## Ejemplo minimo

```java
@Controller("/health")
public class HealthController {
  @Get
  public Map<String, String> health() {
    return Map.of("status", "ok");
  }
}
```

## Estructura recomendada

- `controller/`: rutas y contratos HTTP.
- `service/`: reglas de negocio.
- `repository/`: acceso a datos.
- `domain/`: modelos de dominio.
- `config/`: configuraciones y factories.

## Buenas practicas para DocuNexus

- Priorizar inmutabilidad en DTOs y modelos.
- Mantener separacion clara entre transporte y negocio.
- Centralizar validacion de datos de entrada.
- Definir pruebas de integracion para endpoints criticos.
- Configurar observabilidad desde entorno local.

## Errores comunes

- Sobrecargar controladores con logica de negocio.
- No aprovechar configuracion tipada por entorno.
- No controlar versiones de API en crecimiento.
- Usar consultas pesadas sin paginacion ni indices.

## Enlaces utiles

- [Documentacion oficial](https://docs.micronaut.io/latest/guide/)
- [Micronaut Launch](https://micronaut.io/launch/)
- [Micronaut Data](https://micronaut-projects.github.io/micronaut-data/latest/guide/)

