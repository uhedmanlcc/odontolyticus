export type ToastType = "success" | "error" | "info";

export type ToastOptions = {
	duration?: number | null;
};

export type ToastData = {
	id: string;
	message: string;
	type: ToastType;
	duration: number | null;
};
