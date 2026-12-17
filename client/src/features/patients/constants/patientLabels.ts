import type { Patient } from "@odontolyticus/shared";

export const documentTypeLabels: Record<NonNullable<Patient["document_type"]>, string> = {
	dni: "DNI",
	passport: "Pasaporte",
	lc: "Libreta cívica",
	le: "Libreta de enrolamiento",
	other: "Otro",
};

export const maritalStatusLabels: Record<NonNullable<Patient["marital_status"]>, string> = {
	single: "Soltero/a",
	married: "Casado/a",
	divorced: "Divorciado/a",
	separated: "Separado/a",
	widowed: "Viudo/a",
	civil_union: "Unión civil",
	other: "Otro",
};
