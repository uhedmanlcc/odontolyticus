import { getPatient, replacePatient } from "@/services/patients";
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "@/hooks/useToast";
import Button from "@/components/Button/Button";
import Form from "@/components/Form/Form";
import FormActions from "@/components/Form/FormActions";
import FormField from "@/components/Form/FormField";
import type { SubmitEvent } from "react";
import { MoveLeft } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ReplacePatientInput } from "@odontolyticus/shared";

const EditPatientForm = () => {
	const { id } = useParams();
	const toast = useToast();
	const navigate = useNavigate();
	const queryClient = useQueryClient();

	const { data: patient } = useQuery({
		queryKey: ["patients", id],
		queryFn: () => getPatient(id!),
		enabled: !!id,
	});

	const replaceMutation = useMutation({
		mutationFn: (data: ReplacePatientInput) => replacePatient(id!, data),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["patients"] });
			navigate("/home/patients");
			toast.open("success", "Paciente actualizado exitosamente.", { duration: 3000 });
		},
		onError: (error) => {
			console.error("Error al actualizar el paciente:", error);
			toast.open("error", "No se pudo actualizar el paciente.", { duration: null });
		},
	});

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (replaceMutation.isPending) return;

		if (!id) {
			toast.open("error", "ID de paciente no válido.", { duration: null });
			return;
		}

		const formData = new FormData(event.currentTarget);
		replaceMutation.mutate({
			first_name: String(formData.get("first_name") ?? "").trim(),
			last_name: String(formData.get("last_name") ?? "").trim(),
			email: String(formData.get("email") ?? "").trim() || null,
			phone: String(formData.get("phone") ?? "").trim() || null,
			birth_date: String(formData.get("birth_date") ?? "").trim() || null,
		});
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

export default EditPatientForm;
