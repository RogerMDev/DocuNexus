import type { Lenguaje } from "../types/ILanguage/ILanguage";

export type LanguageCatalogItem = Lenguaje & {
  slug: NonNullable<Lenguaje["slug"]>;
};

export const LANGUAGE_CATALOG: LanguageCatalogItem[] = [
  {
    id: "1",
    slug: "python",
    nombre: "Python",
    descripcion: "Lenguaje versatil enfocado en legibilidad, IA y backend.",
    logoUrl: "https://cdn.simpleicons.org/python",
    frameworks: [],
  },
  {
    id: "2",
    slug: "javascript",
    nombre: "JavaScript",
    descripcion: "El lenguaje de la web, utilizado tanto en cliente como en servidor.",
    logoUrl: "https://cdn.simpleicons.org/javascript",
    frameworks: [],
  },
  {
    id: "3",
    slug: "java",
    nombre: "Java",
    descripcion: "Lenguaje robusto y portable, muy usado en backend empresarial y Android.",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    frameworks: [],
  },
  {
    id: "4",
    slug: "c#",
    nombre: "C#",
    descripcion: "Lenguaje moderno de Microsoft para aplicaciones web, escritorio y videojuegos.",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
    frameworks: [],
  },
  {
    id: "5",
    slug: "php",
    nombre: "PHP",
    descripcion: "Lenguaje orientado al desarrollo web del lado del servidor.",
    logoUrl: "https://cdn.simpleicons.org/php",
    frameworks: [],
  },
  {
    id: "6",
    slug: "ruby",
    nombre: "Ruby",
    descripcion: "Lenguaje expresivo y productivo, popular para crear aplicaciones web.",
    logoUrl: "https://cdn.simpleicons.org/ruby",
    frameworks: [],
  },
  {
    id: "7",
    slug: "go",
    nombre: "Go",
    descripcion: "Lenguaje compilado de Google, rapido y excelente para servicios concurrentes.",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
    frameworks: [],
  },
  {
    id: "8",
    slug: "kotlin",
    nombre: "Kotlin",
    descripcion: "Lenguaje moderno interoperable con Java, ideal para Android y backend.",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
    frameworks: [],
  },
  {
    id: "9",
    slug: "swift",
    nombre: "Swift",
    descripcion: "Lenguaje de Apple para desarrollar apps iOS, macOS y otros entornos Apple.",
    logoUrl: "https://cdn.simpleicons.org/swift",
    frameworks: [],
  },
];
