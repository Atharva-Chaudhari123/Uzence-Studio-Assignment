import React, { useState } from 'react';

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  theme?: 'light' | 'dark';
}

export function DataTable<T extends { id?: string | number }>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  theme = 'light',
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{ key: keyof T; direction: 'asc' | 'desc' } | null>(null);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());

  const sortedData = React.useMemo(() => {
    if (!sortConfig) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (aVal === bVal) return 0;
      if (aVal! < bVal!) return sortConfig.direction === 'asc' ? -1 : 1;
      return sortConfig.direction === 'asc' ? 1 : -1;
    });
  }, [data, sortConfig]);

  const handleSort = (key: keyof T) => {
    setSortConfig(prev => (prev?.key === key ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' } : { key, direction: 'asc' }));
  };

  const toggleRow = (index: number) => {
    const updated = new Set(selectedRows);
    if (updated.has(index)) updated.delete(index);
    else updated.add(index);
    setSelectedRows(updated);
    onRowSelect?.(Array.from(updated).map(i => sortedData[i]));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
        <span className={`${theme === 'dark' ? 'text-gray-200' : 'text-gray-600'} ml-3`}>Loading data...</span>
      </div>
    );
  }

  if (sortedData.length === 0) {
    return <div className={`${theme === 'dark' ? 'text-gray-200' : 'text-gray-500'} text-center py-8`}>No data available</div>;
  }

  const tableBg = theme === 'dark' ? 'bg-gray-700 text-gray-100' : 'bg-white text-gray-700';
  const headBg = theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50';
  const rowHover = theme === 'dark' ? 'hover:bg-gray-600' : 'hover:bg-gray-50';
  const selectedRow = theme === 'dark' ? 'bg-blue-600' : 'bg-blue-50';

  return (
    <div className={`overflow-x-auto rounded-lg border ${theme === 'dark' ? 'border-gray-600' : 'border-gray-200'}`}>
      <table className={`min-w-full divide-y divide-gray-200 ${tableBg}`}>
        <thead className={headBg}>
          <tr>
            {selectable && <th className="px-4 py-2"></th>}
            {columns.map(col => (
              <th
                key={col.key}
                className="px-4 py-2 text-left text-sm font-semibold cursor-pointer select-none"
                onClick={() => col.sortable && handleSort(col.dataIndex)}
              >
                {col.title}
                {col.sortable && (
                  <span className="ml-1 text-gray-400">
                    {sortConfig?.key === col.dataIndex ? (sortConfig.direction === 'asc' ? '▲' : '▼') : '↕'}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className={`${tableBg} divide-y divide-gray-100`}>
          {sortedData.map((row, rowIndex) => (
            <tr
              key={row.id || rowIndex}
              className={`${rowHover} transition ${selectedRows.has(rowIndex) ? selectedRow : ''}`}
              onClick={() => selectable && toggleRow(rowIndex)}
            >
              {selectable && (
                <td className="px-4 py-2">
                  <input
                    type="checkbox"
                    checked={selectedRows.has(rowIndex)}
                    onChange={() => toggleRow(rowIndex)}
                    onClick={e => e.stopPropagation()}
                    className="cursor-pointer"
                  />
                </td>
              )}
              {columns.map(col => (
                <td key={col.key} className="px-4 py-2 text-sm">
                  {String(row[col.dataIndex])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
