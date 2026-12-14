import "./CreatePatientForm.css";
import { useEffect, useState } from "react";
import { getPatient } from "@/services/patients";
import { useParams } from "react-router-dom";
import type { Patient } from "@/types/patients";
import { useToast } from "@/hooks/useToast";

const ViewPatientForm = () => {
	const { id } = useParams();
	const [patientData, setPatientData] = useState<Patient | null>(null);
	const toast = useToast();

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
					toast.open(
						"error",
						error instanceof Error ? error.message : "No se pudo cargar el paciente.",
						{ duration: null },
					);
				});
		}
	}, [id, toast]);

	return (
		<section className="create-patient-form">
			<h2>Ver paciente</h2>
			{/* TODO: go back to patients list */}
			{/* TODO: unselectable inputs but copyable */}
			<form className="create-patient-form__form">
				<div className="create-patient-form__field">
					<input
						id="first_name"
						name="first_name"
						value={patientData?.first_name || ""}
						readOnly
					/>
					<label htmlFor="first_name">Nombre *</label>
				</div>

				<div className="create-patient-form__field">
					<input
						id="last_name"
						name="last_name"
						value={patientData?.last_name || ""}
						readOnly
					/>
					<label htmlFor="last_name">Apellido *</label>
				</div>

				<div className="create-patient-form__field create-patient-form__field--full">
					<input id="email" name="email" value={patientData?.email || ""} readOnly />
					<label htmlFor="email">Correo electrónico</label>
				</div>

				<div className="create-patient-form__field">
					<input
						id="phone"
						name="phone"
						type="tel"
						value={patientData?.phone || ""}
						readOnly
					/>
					<label htmlFor="phone">Teléfono</label>
				</div>

				<div className="create-patient-form__field">
					<input
						id="birth_date"
						name="birth_date"
						type="date"
						value={patientData?.birth_date || ""}
						readOnly
					/>
					<label htmlFor="birth_date">Fecha de nacimiento</label>
				</div>
			</form>
		</section>
	);
};

export default ViewPatientForm;
