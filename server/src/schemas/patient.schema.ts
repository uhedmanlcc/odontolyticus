import type { Patient } from "@odontolyticus/shared";

export type PatientRecord = Omit<Patient, "created_at"> & {
	created_at: Date;
};

export type UpdatePatientData = Omit<Patient, "created_at" | "id">;
