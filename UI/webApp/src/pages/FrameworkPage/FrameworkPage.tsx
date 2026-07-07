import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import DashboardHeader from "../../components/Headers/DashboardHeader";
import Sidebar from "../../components/SideBar/SideBar";
import { ArrowLeft, Code2, ExternalLink, Library, Wrench } from "lucide-react";
import { FRAMEWORK_CATALOG, type FrameworkCatalogItem } from "../../data/frameworkCatalog";
import { recordOpenedDocument } from "../../data/documentActivity";
import "./FrameworkPage.css";

const getFrameworkIcon = (tipo: FrameworkCatalogItem["tipo"]) => {
  if (tipo === "library") return <Library size={20} className="fw-icon library-color" />;
  if (tipo === "tool") return <Wrench size={20} className="fw-icon tool-color" />;
  return <Code2 size={20} className="fw-icon framework-color" />;
};

const getFrameworkLogoFromMarkdown = (markdown: string) => {
  const match = markdown.match(/!\[[^\]]*\]\(([^)]+)\)/);
  return match?.[1] ?? null;
};

const renderInline = (text: string) => {
  const tokenRegex = /(`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex).filter(Boolean);

  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={`code-${idx}`} className="md-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={`link-${idx}`}
          href={linkMatch[2]}
          target="_blank"
          rel="noreferrer"
          className="md-link"
        >
          {linkMatch[1]}
        </a>
      );
    }

    return <span key={`txt-${idx}`}>{part}</span>;
  });
};

const renderMarkdown = (markdown: string) => {
  const lines = markdown.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let bufferParagraph: string[] = [];
  let bufferList: string[] = [];
  let bufferCode: string[] = [];
  let inCodeBlock = false;
  let codeLang = "";

  const flushParagraph = (keyBase: string) => {
    if (!bufferParagraph.length) return;
    blocks.push(
      <p key={`${keyBase}-p`} className="md-p">
        {renderInline(bufferParagraph.join(" "))}
      </p>
    );
    bufferParagraph = [];
  };

  const flushList = (keyBase: string) => {
    if (!bufferList.length) return;
    blocks.push(
      <ul key={`${keyBase}-ul`} className="md-list">
        {bufferList.map((item, idx) => (
          <li key={`${keyBase}-li-${idx}`}>{renderInline(item)}</li>
        ))}
      </ul>
    );
    bufferList = [];
  };

  const flushCode = (keyBase: string) => {
    if (!bufferCode.length) return;
    blocks.push(
      <div key={`${keyBase}-code`} className="md-code-wrap">
        {codeLang && <span className="md-code-lang">{codeLang}</span>}
        <pre className="md-code">
          <code>{bufferCode.join("\n")}</code>
        </pre>
      </div>
    );
    bufferCode = [];
    codeLang = "";
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trimEnd();
    const key = `line-${index}`;

    if (inCodeBlock) {
      if (line.startsWith("```")) {
        inCodeBlock = false;
        flushCode(key);
      } else {
        bufferCode.push(rawLine);
      }
      return;
    }

    if (line.startsWith("```")) {
      flushParagraph(key);
      flushList(key);
      inCodeBlock = true;
      codeLang = line.replace("```", "").trim();
      return;
    }

    if (!line.trim()) {
      flushParagraph(key);
      flushList(key);
      return;
    }

    const headingMatch = line.match(/^(#{1,3})\s+(.*)$/);
    if (headingMatch) {
      flushParagraph(key);
      flushList(key);
      const level = headingMatch[1].length;
      const text = headingMatch[2];
      if (level === 1) {
        blocks.push(
          <h1 key={`${key}-h1`} className="md-h1">
            {renderInline(text)}
          </h1>
        );
      } else if (level === 2) {
        blocks.push(
          <h2 key={`${key}-h2`} className="md-h2">
            {renderInline(text)}
          </h2>
        );
      } else {
        blocks.push(
          <h3 key={`${key}-h3`} className="md-h3">
            {renderInline(text)}
          </h3>
        );
      }
      return;
    }

    const imageMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imageMatch) {
      flushParagraph(key);
      flushList(key);
      blocks.push(
        <figure key={`${key}-img`} className="md-figure">
          <img src={imageMatch[2]} alt={imageMatch[1]} className="md-image" />
          {imageMatch[1] && <figcaption>{imageMatch[1]}</figcaption>}
        </figure>
      );
      return;
    }

    const listMatch = line.match(/^- (.*)$/);
    if (listMatch) {
      flushParagraph(key);
      bufferList.push(listMatch[1]);
      return;
    }

    if (bufferList.length) {
      flushList(key);
    }
    bufferParagraph.push(line.trim());
  });

  flushParagraph("final");
  flushList("final");
  flushCode("final");

  return blocks;
};

const FrameworkPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const languageParam = (searchParams.get("lang") || "").toLowerCase();

  const selectedFramework = useMemo(() => {
    const doc = (searchParams.get("doc") || "").toLowerCase();
    if (!doc) return null;
    return (
      FRAMEWORK_CATALOG.find((fw) => {
        const aliases = fw.docAliases?.length
          ? fw.docAliases
          : [fw.nombre.toLowerCase()];
        return aliases.map((alias) => alias.toLowerCase()).includes(doc);
      }) ?? null
    );
  }, [searchParams]);

  const visibleFrameworks = useMemo(() => {
    if (!languageParam) return FRAMEWORK_CATALOG;
    return FRAMEWORK_CATALOG.filter((fw) => fw.lenguaje === languageParam);
  }, [languageParam]);

  useEffect(() => {
    if (!selectedFramework) return;

    const documentSlug = selectedFramework.docAliases?.[0] ?? selectedFramework.nombre.toLowerCase();
    const query = new URLSearchParams();
    query.set("doc", documentSlug);
    if (languageParam) query.set("lang", languageParam);

    void recordOpenedDocument({
      id: selectedFramework.id,
      nombre: selectedFramework.nombre,
      lenguaje: selectedFramework.lenguaje,
      tipo: selectedFramework.tipo,
      markdownPath: selectedFramework.markdownPath,
      route: `/frameworks?${query.toString()}`,
    }).catch(() => undefined);
  }, [languageParam, selectedFramework]);

  return (
    <div className="page-wrapper-with-sidebar">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="main-content-area">
        <DashboardHeader onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="dashboard-container">
          {!selectedFramework ? (
            <>
              <section className="dashboard-welcome">
                <h1 className="dashboard-title">Explora Frameworks</h1>
                <p className="dashboard-subtitle">
                  {languageParam
                    ? `Mostrando recursos de ${languageParam}.`
                    : "Selecciona un framework para abrir su documentacion en markdown."}
                </p>
                <button className="back-btn" onClick={() => navigate("/lenguajes")}>
                  <ArrowLeft size={20} /> Ir a lenguajes
                </button>
              </section>

              <div className="framework-grid">
                {visibleFrameworks.map((fw) => {
                  const frameworkLogoUrl = getFrameworkLogoFromMarkdown(fw.markdown);
                  return (
                    <div key={fw.id} className="framework-card">
                      <div className="fw-card-header">
                        <div className="fw-title-group">
                          {getFrameworkIcon(fw.tipo)}
                          {frameworkLogoUrl && (
                            <img
                              src={frameworkLogoUrl}
                              alt={`Logo de ${fw.nombre}`}
                              className="fw-framework-logo"
                              loading="lazy"
                            />
                          )}
                          <h3>{fw.nombre}</h3>
                        </div>
                        <span className={`fw-badge badge-${fw.tipo}`}>{fw.tipo}</span>
                      </div>

                      <p className="fw-desc">{fw.descripcion}</p>

                      <div className="fw-tags">
                        {fw.tags.map((tag) => (
                          <span key={tag} className="tag">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="fw-actions">
                        <button
                          className="btn-primary"
                          onClick={() => {
                            const docSlug = fw.docAliases?.[0] ?? fw.nombre.toLowerCase();
                            const query = new URLSearchParams();
                            query.set("doc", docSlug);
                            if (languageParam) query.set("lang", languageParam);
                            navigate(`/frameworks?${query.toString()}`);
                          }}
                        >
                          Ver documentacion
                        </button>
                        <a
                          className="btn-icon"
                          title="Web oficial"
                          href={fw.officialUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <ExternalLink size={18} />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <section className="dashboard-welcome detail-header">
                <button
                  className="back-btn"
                  onClick={() =>
                    navigate(
                      languageParam
                        ? `/frameworks?lang=${encodeURIComponent(languageParam)}`
                        : "/frameworks"
                    )
                  }
                >
                  <ArrowLeft size={20} /> Volver a frameworks
                </button>
                <h1 className="dashboard-title">{selectedFramework.nombre}</h1>
                <p className="dashboard-subtitle">
                  Documento fuente: <strong>{selectedFramework.markdownPath}</strong>
                </p>
              </section>

              <article className="markdown-doc">
                {renderMarkdown(selectedFramework.markdown)}
              </article>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default FrameworkPage;
