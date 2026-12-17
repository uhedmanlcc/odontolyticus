import type { ReplacePatientInput } from "@odontolyticus/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/useToast";
import { patientKeys } from "@/features/patients/queryKeys";
import { replacePatient } from "@/features/patients/services/patients.service";

type UpdatePatientVariables = {
	id: string;
	patient: ReplacePatientInput;
};

export function useUpdatePatient() {
	const queryClient = useQueryClient();
	const toast = useToast();

	return useMutation({
		mutationFn: ({ id, patient }: UpdatePatientVariables) => replacePatient(id, patient),
		onSuccess: async (_patient, { id }) => {
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: patientKeys.all }),
				queryClient.invalidateQueries({ queryKey: patientKeys.detail(id) }),
			]);
			toast.open("success", "Paciente actualizado exitosamente.", { duration: 3000 });
		},
		onError: (error) => {
			console.error("Error al actualizar el paciente:", error);
			toast.open("error", "No se pudo actualizar el paciente.", { duration: null });
		},
	});
}
