/**
 * Predefined configuration templates for common operations
 */

export const configPresets = {
  // Data Cleaning Template
  dataClean: {
    name: 'Data Cleaning',
    description: 'Remove empty rows and trim whitespace',
    config: {
      filters: [
        { field: '', operator: 'isNotEmpty', value: '' }
      ],
      transformations: [
        { field: '', operation: 'trim', value: '' }
      ]
    }
  },
  
  // Sales Analysis Template
  salesAnalysis: {
    name: 'Sales Analysis',
    description: 'Group by category and calculate totals',
    config: {
      aggregations: [
        { field: 'amount', operation: 'sum', groupBy: 'category' },
        { field: 'amount', operation: 'avg', groupBy: 'category' },
        { field: 'amount', operation: 'count', groupBy: 'category' }
      ]
    }
  },
  
  // Price Conversion Template
  priceConversion: {
    name: 'Price Conversion',
    description: 'Convert prices and calculate tax',
    config: {
      transformations: [
        { field: 'price', operation: 'multiply', value: '1.18', newField: 'price_with_tax' },
        { field: 'price', operation: 'round', value: '' }
      ]
    }
  },
  
  // Text Formatting Template
  textFormatting: {
    name: 'Text Formatting',
    description: 'Standardize text fields',
    config: {
      transformations: [
        { field: 'name', operation: 'uppercase', value: '' },
        { field: 'email', operation: 'lowercase', value: '' },
        { field: 'description', operation: 'trim', value: '' }
      ]
    }
  },
  
  // Data Filtering Template
  dataFiltering: {
    name: 'Data Filtering',
    description: 'Filter records by criteria',
    config: {
      filters: [
        { field: 'status', operator: 'equals', value: 'active' },
        { field: 'amount', operator: 'greaterThan', value: '100' }
      ]
    }
  }
};

/**
 * Get all preset names
 */
export const getPresetNames = () => {
  return Object.keys(configPresets).map(key => ({
    id: key,
    name: configPresets[key].name,
    description: configPresets[key].description
  }));
};

/**
 * Get preset by ID
 */
export const getPreset = (id) => {
  return configPresets[id]?.config || null;
};

/**
 * Save custom configuration to localStorage
 */
export const saveCustomConfig = (name, config) => {
  const customConfigs = getCustomConfigs();
  customConfigs[name] = {
    name,
    config,
    createdAt: new Date().toISOString()
  };
  localStorage.setItem('customConfigs', JSON.stringify(customConfigs));
};

/**
 * Get all custom configurations
 */
export const getCustomConfigs = () => {
  const saved = localStorage.getItem('customConfigs');
  return saved ? JSON.parse(saved) : {};
};

/**
 * Delete custom configuration
 */
export const deleteCustomConfig = (name) => {
  const customConfigs = getCustomConfigs();
  delete customConfigs[name];
  localStorage.setItem('customConfigs', JSON.stringify(customConfigs));
};

/**
 * Export configuration as JSON
 */
export const exportConfig = (config, filename = 'config.json') => {
  const json = JSON.stringify(config, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
};

/**
 * Import configuration from JSON file
 */
export const importConfig = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const config = JSON.parse(e.target.result);
        resolve(config);
      } catch (error) {
        reject(new Error('Invalid JSON file'));
      }
    };
    
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};
