import UserSection from "@/components/Header/HeaderUserSection/HeaderUserSection";
import { Link } from "react-router-dom";
import "./Header.css";
import logo from "@/assets/logo.png";
import darkLogo from "@/assets/logo-dark.png";

function Header() {
	return (
		<header className="header">
			<Link
				to="/"
				className="header__home"
				aria-label="Odontolyticus, ir al inicio"
				title="Ir al inicio"
			>
				<img src={logo} alt="" className="header__logo header__logo--light" />
				<img src={darkLogo} alt="" className="header__logo header__logo--dark" />
				<span className="header__brand">Odontolyticus</span>
			</Link>
			{/* TODO: Dark light mode toggle */}
			<UserSection />
		</header>
	);
}

export default Header;
