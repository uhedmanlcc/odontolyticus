import type { ReactNode } from "react";

type FormSectionProps = {
	title: string;
	children: ReactNode;
};

function FormSection({ title, children }: FormSectionProps) {
	return (
		<section className="form__section">
			<h3 className="form__section-title">{title}</h3>
			<div className="form__section-fields">{children}</div>
		</section>
	);
}

export default FormSection;
