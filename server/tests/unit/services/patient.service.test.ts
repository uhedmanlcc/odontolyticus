import { beforeEach, describe, expect, it, vi } from "vitest";
import { ZodError } from "zod";
import { InternalError } from "@/errors/internal-error.js";
import type { PatientRecord } from "@/schemas/patient.schema.js";
import * as patientModel from "@/models/patient.model.js";
import * as patientService from "@/services/patient.service.js";
import { NotFoundError } from "@/errors/not-found-error.js";

vi.mock("@/models/patient.model.js");

const patientId = "00000000-0000-4000-8000-000000000001";
const patient: PatientRecord = {
	id: patientId,
	first_name: "Ana",
	last_name: "Lopez",
	document_type: null,
	document_number: null,
	birth_place: null,
	nationality: null,
	email: "ana@example.test",
	phone: null,
	birth_date: null,
	address: null,
	locality: null,
	province: null,
	country: null,
	postal_code: null,
	marital_status: null,
	occupation: null,
	health_insurance: null,
	health_insurance_number: null,
	created_at: new Date("2025-01-01T00:00:00.000Z"),
	updated_at: new Date("2025-01-01T00:00:00.000Z"),
};
const completePatientInput = {
	first_name: "Ana",
	last_name: "Lopez",
	document_type: null,
	document_number: null,
	birth_place: null,
	nationality: null,
	email: "ana@example.test",
	phone: null,
	birth_date: null,
	address: null,
	locality: null,
	province: null,
	country: null,
	postal_code: null,
	marital_status: null,
	occupation: null,
	health_insurance: null,
	health_insurance_number: null,
};

beforeEach(() => {
	vi.resetAllMocks();
});

describe("getPatients", () => {
	describe("ok", () => {
		it("returns the patients from the model", async () => {
			vi.mocked(patientModel.getPatients).mockResolvedValue([patient]);

			await expect(patientService.getPatients()).resolves.toEqual([patient]);
		});
	});

	describe("error", () => {
		it("propagates errors from the model", async () => {
			const error = new Error("Database unavailable");
			vi.mocked(patientModel.getPatients).mockRejectedValue(error);

			await expect(patientService.getPatients()).rejects.toBe(error);
		});
	});
});

describe("getPatient", () => {
	describe("ok", () => {
		it("returns the patient from the model", async () => {
			vi.mocked(patientModel.getPatient).mockResolvedValue(patient);

			await expect(patientService.getPatient(patientId)).resolves.toEqual(patient);
			expect(patientModel.getPatient).toHaveBeenCalledWith(patientId);
		});
	});

	describe("error", () => {
		it("throws a not-found error when the model returns no patient", async () => {
			vi.mocked(patientModel.getPatient).mockResolvedValue(null);

			await expect(patientService.getPatient(patientId)).rejects.toThrow(NotFoundError);
		});
	});
});

describe("createPatient", () => {
	describe("ok", () => {
		it("validates and creates a patient", async () => {
			vi.mocked(patientModel.createPatient).mockResolvedValue(patient);

			await expect(patientService.createPatient(completePatientInput)).resolves.toEqual(
				patient,
			);
			expect(patientModel.createPatient).toHaveBeenCalledWith(completePatientInput);
		});
	});

	describe("error", () => {
		it("rejects invalid input without calling the model", async () => {
			await expect(
				patientService.createPatient({ first_name: "Ana" }),
			).rejects.toBeInstanceOf(ZodError);

			expect(patientModel.createPatient).not.toHaveBeenCalled();
		});

		it("throws an internal error when the model returns no created patient", async () => {
			vi.mocked(patientModel.createPatient).mockResolvedValue(null);

			const result = patientService.createPatient(completePatientInput);

			await expect(result).rejects.toThrow(InternalError);
		});
	});
});

describe("replacePatient", () => {
	describe("ok", () => {
		it("validates and replaces a patient", async () => {
			vi.mocked(patientModel.replacePatient).mockResolvedValue(patient);

			await expect(
				patientService.replacePatient(patientId, completePatientInput),
			).resolves.toEqual(patient);
			expect(patientModel.replacePatient).toHaveBeenCalledWith(
				patientId,
				completePatientInput,
			);
		});
	});

	describe("error", () => {
		it("rejects partial input without calling the model", async () => {
			await expect(
				patientService.replacePatient(patientId, { first_name: "Ana" }),
			).rejects.toBeInstanceOf(ZodError);

			expect(patientModel.replacePatient).not.toHaveBeenCalled();
		});

		it("throws a not-found error when the model returns no patient", async () => {
			vi.mocked(patientModel.replacePatient).mockResolvedValue(null);

			await expect(
				patientService.replacePatient(patientId, completePatientInput),
			).rejects.toThrow(NotFoundError);
		});
	});
});

describe("patchPatient", () => {
	describe("ok", () => {
		it("validates and applies a partial update", async () => {
			const patch = { first_name: "Ana" };
			vi.mocked(patientModel.patchPatient).mockResolvedValue(patient);

			await expect(patientService.patchPatient(patientId, patch)).resolves.toEqual(patient);
			expect(patientModel.patchPatient).toHaveBeenCalledWith(patientId, patch);
		});
	});

	describe("error", () => {
		it("rejects an empty patch without calling the model", async () => {
			await expect(patientService.patchPatient(patientId, {})).rejects.toBeInstanceOf(
				ZodError,
			);

			expect(patientModel.patchPatient).not.toHaveBeenCalled();
		});

		it("throws a not-found error when the model returns no patient", async () => {
			vi.mocked(patientModel.patchPatient).mockResolvedValue(null);

			await expect(
				patientService.patchPatient(patientId, { first_name: "Ana" }),
			).rejects.toThrow(NotFoundError);
		});
	});
});

describe("deletePatient", () => {
	describe("ok", () => {
		it("deletes an existing patient", async () => {
			vi.mocked(patientModel.deletePatient).mockResolvedValue(true);

			await expect(patientService.deletePatient(patientId)).resolves.toBeUndefined();
			expect(patientModel.deletePatient).toHaveBeenCalledWith(patientId);
		});
	});

	describe("error", () => {
		it("throws a not-found error when the model reports no deletion", async () => {
			vi.mocked(patientModel.deletePatient).mockResolvedValue(false);

			await expect(patientService.deletePatient(patientId)).rejects.toThrow(NotFoundError);
		});
	});
});
