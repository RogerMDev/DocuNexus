import { useDeferredValue, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowUpRight,
  BookOpenCheck,
  Code2,
  Database,
  ExternalLink,
  Filter,
  Library,
  LoaderCircle,
  Search,
  Wrench,
} from "lucide-react";
import DashboardHeader from "../../components/Headers/DashboardHeader";
import Sidebar from "../../components/SideBar/SideBar";
import { getDifficultyLabel, mapApiExerciseToUi } from "../../data/exerciseCatalog";
import { FRAMEWORK_CATALOG, type FrameworkCatalogItem } from "../../data/frameworkCatalog";
import { LANGUAGE_CATALOG } from "../../data/languageCatalog";
import type { Exercise, ExerciseDifficulty } from "../../types/Exercise/IExercise";
import "./SearchPage.css";

type ApiExercise = {
  id: string;
  titulo: string;
  descripcion: string;
  dificultad: string;
  casos_prueba: Array<{
    id?: string;
    entrada: string;
    salida_esperada: string;
    es_oculto: boolean;
  }>;
};

type SearchResultKind = "lenguaje" | "documentacion" | "ejercicio";
type SearchScope = SearchResultKind | "all";

type SearchResultItem = {
  id: string;
  kind: SearchResultKind;
  title: string;
  description: string;
  languageLabel: string;
  languageSlug: string;
  typeLabel: string;
  meta: string;
  tags: string[];
  actionLabel: string;
  route: string;
  officialUrl?: string;
  frameworkLogoUrl?: string;
  languageLogoUrl?: string;
  searchTerms: string[];
  subtype?: FrameworkCatalogItem["tipo"] | ExerciseDifficulty;
};

const API_BASE_URL = "http://localhost:8000";

const QUICK_SEARCHES = ["Ruby", "FastAPI", "React", "Ejercicios"];

const KIND_ORDER: Record<SearchResultKind, number> = {
  documentacion: 0,
  lenguaje: 1,
  ejercicio: 2,
};

const KIND_LABELS: Record<SearchResultKind, string> = {
  lenguaje: "Lenguaje",
  documentacion: "Documentacion",
  ejercicio: "Ejercicio",
};

const SCOPE_OPTIONS: Array<{ value: SearchScope; label: string }> = [
  { value: "all", label: "Todo" },
  { value: "documentacion", label: "Documentacion" },
  { value: "lenguaje", label: "Lenguajes" },
  { value: "ejercicio", label: "Ejercicios" },
];

const FRAMEWORK_TYPE_LABELS: Record<FrameworkCatalogItem["tipo"], string> = {
  framework: "Framework",
  library: "Libreria",
  tool: "Herramienta",
};

const normalizeText = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

const getFrameworkLogoFromMarkdown = (markdown: string) => {
  const match = markdown.match(/!\[[^\]]*\]\(([^)]+)\)/);
  return match?.[1] ?? undefined;
};

const getResultIcon = (item: SearchResultItem) => {
  if (item.kind === "lenguaje") {
    return <Database size={22} />;
  }

  if (item.kind === "ejercicio") {
    return <BookOpenCheck size={22} />;
  }

  if (item.subtype === "library") {
    return <Library size={22} />;
  }

  if (item.subtype === "tool") {
    return <Wrench size={22} />;
  }

  return <Code2 size={22} />;
};

const renderResultVisual = (item: SearchResultItem) => {
  if (item.kind === "lenguaje" && item.languageLogoUrl) {
    return (
      <img
        src={item.languageLogoUrl}
        alt={`Logo de ${item.title}`}
        className="result-framework-logo"
        loading="lazy"
      />
    );
  }

  if (item.kind === "documentacion" && item.frameworkLogoUrl) {
    return (
      <img
        src={item.frameworkLogoUrl}
        alt={`Logo de ${item.title}`}
        className="result-framework-logo"
        loading="lazy"
      />
    );
  }

  return getResultIcon(item);
};

