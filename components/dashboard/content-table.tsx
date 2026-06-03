type ContentTableProps = {
  columns: string[];
  rows: Record<string, string>[];
};

export function ContentTable({ columns, rows }: ContentTableProps) {
  return (
    <>
      <div className="dashboard-card-list space-y-3 md:hidden">
        {rows.map((row, rowIndex) => (
          <article
            key={`${row[columns[0]]}-${rowIndex}-card`}
            className="rounded-sm border border-border-glow bg-space-black/35 p-4"
          >
            {columns.map((column) => {
              const value = row[column] ?? "";
              const isStatus = column.toLowerCase() === "status";

              return (
                <div
                  key={`${column}-${rowIndex}`}
                  className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 border-b border-slate-800/70 py-2 last:border-b-0"
                >
                  <span className="font-label text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted-gray">
                    {column}
                  </span>
                  {isStatus ? (
                    <span className="font-label w-fit rounded-sm border border-saturn-cyan/30 bg-saturn-cyan/10 px-2 py-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-saturn-cyan">
                      {value}
                    </span>
                  ) : (
                    <span className="min-w-0 break-words text-sm leading-6 text-star-white">
                      {value}
                    </span>
                  )}
                </div>
              );
            })}
          </article>
        ))}
      </div>
      <div className="dashboard-scrollbar hidden md:block max-w-full overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead>
            <tr className="border-b border-border-glow">
              {columns.map((column) => (
                <th
                  key={column}
                  className="font-label px-3 py-3 text-xs font-bold uppercase tracking-[0.16em] text-muted-gray"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={`${row[columns[0]]}-${rowIndex}`}
                className="border-b border-slate-800/80 last:border-b-0"
              >
                {columns.map((column) => {
                  const value = row[column] ?? "";
                  const isStatus = column.toLowerCase() === "status";

                  return (
                    <td
                      key={column}
                      className="px-3 py-4 text-sm leading-6 text-star-white"
                    >
                      {isStatus ? (
                        <span className="font-label rounded-sm border border-saturn-cyan/30 bg-saturn-cyan/10 px-2 py-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-saturn-cyan">
                          {value}
                        </span>
                      ) : (
                        value
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
