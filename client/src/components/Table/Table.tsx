import type { Key, ReactNode } from "react";
import "./Table.css";

export type TableHeader<Row> = {
	id: string;
	label: string;
	renderCell: (row: Row) => ReactNode;
};

export type RowAction<Row> = {
	id: string;
	icon: ReactNode;
	tooltip?: string;
	action?: (row: Row) => void;
};

type TableProps<Row> = {
	tableHeaders: TableHeader<Row>[];
	tableData: Row[];
	getRowKey: (row: Row) => Key;
	rowActions?: RowAction<Row>[];
};

function Table({ tableHeaders, tableData, getRowKey, rowActions }: TableProps<any>) {
	return (
		<table>
			<thead>
				<tr>
					{tableHeaders.map((header) => (
						<th key={header.id}>{header.label}</th>
					))}
					{rowActions && rowActions.length > 0 && <th>Acciones</th>}
				</tr>
			</thead>
			<tbody>
				{tableData.length ? (
					tableData.map((row) => (
						<tr key={getRowKey(row)}>
							{tableHeaders.map((header) => (
								<td key={header.id}>{header.renderCell(row)}</td>
							))}
							{rowActions && rowActions.length > 0 && (
								<td>
									{rowActions.map((action) => (
										<button
											key={action.id}
											title={action.tooltip}
											onClick={() => action.action && action.action(row)}
										>
											{action.icon}
										</button>
									))}
								</td>
							)}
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
