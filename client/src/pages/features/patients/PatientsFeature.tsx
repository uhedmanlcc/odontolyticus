import Button from "@/components/Button/Button";
import Table, { type TableHeader } from "@/components/Table/Table";
import "./PatientsFeature.css";
import { useEffect, useState } from "react";
import type { Patient } from "@/types/patients";
import { getPatients } from "@/services/patients";
import { Eye, Trash } from "lucide-react";

const tableHeaders: TableHeader<Patient>[] = [
	{
		id: "name",
		label: "Nombre",
		renderCell: (row: Patient) => `${row.first_name} ${row.last_name}`,
	},
	{
		id: "phone",
		label: "Teléfono",
		renderCell: (row: Patient) => row.phone ?? "—",
	},
];

function PatientsFeature() {
	const [patients, setPatients] = useState<Patient[]>([]);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		getPatients()
			.then((data) => setPatients(data))
			.catch((error: unknown) => {
				console.error("Error fetching patients:", error);
				setError(
					error instanceof Error ? error.message : "No se pudieron cargar los pacientes.",
				);
			});
	}, []);

	return (
		<section className="patients-feature">
			<div className="patients-feature__actions">
				<Button>Nuevo paciente</Button>
			</div>
			{error ? (
				<p role="alert">{error}</p>
			) : (
				<Table
					tableHeaders={tableHeaders}
					tableData={patients}
					getRowKey={(row) => row.id}
					rowActions={[
						{
							id: "view",
							icon: <Eye />,
							tooltip: "Ver detalles del paciente",
							// action: () => {}, TODO navigate to patient details page
						},
						{
							id: "delete",
							icon: <Trash />,
							tooltip: "Eliminar paciente",
							// action: () => {}, TODO open dialog to confirm deletion
						},
					]}
				/>
			)}
		</section>
	);
}

export default PatientsFeature;
