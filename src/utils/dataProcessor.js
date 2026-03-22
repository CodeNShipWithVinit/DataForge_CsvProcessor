import Papa from 'papaparse';
import * as XLSX from 'xlsx';

/**
 * Parse uploaded file (CSV or Excel)
 * @param {File} file - The uploaded file
 * @returns {Promise<Array>} - Parsed data as array of objects
 */
export const parseFile = (file) => {
  return new Promise((resolve, reject) => {
    const fileExtension = file.name.split('.').pop().toLowerCase();
    
    if (fileExtension === 'csv') {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        dynamicTyping: true,
        complete: (results) => {
          resolve(results.data);
        },
        error: (error) => {
          reject(error);
        }
      });
    } else if (['xlsx', 'xls'].includes(fileExtension)) {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: 'array' });
          const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
          const jsonData = XLSX.utils.sheet_to_json(firstSheet);
          resolve(jsonData);
        } catch (error) {
          reject(error);
        }
      };
      
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsArrayBuffer(file);
    } else {
      reject(new Error('Unsupported file format. Please upload CSV or Excel files.'));
    }
  });
};

/**
 * Apply operations to data based on configuration
 * @param {Array} data - Input data
 * @param {Object} config - Configuration object
 * @returns {Array} - Processed data
 */
export const applyOperations = (data, config) => {
  if (!data || data.length === 0) return [];
  
  let result = [...data];
  
  // Apply filters
  if (config.filters && config.filters.length > 0) {
    result = applyFilters(result, config.filters);
  }
  
  // Apply transformations
  if (config.transformations && config.transformations.length > 0) {
    result = applyTransformations(result, config.transformations);
  }
  
  // Apply aggregations
  if (config.aggregations && config.aggregations.length > 0) {
    result = applyAggregations(result, config.aggregations);
  }
  
  // Apply column selection/reordering
  if (config.columns && config.columns.length > 0) {
    result = selectColumns(result, config.columns);
  }
  
  // Apply sorting
  if (config.sort && config.sort.field) {
    result = sortData(result, config.sort);
  }
  
  return result;
};

/**
 * Apply filters to data
 */
const applyFilters = (data, filters) => {
  return data.filter(row => {
    return filters.every(filter => {
      const value = row[filter.field];
      
      switch (filter.operator) {
        case 'equals':
          return value == filter.value;
        case 'notEquals':
          return value != filter.value;
        case 'contains':
          return String(value).toLowerCase().includes(String(filter.value).toLowerCase());
        case 'notContains':
          return !String(value).toLowerCase().includes(String(filter.value).toLowerCase());
        case 'greaterThan':
          return Number(value) > Number(filter.value);
        case 'lessThan':
          return Number(value) < Number(filter.value);
        case 'greaterThanOrEqual':
          return Number(value) >= Number(filter.value);
        case 'lessThanOrEqual':
          return Number(value) <= Number(filter.value);
        case 'isEmpty':
          return value === null || value === undefined || value === '';
        case 'isNotEmpty':
          return value !== null && value !== undefined && value !== '';
        default:
          return true;
      }
    });
  });
};

/**
 * Apply transformations to data
 */
const applyTransformations = (data, transformations) => {
  return data.map(row => {
    const newRow = { ...row };
    
    transformations.forEach(transform => {
      const value = row[transform.field];
      
      switch (transform.operation) {
        case 'uppercase':
          newRow[transform.field] = String(value).toUpperCase();
          break;
        case 'lowercase':
          newRow[transform.field] = String(value).toLowerCase();
          break;
        case 'trim':
          newRow[transform.field] = String(value).trim();
          break;
        case 'multiply':
          newRow[transform.field] = Number(value) * Number(transform.value);
          break;
        case 'divide':
          newRow[transform.field] = Number(value) / Number(transform.value);
          break;
        case 'add':
          newRow[transform.field] = Number(value) + Number(transform.value);
          break;
        case 'subtract':
          newRow[transform.field] = Number(value) - Number(transform.value);
          break;
        case 'round':
          newRow[transform.field] = Math.round(Number(value) * 100) / 100;
          break;
        case 'replace':
          newRow[transform.field] = String(value).replace(
            new RegExp(transform.find, 'g'),
            transform.replace
          );
          break;
        case 'concat':
          newRow[transform.newField] = String(value) + String(transform.value);
          break;
        case 'split':
          const parts = String(value).split(transform.delimiter);
          newRow[transform.newField] = parts[transform.index] || '';
          break;
        default:
          break;
      }
    });
    
    return newRow;
  });
};

