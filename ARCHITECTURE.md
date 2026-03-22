# Architecture Documentation

## Overview

DataForge is a client-side React application that processes CSV and Excel files using a configurable operations engine. The architecture follows modern React best practices with a focus on modularity, reusability, and maintainability.

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     User Interface                       │
│                     (React + CSS)                        │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                   Application Layer                      │
│                      (App.jsx)                           │
│  - State Management                                      │
│  - Workflow Orchestration                                │
│  - Error Handling                                        │
└─────────────────────────────────────────────────────────┘
                            │
              ┌─────────────┴─────────────┐
              ▼                           ▼
┌──────────────────────────┐  ┌─────────────────────────┐
│   Component Layer        │  │   Utility Layer         │
│   - FileUpload           │  │   - dataProcessor       │
│   - ConfigBuilder        │  │   - configPresets       │
│   - DataTable            │  │                         │
│   - Button               │  └─────────────────────────┘
│   - Card                 │              │
└──────────────────────────┘              │
              │                           │
              └─────────────┬─────────────┘
                            ▼
              ┌─────────────────────────┐
              │  External Libraries     │
              │  - PapaParse (CSV)      │
              │  - SheetJS (Excel)      │
              │  - File-saver           │
              └─────────────────────────┘
```

## Component Architecture

### 1. Core Components

#### App.jsx
**Responsibility**: Main application orchestrator
- Manages global state (file, data, config)
- Coordinates workflow between components
- Handles file processing pipeline
- Error boundary and loading states

**Key State**:
```javascript
{
  file: File | null,
  originalData: Array | null,
  processedData: Array | null,
  config: ConfigObject,
  loading: boolean,
  error: string | null
}
```

#### FileUpload Component
**Responsibility**: File input and validation
- Drag-and-drop interface
- File type validation
- File size validation
- Visual feedback

**Props**:
```javascript
{
  onFileSelect: (file: File | null) => void,
  accept: string,
  maxSize: number
}
```

#### ConfigBuilder Component
**Responsibility**: Configuration interface
- Multi-tab interface for different operation types
- Dynamic form generation
- Preset management
- Config import/export

**Props**:
```javascript
{
  config: ConfigObject,
  setConfig: (config: ConfigObject) => void,
  availableColumns: string[]
}
```

**Sub-components**:
- FilterTab: Filter configuration
- TransformationTab: Transformation rules
- AggregationTab: Aggregation setup
- ColumnTab: Column selection
- SortTab: Sort configuration

#### DataTable Component
**Responsibility**: Data visualization
- Sortable columns
- Row limiting with pagination info
- Responsive scrolling
- Empty state handling

**Props**:
```javascript
{
  data: Array,
  maxRows: number
}
```

### 2. Reusable UI Components

#### Button Component
**Features**:
- Multiple variants (primary, secondary, ghost, danger, success)
- Size options (small, medium, large)
- Icon support (left/right positioning)
- Full-width option
- Disabled state

#### Card Component
**Features**:
- Multiple variants (default, elevated, glass)
- Padding options
- Optional header with title/subtitle
- Flexible content area

## Data Flow

### 1. File Upload Flow
```
User selects file
    │
    ▼
FileUpload validation
    │
    ▼
parseFile() (PapaParse/SheetJS)
    │
    ▼
Update state (originalData, processedData)
    │
    ▼
Extract columns → ConfigBuilder
```

### 2. Configuration Flow
```
User configures operations
    │
    ▼
ConfigBuilder updates config state
    │
    ▼
Real-time validation
    │
    ▼
Config saved/exported (optional)
```

### 3. Processing Flow
```
User clicks "Process Data"
    │
    ▼
validateConfig()
    │
    ├─ Validation fails → Show errors
    │
    └─ Validation passes
        │
        ▼
    applyOperations()
        │
        ├─ Apply filters
        ├─ Apply transformations
        ├─ Apply aggregations
        ├─ Select columns
        └─ Apply sorting
        │
        ▼
    Update processedData state
        │
        ▼
    DataTable re-renders
```

### 4. Export Flow
```
User clicks export button
    │
    ├─ Export CSV → exportToCSV()
    │   │
    │   ├─ PapaParse.unparse()
    │   └─ Download blob
    │
    └─ Export Excel → exportToExcel()
        │
        ├─ XLSX.utils.json_to_sheet()
        ├─ XLSX.writeFile()
        └─ Download file
