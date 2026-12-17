import type { ReactNode } from "react";

type DetailsSectionProps = {
	title: string;
	children: ReactNode;
};

function DetailsSection({ title, children }: DetailsSectionProps) {
	return (
		<section className="details__section">
			<h3 className="details__title">{title}</h3>
			<dl className="details__fields">{children}</dl>
		</section>
	);
}

export default DetailsSection;
