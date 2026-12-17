export const patientKeys = {
	all: ["patients"] as const,
	detail: (id: string) => ["patients", id] as const,
};
