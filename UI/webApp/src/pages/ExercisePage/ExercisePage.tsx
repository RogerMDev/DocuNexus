import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AlertCircle, BookOpenCheck, CheckCircle2, Filter, LoaderCircle } from "lucide-react";
import DashboardHeader from "../../components/Headers/DashboardHeader";
import Sidebar from "../../components/SideBar/SideBar";
import {
  getDifficultyLabel,
  mapApiExerciseToUi,
  readCompletedExerciseIds,
} from "../../data/exerciseCatalog";
import type { Exercise, ExerciseDifficulty } from "../../types/Exercise/IExercise";
import "./ExercisePage.css";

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

const difficultyClassMap: Record<ExerciseDifficulty, string> = {
  facil: "difficulty-easy",
  medio: "difficulty-medium",
  dificil: "difficulty-hard",
};

const ExercisePage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [activeDifficulty, setActiveDifficulty] = useState<ExerciseDifficulty | "all">("all");
  const navigate = useNavigate();

  useEffect(() => {
    setCompletedIds(readCompletedExerciseIds());
  }, []);

  useEffect(() => {
    const loadExercises = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const response = await axios.get<ApiExercise[]>(`${API_BASE_URL}/problemas`);
        setExercises(response.data.map(mapApiExerciseToUi));
      } catch {
        setExercises([]);
        setErrorMessage(
          "No se han podido cargar los ejercicios del backend. Revisa que la API este levantada y sincronizada."
        );
      } finally {
        setIsLoading(false);
      }
    };

    void loadExercises();
  }, []);

  const filteredExercises = useMemo(() => {
    return exercises.filter((exercise) => {
      if (activeDifficulty === "all") return true;
      return exercise.dificultad === activeDifficulty;
    });
  }, [activeDifficulty, exercises]);

  const progressPercentage = useMemo(() => {
    if (!exercises.length) return 0;
    return Math.round((completedIds.length / exercises.length) * 100);
  }, [completedIds.length, exercises.length]);

  return (
    <div className="page-wrapper-with-sidebar">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="main-content-area">
        <DashboardHeader onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="dashboard-container exercise-page">
          <section className="dashboard-welcome exercise-hero">
            <div>
              <h1 className="dashboard-title">Explora Ejercicios</h1>
              <p className="dashboard-subtitle">
                Realiza ejercicios para mejorar tus habilidades en programación.
              </p>
            </div>
          </section>

          <section className="exercise-summary-grid">
            <article className="exercise-summary-card">
              <div className="exercise-summary-icon">
                <BookOpenCheck size={22} />
              </div>
              <div>
                <strong>{exercises.length}</strong>
                <span>Disponibles</span>
              </div>
            </article>

            <article className="exercise-summary-card filter-card">
              <div className="exercise-summary-icon summary-blue">
                <Filter size={22} />
              </div>
              <div className="filter-card-content">
                <span className="filter-card-label">Filtrar por dificultad</span>
                <select
                  className="difficulty-select"
                  value={activeDifficulty}
                  onChange={(event) =>
                    setActiveDifficulty(event.target.value as ExerciseDifficulty | "all")
                  }
                >
                  <option value="all">Todas</option>
                  <option value="facil">Basica</option>
                  <option value="medio">Intermedia</option>
                  <option value="dificil">Avanzada</option>
                </select>
              </div>
            </article>

            <article className="exercise-summary-card">
              <div className="exercise-summary-icon summary-purple">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <strong>{progressPercentage}%</strong>
                <span>Progreso actual</span>
              </div>
            </article>
          </section>

          {errorMessage && (
            <div className="exercise-feedback error-feedback">
              <AlertCircle size={18} />
              <span>{errorMessage}</span>
            </div>
          )}

          {isLoading ? (
            <div className="exercise-feedback loading-feedback">
              <LoaderCircle size={18} className="spin" />
              <span>Cargando ejercicios del backend...</span>
            </div>
          ) : (
            <section className="exercise-card-grid">
              {filteredExercises.map((exercise) => {
                const isCompleted = completedIds.includes(exercise.id);
                return (
                  <button
                    key={exercise.id}
                    className="exercise-card"
                    onClick={() => navigate(`/ejercicios/${exercise.id}`)}
                  >
                    <div className="exercise-card-top">
                      <span className={`difficulty-badge ${difficultyClassMap[exercise.dificultad]}`}>
                        {getDifficultyLabel(exercise.dificultad)}
                      </span>
                      {isCompleted && <span className="status-pill">Completado</span>}
                    </div>

                    <div className="exercise-card-icon">
                      <BookOpenCheck size={24} />
                    </div>

                    <div className="exercise-card-info">
                      <h2>{exercise.titulo}</h2>
                      <p>{exercise.descripcion}</p>
                    </div>

                    <div className="exercise-card-meta">
                      <span>{exercise.casos_prueba.length} casos de prueba</span>
                      <span>Python</span>
                    </div>
                  </button>
                );
              })}

              {!filteredExercises.length && (
                <div className="empty-exercises-state">
                  <AlertCircle size={18} />
                  <span>No hay ejercicios para la dificultad seleccionada.</span>
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default ExercisePage;
