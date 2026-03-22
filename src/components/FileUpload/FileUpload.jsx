import React, { useRef, useState } from 'react';
import { Upload, File, X } from 'lucide-react';
import Button from '../Button/Button';
import './FileUpload.css';

const FileUpload = ({ onFileSelect, accept = '.csv,.xlsx,.xls', maxSize = 10 }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    // Check file size
    if (file.size > maxSize * 1024 * 1024) {
      alert(`File size exceeds ${maxSize}MB limit`);
      return;
    }

    // Check file type
    const fileExtension = file.name.split('.').pop().toLowerCase();
    const acceptedTypes = accept.split(',').map(t => t.trim().replace('.', ''));
    
    if (!acceptedTypes.includes(fileExtension)) {
      alert('Invalid file type. Please upload CSV or Excel files.');
      return;
    }

    setSelectedFile(file);
    onFileSelect(file);
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = () => {
    setSelectedFile(null);
    onFileSelect(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="file-upload">
      {!selectedFile ? (
        <div
          className={`file-upload__dropzone ${dragActive ? 'file-upload__dropzone--active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="file-upload__icon">
            <Upload size={48} strokeWidth={1.5} />
          </div>
          <h3 className="file-upload__title">Drop your file here</h3>
          <p className="file-upload__subtitle">
            or click to browse (CSV, XLSX - max {maxSize}MB)
          </p>
          <Button
            variant="primary"
            onClick={handleButtonClick}
            className="file-upload__button"
          >
            Choose File
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            className="file-upload__input"
            accept={accept}
            onChange={handleChange}
          />
        </div>
      ) : (
        <div className="file-upload__selected">
          <div className="file-upload__file">
            <File className="file-upload__file-icon" size={24} />
            <div className="file-upload__file-info">
              <p className="file-upload__file-name">{selectedFile.name}</p>
              <p className="file-upload__file-size">
                {(selectedFile.size / 1024).toFixed(2)} KB
              </p>
            </div>
            <button
              className="file-upload__remove"
              onClick={handleRemove}
              aria-label="Remove file"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
