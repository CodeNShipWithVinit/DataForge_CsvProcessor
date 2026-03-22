import React, { useState } from 'react';
import { Plus, Trash2, Save, Download, Upload as UploadIcon } from 'lucide-react';
import Button from '../Button/Button';
import Card from '../Card/Card';
import { getPresetNames, getPreset, saveCustomConfig, exportConfig, importConfig } from '../../utils/configPresets';
import './ConfigBuilder.css';

const ConfigBuilder = ({ config, setConfig, availableColumns = [] }) => {
  const [activeTab, setActiveTab] = useState('filters');
  const presets = getPresetNames();

  const addFilter = () => {
    setConfig({
      ...config,
      filters: [
        ...(config.filters || []),
        { field: '', operator: 'equals', value: '' }
      ]
    });
  };

  const removeFilter = (index) => {
    const newFilters = config.filters.filter((_, i) => i !== index);
    setConfig({ ...config, filters: newFilters });
  };

  const updateFilter = (index, field, value) => {
    const newFilters = [...config.filters];
    newFilters[index] = { ...newFilters[index], [field]: value };
    setConfig({ ...config, filters: newFilters });
  };

  const addTransformation = () => {
    setConfig({
      ...config,
      transformations: [
        ...(config.transformations || []),
        { field: '', operation: 'uppercase', value: '' }
      ]
    });
  };

  const removeTransformation = (index) => {
    const newTransformations = config.transformations.filter((_, i) => i !== index);
    setConfig({ ...config, transformations: newTransformations });
  };

  const updateTransformation = (index, field, value) => {
    const newTransformations = [...config.transformations];
    newTransformations[index] = { ...newTransformations[index], [field]: value };
    setConfig({ ...config, transformations: newTransformations });
  };

  const addAggregation = () => {
    setConfig({
      ...config,
      aggregations: [
        ...(config.aggregations || []),
        { field: '', operation: 'sum', groupBy: '' }
      ]
    });
  };

  const removeAggregation = (index) => {
    const newAggregations = config.aggregations.filter((_, i) => i !== index);
    setConfig({ ...config, aggregations: newAggregations });
  };

  const updateAggregation = (index, field, value) => {
    const newAggregations = [...config.aggregations];
    newAggregations[index] = { ...newAggregations[index], [field]: value };
    setConfig({ ...config, aggregations: newAggregations });
  };

  const updateSort = (field, value) => {
    setConfig({
      ...config,
      sort: { ...config.sort, [field]: value }
    });
  };

  const updateColumns = (columns) => {
    setConfig({ ...config, columns });
  };

  const loadPreset = (presetId) => {
    const preset = getPreset(presetId);
    if (preset) {
      setConfig({ ...config, ...preset });
    }
  };

  const handleSaveConfig = () => {
    const name = prompt('Enter a name for this configuration:');
    if (name) {
      saveCustomConfig(name, config);
      alert('Configuration saved!');
    }
  };

  const handleExportConfig = () => {
    exportConfig(config);
  };

  const handleImportConfig = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      try {
        const file = e.target.files[0];
        const imported = await importConfig(file);
        setConfig({ ...config, ...imported });
        alert('Configuration imported successfully!');
      } catch (error) {
        alert('Failed to import configuration: ' + error.message);
      }
    };
    input.click();
  };

  return (
    <div className="config-builder">
      <div className="config-builder__header">
        <h2 className="config-builder__title">Configuration Builder</h2>
        <div className="config-builder__actions">
          <Button
            variant="ghost"
            size="small"
            icon={<Save size={16} />}
            onClick={handleSaveConfig}
          >
            Save
          </Button>
          <Button
            variant="ghost"
            size="small"
            icon={<Download size={16} />}
            onClick={handleExportConfig}
          >
            Export
          </Button>
          <Button
            variant="ghost"
            size="small"
            icon={<UploadIcon size={16} />}
            onClick={handleImportConfig}
          >
            Import
          </Button>
        </div>
      </div>

      {/* Presets */}
      <Card title="Quick Presets" padding="default" variant="glass">
        <div className="config-builder__presets">
          {presets.map((preset) => (
            <button
              key={preset.id}
              className="preset-button"
              onClick={() => loadPreset(preset.id)}
              title={preset.description}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </Card>

      {/* Tabs */}
      <div className="config-builder__tabs">
        <button
          className={`tab ${activeTab === 'filters' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('filters')}
        >
          Filters
          {config.filters?.length > 0 && (
            <span className="tab__badge">{config.filters.length}</span>
          )}
        </button>
        <button
          className={`tab ${activeTab === 'transformations' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('transformations')}
        >
          Transformations
          {config.transformations?.length > 0 && (
            <span className="tab__badge">{config.transformations.length}</span>
          )}
        </button>
        <button
          className={`tab ${activeTab === 'aggregations' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('aggregations')}
        >
          Aggregations
          {config.aggregations?.length > 0 && (
            <span className="tab__badge">{config.aggregations.length}</span>
          )}
        </button>
        <button
          className={`tab ${activeTab === 'columns' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('columns')}
        >
          Columns
        </button>
        <button
          className={`tab ${activeTab === 'sort' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('sort')}
        >
          Sort
        </button>
      </div>

      {/* Tab Content */}
      <div className="config-builder__content">
        {activeTab === 'filters' && (
          <FilterTab
            filters={config.filters || []}
            availableColumns={availableColumns}
            onAdd={addFilter}
            onRemove={removeFilter}
            onUpdate={updateFilter}
          />
        )}

        {activeTab === 'transformations' && (
          <TransformationTab
            transformations={config.transformations || []}
            availableColumns={availableColumns}
            onAdd={addTransformation}
            onRemove={removeTransformation}
            onUpdate={updateTransformation}
          />
        )}

        {activeTab === 'aggregations' && (
          <AggregationTab
            aggregations={config.aggregations || []}
            availableColumns={availableColumns}
            onAdd={addAggregation}
            onRemove={removeAggregation}
            onUpdate={updateAggregation}
          />
        )}

        {activeTab === 'columns' && (
          <ColumnTab
            selectedColumns={config.columns || []}
            availableColumns={availableColumns}
            onUpdate={updateColumns}
          />
        )}

        {activeTab === 'sort' && (
          <SortTab
            sort={config.sort || {}}
            availableColumns={availableColumns}
            onUpdate={updateSort}
          />
        )}
      </div>
    </div>
  );
};

// Filter Tab Component
const FilterTab = ({ filters, availableColumns, onAdd, onRemove, onUpdate }) => {
  const operators = [
    { value: 'equals', label: 'Equals' },
    { value: 'notEquals', label: 'Not Equals' },
    { value: 'contains', label: 'Contains' },
    { value: 'notContains', label: 'Not Contains' },
    { value: 'greaterThan', label: 'Greater Than' },
    { value: 'lessThan', label: 'Less Than' },
    { value: 'greaterThanOrEqual', label: '>=' },
    { value: 'lessThanOrEqual', label: '<=' },
    { value: 'isEmpty', label: 'Is Empty' },
    { value: 'isNotEmpty', label: 'Is Not Empty' }
  ];

  return (
    <div className="tab-content">
      <div className="tab-content__header">
        <p className="tab-content__description">
          Filter rows based on column values
        </p>
        <Button
          variant="primary"
          size="small"
          icon={<Plus size={16} />}
          onClick={onAdd}
        >
          Add Filter
        </Button>
      </div>

      {filters.length === 0 ? (
        <div className="empty-state">
          <p>No filters configured. Click "Add Filter" to start.</p>
        </div>
      ) : (
        <div className="operation-list">
          {filters.map((filter, index) => (
            <div key={index} className="operation-item">
              <div className="operation-item__fields">
                <select
                  className="input input--select"
                  value={filter.field}
                  onChange={(e) => onUpdate(index, 'field', e.target.value)}
                >
                  <option value="">Select Column</option>
                  {availableColumns.map((col) => (
                    <option key={col} value={col}>{col}</option>
                  ))}
                </select>

                <select
                  className="input input--select"
                  value={filter.operator}
                  onChange={(e) => onUpdate(index, 'operator', e.target.value)}
                >
                  {operators.map((op) => (
                    <option key={op.value} value={op.value}>{op.label}</option>
                  ))}
                </select>

                {!['isEmpty', 'isNotEmpty'].includes(filter.operator) && (
                  <input
                    type="text"
                    className="input"
                    placeholder="Value"
                    value={filter.value}
                    onChange={(e) => onUpdate(index, 'value', e.target.value)}
                  />
                )}
              </div>
              <button
                className="operation-item__remove"
                onClick={() => onRemove(index)}
                aria-label="Remove filter"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Transformation Tab Component
const TransformationTab = ({ transformations, availableColumns, onAdd, onRemove, onUpdate }) => {
  const operations = [
    { value: 'uppercase', label: 'Uppercase', requiresValue: false },
    { value: 'lowercase', label: 'Lowercase', requiresValue: false },
    { value: 'trim', label: 'Trim', requiresValue: false },
    { value: 'round', label: 'Round', requiresValue: false },
    { value: 'multiply', label: 'Multiply', requiresValue: true },
    { value: 'divide', label: 'Divide', requiresValue: true },
    { value: 'add', label: 'Add', requiresValue: true },
    { value: 'subtract', label: 'Subtract', requiresValue: true },
    { value: 'replace', label: 'Replace', requiresValue: true }
  ];

  return (
    <div className="tab-content">
      <div className="tab-content__header">
        <p className="tab-content__description">
          Transform column values
        </p>
        <Button
          variant="primary"
          size="small"
          icon={<Plus size={16} />}
          onClick={onAdd}
        >
          Add Transformation
        </Button>
      </div>

      {transformations.length === 0 ? (
        <div className="empty-state">
          <p>No transformations configured.</p>
        </div>
      ) : (
        <div className="operation-list">
          {transformations.map((transform, index) => {
            const selectedOp = operations.find(op => op.value === transform.operation);
            
            return (
              <div key={index} className="operation-item">
                <div className="operation-item__fields">
                  <select
                    className="input input--select"
                    value={transform.field}
                    onChange={(e) => onUpdate(index, 'field', e.target.value)}
                  >
                    <option value="">Select Column</option>
                    {availableColumns.map((col) => (
                      <option key={col} value={col}>{col}</option>
                    ))}
                  </select>

                  <select
                    className="input input--select"
                    value={transform.operation}
                    onChange={(e) => onUpdate(index, 'operation', e.target.value)}
                  >
                    {operations.map((op) => (
                      <option key={op.value} value={op.value}>{op.label}</option>
                    ))}
                  </select>

                  {selectedOp?.requiresValue && (
                    <input
                      type="text"
                      className="input"
                      placeholder="Value"
                      value={transform.value || ''}
                      onChange={(e) => onUpdate(index, 'value', e.target.value)}
                    />
                  )}
                </div>
                <button
                  className="operation-item__remove"
                  onClick={() => onRemove(index)}
                  aria-label="Remove transformation"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// Aggregation Tab Component
const AggregationTab = ({ aggregations, availableColumns, onAdd, onRemove, onUpdate }) => {
  const operations = [
    { value: 'sum', label: 'Sum' },
    { value: 'avg', label: 'Average' },
    { value: 'min', label: 'Minimum' },
    { value: 'max', label: 'Maximum' },
    { value: 'count', label: 'Count' }
  ];

  return (
    <div className="tab-content">
      <div className="tab-content__header">
        <p className="tab-content__description">
          Aggregate data by grouping
        </p>
        <Button
          variant="primary"
          size="small"
          icon={<Plus size={16} />}
          onClick={onAdd}
        >
          Add Aggregation
        </Button>
      </div>

      {aggregations.length === 0 ? (
        <div className="empty-state">
          <p>No aggregations configured.</p>
        </div>
      ) : (
        <div className="operation-list">
          {aggregations.map((agg, index) => (
            <div key={index} className="operation-item">
              <div className="operation-item__fields">
                <select
                  className="input input--select"
                  value={agg.field}
                  onChange={(e) => onUpdate(index, 'field', e.target.value)}
                >
                  <option value="">Select Column</option>
                  {availableColumns.map((col) => (
                    <option key={col} value={col}>{col}</option>
                  ))}
                </select>

                <select
                  className="input input--select"
                  value={agg.operation}
                  onChange={(e) => onUpdate(index, 'operation', e.target.value)}
                >
                  {operations.map((op) => (
                    <option key={op.value} value={op.value}>{op.label}</option>
                  ))}
                </select>

                <select
                  className="input input--select"
                  value={agg.groupBy || ''}
                  onChange={(e) => onUpdate(index, 'groupBy', e.target.value)}
                >
                  <option value="">No Grouping</option>
                  {availableColumns.map((col) => (
                    <option key={col} value={col}>{col}</option>
                  ))}
                </select>
              </div>
              <button
                className="operation-item__remove"
                onClick={() => onRemove(index)}
                aria-label="Remove aggregation"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Column Tab Component
const ColumnTab = ({ selectedColumns, availableColumns, onUpdate }) => {
  const toggleColumn = (column) => {
    if (selectedColumns.includes(column)) {
      onUpdate(selectedColumns.filter(col => col !== column));
    } else {
      onUpdate([...selectedColumns, column]);
    }
  };

  const selectAll = () => {
    onUpdate(availableColumns);
  };

  const clearAll = () => {
    onUpdate([]);
  };

  return (
    <div className="tab-content">
      <div className="tab-content__header">
        <p className="tab-content__description">
          Select which columns to include in the output
        </p>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button variant="ghost" size="small" onClick={selectAll}>
            Select All
          </Button>
          <Button variant="ghost" size="small" onClick={clearAll}>
            Clear All
          </Button>
        </div>
      </div>

      <div className="column-grid">
        {availableColumns.map((column) => (
          <label key={column} className="column-checkbox">
            <input
              type="checkbox"
              checked={selectedColumns.length === 0 || selectedColumns.includes(column)}
              onChange={() => toggleColumn(column)}
            />
            <span>{column}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

// Sort Tab Component
const SortTab = ({ sort, availableColumns, onUpdate }) => {
  return (
    <div className="tab-content">
      <div className="tab-content__header">
        <p className="tab-content__description">
          Sort data by a column
        </p>
      </div>

      <div className="sort-controls">
        <div className="form-group">
          <label className="form-label">Sort Column</label>
          <select
            className="input input--select"
            value={sort.field || ''}
            onChange={(e) => onUpdate('field', e.target.value)}
          >
            <option value="">No Sorting</option>
            {availableColumns.map((col) => (
              <option key={col} value={col}>{col}</option>
            ))}
          </select>
        </div>

        {sort.field && (
          <div className="form-group">
            <label className="form-label">Direction</label>
            <select
              className="input input--select"
              value={sort.direction || 'asc'}
              onChange={(e) => onUpdate('direction', e.target.value)}
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConfigBuilder;
