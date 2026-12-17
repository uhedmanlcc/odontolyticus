import Button from "@/components/Button/Button";
import Table, { type TableHeader } from "@/components/Table/Table";
import "./PatientsFeature.css";
import { useState } from "react";
import type { Patient } from "@odontolyticus/shared";
import { deletePatient, getPatients } from "@/services/patients";
import { Eye, Pencil, Trash } from "lucide-react";
import Dialog from "@/components/Dialog/Dialog";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/useToast";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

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
	const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
	const [isDialogOpen, setIsDialogOpen] = useState(false);
	const navigate = useNavigate();
	const toast = useToast();
	const queryClient = useQueryClient();

	const patientsQuery = useQuery({
		queryKey: ["patients"],
		queryFn: getPatients,
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 10,
	});

	const deleteMutation = useMutation({
		mutationFn: (id: string) => deletePatient(id),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["patients"] });
			toast.open("success", "Paciente eliminado exitosamente.", { duration: 3000 });
			handleClose();
		},
		onError: (error) => {
			console.error("Error deleting patient:", error);
			toast.open("error", "No se pudo eliminar el paciente.", { duration: null });
		},
	});

	const patients = patientsQuery.data ?? [];

	const handleClose = () => {
		setIsDialogOpen(false);
		setSelectedPatient(null);
	};

	const handleConfirm = async () => {
		if (!selectedPatient || deleteMutation.isPending) return;

		deleteMutation.mutate(selectedPatient.id);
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

export default PatientsFeature;
