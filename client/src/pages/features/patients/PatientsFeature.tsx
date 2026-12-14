import Button from "@/components/Button/Button";
import Table, { type TableHeader } from "@/components/Table/Table";
import "./PatientsFeature.css";
import { useEffect, useState } from "react";
import type { Patient } from "@/types/patients";
import { deletePatient, getPatients } from "@/services/patients";
import { Eye, Pencil, Trash } from "lucide-react";
import Dialog from "@/components/Dialog/Dialog";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/useToast";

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
	const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
	const [isDialogOpen, setIsDialogOpen] = useState(false);
	const navigate = useNavigate();
	const toast = useToast();

	useEffect(() => {
		getPatients()
			.then((data) => setPatients(data))
			.catch((error: unknown) => {
				console.error("Error fetching patients:", error);
				toast.open("error", "No se pudieron cargar los pacientes.", { duration: null });
			});
	}, [toast]);

	const handleClose = () => {
		setIsDialogOpen(false);
		setSelectedPatient(null);
	};

	const handleConfirm = () => {
		if (!selectedPatient) return;

		deletePatient(selectedPatient.id)
			.then(() => {
				setPatients((prevPatients) =>
					prevPatients.filter((patient) => patient.id !== selectedPatient.id),
				);
				toast.open("success", "Paciente eliminado exitosamente.", { duration: 3000 });
			})
			.catch((error: unknown) => {
				console.error("Error deleting patient:", error);
				toast.open("error", "No se pudo eliminar el paciente.", { duration: null });
			})
			.finally(() => {
				handleClose();
			});

		handleClose();
	};

	return (
		<section className="patients-feature">
			<div className="patients-feature__actions">
				<Button onClick={() => navigate("/home/patients/new")}>Nuevo paciente</Button>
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
							navigate(`/home/patients/${patient.id}`);
						},
					},
					{
						id: "edit",
						icon: <Pencil />,
						tooltip: "Editar paciente",
						action: (patient: Patient) => {
							navigate(`/home/patients/${patient.id}/edit`);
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
					<Button variant="secondary" onClick={handleClose}>
						Cancelar
					</Button>
					<Button variant="danger" onClick={handleConfirm}>
						Eliminar
					</Button>
				</div>
			</Dialog>
		</section>
	);
}

export default PatientsFeature;
