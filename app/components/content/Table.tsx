export interface TableColumn {
  key: string;
  label: string;
}

export type TableRow = Record<string, string>;

interface TableProps {
  columns: TableColumn[];
  rows: TableRow[];
  onRowClick?: (row: TableRow) => void;
}

export default function Table({ columns, rows, onRowClick }: TableProps) {
  return (
    <div className='table-responsive table-card'>
      <table className='table md:table-stacked table-hover'>
        <thead>
          <tr>
            {columns.map((column) => (
              <th scope='col' className='bg-2 px-5' key={column.key}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={row.id ?? rowIndex} onClick={() => onRowClick?.(row)} className={onRowClick ? 'cursor-pointer' : ''} >
              {columns.map((column) => (
                <td className='px-5' key={column.key} data-cell={column.label}>
                  {row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
