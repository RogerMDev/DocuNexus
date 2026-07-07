import type {
  Exercise,
  ExerciseDifficulty,
  ExerciseLanguage,
  ExerciseLanguageOption,
} from "../types/Exercise/IExercise";
import { readAuthenticatedUser } from "../utils/authSession";

export const EXERCISE_LANGUAGE_OPTIONS: ExerciseLanguageOption[] = [
  { id: "python", label: "Python", runtimeLabel: "Backend listo", accentClass: "python-accent" },
];

export const EXERCISE_PROGRESS_STORAGE_KEY = "docunexus-exercise-progress";

const getExerciseProgressStorageKey = () => {
  const authenticatedUser = readAuthenticatedUser();
  return authenticatedUser?.id
    ? `${EXERCISE_PROGRESS_STORAGE_KEY}:${authenticatedUser.id}`
    : EXERCISE_PROGRESS_STORAGE_KEY;
};

const migrateLegacyExerciseProgressIfNeeded = (storageKey: string) => {
  if (typeof window === "undefined") return;
  if (storageKey === EXERCISE_PROGRESS_STORAGE_KEY) return;
  if (window.localStorage.getItem(storageKey)) return;

  const legacyValue = window.localStorage.getItem(EXERCISE_PROGRESS_STORAGE_KEY);
  if (legacyValue) {
    window.localStorage.setItem(storageKey, legacyValue);
  }
};

export const getDifficultyLabel = (difficulty: ExerciseDifficulty) => {
  if (difficulty === "facil") return "Basica";
  if (difficulty === "dificil") return "Avanzada";
  return "Intermedia";
};

export const normalizeDifficulty = (difficulty: string): ExerciseDifficulty => {
  const normalized = difficulty.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (
    normalized.includes("fac") ||
    normalized.includes("easy") ||
    normalized.includes("beginner") ||
    normalized.includes("basic")
  ) {
    return "facil";
  }
  if (
    normalized.includes("dif") ||
    normalized.includes("hard") ||
    normalized.includes("advanced")
  ) {
    return "dificil";
  }
  if (
    normalized.includes("med") ||
    normalized.includes("intermediate") ||
    normalized.includes("normal")
  ) {
    return "medio";
  }
  return "medio";
};

const inferDifficultyFromContent = (item: {
  titulo: string;
  descripcion: string;
  casos_prueba: Array<{ es_oculto: boolean }>;
}): ExerciseDifficulty => {
  const normalizedText = `${item.titulo} ${item.descripcion}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  let score = 0;

  if (item.casos_prueba.length >= 6) score += 1;
  if (item.casos_prueba.some((testCase) => testCase.es_oculto)) score += 1;

  if (/\b(recursion|recursiv|dp|dynamic programming|backtracking|grafo|graph|heap|arbol|tree|binary search)\b/.test(normalizedText)) {
    score += 2;
  }
  if (/\b(hash|diccionario|set|dos punteros|two pointers|ventana deslizante|sliding window)\b/.test(normalizedText)) {
    score += 1;
  }
  if (/\b(bucle|loop|suma|contador|string|lista|array|condicional)\b/.test(normalizedText)) {
    score -= 1;
  }

  if (score >= 3) return "dificil";
  if (score <= 0) return "facil";
  return "medio";
};

export const buildExerciseStarterCode = (title: string, language: ExerciseLanguage) => {
  if (language !== "python") return "";

  return `# ${title}
# Lee la entrada desde stdin y escribe el resultado final por stdout.

import sys


def resolver(entrada: str):
    # TODO: implementa tu solucion
    return entrada.strip()


if __name__ == "__main__":
    datos = sys.stdin.read()
    print(resolver(datos))
`;
};

export const mapApiExerciseToUi = (item: {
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
}): Exercise => ({
  ...(() => {
    const normalized = normalizeDifficulty(item.dificultad);
    const difficultyLooksUnknown =
      normalized === "medio" &&
      !/med|intermediate|normal|fac|easy|beginner|basic|dif|hard|advanced/i.test(
        item.dificultad
      );
    return {
      dificultad: difficultyLooksUnknown ? inferDifficultyFromContent(item) : normalized,
    };
  })(),
  id: item.id,
  titulo: item.titulo,
  descripcion: item.descripcion,
  categoria: "Ejercicio Backend",
  resumen: item.descripcion,
  casos_prueba: item.casos_prueba.map((testCase, index) => ({
    id: testCase.id ?? `${item.id}-${index}`,
    entrada: testCase.entrada,
    salida_esperada: testCase.salida_esperada,
    es_oculto: testCase.es_oculto,
  })),
  lenguajes: ["python"],
});

export const readCompletedExerciseIds = () => {
  if (typeof window === "undefined") return [] as string[];

  try {
    const storageKey = getExerciseProgressStorageKey();
    migrateLegacyExerciseProgressIfNeeded(storageKey);

    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return [] as string[];

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [] as string[];
  }
};

export const markExerciseAsCompleted = (exerciseId: string) => {
  if (typeof window === "undefined") return;

  const storageKey = getExerciseProgressStorageKey();
  migrateLegacyExerciseProgressIfNeeded(storageKey);

  const currentIds = readCompletedExerciseIds();
  if (currentIds.includes(exerciseId)) return;

  window.localStorage.setItem(storageKey, JSON.stringify([...currentIds, exerciseId]));
};
