# Jetpack Compose

Jetpack Compose es el toolkit declarativo de UI para Android usando Kotlin.

![Logo de Jetpack Compose](https://cdn.simpleicons.org/jetpackcompose/4285F4)

## Puntos clave

- UI declarativa basada en funciones composables.
- Estado reactivo y recomposicion eficiente.
- Integracion con arquitectura moderna de Android.
- Excelente experiencia para construir interfaces complejas.

## Instalacion rapida

```kotlin
implementation(platform("androidx.compose:compose-bom:2025.01.00"))
implementation("androidx.compose.ui:ui")
implementation("androidx.compose.material3:material3")
```

## Ejemplo minimo

```kotlin
@Composable
fun HealthTag() {
  Text(text = "status: ok")
}
```

## Estructura recomendada

- `ui/screens`: pantallas.
- `ui/components`: componentes reutilizables.
- `ui/theme`: tema y estilo.
- `viewmodel/`: estado y eventos.
- `domain/`: casos de uso.

## Buenas practicas para DocuNexus

- Mantener composables pequenos y puros.
- Elevar estado al nivel minimo necesario.
- Separar UI state de modelos de dominio.
- Usar previews para validar componentes.

## Casos de uso recomendados

- Apps Android modernas.
- Migracion progresiva desde XML.
- Interfaces con alta iteracion de producto.

## Errores comunes

- Hacer logica pesada dentro de composables.
- No recordar estado correctamente (`remember`).
- Recomposition innecesaria por mal diseño de estado.

## Enlaces utiles

- [Documentacion oficial](https://developer.android.com/jetpack/compose)
- [Compose Playground](https://foso.github.io/Jetpack-Compose-Playground/)
