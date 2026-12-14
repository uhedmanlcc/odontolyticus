import { ToastContext } from "@/hooks/ToastContext";
import { useContext } from "react";

export function useToast() {
	const context = useContext(ToastContext);

	if (!context) {
		throw new Error("useToast debe usarse dentro de ToastProvider");
	}

	return context;
}
