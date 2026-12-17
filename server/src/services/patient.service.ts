import { InternalError } from "../errors/internal-error.js";
import { NotFoundError } from "../errors/not-found-error.js";
import * as patientModel from "../models/patient.model.js";
import {
	createPatientSchema,
	patchPatientSchema,
	replacePatientSchema,
} from "@odontolyticus/shared";
import type { PatientRecord } from "../schemas/patient.schema.js";

export function getPatients(): Promise<PatientRecord[]> {
	return patientModel.getPatients();
}

export async function getPatient(id: string): Promise<PatientRecord> {
	const patient = await patientModel.getPatient(id);

	if (!patient) {
		throw new NotFoundError(`No se encontró el paciente con ID ${id}.`);
	}

	return patient;
}

export async function createPatient(input: unknown): Promise<PatientRecord> {
	const parsedPatient = createPatientSchema.parse(input);
	const patient = await patientModel.createPatient(parsedPatient);

	if (!patient) {
		throw new InternalError("PATIENT_CREATE_FAILED", "No se pudo crear el paciente.");
	}

	return patient;
}

export async function replacePatient(id: string, input: unknown): Promise<PatientRecord> {
	const parsedPatient = replacePatientSchema.parse(input);
	const patient = await patientModel.replacePatient(id, parsedPatient);

	if (!patient) {
		throw new NotFoundError(`No se encontró el paciente con ID ${id}.`);
	}

	return patient;
}

export async function patchPatient(id: string, input: unknown): Promise<PatientRecord> {
	const parsedPatient = patchPatientSchema.parse(input);
	const patient = await patientModel.patchPatient(id, parsedPatient);

	if (!patient) {
		throw new NotFoundError(`No se encontró el paciente con ID ${id}.`);
	}

	return patient;
}

export async function deletePatient(id: string): Promise<void> {
	const deleted = await patientModel.deletePatient(id);

	if (!deleted) {
		throw new NotFoundError(`No se encontró el paciente con ID ${id}.`);
	}
}
