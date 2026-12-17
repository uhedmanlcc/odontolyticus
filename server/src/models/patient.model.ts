import { pool } from "../config/database.js";
import type {
	CreatePatientInput,
	PatchPatientInput,
	ReplacePatientInput,
} from "@odontolyticus/shared";
import type { PatientRecord } from "../schemas/patient.schema.js";

export async function getPatients(): Promise<PatientRecord[]> {
	const result = await pool.query<PatientRecord>(`
        SELECT id, first_name, last_name, email, phone, birth_date, created_at
        FROM patients
        WHERE deleted_at IS NULL
        ORDER BY created_at
    `);

	return result.rows;
}

export async function getPatient(id: string): Promise<PatientRecord | null> {
	const result = await pool.query<PatientRecord>(
		`SELECT id, first_name, last_name, email, phone, birth_date, created_at
		 FROM patients
		 WHERE id = $1 AND deleted_at IS NULL`,
		[id],
	);

	return result.rows[0] ?? null;
}

export async function createPatient(patient: CreatePatientInput): Promise<PatientRecord | null> {
	const result = await pool.query<PatientRecord>(
		`INSERT INTO patients (first_name, last_name, email, phone, birth_date)
		 VALUES ($1, $2, $3, $4, $5)
		 RETURNING id, first_name, last_name, email, phone, birth_date, created_at`,
		[
			patient.first_name,
			patient.last_name,
			patient.email ?? null,
			patient.phone ?? null,
			patient.birth_date ?? null,
		],
	);

	return result.rows[0] ?? null;
}

export async function replacePatient(
	id: string,
	patient: ReplacePatientInput,
): Promise<PatientRecord | null> {
	const result = await pool.query<PatientRecord>(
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

	return result.rows[0] ?? null;
}

export async function patchPatient(
	id: string,
	patient: PatchPatientInput,
): Promise<PatientRecord | null> {
	const assignments: string[] = [];
	const values: (string | null)[] = [];

	for (const field of ["first_name", "last_name", "email", "phone", "birth_date"] as const) {
		const value = patient[field];
		if (value !== undefined) {
			values.push(value);
			assignments.push(`${field} = $${values.length}`);
		}
	}

	values.push(id);
	const result = await pool.query<PatientRecord>(
		`UPDATE patients
		 SET ${assignments.join(", ")}
		 WHERE id = $${values.length} AND deleted_at IS NULL
		 RETURNING id, first_name, last_name, email, phone, birth_date, created_at`,
		values,
	);

	return result.rows[0] ?? null;
}

export async function deletePatient(id: string): Promise<boolean> {
	const result = await pool.query(
		`UPDATE patients
		 SET deleted_at = now()
		 WHERE id = $1 AND deleted_at IS NULL`,
		[id],
	);

	return result.rowCount === 1;
}
