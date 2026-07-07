# React

React es una libreria de JavaScript para construir interfaces de usuario declarativas basadas en componentes.

![Logo de React](https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg)

## Puntos clave

- Arquitectura basada en componentes reutilizables.
- Flujo de datos unidireccional y estado predecible.
- Ecosistema amplio para routing, formularios y data fetching.
- Muy buena experiencia para crear interfaces dinamicas.

## Instalacion rapida

```bash
npm install react react-dom
```

En proyectos nuevos con Vite:

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev
```

## Ejemplo minimo

```tsx
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount((prev) => prev + 1)}>
      Clicks: {count}
    </button>
  );
}
```

## Componentes y estado

- Usa `props` para pasar datos entre componentes.
- Usa `useState` para estado local.
- Usa `useEffect` para sincronizar con APIs o eventos externos.

## Renderizado y rendimiento

- Divide la UI en componentes pequenos.
- Evita renders innecesarios con `memo` cuando aplique.
- Usa `key` estable en listas para reconciliacion correcta.
- Carga diferida con `lazy` y `Suspense` para pantallas pesadas.

## Estructura recomendada

- `components/`: componentes reutilizables de UI.
- `pages/`: pantallas por ruta.
- `routes/`: definicion de navegacion.
- `services/`: llamadas a API y capa de datos.
- `hooks/`: logica reutilizable basada en hooks.

## Buenas practicas para DocuNexus

- Separar componentes de presentacion y logica de negocio.
- Centralizar acceso a API en servicios.
- Mantener tipos claros para props y modelos de datos.
- Reutilizar componentes base para consistencia visual.
- Cubrir componentes criticos con pruebas.

## Errores comunes

- Manejar demasiado estado global sin necesidad.
- Duplicar estado derivado que puede calcularse.
- No limpiar efectos al desmontar componentes.
- Usar indices como `key` en listas dinamicas.

## Enlaces utiles

- [Documentacion oficial](https://react.dev/)
- [Referencia de Hooks](https://react.dev/reference/react)
- [Learn React](https://react.dev/learn)
