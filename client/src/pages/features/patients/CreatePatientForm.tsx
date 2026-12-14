import Button from "@/components/Button/Button";
import "./CreatePatientForm.css";
import type { SubmitEvent } from "react";
import { createPatient } from "@/services/patients";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/useToast";

const CreatePatientForm = () => {
	const navigate = useNavigate();
	const toast = useToast();

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		const formData = new FormData(event.currentTarget);
		const patientData = {
			first_name: String(formData.get("first_name") ?? "").trim(),
			last_name: String(formData.get("last_name") ?? "").trim(),
			email: String(formData.get("email") ?? "").trim() || null,
			phone: String(formData.get("phone") ?? "").trim() || null,
			birth_date: String(formData.get("birth_date") ?? "").trim() || null,
		};

		createPatient(patientData)
			.then((newPatient) => {
				console.log("Paciente creado:", newPatient);
				navigate("/home/patients");
				toast.open("success", "Paciente creado exitosamente.", { duration: 3000 });
			})
			.catch((error: unknown) => {
				console.error("Error al crear el paciente:", error);
				toast.open(
					"error",
					error instanceof Error ? error.message : "No se pudo crear el paciente.",
					{ duration: null },
				);
			});
	};

	return (
		<section className="create-patient-form">
			<h2>Crear nuevo paciente</h2>

			<form className="create-patient-form__form" onSubmit={handleSubmit}>
				<div className="create-patient-form__field">
					<input id="first_name" name="first_name" type="text" placeholder=" " required />
					<label htmlFor="first_name">Nombre *</label>
				</div>

				<div className="create-patient-form__field">
					<input id="last_name" name="last_name" type="text" placeholder=" " required />
					<label htmlFor="last_name">Apellido *</label>
				</div>

				<div className="create-patient-form__field create-patient-form__field--full">
					<input id="email" name="email" type="email" placeholder=" " />
					<label htmlFor="email">Correo electrónico</label>
				</div>

				<div className="create-patient-form__field">
					<input id="phone" name="phone" type="tel" placeholder=" " />
					<label htmlFor="phone">Teléfono</label>
				</div>

				<div className="create-patient-form__field">
					<input id="birth_date" name="birth_date" type="date" />
					<label htmlFor="birth_date">Fecha de nacimiento</label>
				</div>

				<div className="create-patient-form__actions">
					<Button type="submit">Crear paciente</Button>
				</div>
			</form>
		</section>
	);
};

export default CreatePatientForm;
