import React, { useState, useEffect } from 'react';
import './styles/App.css';
import UploadSection from './components/UploadSection';
import ExtractedTextSection from './components/ExtractedTextSection';
import AnalysisSection from './components/AnalysisSection';
import HistorySection from './components/HistorySection';
import { uploadFile, analyzeText, getHistory } from './services/api';

function App() {
  const [currentView, setCurrentView] = useState('analyze');
  const [file, setFile] = useState(null);
  const [extractedText, setExtractedText] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    if (currentView === 'history') {
      loadHistory();
    }
  }, [currentView]);

  const loadHistory = async () => {
    try {
      const response = await getHistory();
      setHistory(response.data.analyses || []);
    } catch (err) {
      console.error('Error loading history:', err);
    }
  };

  const handleFileUpload = async (uploadedFile) => {
    setFile(uploadedFile);
    setExtractedText('');
    setAnalysis(null);
    setError(null);
    setSuccess(null);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', uploadedFile);

      const response = await uploadFile(formData);
      setExtractedText(response.data.extractedText);
      setSuccess('Text extracted successfully');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to extract text from file');
      setFile(null);
    } finally {
      setIsUploading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!extractedText.trim()) {
      setError('Please upload a file and extract text first');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await analyzeText({
        text: extractedText,
        fileName: file?.name || 'Unknown',
        fileType: file?.type?.includes('pdf') ? 'pdf' : 'image',
        saveToHistory: true,
      });

      setAnalysis(response.data.analysis);
      setSuccess('Analysis completed successfully');
      
      // Refresh history if on history view
      if (currentView === 'history') {
        loadHistory();
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to analyze content');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setFile(null);
    setExtractedText('');
    setAnalysis(null);
    setError(null);
    setSuccess(null);
  };

  return (
    <div className="app">
      <nav className="nav">
        <div className="nav-container">
          <div className="nav-title">Social Media Content Analyzer</div>
          <div>
            <button
              className={`nav-link ${currentView === 'analyze' ? 'active' : ''}`}
              onClick={() => setCurrentView('analyze')}
            >
              Analyze
            </button>
            <button
              className={`nav-link ${currentView === 'history' ? 'active' : ''}`}
              onClick={() => setCurrentView('history')}
            >
              History
            </button>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <div className="main-inner">
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          {currentView === 'analyze' && (
            <>
              <UploadSection
                onFileUpload={handleFileUpload}
                isUploading={isUploading}
                file={file}
              />

              {extractedText && (
                <ExtractedTextSection
                  extractedText={extractedText}
                  onTextChange={setExtractedText}
                  onAnalyze={handleAnalyze}
                  onClear={handleClear}
                  isAnalyzing={isAnalyzing}
                />
              )}

              {analysis && (
                <AnalysisSection analysis={analysis} />
              )}
            </>
          )}

          {currentView === 'history' && (
            <HistorySection
              history={history}
              onRefresh={loadHistory}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
