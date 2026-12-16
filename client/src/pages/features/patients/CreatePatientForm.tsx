import Button from "@/components/Button/Button";
import { type SubmitEvent } from "react";
import { createPatient } from "@/services/patients";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/useToast";
import Form from "@/components/Form/Form";
import FormActions from "@/components/Form/FormActions";
import FormField from "@/components/Form/FormField";
import { MoveLeft } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const CreatePatientForm = () => {
	const navigate = useNavigate();
	const toast = useToast();
	const queryClient = useQueryClient();

	const createMutation = useMutation({
		mutationFn: createPatient,
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["patients"] });
			navigate("/home/patients");
			toast.open("success", "Paciente creado exitosamente.", { duration: 3000 });
		},
		onError: (error) => {
			console.error("Error al crear el paciente:", error);
			toast.open("error", "No se pudo crear el paciente.", { duration: null });
		},
	});

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (createMutation.isPending) return;

		const formData = new FormData(event.currentTarget);
		const patientData = {
			first_name: String(formData.get("first_name") ?? "").trim(),
			last_name: String(formData.get("last_name") ?? "").trim(),
			email: String(formData.get("email") ?? "").trim() || null,
			phone: String(formData.get("phone") ?? "").trim() || null,
			birth_date: String(formData.get("birth_date") ?? "").trim() || null,
		};

		createMutation.mutate(patientData);
	};

	return (
		<section className="form">
			<Button onClick={() => window.history.back()} variant="transparent">
				<MoveLeft />
				Pacientes
			</Button>

			<Form onSubmit={handleSubmit}>
				<FormField
					id="first_name"
					name="first_name"
					type="text"
					label="Nombre"
					placeholder=" "
					required
				/>
				<FormField
					id="last_name"
					name="last_name"
					type="text"
					label="Apellido"
					placeholder=" "
					required
				/>
				<FormField
					id="email"
					name="email"
					type="email"
					label="Correo electrónico"
					placeholder=" "
					fullWidth
				/>
				<FormField id="phone" name="phone" type="tel" label="Teléfono" placeholder=" " />
				<FormField
					id="birth_date"
					name="birth_date"
					type="date"
					label="Fecha de nacimiento"
				/>

				<FormActions>
					<Button type="submit" disabled={createMutation.isPending}>
						Crear paciente
					</Button>
				</FormActions>
			</Form>
		</section>
	);
};

export default CreatePatientForm;
