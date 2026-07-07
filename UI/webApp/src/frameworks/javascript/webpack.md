# Webpack

Webpack es una herramienta de bundling que empaqueta modulos JavaScript y assets para construir aplicaciones web optimizadas.

![Logo de Webpack](https://raw.githubusercontent.com/webpack/media/master/logo/icon-square-big.svg)

## Puntos clave

- Construye un grafo de dependencias desde un punto de entrada.
- Transforma codigo y assets mediante `loaders`.
- Extiende el proceso de build con `plugins`.
- Permite optimizaciones avanzadas para produccion.

## Instalacion rapida

```bash
npm install --save-dev webpack webpack-cli
```

Si quieres servidor de desarrollo:

```bash
npm install --save-dev webpack-dev-server
```

## Ejemplo minimo

```js
// webpack.config.js
const path = require("path");

module.exports = {
  mode: "development",
  entry: "./src/index.js",
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
};
```

Script tipico:

```json
{
  "scripts": {
    "build": "webpack",
    "dev": "webpack serve --open"
  }
}
```

## Loaders y plugins

- `babel-loader` para transpilar JS/TS moderno.
- `css-loader` + `style-loader` para estilos.
- `asset modules` para imagenes y fuentes.
- `HtmlWebpackPlugin` para generar HTML final.

## Estrategia de optimizacion

- Activar `mode: "production"` en release.
- Separar vendor code con `splitChunks`.
- Usar hashing de archivos para cache largo.
- Minimizar codigo con Terser y CSS minifiers.

## Estructura recomendada

- `webpack.common.js`: configuracion compartida.
- `webpack.dev.js`: ajustes de desarrollo.
- `webpack.prod.js`: ajustes de produccion.
- `src/`: codigo fuente.
- `dist/`: salida compilada.

## Buenas practicas para DocuNexus

- Mantener configuracion modular y facil de leer.
- Aislar reglas de loaders por tipo de archivo.
- Medir tamano de bundle en cada release importante.
- Evitar plugins innecesarios que ralenticen build.
- Versionar cambios de build en PRs con contexto tecnico.

## Errores comunes

- Configuracion monolitica dificil de mantener.
- No diferenciar builds de desarrollo y produccion.
- Duplicar dependencias en bundle final.
- No limpiar salida y servir artefactos obsoletos.

## Enlaces utiles

- [Documentacion oficial](https://webpack.js.org/concepts/)
- [Configuration](https://webpack.js.org/configuration/)
- [Loaders](https://webpack.js.org/loaders/)
