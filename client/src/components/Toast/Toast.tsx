import { useEffect } from "react";
import { X } from "lucide-react";
import "./Toast.css";
import type { ToastData } from "./Toast.types";

type ToastProps = {
	toast: ToastData;
	onClose: (id: string) => void;
};

const Toast = ({ toast, onClose }: ToastProps) => {
	const { duration, id, message, type } = toast;

	useEffect(() => {
		if (duration === null) return;

		const timeoutId = window.setTimeout(() => onClose(id), duration);
		return () => window.clearTimeout(timeoutId);
	}, [duration, id, onClose]);

	return (
		<div className={`toast toast--${type}`} role={type === "error" ? "alert" : "status"}>
			<p>{message}</p>
			<button
				className="toast__close"
				type="button"
				aria-label="Cerrar notificación"
				onClick={() => onClose(id)}
			>
				<X size={16} aria-hidden="true" />
			</button>
		</div>
	);
};

export default Toast;
