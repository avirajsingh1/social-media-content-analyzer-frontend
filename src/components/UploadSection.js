import React, { useRef, useState } from 'react';

function UploadSection({ onFileUpload, isUploading, file }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    if (isUploading) return;

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  const handleFileSelect = (selectedFile) => {
    const validTypes = [
      'application/pdf',
      'image/png',
      'image/jpeg',
      'image/jpg',
    ];

    if (!validTypes.includes(selectedFile.type)) {
      alert('Invalid file type. Please upload a PDF, PNG, or JPEG file.');
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      alert('File size exceeds 10MB limit.');
      return;
    }

    onFileUpload(selectedFile);
  };

  const handleInputChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      handleFileSelect(selectedFile);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <section className="upload-section">
      <div className="upload-card">
        <div
          className={`upload-area ${isDragging ? 'dragover' : ''} ${isUploading ? 'disabled' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => !isUploading && fileInputRef.current?.click()}
        >
          <div className="upload-icon">📁</div>
          <div className="upload-text">
            {isUploading ? 'Processing…' : 'Drag & drop files to upload'}
          </div>
          <div className="upload-hint">
            or <span style={{ color: '#2563eb', fontWeight: 500 }}>browse file</span> on your computer
          </div>
          <div className="upload-hint" style={{ marginTop: 4 }}>
            PDF, PNG, JPEG · Max 10MB
          </div>
          <input
            ref={fileInputRef}
            type="file"
            className="file-input"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={handleInputChange}
            disabled={isUploading}
          />
        </div>

        {file && (
          <div className="file-info">
            <div className="file-info-name">{file.name}</div>
            <div className="file-progress-row">
              <div className="file-progress-bar">
                <div className="file-progress-value" />
              </div>
              <div className="file-progress-size">{formatFileSize(file.size)}</div>
            </div>
          </div>
        )}

        {isUploading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <div className="loading-text">Extracting text from file...</div>
          </div>
        )}

        <div className="card-footer">
          <button
            type="button"
            className="upload-button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
          >
            Upload
          </button>
        </div>
      </div>
    </section>
  );
}

export default UploadSection;
