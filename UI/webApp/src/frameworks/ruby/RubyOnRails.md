# Ruby on Rails

Ruby on Rails es el framework principal de Ruby para crear aplicaciones web completas con alta productividad.

![Logo de Ruby on Rails](https://cdn.simpleicons.org/rubyonrails/D30001)

## Puntos clave

- Convencion sobre configuracion para avanzar rapido.
- ORM Active Record con migraciones y asociaciones.
- Buen soporte para testing y estructura MVC.
- Ecosistema maduro para autentificacion, jobs y APIs.

## Instalacion rapida

```bash
gem install rails
rails new my_app
cd my_app
bin/rails server
```

## Ejemplo minimo

```ruby
# config/routes.rb
Rails.application.routes.draw do
  get "/health", to: proc { [200, {}, ['{"status":"ok"}']] }
end
```

## Estructura recomendada

- `app/controllers`: endpoints y flujo HTTP.
- `app/models`: entidades del dominio.
- `app/services`: logica de negocio.
- `config/routes.rb`: enrutado.
- `db/migrate`: migraciones.

## Buenas practicas para DocuNexus

- Usar servicios para casos de uso complejos.
- Estandarizar serializacion de respuestas API.
- Controlar N+1 queries con includes/preload.
- Mantener configuraciones separadas por entorno.

## Casos de uso recomendados

- Productos web con iteraciones rapidas de negocio.
- Backends con autenticacion, panel y CRUD completo.
- APIs donde importa mucho la productividad del equipo.

## Errores comunes

- Dejar demasiada logica en modelos sin separar servicios.
- No controlar consultas N+1 en endpoints de listado.
- Exponer datos sensibles por defecto en serializadores.

## Enlaces utiles

- [Documentacion oficial](https://guides.rubyonrails.org/)
- [Ruby on Rails API](https://api.rubyonrails.org/)
