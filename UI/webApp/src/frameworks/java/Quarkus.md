# Quarkus

Quarkus es un framework Java optimizado para contenedores y cloud-native, con arranque rapido y bajo consumo de memoria.

![Logo de Quarkus](https://design.jboss.org/quarkus/logo/final/PNG/quarkus_icon_rgb_1024px_default.png)

## Puntos clave

- Excelente tiempo de arranque para microservicios.
- Integracion con GraalVM para binarios nativos.
- Desarrollo rapido con live reload.
- Modelo reactivo o imperativo segun necesidad.

## Instalacion rapida

```bash
# Proyecto nuevo con Maven
mvn io.quarkus.platform:quarkus-maven-plugin:create \
  -DprojectGroupId=org.example \
  -DprojectArtifactId=my-quarkus-app
cd my-quarkus-app
./mvnw quarkus:dev
```

## Ejemplo minimo

```java
@Path("/health")
public class HealthResource {
  @GET
  @Produces(MediaType.APPLICATION_JSON)
  public Map<String, String> health() {
    return Map.of("status", "ok");
  }
}
```

## Estructura recomendada

- `resource/`: endpoints REST.
- `service/`: casos de uso.
- `repository/`: persistencia.
- `model/`: entidades y modelos de dominio.
- `config/`: configuracion de app y extensiones.

## Buenas practicas para DocuNexus

- Definir perfiles de configuracion por entorno.
- Medir arranque y memoria para ajustar despliegue.
- Usar validaciones en contratos de entrada/salida.
- Mantener servicios pequenos y acoplados por dominio.
- Preparar imagenes para Kubernetes desde el inicio.

## Errores comunes

- Usar extensiones sin revisar impacto en build nativo.
- No separar limites entre capa REST y negocio.
- Ignorar timeouts de cliente en llamadas entre servicios.
- No instrumentar logs/metricas/tracing.

## Enlaces utiles

- [Documentacion oficial](https://quarkus.io/guides/)
- [Getting Started](https://quarkus.io/get-started/)
- [Quarkus Extensions](https://quarkus.io/extensions/)
