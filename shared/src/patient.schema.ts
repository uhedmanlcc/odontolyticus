import { z } from "zod";

const nameSchema = z.string().trim().min(1).max(100);
const nullableTextSchema = z.string().trim().min(1).nullable();
const emailSchema = z.email().nullable();
const phoneSchema = z.string().trim().min(1).max(32).nullable();
const birthDateSchema = z.iso.date().nullable();

const documentTypeSchema = z.enum(["dni", "passport", "lc", "le", "other"]).nullable();

const maritalStatusSchema = z
	.enum(["single", "married", "divorced", "separated", "widowed", "civil_union", "other"])
	.nullable();

export const patientIdSchema = z.uuid();

export const patientFieldsSchema = z.object({
	first_name: nameSchema,
	last_name: nameSchema,

	document_type: documentTypeSchema,
	document_number: nullableTextSchema,

	birth_date: birthDateSchema,
	birth_place: nullableTextSchema,
	nationality: nullableTextSchema,

	email: emailSchema,
	phone: phoneSchema,

	address: nullableTextSchema,
	locality: nullableTextSchema,
	province: nullableTextSchema,
	country: nullableTextSchema,
	postal_code: nullableTextSchema,

	marital_status: maritalStatusSchema,
	occupation: nullableTextSchema,

	health_insurance: nullableTextSchema,
	health_insurance_number: nullableTextSchema,
});

export const patientSchema = patientFieldsSchema.extend({
	id: patientIdSchema,
	created_at: z.string(),
	updated_at: z.string(),
});

export const createPatientSchema = patientFieldsSchema
	.partial()
	.required({
		first_name: true,
		last_name: true,
	})
	.strict();

export const patchPatientSchema = patientFieldsSchema
	.partial()
	.strict()
	.refine((fields) => Object.keys(fields).length > 0, {
		message: "At least one field must be provided",
	});

export const replacePatientSchema = patientFieldsSchema.strict();

export const patientListItemSchema = patientSchema.pick({
	id: true,
	first_name: true,
	last_name: true,
	document_type: true,
	document_number: true,
	birth_date: true,
	phone: true,
	email: true,
});

export type PatientListItem = z.infer<typeof patientListItemSchema>;
export type Patient = z.infer<typeof patientSchema>;
export type CreatePatientInput = z.infer<typeof createPatientSchema>;
export type PatchPatientInput = z.infer<typeof patchPatientSchema>;
export type ReplacePatientInput = z.infer<typeof replacePatientSchema>;
