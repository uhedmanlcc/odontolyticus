import type { Patient } from "../models/patient.model.js";
import * as patientModel from "../models/patient.model.js";
import {
	createPatientSchema,
	patchPatientSchema,
	replacePatientSchema,
} from "../schemas/patient.schema.js";

export function getPatients(): Promise<Patient[]> {
	return patientModel.getPatients();
}

export function getPatient(id: string): Promise<Patient> {
	return patientModel.getPatient(id);
}

export function createPatient(input: unknown): Promise<Patient> {
	const parsed = createPatientSchema.safeParse(input);

	if (!parsed.success) {
		throw parsed.error;
	}

	return patientModel.createPatient(parsed.data);
}

export function replacePatient(id: string, input: unknown): Promise<Patient> {
	const parsed = replacePatientSchema.safeParse(input);

	if (!parsed.success) {
		throw parsed.error;
	}

	return patientModel.replacePatient(id, parsed.data);
}

export function patchPatient(id: string, input: unknown): Promise<Patient> {
	const parsed = patchPatientSchema.safeParse(input);

	if (!parsed.success) {
		throw parsed.error;
	}

	return patientModel.patchPatient(id, parsed.data);
}

export function deletePatient(id: string): Promise<void> {
	return patientModel.deletePatient(id);
}
