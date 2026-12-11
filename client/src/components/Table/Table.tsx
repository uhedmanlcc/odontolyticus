import type { Key, ReactNode } from "react";
import "./Table.css";

export type TableHeader<Row> = {
	id: string;
	label: string;
	renderCell: (row: Row) => ReactNode;
};

type TableProps<Row> = {
	tableHeaders: TableHeader<Row>[];
	tableData: Row[];
	getRowKey: (row: Row) => Key;
};

function Table({ tableHeaders, tableData, getRowKey }: TableProps<any>) {
	return (
		<table>
			<thead>
				<tr>
					{tableHeaders.map((header) => (
						<th key={header.id}>{header.label}</th>
					))}
				</tr>
			</thead>
			<tbody>
				{tableData.length ? (
					tableData.map((row) => (
						<tr key={getRowKey(row)}>
							{tableHeaders.map((header) => (
								<td key={header.id}>{header.renderCell(row)}</td>
							))}
						</tr>
					))
				) : (
					<tr>
						<td colSpan={tableHeaders.length}>No hay pacientes</td>
					</tr>
				)}
			</tbody>
		</table>
	);
}

export default Table;
