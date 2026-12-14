import { useCallback, useMemo, useState, type ReactNode } from "react";
import Toast from "../components/Toast/Toast";
import { ToastContext } from "../contexts/ToastContext";
import type { ToastData, ToastOptions, ToastType } from "@/components/Toast/Toast.types";

const DEFAULT_TOAST_DURATION = 5000;
const MAX_VISIBLE_TOASTS = 3;

export function ToastProvider({ children }: { children: ReactNode }) {
	const [toasts, setToasts] = useState<ToastData[]>([]);

	const open = useCallback((type: ToastType, message: string, options?: ToastOptions) => {
		const duration =
			options?.duration === undefined ? DEFAULT_TOAST_DURATION : options.duration;

		const newToast: ToastData = {
			id: crypto.randomUUID(),
			type,
			message,
			duration,
		};

		setToasts((currentToasts) => [...currentToasts, newToast]);
	}, []);

	const close = useCallback((id: string) => {
		setToasts((currentToasts) => currentToasts.filter((toast) => toast.id !== id));
	}, []);

	const contextValue = useMemo(() => ({ open, close }), [open, close]);
	const hasOverflow = toasts.length > MAX_VISIBLE_TOASTS;
	const visibleToasts = hasOverflow ? toasts.slice(0, MAX_VISIBLE_TOASTS - 1) : toasts;
	const overflowCount = toasts.length - visibleToasts.length;

	return (
		<ToastContext.Provider value={contextValue}>
			{children}
			<div className="toast-container" aria-live="polite">
				{visibleToasts.map((toast) => (
					<Toast key={toast.id} toast={toast} onClose={close} />
				))}
				{overflowCount > 0 && (
					<div className="toast toast--overflow" role="status">
						<p>+{overflowCount} mensajes más</p>
					</div>
				)}
			</div>
		</ToastContext.Provider>
	);
}

export default ToastProvider;
