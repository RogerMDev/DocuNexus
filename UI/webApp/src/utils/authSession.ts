export type AuthenticatedUser = {
  id: string;
  email: string;
  nombre?: string | null;
  created_at?: string;
};

export type AuthenticatedSession = {
  access_token: string;
  token_type: string;
  usuario: AuthenticatedUser;
};

export const AUTHENTICATED_USER_STORAGE_KEY = "docunexus-auth-user";
export const AUTHENTICATED_SESSION_STORAGE_KEY = "docunexus-auth-session";

export const saveAuthenticatedUser = (user: AuthenticatedUser) => {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(AUTHENTICATED_USER_STORAGE_KEY, JSON.stringify(user));
};

export const saveAuthenticatedSession = (session: AuthenticatedSession) => {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(AUTHENTICATED_SESSION_STORAGE_KEY, JSON.stringify(session));
  saveAuthenticatedUser(session.usuario);
};

export const clearAuthenticatedSession = () => {
  if (typeof window === "undefined") return;

  window.localStorage.removeItem(AUTHENTICATED_SESSION_STORAGE_KEY);
  window.localStorage.removeItem(AUTHENTICATED_USER_STORAGE_KEY);
};

export const readAuthenticatedUser = () => {
  if (typeof window === "undefined") return null as AuthenticatedUser | null;

  try {
    const raw = window.localStorage.getItem(AUTHENTICATED_USER_STORAGE_KEY);
    if (!raw) return null as AuthenticatedUser | null;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null as AuthenticatedUser | null;
    if (typeof parsed.id !== "string" || typeof parsed.email !== "string") {
      return null as AuthenticatedUser | null;
    }

    return parsed as AuthenticatedUser;
  } catch {
    return null as AuthenticatedUser | null;
  }
};

export const readAuthenticatedSession = () => {
  if (typeof window === "undefined") return null as AuthenticatedSession | null;

  try {
    const raw = window.localStorage.getItem(AUTHENTICATED_SESSION_STORAGE_KEY);
    if (!raw) return null as AuthenticatedSession | null;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null as AuthenticatedSession | null;
    if (
      typeof parsed.access_token !== "string" ||
      typeof parsed.token_type !== "string" ||
      !parsed.usuario ||
      typeof parsed.usuario !== "object"
    ) {
      return null as AuthenticatedSession | null;
    }

    return parsed as AuthenticatedSession;
  } catch {
    return null as AuthenticatedSession | null;
  }
};

export const hasAuthenticatedSession = () => readAuthenticatedSession() !== null;

export const getAuthorizationHeader = () => {
  const session = readAuthenticatedSession();
  if (!session?.access_token) return null;
  return `${session.token_type || "Bearer"} ${session.access_token}`;
};
