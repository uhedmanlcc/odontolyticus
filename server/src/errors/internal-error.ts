import { AppError } from "./app-error.js";

export class InternalError extends AppError {
	constructor(code: string, message = "Ocurrió un error interno.") {
		super(500, code, message);
		this.name = "InternalError";
	}
}
