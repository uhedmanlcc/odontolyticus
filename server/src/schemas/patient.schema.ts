import { z } from "zod";

const nameSchema = z.string().trim().min(1);
const emailSchema = z.email().nullable();
const phoneSchema = z.string().trim().max(32).nullable();
const birthDateSchema = z.iso.date().nullable();
export const patientIdSchema = z.uuid();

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

export type CreatePatientInput = z.infer<typeof createPatientSchema>;
export type PatchPatientInput = z.infer<typeof patchPatientSchema>;
export type ReplacePatientInput = z.infer<typeof replacePatientSchema>;
