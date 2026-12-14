import type { ReactNode } from "react";

type FormActionsProps = {
	children: ReactNode;
};

function FormActions({ children }: FormActionsProps) {
	return <div className="form__actions">{children}</div>;
}

export default FormActions;
