# SwiftUI

SwiftUI es el framework declarativo de Apple para crear interfaces modernas en iOS, macOS, watchOS y tvOS.

![Logo de SwiftUI](https://developer.apple.com/assets/elements/icons/swiftui/swiftui-96x96_2x.png)

## Puntos clave

- UI declarativa basada en estado.
- Integracion nativa con Swift y Xcode Previews.
- Facil composicion de componentes reutilizables.
- Soporte fuerte para accesibilidad y animaciones.

## Instalacion rapida

```bash
# Incluido en el SDK de Apple (Xcode)
```

## Ejemplo minimo

```swift
import SwiftUI

struct HealthView: View {
    var body: some View {
        Text("status: ok")
    }
}
```

## Estructura recomendada

- `Views/`: vistas y componentes.
- `ViewModels/`: estado y logica de presentacion.
- `Models/`: modelos de dominio.
- `Services/`: acceso a API/local storage.
- `Theme/`: estilos y tokens de UI.

## Buenas practicas para DocuNexus

- Mantener vistas pequenas y composables.
- Usar `ObservableObject`/`@StateObject` con criterio.
- Separar estado de UI y reglas de negocio.
- Medir rendimiento en listas y pantallas complejas.

## Casos de uso recomendados

- Apps iOS modernas con iteracion rapida.
- UIs con muchas transiciones de estado.
- Proyectos nuevos en ecosistema Apple.

## Errores comunes

- Poner logica de negocio en la vista.
- Abusar de estado global.
- Ignorar ciclos de vida y recomposicion.

## Enlaces utiles

- [Documentacion oficial](https://developer.apple.com/xcode/swiftui/)
- [SwiftUI Tutorials](https://developer.apple.com/tutorials/swiftui)
