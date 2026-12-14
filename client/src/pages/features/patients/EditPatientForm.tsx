import { useEffect, useState } from "react";
import { getPatient, updatePatient } from "@/services/patients";
import { useNavigate, useParams } from "react-router-dom";
import type { Patient } from "@/types/patients";
import { useToast } from "@/hooks/useToast";
import Button from "@/components/Button/Button";
import Form from "@/components/Form/Form";
import FormActions from "@/components/Form/FormActions";
import FormField from "@/components/Form/FormField";
import type { SubmitEvent } from "react";
import { MoveLeft } from "lucide-react";

const EditPatientForm = () => {
	const { id } = useParams();
	const [patientData, setPatientData] = useState<Patient | null>(null);
	const toast = useToast();
	const navigate = useNavigate();

	useEffect(() => {
		if (id) {
			getPatient(id)
				.then((patient) => {
					if (!patient) {
						toast.open("error", "Paciente no encontrado.", { duration: null });
					} else {
						setPatientData(patient);
					}
				})
				.catch((error) => {
					console.error("Error al obtener el paciente:", error);
					toast.open("error", "No se pudo cargar el paciente.", { duration: null });
				});
		}
	}, [id, toast]);

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();

		if (!id) {
			toast.open("error", "ID de paciente no válido.", { duration: null });
			return;
		}

		const formData = new FormData(event.currentTarget);
		const patientData = {
			first_name: String(formData.get("first_name") ?? "").trim(),
			last_name: String(formData.get("last_name") ?? "").trim(),
			email: String(formData.get("email") ?? "").trim() || null,
			phone: String(formData.get("phone") ?? "").trim() || null,
			birth_date: String(formData.get("birth_date") ?? "").trim() || null,
		};

		updatePatient(id, patientData)
			.then((updatedPatient) => {
				console.log("Paciente actualizado:", updatedPatient);
				navigate("/home/patients");
				toast.open("success", "Paciente actualizado exitosamente.", { duration: 3000 });
			})
			.catch((error: unknown) => {
				console.error("Error al actualizar el paciente:", error);
				toast.open("error", "No se pudo actualizar el paciente.", { duration: null });
			});
	};

	return (
		<section className="form">
			<Button onClick={() => window.history.back()} variant="transparent">
				<MoveLeft />
				Pacientes
			</Button>
			{/* TODO: unselectable inputs but copyable */}
			<Form onSubmit={handleSubmit}>
				<FormField
					id="first_name"
					name="first_name"
					defaultValue={patientData?.first_name || ""}
					label="Nombre"
					placeholder=" "
				/>
				<FormField
					id="last_name"
					name="last_name"
					defaultValue={patientData?.last_name || ""}
					label="Apellido"
					placeholder=" "
				/>
				<FormField
					id="email"
					name="email"
					type="email"
					defaultValue={patientData?.email || ""}
					label="Correo electrónico"
					placeholder=" "
					fullWidth
				/>
				<FormField
					id="phone"
					name="phone"
					type="tel"
					defaultValue={patientData?.phone || ""}
					label="Teléfono"
					placeholder=" "
				/>
				<FormField
					id="birth_date"
					name="birth_date"
					type="date"
					defaultValue={patientData?.birth_date || ""}
					label="Fecha de nacimiento"
				/>
				<FormActions>
					<Button type="submit">Guardar cambios</Button>
				</FormActions>
			</Form>
		</section>
	);
};

export default EditPatientForm;
