import axios from "axios";
import { getAuthorizationHeader } from "../utils/authSession";

const API_BASE_URL = "http://localhost:8000";

export type ProjectChatSummary = {
  id: string;
  nombre_proyecto: string;
  created_at: string;
  updated_at: string;
  total_mensajes: number;
  ultimo_mensaje?: string | null;
};

export type ProjectChatMessage = {
  id: string;
  role: "user" | "assistant" | string;
  contenido: string;
  created_at: string;
};

type AskProjectChatResponse = {
  reply: string;
};

const getAuthHeaders = () => {
  const authorization = getAuthorizationHeader();
  if (!authorization) {
    throw new Error("No hay una sesion autenticada.");
  }
  return { Authorization: authorization };
};

export const readProjectChats = async () => {
  const response = await axios.get<ProjectChatSummary[]>(`${API_BASE_URL}/proyectos-chat`, {
    headers: getAuthHeaders(),
  });
  return response.data;
};

export const createProjectChat = async (nombreProyecto: string) => {
  const response = await axios.post<ProjectChatSummary>(
    `${API_BASE_URL}/proyectos-chat`,
    { nombre_proyecto: nombreProyecto },
    { headers: getAuthHeaders() }
  );
  return response.data;
};

export const deleteProjectChat = async (chatId: string) => {
  await axios.delete(`${API_BASE_URL}/proyectos-chat/${chatId}`, {
    headers: getAuthHeaders(),
  });
};

export const readProjectChatMessages = async (chatId: string) => {
  const response = await axios.get<ProjectChatMessage[]>(
    `${API_BASE_URL}/proyectos-chat/${chatId}/mensajes`,
    { headers: getAuthHeaders() }
  );
  return response.data;
};

export const askProjectChat = async (chatId: string, pregunta: string) => {
  const response = await axios.post<AskProjectChatResponse>(
    `${API_BASE_URL}/proyectos-chat/${chatId}/mensajes`,
    { pregunta },
    { headers: getAuthHeaders() }
  );
  return response.data.reply;
};
