import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "@/hooks/useToast";
import Button from "@/components/Button/Button";
import Form from "@/components/Form/Form";
import FormActions from "@/components/Form/FormActions";
import FormField from "@/components/Form/FormField";
import FormSection from "@/components/Form/FormSection";
import type { SubmitEvent } from "react";
import { MoveLeft } from "lucide-react";
import { usePatient } from "@/features/patients/hooks/usePatient";
import { useUpdatePatient } from "@/features/patients/hooks/useUpdatePatient";
import { ROUTES } from "@/app/routes";
import { replacePatientSchema } from "@odontolyticus/shared";
import FormSelect from "@/components/Form/FormSelect";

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
		const fields = Object.fromEntries(
			Array.from(formData.entries()).map(([key, value]) => [
				key,
				typeof value === "string" ? value.trim() || null : value,
			]),
		);

		const result = replacePatientSchema.safeParse(fields);

		if (!result.success) {
			toast.open("error", "Error de validación");
			return;
		}

		replaceMutation.mutate(
			{ id, patient: result.data },
			{
				onSuccess: () => {
					navigate(ROUTES.patients.list);
				},
			},
		);
	};

	return (
		<section className="form">
			<Button onClick={() => navigate(ROUTES.patients.list)} variant="transparent">
				<MoveLeft />
				Pacientes
			</Button>
			{/* TODO: show error / skeleton or loading / not found */}
			<Form onSubmit={handleSubmit}>
				<FormSection title="Datos personales">
					<FormField
						id="first_name"
						name="first_name"
						defaultValue={patient?.first_name || ""}
						label="Nombre"
						placeholder=" "
						required
					/>
					<FormField
						id="last_name"
						name="last_name"
						defaultValue={patient?.last_name || ""}
						type="text"
						label="Apellido"
						placeholder=" "
						required
					/>

					<FormSelect
						id="document_type"
						name="document_type"
						label="Tipo de documento"
						defaultValue={patient?.document_type || ""}
					>
						<option value="">Sin especificar</option>
						<option value="dni">DNI</option>
						<option value="passport">Pasaporte</option>
						<option value="lc">Libreta cívica</option>
						<option value="le">Libreta de enrolamiento</option>
						<option value="other">Otro</option>
					</FormSelect>

					<FormField
						id="document_number"
						name="document_number"
						type="text"
						label="Número de documento"
						defaultValue={patient?.document_number || ""}
						placeholder=" "
					/>
					<FormField
						id="birth_date"
						name="birth_date"
						type="date"
						label="Fecha de nacimiento"
						defaultValue={patient?.birth_date || ""}
					/>
					<FormField
						id="birth_place"
						name="birth_place"
						type="text"
						label="Lugar de nacimiento"
						placeholder=" "
						defaultValue={patient?.birth_place || ""}
					/>
					<FormField
						id="nationality"
						name="nationality"
						type="text"
						label="Nacionalidad"
						placeholder=" "
						defaultValue={patient?.nationality || ""}
					/>

					<FormSelect
						id="marital_status"
						name="marital_status"
						label="Estado civil"
						defaultValue={patient?.marital_status || ""}
					>
						<option value="">Sin especificar</option>
						<option value="single">Soltero/a</option>
						<option value="married">Casado/a</option>
						<option value="divorced">Divorciado/a</option>
						<option value="separated">Separado/a</option>
						<option value="widowed">Viudo/a</option>
						<option value="civil_union">Unión civil</option>
						<option value="other">Otro</option>
					</FormSelect>

					<FormField
						id="occupation"
						name="occupation"
						type="text"
						label="Ocupación"
						placeholder=" "
						fullWidth
						defaultValue={patient?.occupation || ""}
					/>
				</FormSection>

				<FormSection title="Datos de contacto">
					<FormField
						id="email"
						name="email"
						type="email"
						label="Correo electrónico"
						placeholder=" "
						defaultValue={patient?.email || ""}
					/>
					<FormField
						id="phone"
						name="phone"
						type="tel"
						label="Teléfono"
						placeholder=" "
						defaultValue={patient?.phone || ""}
					/>
				</FormSection>

				<FormSection title="Domicilio">
					<FormField
						id="address"
						name="address"
						type="text"
						label="Domicilio"
						placeholder=" "
						fullWidth
						defaultValue={patient?.address || ""}
					/>
					<FormField
						id="locality"
						name="locality"
						type="text"
						label="Localidad"
						placeholder=" "
						defaultValue={patient?.locality || ""}
					/>
					<FormField
						id="province"
						name="province"
						type="text"
						label="Provincia"
						placeholder=" "
						defaultValue={patient?.province || ""}
					/>
					<FormField
						id="country"
						name="country"
						type="text"
						label="País"
						placeholder=" "
						defaultValue={patient?.country || ""}
					/>
					<FormField
						id="postal_code"
						name="postal_code"
						type="text"
						label="Código postal"
						placeholder=" "
						defaultValue={patient?.postal_code || ""}
					/>
				</FormSection>

				<FormSection title="Cobertura médica">
					<FormField
						id="health_insurance"
						name="health_insurance"
						type="text"
						label="Obra social o prepaga"
						placeholder=" "
						defaultValue={patient?.health_insurance || ""}
					/>
					<FormField
						id="health_insurance_number"
						name="health_insurance_number"
						type="text"
						label="Número de afiliado"
						placeholder=" "
						defaultValue={patient?.health_insurance_number || ""}
					/>
				</FormSection>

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
