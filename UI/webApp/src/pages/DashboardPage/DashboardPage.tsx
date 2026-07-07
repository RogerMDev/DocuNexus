import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../../components/Headers/DashboardHeader";
import Sidebar from "../../components/SideBar/SideBar";
import { FileText, FolderKanban } from "lucide-react";
import {
  formatRelativeOpenedAt,
  readRecentDocuments,
  type RecentDocumentEntry,
} from "../../data/documentActivity";
import { mapApiExerciseToUi, readCompletedExerciseIds } from "../../data/exerciseCatalog";
import { readProjectChats, type ProjectChatSummary } from "../../data/projectChatActivity";
import { readAuthenticatedUser } from "../../utils/authSession";
import "./DashboardPage.css";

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

const API_BASE_URL = "http://localhost:8000";

const DashboardPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [username, setUsername] = useState("Usuario");
  const [recentDocuments, setRecentDocuments] = useState<RecentDocumentEntry[]>([]);
  const [recentProjectChats, setRecentProjectChats] = useState<ProjectChatSummary[]>([]);
  const [completedExerciseCount, setCompletedExerciseCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const authenticatedUser = readAuthenticatedUser();
    setUsername(authenticatedUser?.nombre?.trim() || authenticatedUser?.email || "Usuario");

    const loadRecentDocuments = async () => {
      try {
        setRecentDocuments(await readRecentDocuments());
      } catch {
        setRecentDocuments([]);
      }
    };

    const loadCompletedExercises = async () => {
      const completedIds = readCompletedExerciseIds();
      setCompletedExerciseCount(completedIds.length);

      if (!completedIds.length) return;

      try {
        const response = await axios.get<ApiExercise[]>(`${API_BASE_URL}/problemas`);
        const exerciseLookup = new Map(
          response.data.map(mapApiExerciseToUi).map((exercise) => [exercise.id, exercise])
        );

        setCompletedExerciseCount(
          completedIds.filter((exerciseId) => exerciseLookup.has(exerciseId)).length
        );
      } catch {
        // Mantenemos el conteo local si el backend no esta disponible.
      }
    };

    const loadRecentProjectChats = async () => {
      try {
        const chats = await readProjectChats();
        setRecentProjectChats(chats);
      } catch {
        setRecentProjectChats([]);
      }
    };

    void loadRecentDocuments();
    void loadCompletedExercises();
    void loadRecentProjectChats();
  }, []);

  const visibleRecentDocuments = useMemo(() => recentDocuments.slice(0, 4), [recentDocuments]);
  const visibleRecentProjectChats = useMemo(
    () => recentProjectChats.slice(0, 4),
    [recentProjectChats]
  );

  const stats = {
    docs: recentDocuments.length,
    projects: recentProjectChats.length,
    exercisesTotal: completedExerciseCount,
  };

  return (
    <div className="page-wrapper-with-sidebar">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="main-content-area">
        <DashboardHeader onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="dashboard-container">
          <section className="dashboard-welcome">
            <h1 className="dashboard-title">Dashboard</h1>
            <p className="dashboard-subtitle">
              Bienvenido de nuevo, <strong>{username}</strong>. Aqui tienes un resumen de tu
              actividad.
            </p>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <FileText size={24} color="var(--accent-blue)" />
              </div>
              <div className="stat-info">
                <h3>{stats.docs}</h3>
                <p>Documentos Abiertos</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <FolderKanban size={24} color="var(--accent-purple)" />
              </div>
              <div className="stat-info">
                <h3>{stats.projects}</h3>
                <p>Proyectos Creados</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <FileText size={24} color="var(--accent-blue)" />
              </div>
              <div className="stat-info">
                <h3>{stats.exercisesTotal}</h3>
                <p>Ejercicios Realizados</p>
              </div>
            </div>
          </section>

          <section className="content-grid">
            <div className="content-panel">
              <div className="panel-header">
                <h2>Documentos Recientes</h2>
                <button className="view-all-btn" type="button" onClick={() => navigate("/frameworks")}>
                  Ver Todos
                </button>
              </div>
              <div className="panel-list">
                {visibleRecentDocuments.length ? (
                  visibleRecentDocuments.map((document) => (
                    <button
                      key={document.id}
                      type="button"
                      className="list-item list-item-button"
                      onClick={() => navigate(document.route)}
                    >
                      <div className="item-main">
                        {document.logoUrl ? (
                          <img
                            src={document.logoUrl}
                            alt={`Logo de ${document.nombre}`}
                            className="recent-document-logo"
                            loading="lazy"
                          />
                        ) : (
                          <FileText size={18} />
                        )}
                        <div className="item-main-text">
                          <span>{document.nombre}</span>
                          <small>{document.lenguaje} - {document.tipo}</small>
                        </div>
                      </div>
                      <div className="item-meta">{formatRelativeOpenedAt(document.openedAt)}</div>
                    </button>
                  ))
                ) : (
                  <div className="empty-panel-state">
                    Aun no has abierto documentacion desde Lenguajes y Frameworks.
                  </div>
                )}
              </div>
            </div>

            <div className="content-panel">
              <div className="panel-header">
                <h2>Proyectos Recientes</h2>
                <button className="view-all-btn" type="button" onClick={() => navigate("/proyectos")}>
                  Ver Todos
                </button>
              </div>
              <div className="panel-list">
                {visibleRecentProjectChats.length ? (
                  visibleRecentProjectChats.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      className="list-item list-item-button"
                      onClick={() => navigate("/proyectos")}
                    >
                      <div className="item-main">
                        <FolderKanban size={18} /> {project.nombre_proyecto}
                      </div>
                      <div className="item-meta">{project.total_mensajes} mensajes</div>
                    </button>
                  ))
                ) : (
                  <div className="empty-panel-state">
                    Aun no tienes chats de proyectos. Crea uno desde la seccion Proyectos.
                  </div>
                )}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
