import type { NextFunction, Request, Response } from "express";
import { patientIdSchema } from "../schemas/patient.schema.js";

export function validatePatientId(request: Request, response: Response, next: NextFunction): void {
	const result = patientIdSchema.safeParse(request.params.id);

	if (!result.success) {
		response.status(400).json({
			error: "Invalid patient id",
			issues: result.error.issues,
		});
		return;
	}

	next();
}
