import type { ReactNode, SubmitEvent } from "react";
import "./Form.css";

type FormProps = {
	children: ReactNode;
	onSubmit?: (event: SubmitEvent<HTMLFormElement>) => void;
};

const Form = ({ children, onSubmit }: FormProps) => {
	return (
		<form className="form__form" onSubmit={onSubmit}>
			{children}
		</form>
	);
};

export default Form;
