import { createContext } from "react";
import type { ToastOptions, ToastType } from "@/components/Toast/Toast.types";

export type ToastContextValue = {
	open: (type: ToastType, message: string, options?: ToastOptions) => void;
	close: (id: string) => void;
};

export const ToastContext = createContext<ToastContextValue | null>(null);
