import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, LogOut, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./DashboardHeader.css";
import type { BasicHeaderProps } from "../../types/Header/IDashboardHeader";
import {
  clearAuthenticatedSession,
  readAuthenticatedUser,
} from "../../utils/authSession";

const DashboardHeader = ({ onMenuClick }: BasicHeaderProps) => {
  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const authenticatedUser = readAuthenticatedUser();

  const displayName = useMemo(() => {
    const trimmedName = authenticatedUser?.nombre?.trim();
    if (trimmedName) return trimmedName;
    if (authenticatedUser?.email) return authenticatedUser.email;
    return "Usuario";
  }, [authenticatedUser]);

  const avatarLabel = useMemo(() => {
    const source = displayName.trim();
    return source.charAt(0).toUpperCase() || "U";
  }, [displayName]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleLogout = () => {
    clearAuthenticatedSession();
    setIsUserMenuOpen(false);
    navigate("/login", {
      replace: true,
      state: { message: "Sesion cerrada correctamente." },
    });
  };

  return (
    <header className="header-container">
      <div className="header-content">
        <div className="header-leading">
          {onMenuClick && (
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={onMenuClick}
              aria-label="Abrir menu"
            >
              <Menu size={24} />
            </button>
          )}
        </div>

        <div className="user-profile-section" ref={menuRef}>
          <button
            type="button"
            className={`user-menu-trigger ${isUserMenuOpen ? "open" : ""}`}
            onClick={() => setIsUserMenuOpen((current) => !current)}
            aria-haspopup="menu"
            aria-expanded={isUserMenuOpen}
            aria-label="Abrir menu de usuario"
          >
            <div className="user-avatar" aria-hidden="true">
              <span>{avatarLabel}</span>
            </div>

            <div className="user-copy">
              <span className="user-name">{displayName}</span>
              <span className="user-role">Sesion activa</span>
            </div>

            <ChevronDown size={18} className="user-menu-chevron" />
          </button>

          {isUserMenuOpen && (
            <div className="user-dropdown-menu" role="menu" aria-label="Menu de usuario">
              <div className="user-dropdown-summary">
                <span className="user-dropdown-name">{displayName}</span>
                {authenticatedUser?.email && (
                  <span className="user-dropdown-email">{authenticatedUser.email}</span>
                )}
              </div>

              <button
                type="button"
                className="user-dropdown-item"
                onClick={handleLogout}
                role="menuitem"
              >
                <LogOut size={16} />
                <span>Cerrar sesion</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
