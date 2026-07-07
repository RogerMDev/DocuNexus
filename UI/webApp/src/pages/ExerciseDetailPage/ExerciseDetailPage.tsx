import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  LoaderCircle,
  Play,
} from "lucide-react";
import DashboardHeader from "../../components/Headers/DashboardHeader";
import Sidebar from "../../components/SideBar/SideBar";
import {
  buildExerciseStarterCode,
  EXERCISE_LANGUAGE_OPTIONS,
  getDifficultyLabel,
  mapApiExerciseToUi,
  markExerciseAsCompleted,
} from "../../data/exerciseCatalog";
import type {
  Exercise,
  ExerciseDifficulty,
  ExerciseEvaluationResponse,
  ExerciseLanguage,
} from "../../types/Exercise/IExercise";
import "./ExerciseDetailPage.css";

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

const ExerciseDetailPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [evaluationError, setEvaluationError] = useState("");
  const [evaluation, setEvaluation] = useState<ExerciseEvaluationResponse | null>(null);
  const [activeLanguage, setActiveLanguage] = useState<ExerciseLanguage>("python");
  const [code, setCode] = useState("");
  const navigate = useNavigate();
  const { exerciseId } = useParams<{ exerciseId: string }>();

  useEffect(() => {
    const loadExercise = async () => {
      if (!exerciseId) {
        setErrorMessage("No se ha recibido ningun identificador de ejercicio.");
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setErrorMessage("");

      try {
        const response = await axios.get<ApiExercise>(`${API_BASE_URL}/problemas/${exerciseId}`);
        const nextExercise = mapApiExerciseToUi(response.data);
        setExercise(nextExercise);
        setCode(buildExerciseStarterCode(nextExercise.titulo, "python"));
      } catch {
        setExercise(null);
        setErrorMessage("No se ha podido cargar el ejercicio solicitado desde el backend.");
      } finally {
        setIsLoading(false);
      }
    };

    void loadExercise();
  }, [exerciseId]);

  const visibleCases = useMemo(() => {
    return exercise?.casos_prueba.filter((testCase) => !testCase.es_oculto) ?? [];
  }, [exercise]);

  const hiddenCasesCount = useMemo(() => {
    return exercise?.casos_prueba.filter((testCase) => testCase.es_oculto).length ?? 0;
  }, [exercise]);

  const handleEvaluate = async () => {
    if (!exercise) return;

    setIsEvaluating(true);
    setEvaluationError("");

    try {
      const response = await axios.post<ExerciseEvaluationResponse>(
        `${API_BASE_URL}/problemas/${exercise.id}/evaluar`,
        {
          codigo: code,
          lenguaje: activeLanguage,
        }
      );

      setEvaluation(response.data);
      if (response.data.aprobado) {
        markExerciseAsCompleted(exercise.id);
      }
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.detail || "No se pudo evaluar el ejercicio."
        : "No se pudo evaluar el ejercicio.";
      setEvaluation(null);
      setEvaluationError(String(message));
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="page-wrapper-with-sidebar">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="main-content-area">
        <DashboardHeader onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="dashboard-container exercise-detail-page">
          <section className="dashboard-welcome detail-header">
            <button className="back-btn" onClick={() => navigate("/ejercicios")}>
              <ArrowLeft size={18} /> Volver a ejercicios
            </button>
            <h1 className="dashboard-title">
              {exercise ? exercise.titulo : "Detalle del ejercicio"}
            </h1>
            <p className="dashboard-subtitle">
              {exercise
                ? "Selecciona el lenguaje disponible, revisa el enunciado y resuelve el ejercicio desde el editor."
                : "Cargando informacion del ejercicio desde el backend."}
            </p>
          </section>

          {isLoading && (
            <div className="detail-feedback loading-feedback">
              <LoaderCircle size={18} className="spin" />
              <span>Cargando ejercicio...</span>
            </div>
          )}

          {errorMessage && (
            <div className="detail-feedback error-feedback">
              <AlertCircle size={18} />
              <span>{errorMessage}</span>
            </div>
          )}

          {!isLoading && exercise && (
            <>
              <section className="exercise-detail-summary">
                <article className="detail-pill-card">
                  <div className="detail-pill-icon">
                    <BookOpenCheck size={20} />
                  </div>
                  <div>
                    <strong>{exercise.casos_prueba.length}</strong>
                    <span>Casos de prueba</span>
                  </div>
                </article>

                <article className="detail-pill-card">
                  <div className="detail-pill-icon summary-blue">
                    <AlertCircle size={20} />
                  </div>
                  <div>
                    <strong>{getDifficultyLabel(exercise.dificultad)}</strong>
                    <span>Dificultad</span>
                  </div>
                </article>

                <article className="detail-pill-card language-selector-card">
                  <div className="detail-pill-icon summary-purple">
                    <CheckCircle2 size={20} />
                  </div>
                  <div className="language-selector-content">
                    <span>Lenguaje disponible</span>
                    <div className="language-selector-row">
                      {EXERCISE_LANGUAGE_OPTIONS.map((language) => (
                        <button
                          key={language.id}
                          className={`language-option ${activeLanguage === language.id ? "active" : ""}`}
                          onClick={() => setActiveLanguage(language.id)}
                        >
                          {language.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              </section>

              <section className="exercise-detail-layout">
                <article className="exercise-statement-card">
                  <div className="statement-heading">
                    <h2>{exercise.titulo}</h2>
                    <span className={`difficulty-badge ${difficultyClassMap[exercise.dificultad]}`}>
                      {getDifficultyLabel(exercise.dificultad)}
                    </span>
                  </div>

                  <p className="statement-description">{exercise.descripcion}</p>

                  <div className="statement-panel">
                    <h3>Enunciado</h3>
                    <p>
                      Implementa una solucion que lea la entrada desde <code>stdin</code> y devuelva la
                      salida exacta esperada por los casos de prueba del backend.
                    </p>
                    <ul>
                      <li>Respeta formato de espacios, saltos de linea y tipo de salida.</li>
                      <li>Empieza probando con los casos visibles.</li>
                      <li>Ten en cuenta que hay casos ocultos para validar bordes.</li>
                    </ul>
                  </div>

                  <div className="statement-panel">
                    <h3>Casos visibles</h3>
                    <div className="testcase-list">
                      {visibleCases.map((testCase) => (
                        <div key={testCase.id} className="testcase-card">
                          <strong>Entrada</strong>
                          <code>{testCase.entrada || "Sin entrada"}</code>
                          <strong>Salida esperada</strong>
                          <code>{testCase.salida_esperada}</code>
                        </div>
                      ))}

                      {!visibleCases.length && (
                        <div className="hidden-cases-banner">
                          No hay casos visibles configurados para este ejercicio.
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="hidden-cases-banner">
                    {hiddenCasesCount} casos ocultos adicionales se ejecutaran durante la evaluacion.
                  </div>
                </article>

                <article className="exercise-editor-card">
                  <div className="editor-header">
                    <div>
                      <h3>Editor de codigo</h3>
                      <p>Lenguaje activo: Python</p>
                    </div>
                    <button className="run-button" onClick={handleEvaluate} disabled={isEvaluating}>
                      {isEvaluating ? <LoaderCircle size={16} className="spin" /> : <Play size={16} />}
                      <span>Evaluar</span>
                    </button>
                  </div>

                  <textarea
                    className="exercise-code-editor"
                    value={code}
                    onChange={(event) => setCode(event.target.value)}
                    spellCheck={false}
                  />

                  <div className="editor-footer-note">
                    La evaluacion actual del backend esta preparada para Python.
                  </div>
                </article>
              </section>

              <article className="exercise-results-card">
                <div className="results-heading">
                  <div>
                    <h3>Resultado de evaluacion</h3>
                    <p>Consulta el estado general y el detalle por caso de prueba.</p>
                  </div>
                  {evaluation && (
                    <span className={`evaluation-status ${evaluation.aprobado ? "success" : "error"}`}>
                      {evaluation.aprobado ? "Aprobado" : "Pendiente de corregir"}
                    </span>
                  )}
                </div>

                {evaluationError && <div className="detail-feedback error-feedback">{evaluationError}</div>}

                {!evaluation && !evaluationError && (
                  <div className="detail-feedback neutral-feedback">
                    Ejecuta la evaluacion para ver si la solucion pasa los tests del backend.
                  </div>
                )}

                {evaluation && (
                  <div className="evaluation-grid">
                    {evaluation.resultados.map((result, index) => (
                      <div
                        key={`${exercise.id}-result-${index}`}
                        className={`evaluation-card ${result.es_correcto ? "correct" : "incorrect"}`}
                      >
                        <div className="evaluation-card-top">
                          <strong>{result.es_oculto ? `Caso oculto ${index + 1}` : `Caso visible ${index + 1}`}</strong>
                          <span>{result.es_correcto ? "OK" : "Fallo"}</span>
                        </div>
                        <p>{result.error || "Coincide con la salida esperada."}</p>
                        <code>{result.salida_obtenida || (result.es_oculto ? "Resultado oculto" : "Sin salida")}</code>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default ExerciseDetailPage;