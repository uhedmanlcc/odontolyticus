import { pool } from "../config/database.js";
import type {
	CreatePatientInput,
	PatchPatientInput,
	ReplacePatientInput,
	PatientListItem,
} from "@odontolyticus/shared";
import type { PatientRecord } from "../schemas/patient.schema.js";

const patientFields = [
	"first_name",
	"last_name",
	"document_type",
	"document_number",
	"birth_date",
	"birth_place",
	"nationality",
	"email",
	"phone",
	"address",
	"locality",
	"province",
	"country",
	"postal_code",
	"marital_status",
	"occupation",
	"health_insurance",
	"health_insurance_number",
] as const satisfies readonly (keyof CreatePatientInput)[];

const patientListFields = [
	"first_name",
	"last_name",
	"document_type",
	"document_number",
	"birth_date",
	"phone",
	"email",
] as const satisfies readonly (keyof PatientListItem)[];

const patientColumns = patientFields.join(", ");
const listColumns = ["id", ...patientListFields].join(", ");
const detailColumns = `id, ${patientColumns}, created_at, updated_at`;

export async function getPatients(): Promise<PatientListItem[]> {
	const result = await pool.query<PatientListItem>(
		`SELECT ${listColumns}
		 FROM patients
		 WHERE deleted_at IS NULL
		 ORDER BY last_name, first_name, id`,
	);

	return result.rows;
}

export async function getPatient(id: string): Promise<PatientRecord | null> {
	const result = await pool.query<PatientRecord>(
		`SELECT ${detailColumns}
		 FROM patients
		 WHERE id = $1 AND deleted_at IS NULL`,
		[id],
	);

	return result.rows[0] ?? null;
}

export async function createPatient(patient: CreatePatientInput): Promise<PatientRecord | null> {
	const values = patientFields.map((field) => patient[field] ?? null);
	const placeholders = patientFields.map((_, index) => `$${index + 1}`).join(", ");
	const result = await pool.query<PatientRecord>(
		`INSERT INTO patients (${patientColumns})
		 VALUES (${placeholders})
		 RETURNING ${detailColumns}`,
		values,
	);

	return result.rows[0] ?? null;
}

export async function replacePatient(
	id: string,
	patient: ReplacePatientInput,
): Promise<PatientRecord | null> {
	const values: (string | null)[] = patientFields.map((field) => patient[field] ?? null);
	const assignments = patientFields.map((field, index) => `${field} = $${index + 1}`);
	values.push(id);

	const result = await pool.query<PatientRecord>(
		`UPDATE patients
		 SET ${assignments.join(", ")}, updated_at = now()
		 WHERE id = $${values.length} AND deleted_at IS NULL
		 RETURNING ${detailColumns}`,
		values,
	);

	return result.rows[0] ?? null;
}

export async function patchPatient(
	id: string,
	patient: PatchPatientInput,
): Promise<PatientRecord | null> {
	const assignments: string[] = [];
	const values: (string | null)[] = [];

	for (const field of patientFields) {
		const value = patient[field];
		if (value !== undefined) {
			values.push(value);
			assignments.push(`${field} = $${values.length}`);
		}
	}

	assignments.push("updated_at = now()");
	values.push(id);

	const result = await pool.query<PatientRecord>(
		`UPDATE patients
		 SET ${assignments.join(", ")}
		 WHERE id = $${values.length} AND deleted_at IS NULL
		 RETURNING ${detailColumns}`,
		values,
	);

	return result.rows[0] ?? null;
}

export async function deletePatient(id: string): Promise<boolean> {
	const result = await pool.query(
		`UPDATE patients
		 SET deleted_at = now(), updated_at = now()
		 WHERE id = $1 AND deleted_at IS NULL`,
		[id],
	);

	return result.rowCount === 1;
}
