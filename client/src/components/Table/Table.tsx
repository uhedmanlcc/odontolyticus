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
	const hasActions = !!rowActions && rowActions.length > 0;

	return (
		<div className="table-container">
			<table>
				<thead>
					<tr>
						{tableHeaders.map((header) => (
							<th key={header.id}>
								<div className="table__cell-content">{header.label}</div>
							</th>
						))}
						{hasActions && (
							<th
								className="table__actions-cell"
								style={
									{ "--actions-count": rowActions.length } as React.CSSProperties
								}
							>
								Acciones
							</th>
						)}
					</tr>
				</thead>
				<tbody>
					{/* TODO: 1 line + ... (no jump) */}
					{tableData.map((row) => (
						<tr key={getRowKey(row)}>
							{tableHeaders.map((header) => {
								const content = header.renderCell(row);
								return (
									<td key={header.id}>
										<div className="table__cell-content">{content}</div>
									</td>
								);
							})}
							{hasActions && (
								<td className="table__actions-cell">
									<div className="table__actions">
										{rowActions.map((action) => (
											<button
												key={action.id}
												className="table__action-button"
												type="button"
												title={action.tooltip}
												onClick={() => action.action?.(row)}
											>
												{action.icon}
											</button>
										))}
									</div>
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
