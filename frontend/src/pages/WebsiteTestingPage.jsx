import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, ArrowRight, Play } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import PageTransition from '../components/PageTransition';
import AnimatedLoader from '../components/AnimatedLoader';
import { websiteTestAPI } from '../services/api';
import styles from './WebsiteTestingPage.module.css';

export default function WebsiteTestingPage() {
  const [url, setUrl] = useState('');
  const [isTesting, setIsTesting] = useState(false);
  const [error, setError] = useState(null);
  const [recentTests, setRecentTests] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await websiteTestAPI.getTests();
      setRecentTests(response.data.slice(0, 5));
    } catch (err) {
      console.error("Failed to load history", err);
    }
  };

  const handleTest = async (e) => {
    e.preventDefault();
    if (!url) return;
    
    setIsTesting(true);
    setError(null);
    
    try {
      const response = await websiteTestAPI.runTest(url);
      navigate('/website-results', { state: { testData: response.data } });
    } catch (err) {
      setError(err.response?.data?.detail || "An error occurred during testing.");
      setIsTesting(false);
    }
  };

  return (
    <DashboardLayout>
      <PageTransition>
        <div className={styles.container}>
          <div className={styles.header}>
            <div className={`${styles.iconWrapper} ${styles.iconWrapperBlue}`}>
              <Globe size={32} />
            </div>
            <h1 className={styles.title}>Website Testing</h1>
            <p className={styles.subtitle}>
              Enter your website URL to run a comprehensive automated UI, performance, and functionality test.
            </p>
          </div>

          <div className={styles.glassCard}>
            {isTesting ? (
              <AnimatedLoader />
            ) : (
              <form onSubmit={handleTest} className={styles.form}>
                {error && <div style={{ color: 'var(--color-red-500)', marginBottom: '1rem' }}>{error}</div>}
                
                <div>
                  <label className={styles.label}>
                    Enter Website URL
                  </label>
                  <div className={styles.inputWrapper}>
                    <div className={styles.inputIcon}>
                      <Globe size={20} />
                    </div>
                    <input
                      type="url"
                      required
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      className={`${styles.input} ${styles.inputBlue}`}
                      placeholder="https://example.com"
                      disabled={isTesting}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isTesting}
                  className={`${styles.submitBtn} ${styles.submitBtnBlue}`}
                >
                  <Play size={20} />
                  Run Website Test
                </button>
              </form>
            )}
          </div>

          {/* History Quick Look */}
          {recentTests.length > 0 && !isTesting && (
            <div className={styles.historySection}>
              <h3 className={styles.historyTitle}>Recent Tests</h3>
              <div className={styles.historyList}>
                {recentTests.map((test) => (
                  <div key={test.id} className={styles.historyItem} onClick={() => navigate('/website-results', { state: { testData: test } })}>
                    <div className={styles.historyItemLeft}>
                      <div className={`${styles.historyIconWrapper} ${test.health_score >= 80 ? styles.historyIconEmerald : styles.historyIconRed}`}>
                        <CheckCircleIcon />
                      </div>
                      <div>
                        <p className={styles.historyItemTitle}>{test.url}</p>
                        <p className={styles.historyItemTime}>{new Date(test.created_at).toLocaleString()}</p>
                      </div>
                    </div>
                    <div className={styles.historyItemRight}>
                      <span className={styles.historyItemScore}>{test.health_score}/100</span>
                      <ArrowRight size={16} className={styles.historyItemArrow} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </PageTransition>
    </DashboardLayout>
  );
}

function CheckCircleIcon() {
  return (
    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}