const getResultScore = (item: SearchResultItem, query: string) => {
  if (!query) return 1;

  const normalizedTitle = normalizeText(item.title);
  const normalizedDescription = normalizeText(item.description);
  const normalizedLanguage = normalizeText(item.languageLabel);
  const normalizedTags = item.tags.map(normalizeText);
  const normalizedTerms = item.searchTerms.map(normalizeText);

  let score = 0;

  if (normalizedTitle === query) score += 140;
  if (normalizedTitle.startsWith(query)) score += 110;
  if (normalizedTitle.includes(query)) score += 80;
  if (normalizedLanguage === query) score += 70;
  if (normalizedLanguage.includes(query)) score += 45;
  if (normalizedDescription.includes(query)) score += 30;

  normalizedTags.forEach((tag) => {
    if (tag === query) score += 34;
    else if (tag.includes(query)) score += 18;
  });

  normalizedTerms.forEach((term) => {
    if (term === query) score += 40;
    else if (term.includes(query)) score += 20;
  });

  return score;
};

const SearchPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeScope, setActiveScope] = useState<SearchScope>("all");
  const [activeLanguage, setActiveLanguage] = useState("all");
  const [activeTag, setActiveTag] = useState("all");
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isLoadingExercises, setIsLoadingExercises] = useState(true);
  const [exerciseError, setExerciseError] = useState("");
  const navigate = useNavigate();
  const deferredQuery = useDeferredValue(searchQuery);
  const normalizedQuery = normalizeText(deferredQuery);

  useEffect(() => {
    const loadExercises = async () => {
      setIsLoadingExercises(true);
      setExerciseError("");

      try {
        const response = await axios.get<ApiExercise[]>(`${API_BASE_URL}/problemas`);
        setExercises(response.data.map(mapApiExerciseToUi));
      } catch {
        setExercises([]);
        setExerciseError(
          "No se han podido cargar los ejercicios desde el backend. La busqueda sigue funcionando con lenguajes y documentacion."
        );
      } finally {
        setIsLoadingExercises(false);
      }
    };

    void loadExercises();
  }, []);

  const frameworkCountByLanguage = useMemo(() => {
    return FRAMEWORK_CATALOG.reduce<Record<string, number>>((acc, framework) => {
      acc[framework.lenguaje] = (acc[framework.lenguaje] ?? 0) + 1;
      return acc;
    }, {});
  }, []);

  const languageLabelBySlug = useMemo(() => {
    return LANGUAGE_CATALOG.reduce<Record<string, string>>((acc, language) => {
      acc[language.slug] = language.nombre;
      return acc;
    }, {});
  }, []);

  const allResults = useMemo<SearchResultItem[]>(() => {
    const languageResults: SearchResultItem[] = LANGUAGE_CATALOG.map((language) => ({
      id: `language-${language.slug}`,
      kind: "lenguaje",
      title: language.nombre,
      description: language.descripcion ?? "",
      languageLabel: language.nombre,
      languageSlug: language.slug,
      typeLabel: KIND_LABELS.lenguaje,
      meta: `${frameworkCountByLanguage[language.slug] ?? 0} documentos disponibles`,
      tags: [language.nombre, "Lenguaje", "Documentacion"],
      actionLabel: "Ver recursos",
      route: `/frameworks?lang=${encodeURIComponent(language.slug)}`,
      languageLogoUrl: language.logoUrl,
      searchTerms: [
        language.nombre,
        language.slug,
        language.descripcion ?? "",
        ...FRAMEWORK_CATALOG.filter((framework) => framework.lenguaje === language.slug).map(
          (framework) => framework.nombre
        ),
      ],
    }));

    const documentationResults: SearchResultItem[] = FRAMEWORK_CATALOG.map((framework) => {
      const languageLabel = languageLabelBySlug[framework.lenguaje] ?? framework.lenguaje;
      const docSlug = framework.docAliases?.[0] ?? framework.nombre.toLowerCase();

      return {
        id: `doc-${framework.id}`,
        kind: "documentacion",
        title: framework.nombre,
        description: framework.descripcion,
        languageLabel,
        languageSlug: framework.lenguaje,
        typeLabel: FRAMEWORK_TYPE_LABELS[framework.tipo],
        meta: `${FRAMEWORK_TYPE_LABELS[framework.tipo]} de ${languageLabel}`,
        tags: [languageLabel, ...framework.tags],
        actionLabel: "Abrir doc",
        route: `/frameworks?doc=${encodeURIComponent(docSlug)}&lang=${encodeURIComponent(framework.lenguaje)}`,
        officialUrl: framework.officialUrl,
        frameworkLogoUrl: getFrameworkLogoFromMarkdown(framework.markdown),
        searchTerms: [
          framework.nombre,
          framework.descripcion,
          framework.tipo,
          framework.lenguaje,
          languageLabel,
          ...(framework.docAliases ?? []),
          ...framework.tags,
        ],
        subtype: framework.tipo,
      };
    });

    const exerciseResults: SearchResultItem[] = exercises.map((exercise) => ({
      id: `exercise-${exercise.id}`,
      kind: "ejercicio",
      title: exercise.titulo,
      description: exercise.descripcion,
      languageLabel: "Python",
      languageSlug: "python",
      typeLabel: "Ejercicio",
      meta: `${exercise.casos_prueba.length} casos de prueba`,
      tags: ["Python", "Ejercicios", getDifficultyLabel(exercise.dificultad), exercise.categoria],
      actionLabel: "Resolver",
      route: `/ejercicios/${exercise.id}`,
      searchTerms: [
        exercise.titulo,
        exercise.descripcion,
        exercise.categoria,
        getDifficultyLabel(exercise.dificultad),
        "python",
        "ejercicio",
      ],
      subtype: exercise.dificultad,
    }));

    return [...languageResults, ...documentationResults, ...exerciseResults];
  }, [exercises, frameworkCountByLanguage, languageLabelBySlug]);

  const availableTags = useMemo(() => {
    const tagCounter = new Map<string, number>();

    allResults.forEach((item) => {
      item.tags.forEach((tag) => {
        tagCounter.set(tag, (tagCounter.get(tag) ?? 0) + 1);
      });
    });

    return [...tagCounter.entries()]
      .sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))
      .slice(0, 12)
      .map(([tag]) => tag);
  }, [allResults]);

  const filteredResults = useMemo(() => {
    return allResults
      .map((item) => ({
        item,
        score: getResultScore(item, normalizedQuery),
      }))
      .filter(({ item, score }) => {
        if (activeScope !== "all" && item.kind !== activeScope) return false;
        if (activeLanguage !== "all" && item.languageSlug !== activeLanguage) return false;

        if (
          activeTag !== "all" &&
          !item.tags.some((tag) => normalizeText(tag) === normalizeText(activeTag))
        ) {
          return false;
        }

        if (normalizedQuery && score <= 0) return false;

        return true;
      })
      .sort((left, right) => {
        if (right.score !== left.score) return right.score - left.score;

        const kindDifference = KIND_ORDER[left.item.kind] - KIND_ORDER[right.item.kind];
        if (kindDifference !== 0) return kindDifference;

        return left.item.title.localeCompare(right.item.title);
      })
      .map(({ item }) => item);
  }, [activeLanguage, activeScope, activeTag, allResults, normalizedQuery]);

  const resultCounts = useMemo(() => {
    return allResults.reduce<Record<SearchResultKind, number>>(
      (acc, item) => {
        acc[item.kind] += 1;
        return acc;
      },
      {
        lenguaje: 0,
        documentacion: 0,
        ejercicio: 0,
      }
    );
  }, [allResults]);

  return (
    <div className="page-wrapper-with-sidebar">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="main-content-area">
        <DashboardHeader onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="dashboard-container search-page">
          <section className="dashboard-welcome search-hero">
            <div className="search-hero-copy">
              <h1 className="dashboard-title">Encuentra recursos en todo DocuNexus</h1>
              <p className="dashboard-subtitle">
                Busca por lenguaje, framework o ejercicio y obtendras acceso directo a la
                documentacion o a la practica correspondiente.
              </p>
            </div>

            <div className="search-summary-grid">
              <article className="search-summary-card">
                <strong>{resultCounts.documentacion}</strong>
                <span>Documentaciones</span>
              </article>
              <article className="search-summary-card">
                <strong>{resultCounts.lenguaje}</strong>
                <span>Lenguajes</span>
              </article>
              <article className="search-summary-card">
                <strong>{isLoadingExercises ? "..." : resultCounts.ejercicio}</strong>
                <span>Ejercicios</span>
              </article>
            </div>
          </section>

          <section className="search-toolbar">
            <label className="search-input-shell" htmlFor="search-docunexus">
              <Search size={20} />
              <input
                id="search-docunexus"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Busca Ruby, React, Spring Boot o un ejercicio..."
              />
            </label>

            <div className="search-quick-actions">
              {QUICK_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  className="quick-search-chip"
                  onClick={() => setSearchQuery(term)}
                >
                  {term}
                </button>
              ))}
            </div>
          </section>

          <section className="search-layout">
            <aside className="search-filters-panel">
              <div className="filters-panel-heading">
                <Filter size={18} />
                <div>
                  <h2>Filtros</h2>
                  <p>Refina la busqueda por contenido y tecnologia.</p>
                </div>
              </div>

              <div className="filter-block">
                <span className="filter-label">Contenido</span>
                <div className="scope-chip-row">
                  {SCOPE_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={`scope-chip ${activeScope === option.value ? "active" : ""}`}
                      onClick={() => setActiveScope(option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-block">
                <label className="filter-label" htmlFor="search-language-select">
                  Lenguaje
                </label>
                <select
                  id="search-language-select"
                  className="search-select"
                  value={activeLanguage}
                  onChange={(event) => setActiveLanguage(event.target.value)}
                >
                  <option value="all">Todos</option>
                  {LANGUAGE_CATALOG.map((language) => (
                    <option key={language.slug} value={language.slug}>
                      {language.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-block">
                <span className="filter-label">Tags destacados</span>
                <div className="tag-chip-grid">
                  <button
                    type="button"
                    className={`tag-filter-chip ${activeTag === "all" ? "active" : ""}`}
                    onClick={() => setActiveTag("all")}
                  >
                    Todos
                  </button>
                  {availableTags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className={`tag-filter-chip ${activeTag === tag ? "active" : ""}`}
                      onClick={() => setActiveTag(tag)}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

            </aside>

            <section className="search-results-panel">
              <div className="results-panel-heading">
                <div>
                  <h2>Resultados</h2>
                  <p>
                    {normalizedQuery
                      ? `${filteredResults.length} coincidencias para "${deferredQuery.trim()}".`
                      : `Explorando ${filteredResults.length} recursos del catalogo.`}
                  </p>
                </div>
                <span className="results-sort-pill">Mas relevantes</span>
              </div>

              {exerciseError && (
                <div className="search-feedback warning-feedback">
                  <AlertCircle size={18} />
                  <span>{exerciseError}</span>
                </div>
              )}

              {isLoadingExercises && (
                <div className="search-feedback loading-feedback">
                  <LoaderCircle size={18} className="spin" />
                  <span>Sincronizando ejercicios con el backend...</span>
                </div>
              )}

              <div className="search-result-list">
                {filteredResults.map((item) => (
                  <article key={item.id} className="search-result-card">
                    <div className={`result-icon result-${item.kind}`}>{renderResultVisual(item)}</div>

                    <div className="result-content">
                      <div className="result-top-row">
                        <div>
                          <div className="result-title-row">
                            <h3>{item.title}</h3>
                            <span className={`result-kind-pill kind-${item.kind}`}>{item.typeLabel}</span>
                          </div>
                          <p className="result-description">{item.description}</p>
                        </div>

                        <div className="result-action-row">
                          <span className="result-language-pill">{item.languageLabel}</span>
                          <button
                            type="button"
                            className="result-action-button"
                            onClick={() => navigate(item.route)}
                          >
                            {item.actionLabel}
                            <ArrowUpRight size={16} />
                          </button>
                        </div>
                      </div>

                      <div className="result-meta-row">
                        <span>{KIND_LABELS[item.kind]}</span>
                        <span>{item.meta}</span>
                      </div>

                      <div className="result-tags-row">
                        {item.tags.slice(0, 5).map((tag) => (
                          <span key={`${item.id}-${tag}`} className="result-tag">
                            {tag}
                          </span>
                        ))}

                        {item.officialUrl && (
                          <a
                            className="result-link"
                            href={item.officialUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Web oficial
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}

                {!filteredResults.length && (
                  <div className="search-empty-state">
                    <Search size={18} />
                    <div>
                      <strong>No hay resultados con estos filtros.</strong>
                      <p>Prueba otro lenguaje, borra un tag o usa una busqueda mas amplia.</p>
                    </div>
                  </div>
                )}
              </div>
            </section>
          </section>
        </main>
      </div>
    </div>
  );
};

export default SearchPage;
