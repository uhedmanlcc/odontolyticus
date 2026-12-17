import { mockPatients } from "@/features/patients/data/mockPatients";
import type { Patient, ReplacePatientInput } from "@odontolyticus/shared";

export async function getPatients(): Promise<Patient[]> {
	const mode = import.meta.env.MODE;

	switch (mode) {
		case "development":
		case "local":
			return [...mockPatients];
		case "server":
		case "production": {
			const response = await fetch("/api/patients");

			if (!response.ok) {
				throw new Error(
					`Failed to fetch patients: ${response.status} ${response.statusText}`,
				);
			}

			return response.json();
		}
		default:
			throw new Error(`Unsupported patient data mode: ${mode}`);
	}
}

export async function getPatient(id: string): Promise<Patient> {
	const mode = import.meta.env.MODE;

	switch (mode) {
		case "development":
		case "local":
			const patient = mockPatients.find((patient) => patient.id === id);

			if (!patient) {
				throw new Error(`Patient with id ${id} not found`);
			}

			return patient;
		case "server":
		case "production": {
			const response = await fetch(`/api/patients/${id}`);

			if (response.status === 404) {
				throw new Error(`Patient with id ${id} not found`);
			} else if (!response.ok) {
				throw new Error(
					`Failed to fetch patient: ${response.status} ${response.statusText}`,
				);
			}

			return response.json();
		}
		default:
			throw new Error(`Unsupported patient data mode: ${mode}`);
	}
}

export async function createPatient(patient: Omit<Patient, "id" | "created_at">): Promise<Patient> {
	const mode = import.meta.env.MODE;

	switch (mode) {
		case "development":
		case "local": {
			const newPatient: Patient = {
				...patient,
				id: String(Date.now()),
				created_at: new Date().toISOString(),
			};
			mockPatients.push(newPatient);
			return newPatient;
		}
		case "server":
		case "production": {
			const response = await fetch("/api/patients", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(patient),
			});

			if (!response.ok) {
				throw new Error(
					`Failed to create patient: ${response.status} ${response.statusText}`,
				);
			}

			return response.json();
		}
		default:
			throw new Error(`Unsupported patient data mode: ${mode}`);
	}
}

export async function replacePatient(id: string, patient: ReplacePatientInput): Promise<Patient> {
	const mode = import.meta.env.MODE;

	switch (mode) {
		case "development":
		case "local": {
			const index = mockPatients.findIndex((mockPatient) => mockPatient.id === id);
			if (index === -1) {
				throw new Error(`Patient with id ${id} not found`);
			}

			mockPatients[index] = { ...mockPatients[index], ...patient };
			return mockPatients[index];
		}
		case "server":
		case "production": {
			const response = await fetch(`/api/patients/${id}`, {
				method: "PUT",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(patient),
			});

			if (!response.ok) {
				throw new Error(
					`Failed to update patient: ${response.status} ${response.statusText}`,
				);
			}

			return response.json();
		}
		default:
			throw new Error(`Unsupported patient data mode: ${mode}`);
	}
}

export async function deletePatient(patientId: string): Promise<void> {
	const mode = import.meta.env.MODE;

	switch (mode) {
		case "development":
		case "local": {
			const index = mockPatients.findIndex((patient) => patient.id === patientId);
			if (index !== -1) {
				mockPatients.splice(index, 1);
			}
			return;
		}
		case "server":
		case "production": {
			const response = await fetch(`/api/patients/${patientId}`, {
				method: "DELETE",
			});

			if (!response.ok) {
				throw new Error(
					`Failed to delete patient: ${response.status} ${response.statusText}`,
				);
			}
			return;
		}
		default:
			throw new Error(`Unsupported patient data mode: ${mode}`);
	}
}
