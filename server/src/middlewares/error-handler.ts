import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "../errors/app-error.js";

export function errorHandler(
	error: unknown,
	_request: Request,
	response: Response,
	next: NextFunction,
): void {
	if (response.headersSent) {
		next(error);
		return;
	}

	if (error instanceof AppError) {
		response.status(error.status).json({
			error: { code: error.code, message: error.message },
		});
		return;
	}

	if (error instanceof ZodError) {
		response.status(400).json({
			error: {
				code: "VALIDATION_ERROR",
				message: "La solicitud contiene datos inválidos.",
				details: error.issues.map((issue) => ({
					path: issue.path.join("."),
					message: issue.message,
				})),
			},
		});

		return;
	}

	console.error(error);
	response.status(500).json({
		error: {
			code: "INTERNAL_ERROR",
			message: "Ocurrió un error interno.",
		},
	});
}
