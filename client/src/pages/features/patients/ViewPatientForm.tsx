import { useEffect, useState } from "react";
import { getPatient } from "@/services/patients";
import { useParams } from "react-router-dom";
import type { Patient } from "@odontolyticus/shared";
import { useToast } from "@/hooks/useToast";
import Form from "@/components/Form/Form";
import FormField from "@/components/Form/FormField";
import Button from "@/components/Button/Button";
import { MoveLeft } from "lucide-react";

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
					toast.open("error", "No se pudo cargar el paciente.", { duration: null });
				});
		}
	}, [id, toast]);

	return (
		<section className="form">
			<Button onClick={() => window.history.back()} variant="transparent">
				<MoveLeft />
				Pacientes
			</Button>
			{/* TODO: unselectable inputs but copyable */}
			<Form>
				<FormField
					id="first_name"
					name="first_name"
					value={patientData?.first_name || ""}
					label="Nombre"
					readOnly
					placeholder=" "
				/>
				<FormField
					id="last_name"
					name="last_name"
					value={patientData?.last_name || ""}
					label="Apellido"
					readOnly
					placeholder=" "
				/>
				<FormField
					id="email"
					name="email"
					type="email"
					value={patientData?.email || ""}
					label="Correo electrónico"
					readOnly
					placeholder=" "
					fullWidth
				/>
				<FormField
					id="phone"
					name="phone"
					type="tel"
					value={patientData?.phone || ""}
					label="Teléfono"
					readOnly
					placeholder=" "
				/>
				<FormField
					id="birth_date"
					name="birth_date"
					type="date"
					value={patientData?.birth_date || ""}
					label="Fecha de nacimiento"
					readOnly
				/>
			</Form>
		</section>
	);
};

export default ViewPatientForm;
