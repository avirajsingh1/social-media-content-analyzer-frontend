import React, { useState } from 'react';

function AnalysisSection({ analysis }) {
  const [copied, setCopied] = useState(false);

  const handleCopyImproved = () => {
    navigator.clipboard.writeText(analysis.improvedVersion);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#2563eb';
    if (score >= 40) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <section className="analysis-section">
      <h2 className="section-title">Analysis Results</h2>

      {/* Engagement Score */}
      <div className="analysis-card">
        <div className="analysis-card-title">Engagement Score</div>
        <div className="engagement-score">
          <div>
            <div className="score-value" style={{ color: getScoreColor(analysis.engagementScore) }}>
              {analysis.engagementScore}
            </div>
            <div className="score-label">out of 100</div>
          </div>
          <div className="score-bar-container">
            <div
              className="score-bar"
              style={{
                width: `${analysis.engagementScore}%`,
                backgroundColor: getScoreColor(analysis.engagementScore),
              }}
            />
          </div>
        </div>
      </div>

      {/* Readability */}
      <div className="analysis-card">
        <div className="analysis-card-title">Readability</div>
        <div className="analysis-item">
          <div className="analysis-item-label">Assessment</div>
          <div className="analysis-item-value">{analysis.readability}</div>
        </div>
      </div>

      {/* Length Feedback */}
      <div className="analysis-card">
        <div className="analysis-card-title">Length Analysis</div>
        <div className="analysis-item">
          <div className="analysis-item-label">Feedback</div>
          <div className="analysis-item-value">{analysis.lengthFeedback}</div>
        </div>
      </div>

      {/* Tone */}
      <div className="analysis-card">
        <div className="analysis-card-title">Tone Analysis</div>
        <div className="analysis-item">
          <div className="analysis-item-label">Tone</div>
          <div className="analysis-item-value">{analysis.toneFeedback}</div>
        </div>
      </div>

      {/* Hashtag Suggestions */}
      {analysis.hashtagSuggestions && analysis.hashtagSuggestions.length > 0 && (
        <div className="analysis-card">
          <div className="analysis-card-title">Hashtag Suggestions</div>
          <div className="analysis-item">
            <div className="analysis-item-label">Recommended Hashtags</div>
            <div className="analysis-item-value">
              {analysis.hashtagSuggestions.map((tag, index) => (
                <span key={index} className="hashtag-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CTA Suggestions */}
      {analysis.ctaSuggestions && analysis.ctaSuggestions.length > 0 && (
        <div className="analysis-card">
          <div className="analysis-card-title">Call-to-Action Suggestions</div>
          <div className="analysis-item">
            <div className="analysis-item-label">Recommendations</div>
            <ul className="suggestions-list">
              {analysis.ctaSuggestions.map((suggestion, index) => (
                <li key={index}>{suggestion}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Improved Version */}
      <div className="analysis-card">
        <div className="analysis-card-title">Improved Version</div>
        <div className="analysis-item">
          <div className="analysis-item-label">Suggested Rewrite</div>
          <div className="improved-text">{analysis.improvedVersion}</div>
          <button
            className="btn btn-primary copy-button"
            onClick={handleCopyImproved}
          >
            {copied ? 'Copied!' : 'Copy Improved Version'}
          </button>
        </div>
      </div>
    </section>
  );
}

export default AnalysisSection;
