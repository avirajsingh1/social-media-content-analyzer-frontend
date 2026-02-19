import React, { useState } from 'react';
import { deleteAnalysis, getAnalysis } from '../services/api';

function HistorySection({ history, onRefresh }) {
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleViewAnalysis = async (id) => {
    setIsLoading(true);
    try {
      const response = await getAnalysis(id);
      setSelectedAnalysis(response.data.analysis);
    } catch (err) {
      console.error('Error loading analysis:', err);
      alert('Failed to load analysis details');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAnalysis = async (id) => {
    if (!window.confirm('Are you sure you want to delete this analysis?')) {
      return;
    }

    try {
      await deleteAnalysis(id);
      onRefresh();
      if (selectedAnalysis && selectedAnalysis._id === id) {
        setSelectedAnalysis(null);
      }
    } catch (err) {
      console.error('Error deleting analysis:', err);
      alert('Failed to delete analysis');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#2563eb';
    if (score >= 40) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <section className="history-section">
      <h2 className="section-title">Analysis History</h2>

      {history.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📊</div>
          <div className="empty-state-text">No analysis history yet</div>
        </div>
      ) : (
        <>
          <div className="history-list">
            {history.map((item) => (
              <div key={item._id} className="history-item">
                <div className="history-info">
                  <div className="history-name">{item.fileName}</div>
                  <div className="history-meta">
                    {item.fileType.toUpperCase()} • {formatDate(item.createdAt)}
                  </div>
                </div>
                <div className="history-score" style={{ color: getScoreColor(item.analysis.engagementScore) }}>
                  {item.analysis.engagementScore}
                </div>
                <div className="history-actions">
                  <button
                    className="btn btn-secondary btn-small"
                    onClick={() => handleViewAnalysis(item._id)}
                    disabled={isLoading}
                  >
                    View
                  </button>
                  <button
                    className="btn btn-secondary btn-small"
                    onClick={() => handleDeleteAnalysis(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {selectedAnalysis && (
            <div style={{ marginTop: '32px' }}>
              <h3 className="section-title">Analysis Details</h3>
              <div className="analysis-card">
                <div className="analysis-item">
                  <div className="analysis-item-label">File Name</div>
                  <div className="analysis-item-value">{selectedAnalysis.fileName}</div>
                </div>
                <div className="analysis-item">
                  <div className="analysis-item-label">Engagement Score</div>
                  <div className="analysis-item-value" style={{ color: getScoreColor(selectedAnalysis.analysis.engagementScore) }}>
                    {selectedAnalysis.analysis.engagementScore} / 100
                  </div>
                </div>
                <div className="analysis-item">
                  <div className="analysis-item-label">Readability</div>
                  <div className="analysis-item-value">{selectedAnalysis.analysis.readability}</div>
                </div>
                <div className="analysis-item">
                  <div className="analysis-item-label">Tone</div>
                  <div className="analysis-item-value">{selectedAnalysis.analysis.toneFeedback}</div>
                </div>
                <div className="analysis-item">
                  <div className="analysis-item-label">Improved Version</div>
                  <div className="improved-text">{selectedAnalysis.analysis.improvedVersion}</div>
                </div>
              </div>
              <button
                className="btn btn-secondary"
                onClick={() => setSelectedAnalysis(null)}
                style={{ marginTop: '16px' }}
              >
                Close Details
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default HistorySection;
