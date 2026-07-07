# Spring Boot

Spring Boot es un framework de Java para crear aplicaciones backend y microservicios listos para produccion con configuracion minima.

![Logo de Spring Boot](https://cdn.simpleicons.org/springboot/6DB33F)

## Puntos clave

- Auto-configuracion para arrancar rapido sin mucho boilerplate.
- Ecosistema completo con Spring MVC, Spring Data y Spring Security.
- Ideal para APIs REST y arquitecturas de microservicios.
- Integracion sencilla con observabilidad, testing y despliegue cloud.

## Instalacion rapida

```bash
# Crear proyecto desde https://start.spring.io
```

Dependencia principal en Maven:

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

## Ejemplo minimo

```java
@RestController
public class HealthController {
  @GetMapping("/health")
  public Map<String, String> health() {
    return Map.of("status", "ok");
  }
}
```

## Estructura recomendada

- `controller/`: endpoints HTTP.
- `service/`: logica de negocio.
- `repository/`: acceso a datos.
- `model/`: entidades y DTOs.
- `config/`: seguridad, CORS, beans.

## Buenas practicas para DocuNexus

- Separar DTOs de entidades de base de datos.
- Aplicar validacion de entrada con `jakarta.validation`.
- Controlar errores con un handler global.
- Versionar APIs (`/api/v1/...`) para cambios graduales.
- Usar perfiles por entorno (`dev`, `test`, `prod`).

## Errores comunes

- Mezclar logica de negocio dentro de controladores.
- Exponer entidades JPA directamente en respuestas.
- No limitar paginacion en listados grandes.
- Ignorar configuracion de timeouts y reintentos.

## Enlaces utiles

- [Documentacion oficial](https://docs.spring.io/spring-boot/documentation.html)
- [Spring Initializr](https://start.spring.io/)
- [Spring Guides](https://spring.io/guides)
