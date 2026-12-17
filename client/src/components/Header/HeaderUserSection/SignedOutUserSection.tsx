import { useAuth } from "@/features/auth";
import Button from "@/components/Button/Button";
import { useNavigate } from "react-router-dom";
import "./SignedOutUserSection.css";

function SignedOutUserSection() {
	const navigate = useNavigate();
	const { startDemoSession } = useAuth();

	return (
		<div className="signed-out-user-section__actions">
			<Button
				onClick={() => {
					startDemoSession();
					navigate("/home");
				}}
				variant="transparent"
			>
				Iniciar sesión
			</Button>
			<Button>Crear cuenta</Button>
		</div>
	);
}

export default SignedOutUserSection;
