import { useMemo, useState, type FormEvent } from "react";
import axios from "axios";
import {
  ArrowUpRight,
  Code2,
  Database,
  ExternalLink,
  Library,
  Sparkles,
  Wrench,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../../components/Headers/DashboardHeader";
import Sidebar from "../../components/SideBar/SideBar";
import { FRAMEWORK_CATALOG, type FrameworkCatalogItem } from "../../data/frameworkCatalog";
import { LANGUAGE_CATALOG, type LanguageCatalogItem } from "../../data/languageCatalog";
import "./StackRecommendationPage.css";

const API_BASE_URL = "http://localhost:8000";

type StackRecommendationResponse = {
  recommendation: string;
};

type TechCard = {
  id: string;
  kind: "lenguaje" | "documentacion";
  title: string;
  description: string;
  languageLabel: string;
  typeLabel: string;
  meta: string;
  tags: string[];
  route: string;
  officialUrl?: string;
  logoUrl?: string;
  subtype?: FrameworkCatalogItem["tipo"];
};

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

const getFrameworkMatchTerms = (framework: FrameworkCatalogItem) =>
  [framework.nombre, ...(framework.docAliases ?? [])].map(normalizeText);

const getLanguageMatchTerms = (language: LanguageCatalogItem) =>
  [language.nombre, language.slug].map((term) => normalizeText(term ?? ""));

const includesWholeWord = (text: string, term: string) => {
  if (!term) return false;
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(^|[^a-z0-9#+.])${escaped}([^a-z0-9#+.]|$)`, "i");
  return regex.test(text);
};

const StackRecommendationPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [projectDescription, setProjectDescription] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const detectedCards = useMemo<TechCard[]>(() => {
    const normalizedAnswer = normalizeText(recommendation);
    if (!normalizedAnswer) return [];

    const frameworkCards = FRAMEWORK_CATALOG.filter((framework) =>
      getFrameworkMatchTerms(framework).some((term) => includesWholeWord(normalizedAnswer, term))
    ).map<TechCard>((framework) => {
      const docSlug = framework.docAliases?.[0] ?? framework.nombre.toLowerCase();
      const languageLabel =
        LANGUAGE_CATALOG.find((language) => language.slug === framework.lenguaje)?.nombre ??
        framework.lenguaje;

      return {
        id: `framework-${framework.id}`,
        kind: "documentacion",
        title: framework.nombre,
        description: framework.descripcion,
        languageLabel,
        typeLabel: FRAMEWORK_TYPE_LABELS[framework.tipo],
        meta: `${FRAMEWORK_TYPE_LABELS[framework.tipo]} de ${languageLabel}`,
        tags: [languageLabel, ...framework.tags].slice(0, 6),
        route: `/frameworks?doc=${encodeURIComponent(docSlug)}&lang=${encodeURIComponent(framework.lenguaje)}`,
        officialUrl: framework.officialUrl,
        logoUrl: getFrameworkLogoFromMarkdown(framework.markdown),
        subtype: framework.tipo,
      };
    });

    const frameworkLanguageSlugs = new Set<FrameworkCatalogItem["lenguaje"]>(
      frameworkCards
        .map((card) => FRAMEWORK_CATALOG.find((item) => `framework-${item.id}` === card.id)?.lenguaje)
        .filter((slug): slug is FrameworkCatalogItem["lenguaje"] => Boolean(slug))
    );

    const languageCards = LANGUAGE_CATALOG.filter((language) => {
      const matchedByName = getLanguageMatchTerms(language).some((term) =>
        includesWholeWord(normalizedAnswer, term)
      );
      const matchedByFramework = frameworkLanguageSlugs.has(
        language.slug as FrameworkCatalogItem["lenguaje"]
      );
      return matchedByName || matchedByFramework;
    }).map<TechCard>((language) => {
      const docsCount = FRAMEWORK_CATALOG.filter(
        (framework) => framework.lenguaje === (language.slug as FrameworkCatalogItem["lenguaje"])
      ).length;
      return {
        id: `language-${language.slug}`,
        kind: "lenguaje",
        title: language.nombre,
        description: language.descripcion ?? "",
        languageLabel: language.nombre,
        typeLabel: "Lenguaje",
        meta: `${docsCount} documentos disponibles`,
        tags: [language.nombre, "Lenguaje", "Documentacion"],
        route: `/frameworks?lang=${encodeURIComponent(language.slug)}`,
        logoUrl: language.logoUrl,
      };
    });

    return [...frameworkCards, ...languageCards];
  }, [recommendation]);

  const renderCardVisual = (item: TechCard) => {
    if (item.logoUrl) {
      return (
        <img
          src={item.logoUrl}
          alt={`Logo de ${item.title}`}
          className="stack-tech-logo"
          loading="lazy"
        />
      );
    }

    if (item.kind === "lenguaje") {
      return <Database size={22} />;
    }

    if (item.subtype === "library") {
      return <Library size={22} />;
    }

    if (item.subtype === "tool") {
      return <Wrench size={22} />;
    }

    return <Code2 size={22} />;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedDescription = projectDescription.trim();
    if (!trimmedDescription) {
      setRecommendation("");
      setErrorMessage("Escribe primero la descripcion de tu proyecto.");
      return;
    }

    setIsLoading(true);
    setErrorMessage("");
    setRecommendation("");

    try {
      const response = await axios.post<StackRecommendationResponse>(
        `${API_BASE_URL}/recomendacion-stack`,
        { descripcion_proyecto: trimmedDescription }
      );
      setRecommendation(response.data.recommendation);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const detail = error.response?.data?.detail;
        if (typeof detail === "string" && detail.trim()) {
          setErrorMessage(detail);
        } else {
          setErrorMessage("No se pudo generar la recomendacion. Revisa el backend.");
        }
      } else {
        setErrorMessage("No se pudo generar la recomendacion.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-wrapper-with-sidebar">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="main-content-area">
        <DashboardHeader onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="dashboard-container stack-page">
          <section className="dashboard-welcome">
            <h1 className="dashboard-title">Stack Recomendado</h1>
            <p className="dashboard-subtitle">
              Describe tu proyecto para obtener una recomendacion de stack enfocada en lenguajes y
              frameworks.
            </p>
          </section>

          <form className="stack-builder-panel" onSubmit={(event) => void handleSubmit(event)}>
            <div className="stack-panel-heading builder-panel-heading">
              <div className="heading-icon">
                <Sparkles size={18} />
              </div>
              <div>
                <h2>AI-Powered Recommendations</h2>
                <p>La recomendacion se genera con IA segun el texto que escribas abajo.</p>
              </div>
            </div>

            <div className="stack-field-group">
              <label className="stack-field-label" htmlFor="project-description">
                Descripcion del proyecto
              </label>
              <textarea
                id="project-description"
                value={projectDescription}
                onChange={(event) => setProjectDescription(event.target.value)}
                placeholder="Ej. Plataforma educativa con panel admin, autenticacion y buscador avanzado de contenido."
                rows={6}
              />
            </div>

            <button type="submit" className="stack-generate-button" disabled={isLoading}>
              <Sparkles size={18} />
              {isLoading ? "Generando..." : "Recomendacion de Stack con IA"}
            </button>

            {errorMessage && (
              <div className="stack-ai-feedback stack-ai-error">
                <p>{errorMessage}</p>
              </div>
            )}

            {recommendation && (
              <div className="stack-ai-feedback stack-ai-result">
                <span className="preview-label">Respuesta IA</span>
                <p>{recommendation}</p>
              </div>
            )}

            {!!recommendation && (
              <section className="stack-tech-panel">
                <div className="results-panel-heading">
                  <div>
                    <h2>Tecnologias detectadas</h2>
                    <p>
                      Tarjetas generadas desde la respuesta de IA para abrir su documentacion.
                    </p>
                  </div>
                  <span className="results-sort-pill">{detectedCards.length} encontradas</span>
                </div>

                {detectedCards.length ? (
                  <div className="stack-tech-list">
                    {detectedCards.map((item) => (
                      <article key={item.id} className="stack-tech-card">
                        <div className={`stack-tech-icon stack-kind-${item.kind}`}>
                          {renderCardVisual(item)}
                        </div>

                        <div className="stack-tech-content">
                          <div className="stack-tech-top">
                            <div>
                              <div className="stack-tech-title-row">
                                <h3>{item.title}</h3>
                                <span className={`stack-tech-kind stack-kind-pill-${item.kind}`}>
                                  {item.typeLabel}
                                </span>
                              </div>
                              <p className="stack-tech-description">{item.description}</p>
                            </div>

                            <div className="stack-tech-actions">
                              <span className="stack-tech-language">{item.languageLabel}</span>
                              <button
                                type="button"
                                className="stack-tech-doc-button"
                                onClick={() => navigate(item.route)}
                              >
                                Abrir doc
                                <ArrowUpRight size={16} />
                              </button>
                            </div>
                          </div>

                          <div className="stack-tech-meta">
                            <span>{item.kind === "lenguaje" ? "Lenguaje" : "Documentacion"}</span>
                            <span>{item.meta}</span>
                          </div>

                          <div className="stack-tech-tags">
                            {item.tags.map((tag) => (
                              <span key={`${item.id}-${tag}`}>{tag}</span>
                            ))}

                            {item.officialUrl && (
                              <a href={item.officialUrl} target="_blank" rel="noreferrer">
                                Web oficial
                                <ExternalLink size={14} />
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="stack-empty-state">
                    <Sparkles size={18} />
                    <div>
                      <strong>No se detectaron tecnologias del catalogo.</strong>
                      <p>
                        Pide a la IA que mencione explicitamente lenguajes y frameworks para
                        convertirlos en tarjetas.
                      </p>
                    </div>
                  </div>
                )}
              </section>
            )}
          </form>
        </main>
      </div>
    </div>
  );
};

export default StackRecommendationPage;
