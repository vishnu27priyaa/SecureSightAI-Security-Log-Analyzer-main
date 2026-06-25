import React from 'react'

interface TableProps {
  headers: string[]
  rows: Record<string, any>[]
  className?: string
}

const Table = ({ headers, rows, className = '' }: TableProps) => {
  return (
    <div className={`overflow-x-auto rounded-3xl border border-white/10 ${className}`}>
      <table className="w-full text-sm">
        <thead className="bg-slate-950/50 border-b border-white/10">
          <tr>
            {headers.map((header, idx) => (
              <th key={idx} className="px-4 py-3 text-left font-semibold text-slate-300">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx} className="border-b border-white/10 hover:bg-slate-950/30 transition">
              {headers.map((header, i) => (
                <td key={i} className="px-4 py-3 text-slate-300">
                  {row[header.toLowerCase()] || '-'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Table
