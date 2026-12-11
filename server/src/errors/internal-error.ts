import { AppError } from "./app-error.js";

export class InternalError extends AppError {
	constructor(code: string, message = "Internal server error.") {
		super(500, code, message);
		this.name = "InternalError";
	}
}
