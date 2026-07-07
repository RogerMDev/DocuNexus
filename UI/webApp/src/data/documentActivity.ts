import axios from "axios";
import { FRAMEWORK_CATALOG } from "./frameworkCatalog";
import { LANGUAGE_CATALOG } from "./languageCatalog";
import { readAuthenticatedSession, readAuthenticatedUser } from "../utils/authSession";

export type RecentDocumentEntry = {
  id: string;
  nombre: string;
  lenguaje: string;
  tipo: string;
  logoUrl?: string;
  markdownPath: string;
  route: string;
  openedAt: string;
};

type ApiDocumento = {
  id: string;
  proyecto_id: string | null;
  autor_id: string;
  lenguaje_id: string | null;
  titulo: string;
  descripcion_corta: string | null;
  created_at: string;
  updated_at: string;
};

type StoredFrameworkMetadata = {
  source: "framework-catalog";
  frameworkId: string;
  lenguaje: string;
  tipo: string;
  markdownPath: string;
  route: string;
};

const API_BASE_URL = "http://localhost:8000";
const DOCUMENT_TRACKING_SOURCE = "framework-catalog";
const USER_DOCUMENT_FETCH_LIMIT = 1000;
const RECENT_DOCUMENT_FETCH_LIMIT = 20;

const getFrameworkLogoFromMarkdown = (markdown: string) => {
  const match = markdown.match(/!\[[^\]]*\]\(([^)]+)\)/);
  return match?.[1] ?? undefined;
};

const getAuthorizationHeaders = () => {
  const session = readAuthenticatedSession();
  if (!session?.access_token) {
    return undefined;
  }

  return {
    Authorization: `Bearer ${session.access_token}`,
  };
};

const buildFrameworkRoute = (frameworkId: string) => {
  const framework = FRAMEWORK_CATALOG.find((item) => item.id === frameworkId);
  if (!framework) return "/frameworks";

  const documentSlug = framework.docAliases?.[0] ?? framework.nombre.toLowerCase();
  const query = new URLSearchParams();
  query.set("doc", documentSlug);
  query.set("lang", framework.lenguaje);
  return `/frameworks?${query.toString()}`;
};

const buildStoredFrameworkMetadata = (
  document: Omit<RecentDocumentEntry, "openedAt">
): StoredFrameworkMetadata => ({
  source: DOCUMENT_TRACKING_SOURCE,
  frameworkId: document.id,
  lenguaje: document.lenguaje,
  tipo: document.tipo,
  markdownPath: document.markdownPath,
  route: document.route,
});

const parseStoredFrameworkMetadata = (value: string | null) => {
  if (!value) return null as StoredFrameworkMetadata | null;

  try {
    const parsed = JSON.parse(value) as Partial<StoredFrameworkMetadata>;
    if (
      parsed?.source !== DOCUMENT_TRACKING_SOURCE ||
      typeof parsed.frameworkId !== "string" ||
      typeof parsed.lenguaje !== "string" ||
      typeof parsed.tipo !== "string" ||
      typeof parsed.markdownPath !== "string" ||
      typeof parsed.route !== "string"
    ) {
      return null as StoredFrameworkMetadata | null;
    }

    return parsed as StoredFrameworkMetadata;
  } catch {
    return null as StoredFrameworkMetadata | null;
  }
};

const isTrackedFrameworkDocument = (document: ApiDocumento, autorId: string) => {
  if (document.autor_id !== autorId) return false;

  const metadata = parseStoredFrameworkMetadata(document.descripcion_corta);
  if (metadata?.source === DOCUMENT_TRACKING_SOURCE) return true;

  return FRAMEWORK_CATALOG.some((framework) => framework.nombre === document.titulo);
};

