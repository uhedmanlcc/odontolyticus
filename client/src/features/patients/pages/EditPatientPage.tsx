import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "@/hooks/useToast";
import Button from "@/components/Button/Button";
import Form from "@/components/Form/Form";
import FormActions from "@/components/Form/FormActions";
import FormField from "@/components/Form/FormField";
import type { SubmitEvent } from "react";
import { MoveLeft } from "lucide-react";
import { usePatient } from "@/features/patients/hooks/usePatient";
import { useUpdatePatient } from "@/features/patients/hooks/useUpdatePatient";
import { ROUTES } from "@/app/routes";
import type { ReplacePatientInput } from "@odontolyticus/shared";

const EditPatientPage = () => {
	const { id } = useParams();
	const toast = useToast();
	const navigate = useNavigate();
	const { data: patient } = usePatient(id);
	const replaceMutation = useUpdatePatient();

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (replaceMutation.isPending) return;

		if (!id) {
			toast.open("error", "ID de paciente no válido.", { duration: null });
			return;
		}

		const formData = new FormData(event.currentTarget);
		const patientData: ReplacePatientInput = {
			first_name: String(formData.get("first_name") ?? "").trim(),
			last_name: String(formData.get("last_name") ?? "").trim(),
			email: String(formData.get("email") ?? "").trim() || null,
			phone: String(formData.get("phone") ?? "").trim() || null,
			birth_date: String(formData.get("birth_date") ?? "").trim() || null,
		};

		replaceMutation.mutate(
			{ id, patient: patientData },
			{ onSuccess: () => navigate(ROUTES.patients.list) },
		);
	};

	return (
		<section className="form">
			<Button onClick={() => window.history.back()} variant="transparent">
				<MoveLeft />
				Pacientes
			</Button>
			{/* TODO: unselectable inputs but copyable */}
			{/* TODO: show error / skeleton or loading / not found */}
			<Form onSubmit={handleSubmit}>
				<FormField
					id="first_name"
					name="first_name"
					defaultValue={patient?.first_name || ""}
					label="Nombre"
					placeholder=" "
				/>
				<FormField
					id="last_name"
					name="last_name"
					defaultValue={patient?.last_name || ""}
					label="Apellido"
					placeholder=" "
				/>
				<FormField
					id="email"
					name="email"
					type="email"
					defaultValue={patient?.email || ""}
					label="Correo electrónico"
					placeholder=" "
					fullWidth
				/>
				<FormField
					id="phone"
					name="phone"
					type="tel"
					defaultValue={patient?.phone || ""}
					label="Teléfono"
					placeholder=" "
				/>
				<FormField
					id="birth_date"
					name="birth_date"
					type="date"
					defaultValue={patient?.birth_date || ""}
					label="Fecha de nacimiento"
				/>
				<FormActions>
					<Button type="submit" disabled={replaceMutation.isPending}>
						Guardar cambios
					</Button>
				</FormActions>
			</Form>
		</section>
	);
};

export default EditPatientPage;
