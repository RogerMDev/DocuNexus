import { NavLink } from 'react-router-dom';
import { LayoutGrid, Database, FolderKanban, BookOpenCheck, Search, Target, ChevronRight, X } from 'lucide-react';
import type { SidebarProps } from "../../types/SideBar/ISideBar";
import Logo from "../../assets/logo.png";
import './Sidebar.css';

// TODO IR REMPLAZANDO A MEDIDA QUE SE VAYAN CREANDO LAS PÁGINAS
const Sidebar = ({ isOpen = false, onClose }: SidebarProps) => {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutGrid },
    { name: 'Lenguajes', path: '/lenguajes', icon: Database },
    { name: 'Proyectos', path: '/proyectos', icon: FolderKanban },
    { name: 'Ejercicios', path: '/ejercicios', icon: BookOpenCheck },
    { name: 'Búsqueda', path: '/busqueda', icon: Search },
    { name: 'Stack Recomendado', path: '/recomendacion-stack', icon: Target },
  ];

  return (
    <>
      <div 
        className={`sidebar-overlay ${isOpen ? 'active' : ''}`} 
        onClick={onClose}
      />

      <aside className={`sidebar-container ${isOpen ? 'open' : ''}`}>
        
        <div className="sidebar-logo">
          <img src={Logo} alt="DocuNexus Logo" />
          <span>DocuNexus</span>
          
          <button className="mobile-close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <NavLink 
                key={index} 
                to={item.path} 
                className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}
                onClick={onClose} 
              >
                <Icon className="menu-icon" size={20} />
                <span className="menu-text">{item.name}</span>
                <ChevronRight className="menu-arrow" size={16} />
              </NavLink>
            );
          })}
        </nav>

      </aside>
    </>
  );
};

export default Sidebar;