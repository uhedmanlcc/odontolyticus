import { z } from "zod";

const nameSchema = z.string().trim().min(1);
const emailSchema = z.email().nullable();
const phoneSchema = z.string().trim().min(1).max(32).nullable();
const birthDateSchema = z.iso.date().nullable();

export const patientIdSchema = z.uuid();

export const patientSchema = z.object({
	id: patientIdSchema,
	first_name: nameSchema,
	last_name: nameSchema,
	email: emailSchema,
	phone: phoneSchema,
	birth_date: birthDateSchema,
	created_at: z.string(),
});

export const createPatientSchema = z
	.object({
		first_name: nameSchema,
		last_name: nameSchema,
		email: emailSchema.optional(),
		phone: phoneSchema.optional(),
		birth_date: birthDateSchema.optional(),
	})
	.strict();

export const patchPatientSchema = createPatientSchema
	.partial()
	.refine((fields) => Object.keys(fields).length > 0, {
		message: "At least one field must be provided",
	});

export const replacePatientSchema = createPatientSchema;

export type Patient = z.infer<typeof patientSchema>;
export type CreatePatientInput = z.infer<typeof createPatientSchema>;
export type PatchPatientInput = z.infer<typeof patchPatientSchema>;
export type ReplacePatientInput = z.infer<typeof replacePatientSchema>;