/**
 * Apply aggregations to data
 */
const applyAggregations = (data, aggregations) => {
  const groupByField = aggregations[0].groupBy;
  
  if (!groupByField) {
    // Simple aggregation without grouping
    const result = {};
    aggregations.forEach(agg => {
      const values = data.map(row => Number(row[agg.field])).filter(v => !isNaN(v));
      
      switch (agg.operation) {
        case 'sum':
          result[agg.field] = values.reduce((acc, val) => acc + val, 0);
          break;
        case 'avg':
          result[agg.field] = values.reduce((acc, val) => acc + val, 0) / values.length;
          break;
        case 'min':
          result[agg.field] = Math.min(...values);
          break;
        case 'max':
          result[agg.field] = Math.max(...values);
          break;
        case 'count':
          result[agg.field] = values.length;
          break;
      }
    });
    return [result];
  }
  
  // Group by aggregation
  const groups = {};
  
  data.forEach(row => {
    const key = row[groupByField];
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(row);
  });
  
  return Object.entries(groups).map(([key, rows]) => {
    const result = { [groupByField]: key };
    
    aggregations.forEach(agg => {
      const values = rows.map(row => Number(row[agg.field])).filter(v => !isNaN(v));
      
      switch (agg.operation) {
        case 'sum':
          result[`${agg.field}_sum`] = values.reduce((acc, val) => acc + val, 0);
          break;
        case 'avg':
          result[`${agg.field}_avg`] = values.reduce((acc, val) => acc + val, 0) / values.length;
          break;
        case 'min':
          result[`${agg.field}_min`] = Math.min(...values);
          break;
        case 'max':
          result[`${agg.field}_max`] = Math.max(...values);
          break;
        case 'count':
          result[`${agg.field}_count`] = values.length;
          break;
      }
    });
    
    return result;
  });
};

/**
 * Select and reorder columns
 */
const selectColumns = (data, columns) => {
  return data.map(row => {
    const newRow = {};
    columns.forEach(col => {
      if (row.hasOwnProperty(col)) {
        newRow[col] = row[col];
      }
    });
    return newRow;
  });
};

/**
 * Sort data
 */
const sortData = (data, sortConfig) => {
  return [...data].sort((a, b) => {
    const aVal = a[sortConfig.field];
    const bVal = b[sortConfig.field];
    
    if (aVal === bVal) return 0;
    
    const comparison = aVal > bVal ? 1 : -1;
    return sortConfig.direction === 'asc' ? comparison : -comparison;
  });
};

/**
 * Export data to CSV
 */
export const exportToCSV = (data, filename = 'export.csv') => {
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  downloadBlob(blob, filename);
};

/**
 * Export data to Excel
 */
export const exportToExcel = (data, filename = 'export.xlsx') => {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');
  XLSX.writeFile(workbook, filename);
};

/**
 * Helper to download blob
 */
const downloadBlob = (blob, filename) => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
};

/**
 * Validate configuration
 */
export const validateConfig = (config) => {
  const errors = [];
  
  if (config.filters) {
    config.filters.forEach((filter, idx) => {
      if (!filter.field) errors.push(`Filter ${idx + 1}: Field is required`);
      if (!filter.operator) errors.push(`Filter ${idx + 1}: Operator is required`);
    });
  }
  
  if (config.transformations) {
    config.transformations.forEach((transform, idx) => {
      if (!transform.field) errors.push(`Transformation ${idx + 1}: Field is required`);
      if (!transform.operation) errors.push(`Transformation ${idx + 1}: Operation is required`);
    });
  }
  
  return errors;
};

/**
 * Get available columns from data
 */
export const getColumns = (data) => {
  if (!data || data.length === 0) return [];
  return Object.keys(data[0]);
};
