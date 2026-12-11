import { mockPatients } from "@/data/mockPatients";
import type { Patient } from "@/types/patients";

export async function getPatients(): Promise<Patient[]> {
	const mode = import.meta.env.MODE;

	if (mode === "development" || mode === "local") {
		return [...mockPatients];
	}

	if (mode !== "server" && mode !== "production") {
		throw new Error(`Unsupported patient data mode: ${mode}`);
	}

	const response = await fetch("/api/patients");

	if (!response.ok) {
		throw new Error(`Failed to fetch patients: ${response.status} ${response.statusText}`);
	}

	return response.json();
}

export async function deletePatient(patientId: string): Promise<void> {
	const mode = import.meta.env.MODE;

	if (mode === "development" || mode === "local") {
		// Simulate deletion in development mode
		return;
	}

	if (mode !== "server" && mode !== "production") {
		throw new Error(`Unsupported patient data mode: ${mode}`);
	}

	const response = await fetch(`/api/patients/${patientId}`, {
		method: "DELETE",
	});

	if (!response.ok) {
		throw new Error(`Failed to delete patient: ${response.status} ${response.statusText}`);
	}
}
