import fastApiMarkdown from "../frameworks/python/FastApi.md?raw";
import pandasMarkdown from "../frameworks/python/Pandas.md?raw";
import djangoMarkdown from "../frameworks/python/Django.md?raw";
import flaskMarkdown from "../frameworks/python/Flask.md?raw";
import reactMarkdown from "../frameworks/javascript/react.md?raw";
import nextjsMarkdown from "../frameworks/javascript/nextjs.md?raw";
import webpackMarkdown from "../frameworks/javascript/webpack.md?raw";
import angularMarkdown from "../frameworks/javascript/angular.md?raw";
import springBootMarkdown from "../frameworks/java/SpringBoot.md?raw";
import quarkusMarkdown from "../frameworks/java/Quarkus.md?raw";
import micronautMarkdown from "../frameworks/java/Micronaut.md?raw";
import jakartaEEMarkdown from "../frameworks/java/JakartaEE.md?raw";
import aspNetCoreMarkdown from "../frameworks/csharp/AspNetCore.md?raw";
import blazorMarkdown from "../frameworks/csharp/Blazor.md?raw";
import dotNetMauiMarkdown from "../frameworks/csharp/DotNetMaui.md?raw";
import entityFrameworkCoreMarkdown from "../frameworks/csharp/EntityFrameworkCore.md?raw";
import laravelMarkdown from "../frameworks/php/Laravel.md?raw";
import symfonyMarkdown from "../frameworks/php/Symfony.md?raw";
import codeIgniterMarkdown from "../frameworks/php/CodeIgniter.md?raw";
import yiiMarkdown from "../frameworks/php/Yii.md?raw";
import rubyOnRailsMarkdown from "../frameworks/ruby/RubyOnRails.md?raw";
import sinatraMarkdown from "../frameworks/ruby/Sinatra.md?raw";
import hanamiMarkdown from "../frameworks/ruby/Hanami.md?raw";
import padrinoMarkdown from "../frameworks/ruby/Padrino.md?raw";
import ginMarkdown from "../frameworks/go/Gin.md?raw";
import fiberMarkdown from "../frameworks/go/Fiber.md?raw";
import echoMarkdown from "../frameworks/go/Echo.md?raw";
import buffaloMarkdown from "../frameworks/go/Buffalo.md?raw";
import ktorMarkdown from "../frameworks/kotlin/Ktor.md?raw";
import springBootKotlinMarkdown from "../frameworks/kotlin/SpringBoot.md?raw";
import jetpackComposeMarkdown from "../frameworks/kotlin/JetpackCompose.md?raw";
import composeMultiplatformMarkdown from "../frameworks/kotlin/ComposeMultiplatform.md?raw";
import swiftUIMarkdown from "../frameworks/swift/SwiftUI.md?raw";
import uiKitMarkdown from "../frameworks/swift/UIKit.md?raw";
import vaporMarkdown from "../frameworks/swift/Vapor.md?raw";

export type FrameworkCatalogItem = {
  id: string;
  nombre: string;
  lenguaje:
    | "python"
    | "javascript"
    | "java"
    | "c#"
    | "php"
    | "ruby"
    | "go"
    | "kotlin"
    | "swift";
  tipo: "framework" | "library" | "tool";
  descripcion: string;
  tags: string[];
  markdown: string;
  markdownPath: string;
  officialUrl: string;
  docAliases?: string[];
};

