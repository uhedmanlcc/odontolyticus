export const ROUTES = {
	home: "/home",
	login: "/login",
	register: "/register",
	patients: {
		list: "/home/patients",
		create: "/home/patients/new",
		detail: (id: string) => `/home/patients/${id}`,
		edit: (id: string) => `/home/patients/${id}/edit`,
	},
	calendar: "/home/calendar",
	statistics: "/home/statistics",
	inventory: "/home/inventory",
} as const;
