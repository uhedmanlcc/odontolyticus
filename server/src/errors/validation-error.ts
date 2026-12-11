// src/errors/validation-error.ts
import { AppError } from "./app-error.js";

export class ValidationError extends AppError {
	constructor(message = "The request contains invalid data.") {
		super(400, "VALIDATION_ERROR", message);
		this.name = "ValidationError";
	}
}
