import Button from "@/components/Button/Button";
import { type SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import Form from "@/components/Form/Form";
import FormActions from "@/components/Form/FormActions";
import FormField from "@/components/Form/FormField";
import FormSection from "@/components/Form/FormSection";
import { MoveLeft } from "lucide-react";
import { useCreatePatient } from "@/features/patients/hooks/useCreatePatient";
import { ROUTES } from "@/app/routes";
import { createPatientSchema } from "@odontolyticus/shared";
import { useToast } from "@/hooks/useToast";
import FormSelect from "@/components/Form/FormSelect";

const CreatePatientPage = () => {
	const navigate = useNavigate();
	const createMutation = useCreatePatient();
	const toast = useToast();

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (createMutation.isPending) return;

		const formData = new FormData(event.currentTarget);
		const fields = Object.fromEntries(
			Array.from(formData.entries()).map(([key, value]) => [
				key,
				typeof value === "string" ? value.trim() || null : value,
			]),
		);

		const result = createPatientSchema.safeParse(fields);

		if (!result.success) {
			toast.open("error", "Error de validación");
			return;
		}

		createMutation.mutate(result.data, {
			onSuccess: () => navigate(ROUTES.patients.list),
		});
	};

	return (
		<section className="form">
			<Button onClick={() => navigate(ROUTES.patients.list)} variant="transparent">
				<MoveLeft />
				Pacientes
			</Button>

			<Form onSubmit={handleSubmit}>
				<FormSection title="Datos personales">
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

					<FormSelect
						id="document_type"
						name="document_type"
						label="Tipo de documento"
						defaultValue=""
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
						placeholder=" "
					/>
					<FormField
						id="birth_date"
						name="birth_date"
						type="date"
						label="Fecha de nacimiento"
					/>
					<FormField
						id="birth_place"
						name="birth_place"
						type="text"
						label="Lugar de nacimiento"
						placeholder=" "
					/>
					<FormField
						id="nationality"
						name="nationality"
						type="text"
						label="Nacionalidad"
						placeholder=" "
					/>

					<FormSelect
						id="marital_status"
						name="marital_status"
						label="Estado civil"
						defaultValue=""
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
					/>
				</FormSection>

				<FormSection title="Datos de contacto">
					<FormField
						id="email"
						name="email"
						type="email"
						label="Correo electrónico"
						placeholder=" "
					/>
					<FormField
						id="phone"
						name="phone"
						type="tel"
						label="Teléfono"
						placeholder=" "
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
					/>
					<FormField
						id="locality"
						name="locality"
						type="text"
						label="Localidad"
						placeholder=" "
					/>
					<FormField
						id="province"
						name="province"
						type="text"
						label="Provincia"
						placeholder=" "
					/>
					<FormField
						id="country"
						name="country"
						type="text"
						label="País"
						placeholder=" "
					/>
					<FormField
						id="postal_code"
						name="postal_code"
						type="text"
						label="Código postal"
						placeholder=" "
					/>
				</FormSection>

				<FormSection title="Cobertura médica">
					<FormField
						id="health_insurance"
						name="health_insurance"
						type="text"
						label="Obra social o prepaga"
						placeholder=" "
					/>
					<FormField
						id="health_insurance_number"
						name="health_insurance_number"
						type="text"
						label="Número de afiliado"
						placeholder=" "
					/>
				</FormSection>

				<FormActions>
					<Button type="submit" disabled={createMutation.isPending}>
						Crear paciente
					</Button>
				</FormActions>
			</Form>
		</section>
	);
};

export default CreatePatientPage;
