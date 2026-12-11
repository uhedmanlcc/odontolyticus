import type { Request, Response, NextFunction } from "express";
import * as patientService from "../services/patient.service.js";

type PatientIdParams = { id: string };

export async function getPatients(
	_request: Request,
	response: Response,
	next: NextFunction,
): Promise<void> {
	try {
		const patients = await patientService.getPatients();
		response.status(200).json(patients);
	} catch (error) {
		next(error);
	}
}

export async function getPatient(
	request: Request<PatientIdParams>,
	response: Response,
	next: NextFunction,
): Promise<void> {
	try {
		const patient = await patientService.getPatient(request.params.id);
		response.status(200).json(patient);
	} catch (error) {
		next(error);
	}
}

export async function createPatient(
	_request: Request,
	response: Response,
	next: NextFunction,
): Promise<void> {
	try {
		const patient = await patientService.createPatient(_request.body);
		response.status(201).json(patient);
	} catch (error) {
		next(error);
	}
}

export async function replacePatient(
	request: Request<PatientIdParams>,
	response: Response,
	next: NextFunction,
): Promise<void> {
	try {
		const patient = await patientService.replacePatient(request.params.id, request.body);
		response.json(patient);
	} catch (error) {
		next(error);
	}
}

export async function patchPatient(
	request: Request<PatientIdParams>,
	response: Response,
	next: NextFunction,
): Promise<void> {
	try {
		const patient = await patientService.patchPatient(request.params.id, request.body);
		response.json(patient);
	} catch (error) {
		next(error);
	}
}

export async function deletePatient(
	request: Request<PatientIdParams>,
	response: Response,
	next: NextFunction,
): Promise<void> {
	try {
		await patientService.deletePatient(request.params.id);
		response.status(204).end();
	} catch (error) {
		next(error);
	}
}
