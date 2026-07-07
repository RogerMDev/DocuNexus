# Compose Multiplatform

Compose Multiplatform permite construir interfaces con Kotlin para Android, iOS, Desktop y Web.

![Logo de Compose Multiplatform](https://cdn.simpleicons.org/jetpackcompose/4285F4)

## Puntos clave

- Reutilizacion de UI y logica entre plataformas.
- Basado en Kotlin Multiplatform.
- Buena opcion para equipos que buscan una base compartida.
- Integracion con librerias nativas cuando hace falta.

## Instalacion rapida

```kotlin
plugins {
  kotlin("multiplatform") version "2.1.0"
  id("org.jetbrains.compose") version "1.7.0"
}
```

## Ejemplo minimo

```kotlin
@Composable
fun App() {
  Text("Hola Compose Multiplatform")
}
```

## Estructura recomendada

- `commonMain/`: UI y logica compartida.
- `androidMain/`: adaptaciones Android.
- `iosMain/`: adaptaciones iOS.
- `desktopMain/`: entrada desktop.
- `shared/domain`: casos de uso comunes.

## Buenas practicas para DocuNexus

- Definir claramente que va en comun y que es nativo.
- Evitar dependencias que no soporten multiplataforma.
- Diseñar contratos de datos estables entre capas.
- Automatizar builds por plataforma.

## Casos de uso recomendados

- Productos con Android + Desktop + iOS.
- Equipos Kotlin-first.
- Apps internas multiplataforma.

## Errores comunes

- Forzar 100% codigo compartido cuando no conviene.
- No considerar diferencias UX por plataforma.
- Configuraciones Gradle poco mantenibles.

## Enlaces utiles

- [Sitio oficial](https://www.jetbrains.com/lp/compose-multiplatform/)
- [Guia de Kotlin Multiplatform](https://kotlinlang.org/docs/multiplatform.html)

