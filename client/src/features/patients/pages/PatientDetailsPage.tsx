import { useNavigate, useParams } from "react-router-dom";
import { MoveLeft } from "lucide-react";
import Button from "@/components/Button/Button";
import Details from "@/components/Details/Details";
import DetailsSection from "@/components/Details/DetailsSection";
import DetailsField from "@/components/Details/DetailsField";
import { usePatient } from "@/features/patients/hooks/usePatient";
import {
	documentTypeLabels,
	maritalStatusLabels,
} from "@/features/patients/constants/patientLabels";
import "./PatientDetailsPage.css";
import { ROUTES } from "@/app/routes";

const PatientDetailsPage = () => {
	const { id } = useParams();
	const { data: patient, isPending, isError } = usePatient(id);
	const navigate = useNavigate();

	if (isPending) {
		return <p>Cargando paciente...</p>;
	}

	if (isError || !patient) {
		return <p>No se pudo obtener el paciente.</p>;
	}

	return (
		<section className="patient-details-page">
			<div className="patient-details-page__header">
				<Button onClick={() => navigate(ROUTES.patients.list)} variant="transparent">
					<MoveLeft />
					Pacientes
				</Button>
				<Button onClick={() => navigate(`/home/patients/${id}/edit`)} variant="primary">
					Editar paciente
				</Button>
			</div>

			<Details>
				<DetailsSection title="Datos personales">
					<DetailsField label="Nombre" value={patient.first_name} />
					<DetailsField label="Apellido" value={patient.last_name} />
					<DetailsField
						label="Tipo de documento"
						value={
							patient.document_type ? documentTypeLabels[patient.document_type] : null
						}
					/>
					<DetailsField label="Número de documento" value={patient.document_number} />
					<DetailsField
						label="Fecha de nacimiento"
						value={
							patient.birth_date
								? patient.birth_date.split("-").reverse().join("/")
								: null
						}
					/>
					<DetailsField label="Lugar de nacimiento" value={patient.birth_place} />
					<DetailsField label="Nacionalidad" value={patient.nationality} />
					<DetailsField
						label="Estado civil"
						value={
							patient.marital_status
								? maritalStatusLabels[patient.marital_status]
								: null
						}
					/>
					<DetailsField label="Ocupación" value={patient.occupation} fullWidth />
				</DetailsSection>

				<DetailsSection title="Datos de contacto">
					<DetailsField label="Correo electrónico" value={patient.email} />
					<DetailsField label="Teléfono" value={patient.phone} />
				</DetailsSection>

				<DetailsSection title="Domicilio">
					<DetailsField label="Dirección" value={patient.address} fullWidth />
					<DetailsField label="Localidad" value={patient.locality} />
					<DetailsField label="Provincia" value={patient.province} />
					<DetailsField label="País" value={patient.country} />
					<DetailsField label="Código postal" value={patient.postal_code} />
				</DetailsSection>

				<DetailsSection title="Cobertura médica">
					<DetailsField label="Obra social o prepaga" value={patient.health_insurance} />
					<DetailsField
						label="Número de afiliado"
						value={patient.health_insurance_number}
					/>
				</DetailsSection>
			</Details>
		</section>
	);
};

export default PatientDetailsPage;
