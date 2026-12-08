import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside>
      <nav className="sidebar-nav" aria-label="Módulos">
        <NavLink className="sidebar-nav__link" to="/home/patients">
          Pacientes
        </NavLink>
        <NavLink className="sidebar-nav__link" to="/home/calendar">
          Calendario
        </NavLink>
        <NavLink className="sidebar-nav__link" to="/home/statistics">
          Estadísticas
        </NavLink>
        <NavLink className="sidebar-nav__link" to="/home/inventory">
          Inventario
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
