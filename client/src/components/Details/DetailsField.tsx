import type { ReactNode } from "react";
import "@/components/Field.css";

type DetailsFieldProps = {
	label: string;
	value: ReactNode;
	fullWidth?: boolean;
};

function DetailsField({ label, value, fullWidth = false }: DetailsFieldProps) {
	const className = fullWidth ? "details__field details__field--full" : "details__field";

	return (
		<div className={className}>
			<dt className="details__label">{label}</dt>
			<dd className="details__value">{value ?? "—"}</dd>
		</div>
	);
}

export default DetailsField;
