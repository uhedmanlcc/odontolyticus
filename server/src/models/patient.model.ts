import { pool } from "../config/database.js";
import type {
	CreatePatientInput,
	PatchPatientInput,
	ReplacePatientInput,
} from "../schemas/patient.schema.js";

export type Patient = {
	id: string;
	first_name: string;
	last_name: string;
	email: string | null;
	phone: string | null;
	birth_date: string | null;
	created_at: Date;
};

export async function getPatients(): Promise<Patient[]> {
	const result = await pool.query<Patient>(`
        SELECT id, first_name, last_name, email, phone, birth_date, created_at
        FROM patients
        WHERE deleted_at IS NULL
        ORDER BY created_at
    `);

	return result.rows;
}

export async function getPatient(id: string): Promise<Patient> {
	const result = await pool.query<Patient>(
		`SELECT id, first_name, last_name, email, phone, birth_date, created_at
		 FROM patients
		 WHERE id = $1 AND deleted_at IS NULL`,
		[id],
	);

	const patient = result.rows[0];

	if (!patient) {
		throw new Error("Patient not found");
	}

	return patient;
}

export async function createPatient(patient: CreatePatientInput): Promise<Patient> {
	const result = await pool.query<Patient>(
		`INSERT INTO patients (first_name, last_name, email, phone, birth_date)
		 VALUES ($1, $2, $3, $4, $5)
		 RETURNING id, first_name, last_name, email, phone, birth_date, created_at`,
		[patient.first_name, patient.last_name, patient.email, patient.phone, patient.birth_date],
	);

	const createdPatient = result.rows[0];
	if (!createdPatient) {
		throw new Error("Failed to create patient");
	}

	return createdPatient;
}

export async function replacePatient(id: string, patient: ReplacePatientInput): Promise<Patient> {
	const result = await pool.query<Patient>(
		`UPDATE patients
		 SET first_name = $1, last_name = $2, email = $3, phone = $4, birth_date = $5
		 WHERE id = $6 AND deleted_at IS NULL
		 RETURNING id, first_name, last_name, email, phone, birth_date, created_at`,
		[
			patient.first_name,
			patient.last_name,
			patient.email ?? null,
			patient.phone ?? null,
			patient.birth_date ?? null,
			id,
		],
	);

	const updatedPatient = result.rows[0];
	if (!updatedPatient) {
		throw new Error("Patient not found");
	}

	return updatedPatient;
}

export async function patchPatient(id: string, patient: PatchPatientInput): Promise<Patient> {
	const assignments: string[] = [];
	const values: (string | null)[] = [];

	for (const field of ["first_name", "last_name", "email", "phone", "birth_date"] as const) {
		const value = patient[field];
		if (value !== undefined) {
			values.push(value);
			assignments.push(`${field} = $${values.length}`);
		}
	}

	if (assignments.length === 0) {
		throw new Error("At least one patient field must be provided");
	}

	values.push(id);
	const result = await pool.query<Patient>(
		`UPDATE patients
		 SET ${assignments.join(", ")}
		 WHERE id = $${values.length} AND deleted_at IS NULL
		 RETURNING id, first_name, last_name, email, phone, birth_date, created_at`,
		values,
	);

	const updatedPatient = result.rows[0];
	if (!updatedPatient) {
		throw new Error("Patient not found");
	}

	return updatedPatient;
}

export async function deletePatient(id: string): Promise<void> {
	const result = await pool.query(
		`UPDATE patients
		 SET deleted_at = now()
		 WHERE id = $1 AND deleted_at IS NULL`,
		[id],
	);
	if (result.rowCount !== 1) {
		throw new Error("Patient not found");
	}
}
