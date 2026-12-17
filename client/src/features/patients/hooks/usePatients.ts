import { useQuery } from "@tanstack/react-query";
import { patientKeys } from "@/features/patients/queryKeys";
import { getPatients } from "@/features/patients/services/patients.service";

export function usePatients() {
	return useQuery({
		queryKey: patientKeys.all,
		queryFn: getPatients,
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 10,
	});
}