```

## Utility Functions

### dataProcessor.js

#### parseFile(file)
Parses CSV or Excel files into JSON format
- Uses PapaParse for CSV
- Uses SheetJS for Excel
- Returns Promise<Array>

#### applyOperations(data, config)
Main processing engine that applies all operations
- Filters → Transformations → Aggregations → Column Selection → Sorting
- Pure function (doesn't mutate original data)
- Returns new array

#### Operation Functions
- `applyFilters()`: Filter rows based on conditions
- `applyTransformations()`: Transform column values
- `applyAggregations()`: Group and aggregate data
- `selectColumns()`: Select/reorder columns
- `sortData()`: Sort by column

#### Export Functions
- `exportToCSV()`: Export data as CSV
- `exportToExcel()`: Export data as Excel
- `validateConfig()`: Validate configuration object
- `getColumns()`: Extract column names from data

### configPresets.js

#### Preset Management
- `configPresets`: Predefined configuration templates
- `getPresetNames()`: List all presets
- `getPreset(id)`: Get preset by ID

#### Custom Configuration
- `saveCustomConfig()`: Save to localStorage
- `getCustomConfigs()`: Retrieve saved configs
- `deleteCustomConfig()`: Remove saved config

#### Import/Export
- `exportConfig()`: Export config as JSON
- `importConfig()`: Import config from JSON file

## State Management

### Why Local State?
The application uses React's built-in state management (useState) because:
1. Simple data flow
2. No complex shared state
3. Clear parent-child relationships
4. Easy to debug and maintain

### State Lifting
State is lifted to the App component level for:
- File and data (shared by multiple components)
- Configuration (shared by ConfigBuilder and processing)
- Loading and error states (global UI concerns)

## Design Patterns

### 1. Component Composition
Components are composed of smaller, reusable pieces:
```
App
├── FileUpload
├── ConfigBuilder
│   ├── FilterTab
│   ├── TransformationTab
│   ├── AggregationTab
│   ├── ColumnTab
│   └── SortTab
└── DataTable
```

### 2. Controlled Components
All form inputs are controlled by React state:
```javascript
<input
  value={filter.value}
  onChange={(e) => onUpdate(index, 'value', e.target.value)}
/>
```

### 3. Pure Functions
Data processing uses pure functions:
- No side effects
- Predictable output
- Easy to test
- No mutations

### 4. Error Boundaries
Comprehensive error handling at multiple levels:
- File parsing errors
- Validation errors
- Processing errors
- Export errors

## Performance Considerations

### 1. Data Processing
- Operations applied sequentially
- Early exits when possible
- Efficient array methods
- No unnecessary copies

### 2. Rendering
- React.useMemo for sorted data
- Conditional rendering
- Limited table rows (default 100)
- Debounced inputs (where needed)

### 3. File Handling
- File size limits (10MB default)
- Async file reading
- Progress feedback
- Chunked processing (for large files)

## Security

### Client-Side Only
- All processing happens in browser
- No data sent to servers
- No external API calls
- Privacy-first approach

### Validation
- File type validation
- File size limits
- Input sanitization
- Safe operations only

## Extensibility

### Adding New Operations

#### 1. Add to dataProcessor.js
```javascript
case 'newOperation':
  newRow[transform.field] = performNewOperation(value);
  break;
```

#### 2. Update UI in ConfigBuilder.jsx
```javascript
const operations = [
  // ... existing operations
  { value: 'newOperation', label: 'New Operation', requiresValue: true }
];
```

### Adding New Presets
```javascript
// configPresets.js
export const configPresets = {
  newPreset: {
    name: 'New Preset',
    description: 'Description',
    config: { /* configuration */ }
  }
};
```

### Adding New Export Formats
```javascript
// dataProcessor.js
export const exportToFormat = (data, filename) => {
  // Implementation
};
```

## Testing Strategy

### Unit Tests (Recommended)
- Utility functions in dataProcessor.js
- Configuration validation
- Data transformations
- Filter operations

### Integration Tests
- Complete data processing pipeline
- File upload and parsing
- Export functionality

### E2E Tests
- Full user workflows
- Cross-browser compatibility
- Responsive design

## Deployment

### Build Process
```bash
npm run build
```

### Output
- Static files in `/dist`
- Optimized and minified
- Ready for any static hosting

### Hosting Options
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Any static file server

## Future Architecture Considerations

### Scalability
- Web Workers for heavy processing
- Virtual scrolling for large datasets
- Streaming for very large files
- IndexedDB for offline storage

### Advanced Features
- Undo/redo functionality
- Real-time collaboration
- Backend integration option
- Plugin system

### Performance Optimizations
- Code splitting
- Lazy loading
- Service workers
- Caching strategies
