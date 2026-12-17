import { NavLink } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import "./Sidebar.css";

function Sidebar() {
	return (
		<aside>
			<nav className="sidebar-nav" aria-label="Módulos">
				<NavLink className="sidebar-nav__link" to={ROUTES.patients.list}>
					Pacientes
				</NavLink>
				<NavLink className="sidebar-nav__link" to={ROUTES.calendar}>
					Calendario
				</NavLink>
				<NavLink className="sidebar-nav__link" to={ROUTES.statistics}>
					Estadísticas
				</NavLink>
				<NavLink className="sidebar-nav__link" to={ROUTES.inventory}>
					Inventario
				</NavLink>
			</nav>
		</aside>
	);
}

export default Sidebar;
