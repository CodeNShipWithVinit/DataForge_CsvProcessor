import React, { useState } from 'react';
import { Download, FileText, Database } from 'lucide-react';
import FileUpload from './components/FileUpload/FileUpload';
import DataTable from './components/DataTable/DataTable';
import ConfigBuilder from './components/ConfigBuilder/ConfigBuilder';
import Card from './components/Card/Card';
import Button from './components/Button/Button';
import { 
  parseFile, 
  applyOperations, 
  exportToCSV, 
  exportToExcel,
  getColumns,
  validateConfig
} from './utils/dataProcessor';
import './App.css';

function App() {
  const [file, setFile] = useState(null);
  const [originalData, setOriginalData] = useState(null);
  const [processedData, setProcessedData] = useState(null);
  const [config, setConfig] = useState({
    filters: [],
    transformations: [],
    aggregations: [],
    columns: [],
    sort: {}
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileSelect = async (selectedFile) => {
    if (!selectedFile) {
      setFile(null);
      setOriginalData(null);
      setProcessedData(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await parseFile(selectedFile);
      setFile(selectedFile);
      setOriginalData(data);
      setProcessedData(data);
    } catch (err) {
      setError(err.message || 'Failed to parse file');
      setFile(null);
      setOriginalData(null);
      setProcessedData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleProcess = () => {
    if (!originalData) return;

    setLoading(true);
    setError(null);

    try {
      // Validate configuration
      const errors = validateConfig(config);
      if (errors.length > 0) {
        setError(errors.join('\n'));
        setLoading(false);
        return;
      }

      // Apply operations
      const result = applyOperations(originalData, config);
      setProcessedData(result);
    } catch (err) {
      setError(err.message || 'Failed to process data');
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = () => {
    if (!processedData) return;
    const filename = file ? file.name.replace(/\.[^/.]+$/, '_processed.csv') : 'processed.csv';
    exportToCSV(processedData, filename);
  };

  const handleExportExcel = () => {
    if (!processedData) return;
    const filename = file ? file.name.replace(/\.[^/.]+$/, '_processed.xlsx') : 'processed.xlsx';
    exportToExcel(processedData, filename);
  };

  const availableColumns = originalData ? getColumns(originalData) : [];
  const hasOperations = 
    (config.filters?.length > 0) ||
    (config.transformations?.length > 0) ||
    (config.aggregations?.length > 0) ||
    (config.columns?.length > 0) ||
    (config.sort?.field);

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="app-header__content">
          <div className="app-header__branding">
            <div className="app-header__icon">
              <Database size={32} strokeWidth={2} />
            </div>
            <div>
              <h1 className="app-header__title">
                <span className="gradient-text">DataForge</span>
              </h1>
              <p className="app-header__subtitle">
                CSV/Excel Operations Engine
              </p>
            </div>
          </div>
          <div className="app-header__stats">
            {originalData && (
              <>
                <div className="stat">
                  <span className="stat__label">Rows</span>
                  <span className="stat__value">{originalData.length.toLocaleString()}</span>
                </div>
                <div className="stat">
                  <span className="stat__label">Columns</span>
                  <span className="stat__value">{availableColumns.length}</span>
                </div>
                {processedData && processedData !== originalData && (
                  <div className="stat stat--highlight">
                    <span className="stat__label">Processed</span>
                    <span className="stat__value">{processedData.length.toLocaleString()}</span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <div className="app-container">
          {/* Step 1: Upload */}
          <section className="app-section">
            <div className="section-header">
              <div className="section-number">01</div>
              <div>
                <h2 className="section-title">Upload Data</h2>
                <p className="section-description">
                  Import your CSV or Excel file
                </p>
              </div>
            </div>
            <FileUpload onFileSelect={handleFileSelect} />
          </section>

          {/* Step 2: Configure (only shown when file is loaded) */}
          {originalData && (
            <>
              <section className="app-section">
                <div className="section-header">
                  <div className="section-number">02</div>
                  <div>
                    <h2 className="section-title">Configure Operations</h2>
                    <p className="section-description">
                      Define filters, transformations, and aggregations
                    </p>
                  </div>
                </div>
                <ConfigBuilder
                  config={config}
                  setConfig={setConfig}
                  availableColumns={availableColumns}
                />
              </section>

              {/* Process Button */}
              <section className="app-section">
                <div className="process-section">
                  <Button
                    variant="primary"
                    size="large"
                    onClick={handleProcess}
                    disabled={loading || !hasOperations}
                    fullWidth
                  >
                    {loading ? 'Processing...' : 'Process Data'}
                  </Button>
                  {!hasOperations && (
                    <p className="process-hint">
                      Add at least one operation to process the data
                    </p>
                  )}
                </div>
              </section>

              {/* Error Display */}
              {error && (
                <Card variant="elevated" padding="default">
                  <div className="error-message">
                    <h3 className="error-message__title">Error</h3>
                    <pre className="error-message__text">{error}</pre>
                  </div>
                </Card>
              )}

              {/* Step 3: Preview & Export */}
              <section className="app-section">
                <div className="section-header">
                  <div className="section-number">03</div>
                  <div>
                    <h2 className="section-title">Preview & Export</h2>
                    <p className="section-description">
                      View processed data and export results
                    </p>
                  </div>
                  {processedData && (
                    <div className="section-actions">
                      <Button
                        variant="secondary"
                        size="small"
                        icon={<FileText size={16} />}
                        onClick={handleExportCSV}
                      >
                        Export CSV
                      </Button>
                      <Button
                        variant="secondary"
                        size="small"
                        icon={<Database size={16} />}
                        onClick={handleExportExcel}
                      >
                        Export Excel
                      </Button>
                    </div>
                  )}
                </div>
                
                <Card variant="elevated" padding="none">
                  {loading ? (
                    <div className="loading-state">
                      <div className="spinner"></div>
                      <p>Processing data...</p>
                    </div>
                  ) : (
                    <DataTable data={processedData} />
                  )}
                </Card>
              </section>
            </>
          )}

          {/* Welcome State */}
          {!originalData && !loading && (
            <div className="welcome-state">
              <div className="welcome-state__content">
                <h2 className="welcome-state__title">
                  Welcome to DataForge
                </h2>
                <p className="welcome-state__description">
                  A powerful tool to process and transform your CSV and Excel files
                  with configurable operations.
                </p>
                <div className="welcome-state__features">
                  <div className="feature">
                    <div className="feature__icon">🔍</div>
                    <h3 className="feature__title">Filter</h3>
                    <p className="feature__description">
                      Filter rows based on multiple conditions
                    </p>
                  </div>
                  <div className="feature">
                    <div className="feature__icon">⚡</div>
                    <h3 className="feature__title">Transform</h3>
                    <p className="feature__description">
                      Apply transformations to column values
                    </p>
                  </div>
                  <div className="feature">
                    <div className="feature__icon">📊</div>
                    <h3 className="feature__title">Aggregate</h3>
                    <p className="feature__description">
                      Group and aggregate data efficiently
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Built with React • Supports CSV & Excel formats</p>
      </footer>
    </div>
  );
}

export default App;
