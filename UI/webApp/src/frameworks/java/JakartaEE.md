# Jakarta EE

Jakarta EE es la plataforma estandar de Java para aplicaciones empresariales, con especificaciones robustas para web, persistencia y seguridad.

![Logo de Jakarta EE](https://commons.wikimedia.org/wiki/Special:FilePath/Jakarta_ee_logo_schooner_color_stacked_default.svg)

## Puntos clave

- Conjunto de especificaciones estandar para aplicaciones enterprise.
- APIs conocidas como JAX-RS, CDI, JPA, Bean Validation y mas.
- Portabilidad entre distintos servidores de aplicaciones.
- Base solida para sistemas grandes y de larga vida.

## Instalacion rapida

```bash
# Normalmente se usa con servidores como Payara, WildFly u Open Liberty
```

Dependencia de ejemplo (API Jakarta):

```xml
<dependency>
  <groupId>jakarta.platform</groupId>
  <artifactId>jakarta.jakartaee-api</artifactId>
  <version>10.0.0</version>
  <scope>provided</scope>
</dependency>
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

- `api/`: contratos y recursos REST.
- `service/`: logica de negocio.
- `persistence/`: repositorios y entidades JPA.
- `security/`: autenticacion/autorizacion.
- `config/`: configuracion por entorno.

## Buenas practicas para DocuNexus

- Definir limites claros por modulos de dominio.
- Usar DTOs para evitar acoplar respuestas a entidades.
- Gestionar transacciones en capa de servicio.
- Estandarizar manejo de errores y validaciones.
- Preparar despliegues reproducibles por entorno.

## Errores comunes

- Mezclar logica de presentacion con persistencia.
- No controlar alcance de transacciones.
- Exponer detalles internos de la infraestructura.
- Ignorar politicas de seguridad y auditoria.

## Enlaces utiles

- [Documentacion oficial](https://jakarta.ee/learn/docs/jakartaee-tutorial/current/)
- [Jakarta Specifications](https://jakarta.ee/specifications/)
- [Eclipse Foundation Jakarta EE](https://jakarta.ee/)

