import type { ComponentProps } from "react";
import "@/components/Field.css";

type FormSelectProps = Omit<ComponentProps<"select">, "id"> & {
	id: string;
	label: string;
	fullWidth?: boolean;
};

function FormSelect({
	id,
	label,
	fullWidth = false,
	required = false,
	children,
	...selectProps
}: FormSelectProps) {
	const className = fullWidth ? "form__field form__field--full" : "form__field";

	return (
		<div className={className}>
			<select id={id} required={required} {...selectProps}>
				{children}
			</select>
			<label htmlFor={id}>
				{label}
				{required && <span aria-hidden="true"> *</span>}
			</label>
		</div>
	);
}

export default FormSelect;
