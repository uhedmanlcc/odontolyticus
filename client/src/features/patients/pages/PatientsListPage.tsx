import Button from "@/components/Button/Button";
import Table, { type TableHeader } from "@/components/Table/Table";
import "./PatientsListPage.css";
import { useState } from "react";
import type { Patient } from "@odontolyticus/shared";
import { Eye, Pencil, Trash } from "lucide-react";
import Dialog from "@/components/Dialog/Dialog";
import { useNavigate } from "react-router-dom";
import { useDeletePatient } from "@/features/patients/hooks/useDeletePatient";
import { usePatients } from "@/features/patients/hooks/usePatients";
import { ROUTES } from "@/app/routes";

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

function PatientsListPage() {
	const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
	const [isDialogOpen, setIsDialogOpen] = useState(false);
	const navigate = useNavigate();
	const patientsQuery = usePatients();
	const deleteMutation = useDeletePatient();

	const patients = patientsQuery.data ?? [];

	const handleClose = () => {
		setIsDialogOpen(false);
		setSelectedPatient(null);
	};

	const handleConfirm = async () => {
		if (!selectedPatient || deleteMutation.isPending) return;

		deleteMutation.mutate(selectedPatient.id, { onSuccess: handleClose });
	};

	return (
		<section className="patients-feature">
			<div className="patients-feature__actions">
				<Button onClick={() => navigate(ROUTES.patients.create)}>Nuevo paciente</Button>
			</div>
			<Table
				tableHeaders={tableHeaders}
				tableData={patients}
				getRowKey={(row) => row.id}
				rowActions={[
					{
						id: "view",
						icon: <Eye />,
						tooltip: "Ver detalles del paciente",
						action: (patient: Patient) => {
							navigate(ROUTES.patients.detail(patient.id));
						},
					},
					{
						id: "edit",
						icon: <Pencil />,
						tooltip: "Editar paciente",
						action: (patient: Patient) => {
							navigate(ROUTES.patients.edit(patient.id));
						},
					},
					{
						id: "delete",
						icon: <Trash />,
						tooltip: "Eliminar paciente",
						action: (patient: Patient) => {
							setSelectedPatient(patient);
							setIsDialogOpen(true);
						},
					},
				]}
			/>
			<Dialog isOpen={isDialogOpen} onClose={handleClose}>
				<p>
					¿Deseas eliminar a {selectedPatient?.first_name} {selectedPatient?.last_name}?
				</p>

				<div className="dialog__actions">
					<Button
						variant="secondary"
						onClick={handleClose}
						disabled={deleteMutation.isPending}
					>
						Cancelar
					</Button>
					<Button
						variant="danger"
						onClick={handleConfirm}
						disabled={deleteMutation.isPending}
					>
						Eliminar
					</Button>
				</div>
			</Dialog>
		</section>
	);
}

export default PatientsListPage;
