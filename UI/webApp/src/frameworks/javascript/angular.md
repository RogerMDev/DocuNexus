# Angular

Angular es un framework de JavaScript/TypeScript para construir aplicaciones web escalables con una arquitectura opinionada.

![Logo de Angular](https://cdn.simpleicons.org/angular/DD0031)

## Puntos clave

- Framework completo con routing, formularios, HTTP y CLI integrados.
- Arquitectura basada en modulos, componentes y servicios.
- Inyeccion de dependencias nativa para mantener codigo desacoplado.
- Muy buen soporte para aplicaciones empresariales grandes.

## Instalacion rapida

```bash
npm install -g @angular/cli
ng new my-app
cd my-app
ng serve
```

## Ejemplo minimo

```ts
import { Component } from "@angular/core";

@Component({
  selector: "app-root",
  template: `<h1>Hola Angular</h1>`,
})
export class AppComponent {}
```

## Estructura recomendada

- `src/app/components/`: componentes reutilizables.
- `src/app/pages/`: vistas por ruta.
- `src/app/services/`: capa de acceso a API.
- `src/app/core/`: servicios singleton, guards e interceptors.
- `src/app/shared/`: utilidades, pipes y componentes comunes.

## Buenas practicas para DocuNexus

- Usar servicios para centralizar llamadas HTTP.
- Definir interfaces/modelos para tipar respuestas de API.
- Separar componentes de presentacion y contenedores.
- Usar `OnPush` en componentes con datos inmutables.
- Proteger rutas con guards cuando aplique autenticacion.

## Errores comunes

- Poner demasiada logica en el componente en vez de servicios.
- No manejar estados de carga/error en peticiones HTTP.
- No tipar correctamente datos de formularios y respuestas.
- Crear modulos gigantes sin separacion por dominio.

## Enlaces utiles

- [Documentacion oficial](https://angular.dev/)
- [Angular CLI](https://angular.dev/tools/cli)
- [Angular Router](https://angular.dev/guide/routing)
