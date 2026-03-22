# DataForge - CSV/Excel Operations Application

A powerful, production-grade React application for processing and transforming CSV and Excel files with configurable operations.

![DataForge](https://img.shields.io/badge/React-18.2.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🌟 Features

### Core Functionality
- **File Upload**: Drag-and-drop or click to upload CSV and Excel files (up to 10MB)
- **Data Filtering**: Apply multiple filter conditions with various operators
- **Data Transformation**: Transform column values with built-in operations
- **Data Aggregation**: Group and aggregate data with statistical functions
- **Column Selection**: Choose which columns to include in output
- **Data Sorting**: Sort by any column in ascending or descending order
- **Export Options**: Export processed data as CSV or Excel

### Advanced Features
- **Configuration Presets**: Quick-start templates for common operations
- **Custom Configurations**: Save and reuse your custom configurations
- **Import/Export Config**: Share configurations as JSON files
- **Real-time Preview**: See processed data instantly in an interactive table
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Error Handling**: Comprehensive validation and error messages

## 📋 Operations Supported

### Filters
- Equals / Not Equals
- Contains / Not Contains
- Greater Than / Less Than
- Greater Than or Equal / Less Than or Equal
- Is Empty / Is Not Empty

### Transformations
- **Text Operations**: Uppercase, Lowercase, Trim, Replace
- **Numeric Operations**: Multiply, Divide, Add, Subtract, Round
- **Advanced**: Concatenate, Split

### Aggregations
- Sum
- Average
- Minimum
- Maximum
- Count
- Group By support

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
```bash
cd csv-operations-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## 📁 Project Structure

```
csv-operations-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.jsx
│   │   │   ├── Button.css
│   │   │   └── index.js
│   │   ├── Card/
│   │   │   ├── Card.jsx
│   │   │   ├── Card.css
│   │   │   └── index.js
│   │   ├── ConfigBuilder/
│   │   │   ├── ConfigBuilder.jsx
│   │   │   ├── ConfigBuilder.css
│   │   │   └── index.js
│   │   ├── DataTable/
│   │   │   ├── DataTable.jsx
│   │   │   ├── DataTable.css
│   │   │   └── index.js
│   │   └── FileUpload/
│   │       ├── FileUpload.jsx
│   │       ├── FileUpload.css
│   │       └── index.js
│   ├── utils/
│   │   ├── dataProcessor.js
│   │   └── configPresets.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Design System

### Color Palette
- **Primary Accent**: Cyan Gradient (#00d9ff → #0084ff)
- **Background**: Dark Industrial (#0a0e14)
- **Surface**: Elevated Dark (#232d3f)
- **Text**: High Contrast (#e6edf3)

### Typography
- **Display Font**: Manrope (800 weight for headings)
- **Monospace**: JetBrains Mono (for data and code)

### Components
All components follow:
- Consistent spacing scale
- Smooth transitions
- Accessible focus states
- Responsive design
- Dark theme optimized

## 💡 Usage Guide

### 1. Upload Your Data
- Drag and drop a CSV or Excel file
- Or click "Choose File" to browse
- Supports files up to 10MB

### 2. Configure Operations

#### Filters Tab
Add filter conditions to include only specific rows:
```
Example: Show only rows where "status" equals "active"
```

#### Transformations Tab
Transform column values:
```
Example: Convert "name" column to uppercase
Example: Multiply "price" by 1.18 to add tax
```

#### Aggregations Tab
Group and aggregate data:
```
Example: Sum "amount" grouped by "category"
```

#### Columns Tab
Select which columns to include in output

#### Sort Tab
Sort data by any column

### 3. Process Data
Click "Process Data" to apply all operations

### 4. Export Results
- Export as CSV
- Export as Excel

## 🔧 Configuration Examples

### Example 1: Clean and Filter Customer Data
```json
{
  "filters": [
    { "field": "status", "operator": "equals", "value": "active" },
    { "field": "email", "operator": "isNotEmpty", "value": "" }
  ],
  "transformations": [
    { "field": "name", "operation": "uppercase" },
    { "field": "email", "operation": "lowercase" },
    { "field": "phone", "operation": "trim" }
  ]
}
```

### Example 2: Sales Analysis
```json
{
  "aggregations": [
    { "field": "revenue", "operation": "sum", "groupBy": "region" },
    { "field": "revenue", "operation": "avg", "groupBy": "region" },
    { "field": "orders", "operation": "count", "groupBy": "region" }
  ],
  "sort": {
    "field": "revenue_sum",
    "direction": "desc"
  }
}
```

## 🛠️ Technologies Used

### Core
- **React 18.2**: UI framework
- **Vite**: Build tool and dev server

### Data Processing
- **PapaParse**: CSV parsing
- **SheetJS (xlsx)**: Excel file handling

### UI/UX
- **Lucide React**: Icon library
- **Framer Motion**: Animations
- **Custom CSS**: Design system

## 🎯 Best Practices Implemented

### Code Quality
- Component-based architecture
- Separation of concerns
- Reusable utility functions
- Proper error handling
- Input validation

### Performance
- Lazy evaluation
- Efficient data processing
- Memoization where needed
- Optimized re-renders

### Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus management
- High contrast colors

### User Experience
- Drag and drop support
- Loading states
- Error messages
- Progress indicators
- Responsive design

## 🔐 Security Considerations

- Client-side processing (no data sent to servers)
- File type validation
- File size limits
- Input sanitization
- No eval() or dangerous operations

## 📊 Supported File Formats

### CSV
- Standard CSV with headers
- Custom delimiters supported
- Auto-type detection

### Excel
- .xlsx (Excel 2007+)
- .xls (Excel 97-2003)
- Multiple sheets (first sheet used)

## 🐛 Troubleshooting

### File Won't Upload
- Check file size (max 10MB)
- Verify file format (.csv, .xlsx, .xls)
- Ensure file is not corrupted

### Operations Not Working
- Verify column names match exactly
- Check data types for numeric operations
- Ensure at least one operation is configured

### Export Issues
- Check browser download settings
- Ensure popup blockers are disabled
- Verify sufficient disk space

## 🚧 Future Enhancements

- [ ] Database export (SQL, MongoDB)
- [ ] Multiple file processing
- [ ] Advanced formulas and expressions
- [ ] Data visualization charts
- [ ] Scheduled operations
- [ ] API integration
- [ ] Collaborative features
- [ ] Version history

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👥 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📧 Support

For issues or questions:
- Open an issue on GitHub
- Check existing documentation
- Review code comments

## 🙏 Acknowledgments

- React team for the amazing framework
- PapaParse for CSV parsing
- SheetJS for Excel support
- Lucide for beautiful icons
- All open-source contributors

---

