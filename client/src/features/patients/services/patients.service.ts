import { mockPatients } from "@/features/patients/data/mockPatients";
import type { CreatePatientInput, Patient, ReplacePatientInput } from "@odontolyticus/shared";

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

export async function createPatient(patient: CreatePatientInput): Promise<Patient> {
	const mode = import.meta.env.MODE;

	switch (mode) {
		case "development":
		case "local": {
			const now = new Date().toISOString();
			const newPatient: Patient = {
				...patient,
				id: String(Date.now()),
				document_type: patient.document_type ?? null,
				document_number: patient.document_number ?? null,
				birth_date: patient.birth_date ?? null,
				birth_place: patient.birth_place ?? null,
				nationality: patient.nationality ?? null,
				email: patient.email ?? null,
				phone: patient.phone ?? null,
				address: patient.address ?? null,
				locality: patient.locality ?? null,
				province: patient.province ?? null,
				country: patient.country ?? null,
				postal_code: patient.postal_code ?? null,
				marital_status: patient.marital_status ?? null,
				occupation: patient.occupation ?? null,
				health_insurance: patient.health_insurance ?? null,
				health_insurance_number: patient.health_insurance_number ?? null,
				created_at: now,
				updated_at: now,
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
