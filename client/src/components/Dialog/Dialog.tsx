import { useEffect, useRef, type ReactNode } from "react";
import "./Dialog.css";

type DialogProps = {
	isOpen: boolean;
	onClose: () => void;
	children: ReactNode;
};

const Dialog = ({ isOpen, onClose, children }: DialogProps) => {
	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;

		if (isOpen && !dialog.open) dialog.showModal();
		if (!isOpen && dialog.open) dialog.close();
	}, [isOpen]);

	return (
		<dialog className="dialog" ref={dialogRef} onClose={onClose}>
			{children}
		</dialog>
	);
};

export default Dialog;
