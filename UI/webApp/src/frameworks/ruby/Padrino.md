# Padrino

Padrino es un framework full-stack de Ruby basado en Sinatra, pensado para aplicaciones web mas grandes.

![Logo de Padrino](https://images.squarespace-cdn.com/content/v1/5a7838e4be42d6cd6a7d7366/1520253917865-POIF6GK211RMBTYFXL9B/ke17ZwdGBToddI8pDm48kK-NtjRiFFfzoSwd2tQzO_8UqsxRUqqbr1mOJYKfIPR7LoDQ9mXPOjoJoqy81S2I8N_N4V1vUb5AoIIIbLZhVYxCRW4BPu10St3TBAUQYVKcUz6e6JLP7i1zOKybPyjBmSvQ7Fd0zDFBvL3qIOEuis2uTsfwykxXIY5jpL0Pi7JC/logo_pad.png?format=500w)

## Puntos clave

- Extiende Sinatra con estructura y herramientas adicionales.
- Incluye generadores, helpers, admin y soporte para ORMs.
- Buen equilibrio entre flexibilidad y convenciones.
- Util para equipos que quieren simplicidad con mas orden.

## Instalacion rapida

```bash
gem install padrino
padrino g project my_app
cd my_app
padrino start
```

## Ejemplo minimo

```ruby
MyApp::App.controllers :base do
  get :health, map: "/health" do
    content_type :json
    { status: "ok" }.to_json
  end
end
```

## Estructura recomendada

- `app/controllers`: rutas y controladores.
- `app/models`: entidades y persistencia.
- `app/helpers`: helpers de presentacion.
- `config/`: configuraciones y arranque.
- `db/`: migraciones y seeders.

## Buenas practicas para DocuNexus

- Definir una capa de servicios para negocio.
- Estandarizar errores y codigos HTTP.
- Separar configuracion por entorno.
- Revisar seguridad de sesiones y autenticacion.

## Casos de uso recomendados

- Aplicaciones Ruby que necesitan mas estructura que Sinatra.
- Backends medianos con modulos y convenciones claras.
- Proyectos que quieren rapidez sin ir a un stack mas pesado.

## Errores comunes

- Tratarlo como Sinatra puro sin capas claras.
- No centralizar autenticacion y autorizacion.
- Crecer el proyecto sin convenciones internas.

## Enlaces utiles

- [Documentacion oficial](https://padrinorb.com/)
- [Padrino GitHub](https://github.com/padrino/padrino-framework)
