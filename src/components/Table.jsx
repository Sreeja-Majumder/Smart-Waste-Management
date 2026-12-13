export default function Table({ columns, data, emptyMessage }) {
  if (!data?.length) {
    return <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/50 p-10 text-center text-slate-400">{emptyMessage}</div>;
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-900/70 shadow-inner shadow-black/20">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-800/80 text-left text-slate-300">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3 font-medium">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={row.id || index} className="border-t border-white/10 transition hover:bg-white/5">
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-3 text-slate-200">
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
