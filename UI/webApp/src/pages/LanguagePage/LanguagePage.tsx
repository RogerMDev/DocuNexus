import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../../components/Headers/DashboardHeader";
import Sidebar from "../../components/SideBar/SideBar";
import { Code2 } from "lucide-react";
import { FRAMEWORK_CATALOG } from "../../data/frameworkCatalog";
import { LANGUAGE_CATALOG } from "../../data/languageCatalog";
import "./LanguagePage.css";

const LanguagePage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const resourceCountsByLanguage = useMemo(() => {
    return FRAMEWORK_CATALOG.reduce<Record<string, number>>((acc, framework) => {
      acc[framework.lenguaje] = (acc[framework.lenguaje] ?? 0) + 1;
      return acc;
    }, {});
  }, []);

  return (
    <div className="page-wrapper-with-sidebar">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="main-content-area">
        <DashboardHeader onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="dashboard-container">
          <section className="dashboard-welcome">
            <h1 className="dashboard-title">Explora Tecnologias</h1>
            <p className="dashboard-subtitle">
              Selecciona un lenguaje para ver sus frameworks y librerias.
            </p>
          </section>

          <div className="lenguaje-grid">
            {LANGUAGE_CATALOG.map((lang) => (
              <div
                key={lang.id}
                className="lenguaje-card"
                onClick={() =>
                  navigate(`/frameworks?lang=${encodeURIComponent(lang.slug)}`)
                }
              >
                <div className="lenguaje-icon">
                  {lang.logoUrl ? (
                    <img src={lang.logoUrl} alt={`Logo de ${lang.nombre}`} loading="lazy" />
                  ) : (
                    <Code2 size={32} color="var(--accent-blue)" />
                  )}
                </div>
                <div className="lenguaje-info">
                  <h2>{lang.nombre}</h2>
                  <p>{lang.descripcion}</p>
                </div>
                <div className="lenguaje-meta">
                  <span>{resourceCountsByLanguage[lang.slug] ?? 0} recursos</span>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default LanguagePage;
