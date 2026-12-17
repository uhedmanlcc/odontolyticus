import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/useToast";
import { patientKeys } from "@/features/patients/queryKeys";
import { deletePatient } from "@/features/patients/services/patients.service";

export function useDeletePatient() {
	const queryClient = useQueryClient();
	const toast = useToast();

	return useMutation({
		mutationFn: deletePatient,
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: patientKeys.all });
			toast.open("success", "Paciente eliminado exitosamente.", { duration: 3000 });
		},
		onError: (error) => {
			console.error("Error deleting patient:", error);
			toast.open("error", "No se pudo eliminar el paciente.", { duration: null });
		},
	});
}
