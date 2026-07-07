# Next.js

Next.js es un framework sobre React para construir aplicaciones web de produccion con renderizado hibrido y tooling integrado.

![Logo de Next.js](https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_dark_background.png)

## Puntos clave

- Soporta SSR, SSG e ISR en el mismo proyecto.
- Sistema de rutas basado en archivos.
- Optimizacion automatica de imagenes y fuentes.
- Buen soporte para fullstack con API Routes y Server Actions.

## Instalacion rapida

```bash
npx create-next-app@latest
```

Con TypeScript:

```bash
npx create-next-app@latest my-app --typescript
cd my-app
npm run dev
```

## Ejemplo minimo

```tsx
export default function HomePage() {
  return (
    <main>
      <h1>Hola Next.js</h1>
      <p>Tu app esta lista.</p>
    </main>
  );
}
```

## Routing y layouts

- Define rutas en el directorio `app/`.
- Usa `layout.tsx` para estructura compartida.
- Usa `page.tsx` para cada ruta.
- Usa `loading.tsx` y `error.tsx` para estados de carga y fallo.

## Data fetching

- Fetch en Server Components para reducir JS en cliente.
- Cache configurable con `fetch` y revalidacion.
- Usa `use client` solo donde realmente necesites interaccion.

## Rendimiento y despliegue

- Aprovecha renderizado en servidor para mejor SEO.
- Usa `next/image` para optimizar imagenes automaticamente.
- Revisa el bundle con `next build` para detectar modulos pesados.
- Despliegue natural en Vercel o cualquier entorno Node.

## Buenas practicas para DocuNexus

- Definir paginas publicas y privadas con estrategia clara de auth.
- Mantener componentes de cliente al minimo necesario.
- Centralizar capa de datos y validacion de entradas.
- Usar layouts por seccion para evitar duplicacion de UI.
- Monitorizar tiempos de render y errores en produccion.

## Errores comunes

- Marcar demasiados componentes con `use client`.
- Mezclar logica de negocio compleja dentro de componentes UI.
- Ignorar estrategias de cache y revalidacion.
- No separar bien rutas publicas y rutas protegidas.

## Enlaces utiles

- [Documentacion oficial](https://nextjs.org/docs)
- [App Router](https://nextjs.org/docs/app)
- [Data Fetching](https://nextjs.org/docs/app/building-your-application/data-fetching)
