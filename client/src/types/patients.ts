export type Patient = {
	id: string;
	first_name: string;
	last_name: string;
	email: string | null;
	phone: string | null;
	birth_date: string | null;
	created_at: string;
};

export type UpdatePatientData = Omit<Patient, "created_at" | "id">;
