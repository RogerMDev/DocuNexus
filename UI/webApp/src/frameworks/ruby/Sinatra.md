# Sinatra

Sinatra es un microframework de Ruby para crear APIs y aplicaciones web ligeras con muy poco codigo.

![Logo de Sinatra](https://commons.wikimedia.org/wiki/Special:FilePath/Sinatra_logo.png)

## Puntos clave

- DSL minima para definir rutas HTTP.
- Muy flexible para proyectos pequenos y servicios internos.
- Facil de combinar con ORMs y gems del ecosistema Ruby.
- Excelente para APIs simples y prototipos rapidos.

## Instalacion rapida

```bash
gem install sinatra
```

## Ejemplo minimo

```ruby
require "sinatra"

get "/health" do
  content_type :json
  { status: "ok" }.to_json
end
```

## Estructura recomendada

- `app.rb`: punto de entrada.
- `routes/`: agrupacion de rutas por modulo.
- `services/`: logica de negocio.
- `models/`: acceso a datos.
- `config/`: configuracion de entorno.

## Buenas practicas para DocuNexus

- Separar rutas de logica de negocio.
- Validar input de forma explicita.
- Aplicar middlewares para auth y logging.
- Mantener respuestas JSON consistentes.

## Casos de uso recomendados

- Microservicios ligeros con pocas dependencias.
- APIs internas para integraciones simples.
- Prototipos rapidos de endpoints.

## Errores comunes

- Convertir un proyecto grande sin modularizar.
- No estandarizar manejo de errores y status HTTP.
- Mezclar acceso a datos directamente en rutas.

## Enlaces utiles

- [Documentacion oficial](http://sinatrarb.com/documentation.html)
- [Sinatra GitHub](https://github.com/sinatra/sinatra)
