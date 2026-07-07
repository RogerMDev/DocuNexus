# Blazor

Blazor es el framework de .NET para crear interfaces web interactivas con C# en lugar de JavaScript.

![Logo de Blazor](https://upload.wikimedia.org/wikipedia/commons/d/d0/Blazor.png)

## Puntos clave

- UI basada en componentes reutilizables.
- Soporte para modo Server y WebAssembly.
- Integracion natural con ecosistema .NET.
- Comparticion de modelos y validaciones entre frontend y backend.

## Instalacion rapida

```bash
dotnet new blazor -n MyBlazorApp
cd MyBlazorApp
dotnet run
```

## Ejemplo minimo

```razor
<h3>Contador</h3>
<button @onclick="Incrementar">Clicks: @count</button>

@code {
    private int count = 0;
    void Incrementar() => count++;
}
```

## Estructura recomendada

- `Pages/`: vistas principales por ruta.
- `Components/`: componentes reutilizables.
- `Services/`: consumo de APIs y estado.
- `Models/`: tipos compartidos.
- `wwwroot/`: recursos estaticos.

## Buenas practicas para DocuNexus

- Dividir componentes grandes en piezas pequenas.
- Usar servicios para aislar llamadas HTTP.
- Gestionar estado de carga y error de forma explicita.
- Reutilizar DTOs compartidos cuando sea viable.
- Aplicar prerendering o estrategias de carga cuando aplique.

## Errores comunes

- Poner toda la logica en componentes de pagina.
- No controlar renders innecesarios.
- Ignorar limites de tamaño en apps WASM.
- No desacoplar UI de la capa de datos.

## Enlaces utiles

- [Documentacion oficial](https://learn.microsoft.com/aspnet/core/blazor/)
- [Blazor Components](https://learn.microsoft.com/aspnet/core/blazor/components/)
- [Blazor WebAssembly](https://learn.microsoft.com/aspnet/core/blazor/webassembly/)
