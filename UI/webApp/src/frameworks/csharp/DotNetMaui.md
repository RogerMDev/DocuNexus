# .NET MAUI

.NET MAUI es el framework de C# para crear aplicaciones nativas multiplataforma con una sola base de codigo.

![Logo de .NET MAUI](https://cdn.simpleicons.org/dotnet/512BD4)

## Puntos clave

- Desarrollo multiplataforma para Android, iOS, macOS y Windows.
- UI compartida con acceso a APIs nativas cuando es necesario.
- Integracion con ecosistema .NET y herramientas de Visual Studio.
- Buen enfoque para apps empresariales con equipos .NET.

## Instalacion rapida

```bash
dotnet new maui -n MyMauiApp
cd MyMauiApp
dotnet build
```

## Ejemplo minimo

```csharp
public partial class MainPage : ContentPage
{
    int count = 0;

    public MainPage()
    {
        InitializeComponent();
    }

    private void OnCounterClicked(object sender, EventArgs e)
    {
        count++;
        CounterBtn.Text = $"Clicks: {count}";
    }
}
```

## Estructura recomendada

- `Views/`: pantallas y controles visuales.
- `ViewModels/`: estado y logica de presentacion.
- `Services/`: acceso a API y recursos.
- `Models/`: entidades y DTOs.
- `Platforms/`: configuracion especifica por plataforma.

## Buenas practicas para DocuNexus

- Aplicar patron MVVM para separar UI y logica.
- Centralizar servicios de red y almacenamiento.
- Aislar integraciones nativas tras interfaces.
- Definir estilos y componentes reutilizables.
- Medir rendimiento en dispositivos reales.

## Errores comunes

- Mezclar logica de negocio en code-behind de vistas.
- No probar diferencias entre plataformas.
- Ignorar gestion de permisos del dispositivo.
- No optimizar recursos visuales pesados.

## Enlaces utiles

- [Documentacion oficial](https://learn.microsoft.com/dotnet/maui/)
- [MAUI Fundamentals](https://learn.microsoft.com/dotnet/maui/fundamentals/)
- [MVVM en .NET MAUI](https://learn.microsoft.com/dotnet/maui/xaml/fundamentals/mvvm)

