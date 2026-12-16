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
	emptyMessage?: string;
};

function Table({ tableHeaders, tableData, getRowKey, rowActions, emptyMessage }: TableProps<any>) {
	return (
		<div className="table-container">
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
					{/* TODO: 1 line + ... (no jump) */}
					{tableData.map((row) => (
						<tr key={getRowKey(row)}>
							{tableHeaders.map((header) => (
								<td key={header.id}>{header.renderCell(row)}</td>
							))}
							{rowActions && rowActions.length > 0 && (
								<td>
									{rowActions.map((action) => (
										<button
											key={action.id}
											className="table__action-button"
											type="button"
											title={action.tooltip}
											onClick={() => action.action && action.action(row)}
										>
											{action.icon}
										</button>
									))}
								</td>
							)}
						</tr>
					))}
				</tbody>
			</table>
			{!tableData.length && (
				<div className="table__empty-state">{emptyMessage || "No hay datos"}</div>
			)}
		</div>
	);
}

export default Table;
