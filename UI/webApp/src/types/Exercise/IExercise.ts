export type ExerciseDifficulty = "facil" | "medio" | "dificil";

export type ExerciseLanguage = "python";

export interface ExerciseTestCase {
  id: string;
  entrada: string;
  salida_esperada: string;
  es_oculto: boolean;
}

export interface ExerciseLanguageOption {
  id: ExerciseLanguage;
  label: string;
  runtimeLabel: string;
  accentClass: string;
}

export interface ExerciseCodeTemplate {
  python: string;
}

export interface Exercise {
  id: string;
  titulo: string;
  descripcion: string;
  dificultad: ExerciseDifficulty;
  categoria: string;
  resumen: string;
  casos_prueba: ExerciseTestCase[];
  lenguajes: ExerciseLanguage[];
}

export interface ExerciseEvaluationResult {
  es_correcto: boolean;
  es_oculto: boolean;
  salida_obtenida?: string | null;
  error?: string | null;
}

export interface ExerciseEvaluationResponse {
  aprobado: boolean;
  resultados: ExerciseEvaluationResult[];
}