function DataTable({ columns, rows }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>{columns.map((column) => <th key={column.key}>{column.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={row.id || row.lr || row.name || rowIndex}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.status ? (
                    <span className={`status-badge status-${String(row[column.key]).toLowerCase().replaceAll(' ', '-')}`}>
                      {row[column.key]}
                    </span>
                  ) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
