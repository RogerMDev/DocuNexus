# Hanami

Hanami es un framework moderno de Ruby con componentes desacoplados y enfoque en arquitectura limpia.

![Logo de Hanami](https://hanamirb.org/files/logo.png)

## Puntos clave

- Diseñado para mantener limites claros entre capas.
- Buen rendimiento y bajo acoplamiento.
- CLI para generar recursos y estructura base.
- Adecuado para aplicaciones mantenibles a largo plazo.

## Instalacion rapida

```bash
gem install hanami
hanami new my_app
cd my_app
hanami server
```

## Ejemplo minimo

```ruby
module MyApp
  module Actions
    module Health
      class Show < MyApp::Action
        def handle(_req, res)
          res.body = { status: "ok" }.to_json
        end
      end
    end
  end
end
```

## Estructura recomendada

- `app/actions`: acciones HTTP.
- `app/views`: presentacion y serializacion.
- `lib/`: servicios y dominio.
- `config/routes.rb`: rutas.
- `config/`: configuraciones.

## Buenas practicas para DocuNexus

- Mantener casos de uso en servicios reutilizables.
- Definir contratos claros entre capas.
- Cubrir rutas criticas con tests de integracion.
- Evitar dependencia directa entre modulos no relacionados.

## Casos de uso recomendados

- Aplicaciones que priorizan arquitectura limpia.
- Equipos que quieren desacoplar dominio e infraestructura.
- Sistemas mantenibles con crecimiento a medio/largo plazo.

## Errores comunes

- Sobreingenieria en proyectos pequenos.
- No documentar contratos entre modulos.
- Saltar pruebas en acciones criticas de negocio.

## Enlaces utiles

- [Documentacion oficial](https://guides.hanamirb.org/)
- [Hanami GitHub](https://github.com/hanami/hanami)
