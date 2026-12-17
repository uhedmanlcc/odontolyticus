import { useQuery } from "@tanstack/react-query";
import { patientKeys } from "@/features/patients/queryKeys";
import { getPatient } from "@/features/patients/services/patients.service";

export function usePatient(id: string | undefined) {
	return useQuery({
		queryKey: id ? patientKeys.detail(id) : [...patientKeys.all, "detail", "missing"],
		queryFn: () => {
			if (!id) {
				throw new Error("Patient id is required");
			}

			return getPatient(id);
		},
		enabled: Boolean(id),
	});
}
