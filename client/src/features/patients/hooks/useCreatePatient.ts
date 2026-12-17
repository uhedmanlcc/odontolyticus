import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/useToast";
import { patientKeys } from "@/features/patients/queryKeys";
import { createPatient } from "@/features/patients/services/patients.service";

export function useCreatePatient() {
	const queryClient = useQueryClient();
	const toast = useToast();

	return useMutation({
		mutationFn: createPatient,
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: patientKeys.all });
			toast.open("success", "Paciente creado exitosamente.", { duration: 3000 });
		},
		onError: (error) => {
			console.error("Error al crear el paciente:", error);
			toast.open("error", "No se pudo crear el paciente.", { duration: null });
		},
	});
}