export const FRAMEWORK_CATALOG: FrameworkCatalogItem[] = [
  {
    id: "fastapi-1",
    nombre: "FastAPI",
    lenguaje: "python",
    tipo: "framework",
    descripcion:
      "Framework moderno de Python para construir APIs con tipado, validacion automatica y alto rendimiento.",
    tags: ["Python", "Backend", "REST", "Async"],
    markdown: fastApiMarkdown,
    markdownPath: "frameworks/python/FastApi.md",
    officialUrl: "https://fastapi.tiangolo.com/",
    docAliases: ["fastapi"],
  },
  {
    id: "pandas-1",
    nombre: "Pandas",
    lenguaje: "python",
    tipo: "library",
    descripcion:
      "Libreria de analisis y transformacion de datos con DataFrame y operaciones vectorizadas.",
    tags: ["Python", "Data", "ETL", "Analytics"],
    markdown: pandasMarkdown,
    markdownPath: "frameworks/python/Pandas.md",
    officialUrl: "https://pandas.pydata.org/docs/",
    docAliases: ["pandas"],
  },
  {
    id: "django-1",
    nombre: "Django",
    lenguaje: "python",
    tipo: "framework",
    descripcion:
      "Framework de alto nivel para aplicaciones web seguras, mantenibles y con desarrollo rapido.",
    tags: ["Python", "Backend", "ORM", "Web"],
    markdown: djangoMarkdown,
    markdownPath: "frameworks/python/Django.md",
    officialUrl: "https://docs.djangoproject.com/",
    docAliases: ["django"],
  },
  {
    id: "flask-1",
    nombre: "Flask",
    lenguaje: "python",
    tipo: "framework",
    descripcion:
      "Microframework flexible para construir APIs y aplicaciones web ligeras en Python.",
    tags: ["Python", "Backend", "API", "Microframework"],
    markdown: flaskMarkdown,
    markdownPath: "frameworks/python/Flask.md",
    officialUrl: "https://flask.palletsprojects.com/",
    docAliases: ["flask"],
  },
  {
    id: "react-1",
    nombre: "React",
    lenguaje: "javascript",
    tipo: "library",
    descripcion:
      "Libreria para construir interfaces de usuario declarativas basadas en componentes reutilizables.",
    tags: ["JavaScript", "Frontend", "UI", "SPA"],
    markdown: reactMarkdown,
    markdownPath: "frameworks/javascript/react.md",
    officialUrl: "https://react.dev/",
    docAliases: ["react"],
  },
  {
    id: "nextjs-1",
    nombre: "Next.js",
    lenguaje: "javascript",
    tipo: "framework",
    descripcion:
      "Framework de React para aplicaciones en produccion con renderizado hibrido y tooling integrado.",
    tags: ["JavaScript", "React", "SSR", "Fullstack"],
    markdown: nextjsMarkdown,
    markdownPath: "frameworks/javascript/nextjs.md",
    officialUrl: "https://nextjs.org/docs",
    docAliases: ["nextjs", "next.js"],
  },
  {
    id: "webpack-1",
    nombre: "Webpack",
    lenguaje: "javascript",
    tipo: "tool",
    descripcion:
      "Empaquetador modular para aplicaciones JavaScript con soporte de loaders, plugins y optimizacion.",
    tags: ["JavaScript", "Bundler", "Build", "Tooling"],
    markdown: webpackMarkdown,
    markdownPath: "frameworks/javascript/webpack.md",
    officialUrl: "https://webpack.js.org/concepts/",
    docAliases: ["webpack", "wepback"],
  },
  {
    id: "angular-1",
    nombre: "Angular",
    lenguaje: "javascript",
    tipo: "framework",
    descripcion:
      "Framework completo para crear aplicaciones web escalables con TypeScript y arquitectura modular.",
    tags: ["JavaScript", "TypeScript", "Frontend", "SPA"],
    markdown: angularMarkdown,
    markdownPath: "frameworks/javascript/angular.md",
    officialUrl: "https://angular.dev/",
    docAliases: ["angular"],
  },
  {
    id: "springboot-1",
    nombre: "Spring Boot",
    lenguaje: "java",
    tipo: "framework",
    descripcion:
      "Framework de Java para APIs y microservicios con auto-configuracion y ecosistema enterprise.",
    tags: ["Java", "Backend", "Microservices", "API"],
    markdown: springBootMarkdown,
    markdownPath: "frameworks/java/SpringBoot.md",
    officialUrl: "https://spring.io/projects/spring-boot",
    docAliases: ["springboot", "spring-boot", "spring boot"],
  },
  {
    id: "quarkus-1",
    nombre: "Quarkus",
    lenguaje: "java",
    tipo: "framework",
    descripcion:
      "Framework Java cloud-native optimizado para contenedores, inicio rapido y bajo consumo.",
    tags: ["Java", "Cloud Native", "Microservices", "GraalVM"],
    markdown: quarkusMarkdown,
    markdownPath: "frameworks/java/Quarkus.md",
    officialUrl: "https://quarkus.io/guides/",
    docAliases: ["quarkus"],
  },
  {
    id: "micronaut-1",
    nombre: "Micronaut",
    lenguaje: "java",
    tipo: "framework",
    descripcion:
      "Framework ligero para microservicios y serverless con DI en compilacion y gran rendimiento.",
    tags: ["Java", "Microservices", "Serverless", "Performance"],
    markdown: micronautMarkdown,
    markdownPath: "frameworks/java/Micronaut.md",
    officialUrl: "https://micronaut.io/",
    docAliases: ["micronaut"],
  },
  {
    id: "jakartaee-1",
    nombre: "Jakarta EE",
    lenguaje: "java",
    tipo: "framework",
    descripcion:
      "Plataforma estandar de Java para aplicaciones empresariales con APIs robustas y portables.",
    tags: ["Java", "Enterprise", "JAX-RS", "JPA"],
    markdown: jakartaEEMarkdown,
    markdownPath: "frameworks/java/JakartaEE.md",
    officialUrl: "https://jakarta.ee/",
    docAliases: ["jakartaee", "jakarta-ee", "jakarta ee"],
  },
  {
    id: "aspnetcore-1",
    nombre: "ASP.NET Core",
    lenguaje: "c#",
    tipo: "framework",
    descripcion:
      "Framework principal de C# para APIs y aplicaciones web modernas, seguras y escalables.",
    tags: ["C#", ".NET", "Backend", "API"],
    markdown: aspNetCoreMarkdown,
    markdownPath: "frameworks/csharp/AspNetCore.md",
    officialUrl: "https://learn.microsoft.com/aspnet/core/",
    docAliases: ["aspnetcore", "asp.net core", "asp-net-core"],
  },
  {
    id: "blazor-1",
    nombre: "Blazor",
    lenguaje: "c#",
    tipo: "framework",
    descripcion:
      "Framework de UI web con C# y componentes reutilizables en modelo server o WebAssembly.",
    tags: ["C#", ".NET", "Frontend", "WebAssembly"],
    markdown: blazorMarkdown,
    markdownPath: "frameworks/csharp/Blazor.md",
    officialUrl: "https://learn.microsoft.com/aspnet/core/blazor/",
    docAliases: ["blazor"],
  },
  {
    id: "dotnetmaui-1",
    nombre: ".NET MAUI",
    lenguaje: "c#",
    tipo: "framework",
    descripcion:
      "Framework de C# para apps nativas multiplataforma con una base de codigo compartida.",
    tags: ["C#", ".NET", "Mobile", "Desktop"],
    markdown: dotNetMauiMarkdown,
    markdownPath: "frameworks/csharp/DotNetMaui.md",
    officialUrl: "https://learn.microsoft.com/dotnet/maui/",
    docAliases: ["dotnetmaui", ".net maui", "dotnet-maui"],
  },
  {
    id: "efcore-1",
    nombre: "Entity Framework Core",
    lenguaje: "c#",
    tipo: "library",
    descripcion:
      "ORM de .NET para mapear entidades a bases relacionales con consultas LINQ y migraciones.",
    tags: ["C#", ".NET", "ORM", "Database"],
    markdown: entityFrameworkCoreMarkdown,
    markdownPath: "frameworks/csharp/EntityFrameworkCore.md",
    officialUrl: "https://learn.microsoft.com/ef/core/",
    docAliases: ["entityframeworkcore", "efcore", "entity framework core"],
  },
  {
    id: "laravel-1",
    nombre: "Laravel",
    lenguaje: "php",
    tipo: "framework",
    descripcion:
      "Framework MVC de PHP para aplicaciones web modernas con routing, ORM y ecosistema completo.",
    tags: ["PHP", "Backend", "MVC", "Eloquent"],
    markdown: laravelMarkdown,
    markdownPath: "frameworks/php/Laravel.md",
    officialUrl: "https://laravel.com/docs",
    docAliases: ["laravel"],
  },
  {
    id: "symfony-1",
    nombre: "Symfony",
    lenguaje: "php",
    tipo: "framework",
    descripcion:
      "Framework modular de PHP orientado a aplicaciones robustas, mantenibles y enterprise.",
    tags: ["PHP", "Backend", "Components", "Enterprise"],
    markdown: symfonyMarkdown,
    markdownPath: "frameworks/php/Symfony.md",
    officialUrl: "https://symfony.com/doc/current/index.html",
    docAliases: ["symfony"],
  },
  {
    id: "codeigniter-1",
    nombre: "CodeIgniter",
    lenguaje: "php",
    tipo: "framework",
    descripcion:
      "Framework ligero de PHP con curva de aprendizaje simple y buen rendimiento para APIs y web.",
    tags: ["PHP", "Backend", "MVC", "Lightweight"],
    markdown: codeIgniterMarkdown,
    markdownPath: "frameworks/php/CodeIgniter.md",
    officialUrl: "https://codeigniter.com/user_guide/",
    docAliases: ["codeigniter", "code-igniter", "code igniter"],
  },
  {
    id: "yii-1",
    nombre: "Yii",
    lenguaje: "php",
    tipo: "framework",
    descripcion:
      "Framework de PHP de alto rendimiento con generadores de codigo y utilidades para apps complejas.",
    tags: ["PHP", "Backend", "MVC", "Performance"],
    markdown: yiiMarkdown,
    markdownPath: "frameworks/php/Yii.md",
    officialUrl: "https://www.yiiframework.com/doc/guide/2.0/en",
    docAliases: ["yii", "yii2", "yii framework"],
  },
  {
    id: "rubyonrails-1",
    nombre: "Ruby on Rails",
    lenguaje: "ruby",
    tipo: "framework",
    descripcion:
      "Framework principal de Ruby para desarrollar aplicaciones web completas con enfoque convention over configuration.",
    tags: ["Ruby", "Backend", "MVC", "Active Record"],
    markdown: rubyOnRailsMarkdown,
    markdownPath: "frameworks/ruby/RubyOnRails.md",
    officialUrl: "https://guides.rubyonrails.org/",
    docAliases: ["rubyonrails", "ruby-on-rails", "ruby on rails", "rails"],
  },
  {
    id: "sinatra-1",
    nombre: "Sinatra",
    lenguaje: "ruby",
    tipo: "framework",
    descripcion:
      "Microframework de Ruby para construir APIs y apps web pequenas con estructura minima.",
    tags: ["Ruby", "Backend", "API", "Microframework"],
    markdown: sinatraMarkdown,
    markdownPath: "frameworks/ruby/Sinatra.md",
    officialUrl: "http://sinatrarb.com/documentation.html",
    docAliases: ["sinatra", "sinatrarb"],
  },
  {
    id: "hanami-1",
    nombre: "Hanami",
    lenguaje: "ruby",
    tipo: "framework",
    descripcion:
      "Framework moderno de Ruby con arquitectura orientada a objetos y componentes desacoplados.",
    tags: ["Ruby", "Backend", "Architecture", "MVC"],
    markdown: hanamiMarkdown,
    markdownPath: "frameworks/ruby/Hanami.md",
    officialUrl: "https://guides.hanamirb.org/",
    docAliases: ["hanami", "hanamirb"],
  },
  {
    id: "padrino-1",
    nombre: "Padrino",
    lenguaje: "ruby",
    tipo: "framework",
    descripcion:
      "Framework full-stack de Ruby basado en Sinatra con utilidades para proyectos medianos y grandes.",
    tags: ["Ruby", "Backend", "Sinatra", "Full Stack"],
    markdown: padrinoMarkdown,
    markdownPath: "frameworks/ruby/Padrino.md",
    officialUrl: "https://padrinorb.com/",
    docAliases: ["padrino", "padrinorb"],
  },
  {
    id: "gin-1",
    nombre: "Gin",
    lenguaje: "go",
    tipo: "framework",
    descripcion:
      "Framework web de Go enfocado en alto rendimiento para APIs REST y servicios HTTP.",
    tags: ["Go", "Backend", "API", "Performance"],
    markdown: ginMarkdown,
    markdownPath: "frameworks/go/Gin.md",
    officialUrl: "https://gin-gonic.com/",
    docAliases: ["gin", "gin-gonic"],
  },
  {
    id: "fiber-1",
    nombre: "Fiber",
    lenguaje: "go",
    tipo: "framework",
    descripcion:
      "Framework de Go inspirado en Express con routing rapido y enfoque en productividad.",
    tags: ["Go", "Backend", "API", "Express-like"],
    markdown: fiberMarkdown,
    markdownPath: "frameworks/go/Fiber.md",
    officialUrl: "https://gofiber.io/",
    docAliases: ["fiber", "gofiber", "go-fiber"],
  },
  {
    id: "echo-1",
    nombre: "Echo",
    lenguaje: "go",
    tipo: "framework",
    descripcion:
      "Framework minimalista de Go para APIs con middleware, validacion y excelente throughput.",
    tags: ["Go", "Backend", "REST", "Middleware"],
    markdown: echoMarkdown,
    markdownPath: "frameworks/go/Echo.md",
    officialUrl: "https://echo.labstack.com/",
    docAliases: ["echo", "labstack-echo", "echo-go"],
  },
  {
    id: "buffalo-1",
    nombre: "Buffalo",
    lenguaje: "go",
    tipo: "framework",
    descripcion:
      "Framework full-stack de Go para construir aplicaciones web completas con convenciones listas.",
    tags: ["Go", "Full Stack", "Web", "Convention"],
    markdown: buffaloMarkdown,
    markdownPath: "frameworks/go/Buffalo.md",
    officialUrl: "https://gobuffalo.io/",
    docAliases: ["buffalo", "gobuffalo", "go-buffalo"],
  },
  {
    id: "ktor-1",
    nombre: "Ktor",
    lenguaje: "kotlin",
    tipo: "framework",
    descripcion:
      "Framework asincrono de Kotlin para crear APIs y servicios con coroutines y DSL idiomatica.",
    tags: ["Kotlin", "Backend", "Coroutines", "API"],
    markdown: ktorMarkdown,
    markdownPath: "frameworks/kotlin/Ktor.md",
    officialUrl: "https://ktor.io/",
    docAliases: ["ktor"],
  },
  {
    id: "springboot-kotlin-1",
    nombre: "Spring Boot",
    lenguaje: "kotlin",
    tipo: "framework",
    descripcion:
      "Uso de Spring Boot con Kotlin para APIs enterprise con null-safety y gran ecosistema.",
    tags: ["Kotlin", "Spring", "Backend", "Enterprise"],
    markdown: springBootKotlinMarkdown,
    markdownPath: "frameworks/kotlin/SpringBoot.md",
    officialUrl: "https://spring.io/projects/spring-boot",
    docAliases: ["springboot-kotlin", "spring-boot-kotlin", "spring boot kotlin"],
  },
  {
    id: "jetpack-compose-1",
    nombre: "Jetpack Compose",
    lenguaje: "kotlin",
    tipo: "framework",
    descripcion:
      "Toolkit declarativo de UI para Android nativo con estado reactivo y componentes reutilizables.",
    tags: ["Kotlin", "Android", "UI", "Declarative"],
    markdown: jetpackComposeMarkdown,
    markdownPath: "frameworks/kotlin/JetpackCompose.md",
    officialUrl: "https://developer.android.com/jetpack/compose",
    docAliases: ["jetpack-compose", "jetpack compose", "compose-android"],
  },
  {
    id: "compose-multiplatform-1",
    nombre: "Compose Multiplatform",
    lenguaje: "kotlin",
    tipo: "framework",
    descripcion:
      "Framework UI de Kotlin para compartir interfaces entre Android, iOS, Desktop y Web.",
    tags: ["Kotlin", "Multiplatform", "UI", "Desktop"],
    markdown: composeMultiplatformMarkdown,
    markdownPath: "frameworks/kotlin/ComposeMultiplatform.md",
    officialUrl: "https://www.jetbrains.com/lp/compose-multiplatform/",
    docAliases: ["compose-multiplatform", "compose multiplatform", "cmp"],
  },
  {
    id: "swiftui-1",
    nombre: "SwiftUI",
    lenguaje: "swift",
    tipo: "framework",
    descripcion:
      "Framework declarativo de Apple para construir interfaces en iOS, macOS, watchOS y tvOS.",
    tags: ["Swift", "iOS", "UI", "Declarative"],
    markdown: swiftUIMarkdown,
    markdownPath: "frameworks/swift/SwiftUI.md",
    officialUrl: "https://developer.apple.com/xcode/swiftui/",
    docAliases: ["swiftui", "swift-ui"],
  },
  {
    id: "uikit-1",
    nombre: "UIKit",
    lenguaje: "swift",
    tipo: "framework",
    descripcion:
      "Framework UI clasico de Apple para apps iOS con vistas, controladores y navegacion avanzada.",
    tags: ["Swift", "iOS", "UI", "UIKit"],
    markdown: uiKitMarkdown,
    markdownPath: "frameworks/swift/UIKit.md",
    officialUrl: "https://developer.apple.com/documentation/uikit",
    docAliases: ["uikit", "ui-kit", "ui kit"],
  },
  {
    id: "vapor-1",
    nombre: "Vapor",
    lenguaje: "swift",
    tipo: "framework",
    descripcion:
      "Framework backend de Swift para crear APIs y servicios web con alto rendimiento.",
    tags: ["Swift", "Backend", "API", "Server"],
    markdown: vaporMarkdown,
    markdownPath: "frameworks/swift/Vapor.md",
    officialUrl: "https://docs.vapor.codes/",
    docAliases: ["vapor", "vapor-swift"],
  },
];
