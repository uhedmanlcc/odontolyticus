import Button from "@/components/Button/Button";
import Table, { type TableHeader } from "@/components/Table/Table";
import "./PatientsFeature.css";

type Patient = {
	id: number;
	name: string;
	age: number;
};

const tableHeaders: TableHeader<Patient>[] = [
	{
		id: "name",
		label: "Nombre",
		renderCell: (row: Patient) => row.name,
	},
	{
		id: "age",
		label: "Edad",
		renderCell: (row: Patient) => row.age,
	},
];

const tableData = [
	{ id: 1, name: "Juan Pérez", age: 30 },
	{ id: 2, name: "María López", age: 25 },
];

function PatientsFeature() {
	return (
		<section className="patients-feature">
			<div className="patients-feature__actions">
				<Button>Nuevo paciente</Button>
			</div>
			<Table tableHeaders={tableHeaders} tableData={tableData} getRowKey={(row) => row.id} />
		</section>
	);
}

export default PatientsFeature;
