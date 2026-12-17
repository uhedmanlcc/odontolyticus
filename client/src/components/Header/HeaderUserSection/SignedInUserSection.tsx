import { useAuth } from "@/features/auth";
import { useNavigate } from "react-router-dom";
import Button from "@/components/Button/Button";
import { useToast } from "@/hooks/useToast";

function SignedInUserSection() {
	const { signOut } = useAuth();
	const navigate = useNavigate();
	const toast = useToast();

	return (
		<Button
			onClick={() => {
				void signOut()
					.then(() => navigate("/", { replace: true }))
					.catch((signOutError: unknown) => {
						toast.open(
							"error",
							signOutError instanceof Error
								? signOutError.message
								: "No se pudo cerrar la sesión.",
						);
					});
			}}
		>
			Cerrar sesión
		</Button>
	);
}

export default SignedInUserSection;