const mapApiDocumentToRecentEntry = (document: ApiDocumento): RecentDocumentEntry => {
  const storedMetadata = parseStoredFrameworkMetadata(document.descripcion_corta);
  const matchedFramework =
    (storedMetadata?.frameworkId
      ? FRAMEWORK_CATALOG.find((item) => item.id === storedMetadata.frameworkId)
      : null) ??
    FRAMEWORK_CATALOG.find((item) => item.nombre === document.titulo);

  return {
    id: storedMetadata?.frameworkId ?? matchedFramework?.id ?? document.id,
    nombre: document.titulo,
    lenguaje: storedMetadata?.lenguaje ?? matchedFramework?.lenguaje ?? "documentacion",
    tipo: storedMetadata?.tipo ?? matchedFramework?.tipo ?? "framework",
    logoUrl:
      (matchedFramework ? getFrameworkLogoFromMarkdown(matchedFramework.markdown) : undefined) ??
      LANGUAGE_CATALOG.find(
        (language) =>
          language.slug === (storedMetadata?.lenguaje ?? matchedFramework?.lenguaje ?? "")
      )?.logoUrl,
    markdownPath:
      storedMetadata?.markdownPath ?? matchedFramework?.markdownPath ?? document.titulo,
    route:
      storedMetadata?.route ??
      (matchedFramework ? buildFrameworkRoute(matchedFramework.id) : "/frameworks"),
    openedAt: document.updated_at,
  };
};

const fetchUserTrackedDocuments = async (autorId: string) => {
  const response = await axios.get<ApiDocumento[]>(`${API_BASE_URL}/documentos`, {
    params: {
      skip: 0,
      limit: USER_DOCUMENT_FETCH_LIMIT,
    },
    headers: getAuthorizationHeaders(),
  });

  return response.data.filter((document) => isTrackedFrameworkDocument(document, autorId));
};

export const readRecentDocuments = async () => {
  const authenticatedUser = readAuthenticatedUser();
  if (!authenticatedUser?.id) return [] as RecentDocumentEntry[];

  const response = await axios.get<ApiDocumento[]>(`${API_BASE_URL}/documentos/recientes`, {
    params: {
      autor_id: authenticatedUser.id,
      limit: RECENT_DOCUMENT_FETCH_LIMIT,
    },
    headers: getAuthorizationHeaders(),
  });

  return response.data
    .filter((document) => isTrackedFrameworkDocument(document, authenticatedUser.id))
    .map(mapApiDocumentToRecentEntry);
};

export const recordOpenedDocument = async (
  document: Omit<RecentDocumentEntry, "openedAt"> & { openedAt?: string }
) => {
  const authenticatedUser = readAuthenticatedUser();
  if (!authenticatedUser?.id) return;

  const trackedDocuments = await fetchUserTrackedDocuments(authenticatedUser.id);
  const matchingTrackedDocument = trackedDocuments.find((trackedDocument) => {
    const metadata = parseStoredFrameworkMetadata(trackedDocument.descripcion_corta);
    if (metadata?.frameworkId) {
      return metadata.frameworkId === document.id;
    }

    return trackedDocument.titulo === document.nombre;
  });

  const payload = {
    autor_id: authenticatedUser.id,
    proyecto_id: null,
    lenguaje_id: null,
    titulo: document.nombre,
    descripcion_corta: JSON.stringify(buildStoredFrameworkMetadata(document)),
  };

  if (matchingTrackedDocument) {
    await axios.put(`${API_BASE_URL}/documentos/${matchingTrackedDocument.id}`, payload, {
      headers: getAuthorizationHeaders(),
    });
    return;
  }

  await axios.post(`${API_BASE_URL}/documentos`, payload, {
    headers: getAuthorizationHeaders(),
  });
};

export const formatRelativeOpenedAt = (value: string) => {
  const openedAt = new Date(value);
  if (Number.isNaN(openedAt.getTime())) return "Hace un momento";

  const diffMs = Date.now() - openedAt.getTime();
  const minuteMs = 60 * 1000;
  const hourMs = 60 * minuteMs;
  const dayMs = 24 * hourMs;

  if (diffMs < minuteMs) return "Hace un momento";
  if (diffMs < hourMs) {
    const minutes = Math.max(1, Math.floor(diffMs / minuteMs));
    return `Hace ${minutes} min`;
  }
  if (diffMs < dayMs) {
    const hours = Math.max(1, Math.floor(diffMs / hourMs));
    return `Hace ${hours} hora${hours === 1 ? "" : "s"}`;
  }
  if (diffMs < 7 * dayMs) {
    const days = Math.max(1, Math.floor(diffMs / dayMs));
    return `Hace ${days} dia${days === 1 ? "" : "s"}`;
  }

  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
  }).format(openedAt);
};
