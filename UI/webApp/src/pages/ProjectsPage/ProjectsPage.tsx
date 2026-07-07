import { useEffect, useMemo, useState } from "react";
import { FolderPlus, MessageSquarePlus, SendHorizontal, Trash2 } from "lucide-react";
import DashboardHeader from "../../components/Headers/DashboardHeader";
import Sidebar from "../../components/SideBar/SideBar";
import {
  askProjectChat,
  createProjectChat,
  deleteProjectChat,
  readProjectChatMessages,
  readProjectChats,
  type ProjectChatMessage,
  type ProjectChatSummary,
} from "../../data/projectChatActivity";
import "./ProjectsPage.css";

const formatDateTime = (value?: string) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("es-ES", {
    dateStyle: "short",
    timeStyle: "short",
  });
};

const uniqueChatsById = (items: ProjectChatSummary[]) => {
  const uniqueMap = new Map<string, ProjectChatSummary>();
  for (const item of items) {
    if (!uniqueMap.has(item.id)) uniqueMap.set(item.id, item);
  }
  return [...uniqueMap.values()];
};

const ProjectsPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [chats, setChats] = useState<ProjectChatSummary[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ProjectChatMessage[]>([]);
  const [question, setQuestion] = useState("");
  const [newProjectName, setNewProjectName] = useState("");
  const [isNewChatFormOpen, setIsNewChatFormOpen] = useState(false);
  const [isLoadingChats, setIsLoadingChats] = useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isDeletingChat, setIsDeletingChat] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const activeChat = useMemo(
    () => chats.find((chat) => chat.id === activeChatId) ?? null,
    [chats, activeChatId]
  );

  useEffect(() => {
    const loadChats = async () => {
      try {
        setIsLoadingChats(true);
        const fetchedChats = uniqueChatsById(await readProjectChats());
        setChats(fetchedChats);
        setActiveChatId((current) => current ?? fetchedChats[0]?.id ?? null);
      } catch (error: any) {
        const detail = error?.response?.data?.detail;
        setErrorMessage(typeof detail === "string" ? detail : "No se pudieron cargar tus chats.");
      } finally {
        setIsLoadingChats(false);
      }
    };

    void loadChats();
  }, []);

  useEffect(() => {
    if (!activeChatId) {
      setMessages([]);
      return;
    }

    const loadMessages = async () => {
      try {
        setIsLoadingMessages(true);
        const fetchedMessages = await readProjectChatMessages(activeChatId);
        setMessages(fetchedMessages);
      } catch (error: any) {
        const detail = error?.response?.data?.detail;
        setErrorMessage(
          typeof detail === "string" ? detail : "No se pudo cargar la conversacion del proyecto."
        );
      } finally {
        setIsLoadingMessages(false);
      }
    };

    void loadMessages();
  }, [activeChatId]);

  const refreshChats = async () => {
    const fetchedChats = uniqueChatsById(await readProjectChats());
    setChats(fetchedChats);
    setActiveChatId((current) => current ?? fetchedChats[0]?.id ?? null);
  };

  const handleCreateChat = async () => {
    const projectName = newProjectName.trim();
    if (!projectName) {
      setErrorMessage("Escribe un nombre de proyecto para iniciar el chat.");
      return;
    }

    try {
      setErrorMessage("");
      const createdChat = await createProjectChat(projectName);
      setChats((current) => [createdChat, ...current]);
      setActiveChatId(createdChat.id);
      setMessages([]);
      setNewProjectName("");
      setIsNewChatFormOpen(false);
    } catch (error: any) {
      const detail = error?.response?.data?.detail;
      setErrorMessage(typeof detail === "string" ? detail : "No se pudo crear el chat.");
    }
  };

  const handleSend = async () => {
    if (!activeChatId || isSending) return;

    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) return;

    const timestamp = new Date().toISOString();
    const optimisticUserMessage: ProjectChatMessage = {
      id: `local-user-${Date.now()}`,
      role: "user",
      contenido: trimmedQuestion,
      created_at: timestamp,
    };

    setMessages((current) => [...current, optimisticUserMessage]);
    setQuestion("");
    setIsSending(true);
    setErrorMessage("");

    try {
      const reply = await askProjectChat(activeChatId, trimmedQuestion);
      setMessages((current) => [
        ...current,
        {
          id: `local-assistant-${Date.now()}`,
          role: "assistant",
          contenido: reply,
          created_at: new Date().toISOString(),
        },
      ]);
      await refreshChats();
    } catch (error: any) {
      const detail = error?.response?.data?.detail;
      setErrorMessage(typeof detail === "string" ? detail : "No se pudo enviar la pregunta.");
      setMessages((current) =>
        current.filter((message) => message.id !== optimisticUserMessage.id)
      );
      setQuestion(trimmedQuestion);
    } finally {
      setIsSending(false);
    }
  };

  const handleDeleteActiveChat = async () => {
    if (!activeChat || isDeletingChat) return;
    const shouldDelete = window.confirm(
      `Se eliminara el chat del proyecto "${activeChat.nombre_proyecto}". Esta accion no se puede deshacer.`
    );
    if (!shouldDelete) return;

    try {
      setIsDeletingChat(true);
      setErrorMessage("");
      await deleteProjectChat(activeChat.id);

      const remainingChats = chats.filter((chat) => chat.id !== activeChat.id);
      setChats(remainingChats);
      setActiveChatId(remainingChats[0]?.id ?? null);
      if (!remainingChats.length) {
        setMessages([]);
      }
    } catch (error: any) {
      const detail = error?.response?.data?.detail;
      setErrorMessage(typeof detail === "string" ? detail : "No se pudo eliminar el chat.");
    } finally {
      setIsDeletingChat(false);
    }
  };

  return (
    <div className="page-wrapper-with-sidebar">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="main-content-area">
        <DashboardHeader onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="dashboard-container projects-page">
          <section className="dashboard-welcome">
            <h1 className="dashboard-title">Proyectos</h1>
            <p className="dashboard-subtitle">
              Inicia un chat por proyecto y guarda todo el contexto de preguntas y respuestas.
            </p>
          </section>

          <section className="projects-layout">
            <aside className="projects-sidebar">
              <div className="projects-sidebar-header">
                <h2>Chats</h2>
                <button
                  type="button"
                  className="projects-new-chat-btn"
                  onClick={() => setIsNewChatFormOpen((current) => !current)}
                >
                  <MessageSquarePlus size={16} />
                  Nuevo
                </button>
              </div>

              {isNewChatFormOpen && (
                <div className="projects-new-chat-panel">
                  <label htmlFor="project-name">Nombre del proyecto</label>
                  <input
                    id="project-name"
                    value={newProjectName}
                    onChange={(event) => setNewProjectName(event.target.value)}
                    placeholder="Ej. Plataforma de reservas"
                  />
                  <button type="button" className="projects-create-btn" onClick={handleCreateChat}>
                    <FolderPlus size={16} />
                    Crear chat
                  </button>
                </div>
              )}

              <div className="projects-chat-list">
                {isLoadingChats ? (
                  <div className="projects-empty">Cargando chats...</div>
                ) : chats.length ? (
                  chats.map((chat) => (
                    <button
                      type="button"
                      key={chat.id}
                      className={`projects-chat-item ${chat.id === activeChatId ? "active" : ""}`}
                      onClick={() => setActiveChatId(chat.id)}
                    >
                      <div className="projects-chat-top">
                        <strong>{chat.nombre_proyecto}</strong>
                        <span>{chat.total_mensajes}</span>
                      </div>
                      <p>{chat.ultimo_mensaje?.slice(0, 90) || "Sin mensajes todavia."}</p>
                      <small>{formatDateTime(chat.updated_at)}</small>
                    </button>
                  ))
                ) : (
                  <div className="projects-empty">
                    No tienes chats. Crea uno nuevo para empezar.
                  </div>
                )}
              </div>
            </aside>

            <section className="projects-chat-panel">
              <div className="projects-chat-header">
                <h2>{activeChat?.nombre_proyecto || "Selecciona o crea un proyecto"}</h2>
                {activeChat && (
                  <div className="projects-chat-header-actions">
                    <span>Ultima actividad: {formatDateTime(activeChat.updated_at)}</span>
                    <button
                      type="button"
                      className="projects-delete-chat-btn"
                      onClick={handleDeleteActiveChat}
                      disabled={isDeletingChat}
                    >
                      <Trash2 size={14} />
                      {isDeletingChat ? "Eliminando..." : "Eliminar chat"}
                    </button>
                  </div>
                )}
              </div>

              <div className="projects-chat-messages">
                {!activeChat ? (
                  <div className="projects-empty projects-chat-empty">
                    Crea un chat nuevo e indica el nombre del proyecto para comenzar.
                  </div>
                ) : isLoadingMessages ? (
                  <div className="projects-empty projects-chat-empty">Cargando conversacion...</div>
                ) : messages.length ? (
                  messages.map((message) => (
                    <article
                      key={message.id}
                      className={`projects-message-bubble ${
                        message.role === "assistant" ? "assistant" : "user"
                      }`}
                    >
                      <p>{message.contenido}</p>
                      <small>{formatDateTime(message.created_at)}</small>
                    </article>
                  ))
                ) : (
                  <div className="projects-empty projects-chat-empty">
                    Todavia no hay mensajes. Haz tu primera pregunta.
                  </div>
                )}
              </div>

              <div className="projects-chat-composer">
                <textarea
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder={
                    activeChat
                      ? "Pregunta sobre arquitectura, tareas, bugs o siguientes pasos del proyecto..."
                      : "Primero crea o selecciona un chat de proyecto."
                  }
                  disabled={!activeChat || isSending}
                  rows={4}
                />
                <button type="button" onClick={handleSend} disabled={!activeChat || isSending}>
                  <SendHorizontal size={16} />
                  {isSending ? "Enviando..." : "Enviar"}
                </button>
              </div>

              {errorMessage && (
                <div className="projects-error-message">
                  <p>{errorMessage}</p>
                </div>
              )}
            </section>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ProjectsPage;
