import type { Patient } from "@odontolyticus/shared";

export type PatientRecord = Omit<Patient, "created_at" | "updated_at"> & {
	created_at: Date;
	updated_at: Date;
};

export type UpdatePatientData = Omit<Patient, "created_at" | "updated_at" | "id">;
