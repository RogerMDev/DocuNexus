# UIKit

UIKit es el framework UI tradicional de Apple para construir interfaces iOS con control completo de vistas y navegacion.

![Logo de UIKit](https://developer.apple.com/assets/elements/icons/uikit/uikit-96x96_2x.png)

## Puntos clave

- Modelo basado en `UIViewController` y `UIView`.
- Excelente control para interfaces complejas.
- Gran compatibilidad con apps legacy y enterprise.
- Amplio ecosistema de componentes y patrones.

## Instalacion rapida

```bash
# Incluido en el SDK de Apple (Xcode)
```

## Ejemplo minimo

```swift
import UIKit

final class HealthViewController: UIViewController {
    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .systemBackground
    }
}
```

## Estructura recomendada

- `Controllers/`: controladores de vista.
- `Views/`: vistas reutilizables.
- `Coordinators/`: navegacion y flujo.
- `Services/`: red y persistencia.
- `Models/`: dominio y DTOs.

## Buenas practicas para DocuNexus

- Evitar controladores gigantes.
- Usar coordinators para navegacion compleja.
- Separar capa de networking del UI.
- Estandarizar componentes comunes.

## Casos de uso recomendados

- Apps iOS existentes con UIKit.
- Interfaces con requerimientos finos de control.
- Proyectos que mezclan UIKit + SwiftUI.

## Errores comunes

- Acoplar vistas y networking.
- No gestionar memoria/ciclos de retencion.
- Repetir logica de UI sin componentes.

## Enlaces utiles

- [Documentacion oficial](https://developer.apple.com/documentation/uikit)
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
