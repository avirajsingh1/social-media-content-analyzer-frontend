import React from 'react';

function ExtractedTextSection({
  extractedText,
  onTextChange,
  onAnalyze,
  onClear,
  isAnalyzing,
}) {
  const handleCopy = () => {
    navigator.clipboard.writeText(extractedText);
  };

  return (
    <section className="extracted-text-section">
      <h2 className="section-title">Extracted Text</h2>
      <textarea
        className="extracted-text-area"
        value={extractedText}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder="Extracted text will appear here..."
      />
      <div className="text-actions">
        <button
          className="btn btn-primary"
          onClick={onAnalyze}
          disabled={!extractedText.trim() || isAnalyzing}
        >
          {isAnalyzing ? 'Analyzing...' : 'Analyze Content'}
        </button>
        <button
          className="btn btn-secondary"
          onClick={handleCopy}
          disabled={!extractedText.trim()}
        >
          Copy Text
        </button>
        <button
          className="btn btn-secondary"
          onClick={onClear}
          disabled={isAnalyzing}
        >
          Clear
        </button>
      </div>
    </section>
  );
}

export default ExtractedTextSection;
