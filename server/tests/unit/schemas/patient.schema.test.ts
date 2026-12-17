import { describe, expect, it } from "vitest";
import {
	createPatientSchema,
	patchPatientSchema,
	patientIdSchema,
	replacePatientSchema,
} from "@odontolyticus/shared";

describe("createPatientSchema", () => {
	describe("ok", () => {
		it("accepts a valid patient", () => {
			const result = createPatientSchema.safeParse({
				first_name: "Juan",
				last_name: "Perez",
			});

			expect(result.success).toBe(true);
		});

		it("trims names and accepts nullable optional fields", () => {
			const result = createPatientSchema.safeParse({
				first_name: " Juan ",
				last_name: " Perez ",
				email: null,
				phone: null,
				birth_date: null,
			});

			expect(result).toMatchObject({
				success: true,
				data: {
					first_name: "Juan",
					last_name: "Perez",
					email: null,
					phone: null,
					birth_date: null,
				},
			});
		});

		it("accepts the maximum phone length and a valid leap date", () => {
			const result = createPatientSchema.safeParse({
				first_name: "Juan",
				last_name: "Perez",
				phone: "1".repeat(32),
				birth_date: "2024-02-29",
			});

			expect(result.success).toBe(true);
		});
	});

	describe("error", () => {
		it("rejects a patient without first_name", () => {
			const result = createPatientSchema.safeParse({
				last_name: "Perez",
			});

			expect(result.success).toBe(false);
		});

		it("rejects a patient without last_name", () => {
			const result = createPatientSchema.safeParse({
				first_name: "Juan",
			});

			expect(result.success).toBe(false);
		});

		it("rejects a name containing only whitespace", () => {
			const result = createPatientSchema.safeParse({
				first_name: "   ",
				last_name: "Perez",
			});

			expect(result.success).toBe(false);
		});

		it("rejects an invalid email", () => {
			const result = createPatientSchema.safeParse({
				first_name: "Juan",
				last_name: "Perez",
				email: "invalid-email",
			});

			expect(result.success).toBe(false);
		});

		it("rejects a phone longer than 32 characters", () => {
			const result = createPatientSchema.safeParse({
				first_name: "Juan",
				last_name: "Perez",
				phone: "1".repeat(33),
			});

			expect(result.success).toBe(false);
		});

		it("rejects an invalid calendar date", () => {
			const result = createPatientSchema.safeParse({
				first_name: "Juan",
				last_name: "Perez",
				birth_date: "2024-02-30",
			});

			expect(result.success).toBe(false);
		});

		it("rejects unknown properties", () => {
			const result = createPatientSchema.safeParse({
				first_name: "Juan",
				last_name: "Perez",
				unknown: "value",
			});

			expect(result.success).toBe(false);
		});
	});
});

describe("patchPatientSchema", () => {
	describe("ok", () => {
		it("accepts a partial patient", () => {
			const result = patchPatientSchema.safeParse({
				first_name: "Carlos",
			});

			expect(result.success).toBe(true);
		});
	});

	describe("error", () => {
		it("rejects an empty object", () => {
			expect(patchPatientSchema.safeParse({}).success).toBe(false);
		});

		it("rejects invalid values in partial updates", () => {
			const result = patchPatientSchema.safeParse({
				email: "invalid-email",
			});

			expect(result.success).toBe(false);
		});

		it("rejects unknown properties", () => {
			const result = patchPatientSchema.safeParse({
				unknown: "value",
			});

			expect(result.success).toBe(false);
		});
	});
});

describe("replacePatientSchema", () => {
	describe("ok", () => {
		it("accepts a complete replacement patient", () => {
			const result = replacePatientSchema.safeParse({
				first_name: "Carlos",
				last_name: "Perez",
				document_type: null,
				document_number: null,
				birth_date: null,
				birth_place: null,
				nationality: null,
				email: null,
				phone: null,
				address: null,
				locality: null,
				province: null,
				country: null,
				postal_code: null,
				marital_status: null,
				occupation: null,
				health_insurance: null,
				health_insurance_number: null,
			});

			expect(result.success).toBe(true);
		});
	});

	describe("error", () => {
		it("rejects a partial patient", () => {
			const result = replacePatientSchema.safeParse({
				first_name: "Carlos",
			});

			expect(result.success).toBe(false);
		});
	});
});

describe("patientIdSchema", () => {
	describe("ok", () => {
		it("accepts a UUID", () => {
			expect(patientIdSchema.safeParse("00000000-0000-4000-8000-000000000001").success).toBe(
				true,
			);
		});
	});

	describe("error", () => {
		it("rejects an invalid UUID", () => {
			expect(patientIdSchema.safeParse("not-a-uuid").success).toBe(false);
		});
	});
});
