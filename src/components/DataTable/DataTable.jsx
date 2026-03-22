import React, { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import './DataTable.css';

const DataTable = ({ data, maxRows = 100 }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  if (!data || data.length === 0) {
    return (
      <div className="data-table-empty">
        <p>No data to display</p>
      </div>
    );
  }

  const columns = Object.keys(data[0]);
  const displayData = data.slice(0, maxRows);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = React.useMemo(() => {
    if (!sortConfig.key) return displayData;

    return [...displayData].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];

      if (aVal === bVal) return 0;

      const comparison = aVal > bVal ? 1 : -1;
      return sortConfig.direction === 'asc' ? comparison : -comparison;
    });
  }, [displayData, sortConfig]);

  return (
    <div className="data-table-wrapper">
      <div className="data-table-container">
        <table className="data-table">
          <thead className="data-table__head">
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  className="data-table__header"
                  onClick={() => handleSort(column)}
                >
                  <div className="data-table__header-content">
                    <span className="data-table__header-text">{column}</span>
                    <span className="data-table__sort-icon">
                      {sortConfig.key === column ? (
                        sortConfig.direction === 'asc' ? (
                          <ChevronUp size={14} />
                        ) : (
                          <ChevronDown size={14} />
                        )
                      ) : (
                        <ChevronUp size={14} className="opacity-0" />
                      )}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="data-table__body">
            {sortedData.map((row, rowIndex) => (
              <tr key={rowIndex} className="data-table__row">
                {columns.map((column) => (
                  <td key={column} className="data-table__cell">
                    {row[column] !== null && row[column] !== undefined
                      ? String(row[column])
                      : '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.length > maxRows && (
        <div className="data-table__footer">
          <p className="data-table__footer-text">
            Showing {maxRows} of {data.length} rows
          </p>
        </div>
      )}
    </div>
  );
};

export default DataTable;
