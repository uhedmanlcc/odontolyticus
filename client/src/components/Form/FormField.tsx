import type { ComponentProps } from "react";
import "@/components/Field.css";

type FormFieldProps = Omit<ComponentProps<"input">, "id"> & {
	id: string;
	label: string;
	fullWidth?: boolean;
};

function FormField({
	id,
	label,
	fullWidth = false,
	required = false,
	...inputProps
}: FormFieldProps) {
	const className = fullWidth ? "form__field form__field--full" : "form__field";

	return (
		<div className={className}>
			<input id={id} required={required} {...inputProps} />
			<label htmlFor={id}>
				{label}
				{required && <span aria-hidden="true"> *</span>}
			</label>
		</div>
	);
}

export default FormField;
