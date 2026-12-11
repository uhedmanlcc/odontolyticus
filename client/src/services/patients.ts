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

export async function getPatient(id: string): Promise<Patient | null> {
	const mode = import.meta.env.MODE;

	if (mode === "development" || mode === "local") {
		return mockPatients.find((patient) => patient.id === id) ?? null;
	}

	if (mode !== "server" && mode !== "production") {
		throw new Error(`Unsupported patient data mode: ${mode}`);
	}

	const response = await fetch(`/api/patients/${id}`);

	if (!response.ok) {
		throw new Error(`Failed to fetch patients: ${response.status} ${response.statusText}`);
	}

	return response.json();
}

export async function createPatient(patient: Omit<Patient, "id" | "created_at">): Promise<Patient> {
	const mode = import.meta.env.MODE;

	if (mode === "development" || mode === "local") {
		const newPatient: Patient = {
			...patient,
			id: String(Date.now()),
			created_at: new Date().toISOString(),
		};
		mockPatients.push(newPatient);
		return newPatient;
	}

	if (mode !== "server" && mode !== "production") {
		throw new Error(`Unsupported patient data mode: ${mode}`);
	}

	const response = await fetch("/api/patients", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(patient),
	});

	if (!response.ok) {
		throw new Error(`Failed to create patient: ${response.status} ${response.statusText}`);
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
