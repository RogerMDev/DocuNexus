# Spring Boot con Kotlin

Spring Boot con Kotlin combina el ecosistema de Spring con null-safety y sintaxis expresiva de Kotlin.

![Logo de Spring Boot](https://cdn.simpleicons.org/springboot/6DB33F?kotlin=true)

## Puntos clave

- Todo el ecosistema Spring disponible desde Kotlin.
- Buen soporte para APIs enterprise y microservicios.
- Integracion con Spring Data, Security y Actuator.
- Mejor legibilidad y seguridad de tipos frente a Java.

## Instalacion rapida

```kotlin
plugins {
  kotlin("jvm") version "2.1.0"
  id("org.springframework.boot") version "3.4.0"
}
```

## Ejemplo minimo

```kotlin
@RestController
class HealthController {
  @GetMapping("/health")
  fun health() = mapOf("status" to "ok")
}
```

## Estructura recomendada

- `controller/`: endpoints.
- `service/`: casos de uso.
- `repository/`: acceso a datos.
- `model/`: entidades/DTOs.
- `config/`: seguridad y beans.

## Buenas practicas para DocuNexus

- Aprovechar null-safety en DTOs y dominio.
- Separar entidades JPA de respuestas API.
- Gestionar errores con handler global.
- Mantener perfiles por entorno.

## Casos de uso recomendados

- Backends empresariales en JVM.
- APIs con integraciones complejas.
- Servicios con requisitos de seguridad altos.

## Errores comunes

- Usar campos mutables sin necesidad.
- Exponer entidades JPA directamente.
- Ignorar configuraciones de resiliencia.

## Enlaces utiles

- [Spring Boot](https://spring.io/projects/spring-boot)
- [Spring + Kotlin](https://docs.spring.io/spring-framework/reference/languages/kotlin.html)
