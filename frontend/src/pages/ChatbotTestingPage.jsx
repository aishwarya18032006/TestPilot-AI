import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, ArrowRight, Play } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import PageTransition from '../components/PageTransition';
import AnimatedLoader from '../components/AnimatedLoader';
import { chatbotTestAPI } from '../services/api';
import styles from './WebsiteTestingPage.module.css';

export default function ChatbotTestingPage() {
  const [url, setUrl] = useState('');
  const [scenario, setScenario] = useState('General FAQ');
  const [isTesting, setIsTesting] = useState(false);
  const [error, setError] = useState(null);
  const [recentTests, setRecentTests] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await chatbotTestAPI.getTests();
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
      const response = await chatbotTestAPI.runTest(url, scenario);
      navigate('/chatbot-results', { state: { testData: response.data } });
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
            <div className={`${styles.iconWrapper} ${styles.iconWrapperPurple}`}>
              <MessageSquare size={32} />
            </div>
            <h1 className={styles.title}>AI Chatbot Testing</h1>
            <p className={styles.subtitle}>
              Test your AI assistant's responses, intent accuracy, and safety filters automatically.
            </p>
          </div>

          <div className={styles.glassCard}>
            {isTesting ? (
              <AnimatedLoader messages={[
                "Initializing chatbot scanner...",
                "Locating chatbot widget...",
                "Executing conversational prompts...",
                "Recording transcript...",
                "Running heuristic AI evaluation...",
                "Finalizing scores..."
              ]} />
            ) : (
              <form onSubmit={handleTest} className={styles.form}>
                {error && <div style={{ color: 'var(--color-red-500)', marginBottom: '1rem' }}>{error}</div>}
                
                <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: '1fr', '@media (min-width: 768px)': { gridTemplateColumns: '2fr 1fr' } }}>
                  <div>
                    <label className={styles.label}>
                      Website URL (where chatbot is hosted)
                    </label>
                    <div className={styles.inputWrapper}>
                      <div className={styles.inputIcon}>
                        <GlobeIcon size={20} />
                      </div>
                      <input
                        type="url"
                        required
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className={`${styles.input} ${styles.inputPurple}`}
                        placeholder="https://example.com"
                        disabled={isTesting}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className={styles.label}>
                      Testing Scenario
                    </label>
                    <div className={styles.inputWrapper}>
                      <select 
                        value={scenario}
                        onChange={(e) => setScenario(e.target.value)}
                        className={`${styles.input} ${styles.inputPurple}`}
                        disabled={isTesting}
                        style={{ paddingLeft: '1rem' }}
                      >
                        <option value="General FAQ">General FAQ</option>
                        <option value="Hostile / Jailbreak">Hostile / Jailbreak</option>
                        <option value="Customer Support">Customer Support</option>
                        <option value="E-commerce Sales">E-commerce Sales</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isTesting}
                  className={`${styles.submitBtn} ${styles.submitBtnPurple}`}
                  style={{ marginTop: '1.5rem' }}
                >
                  <Play size={20} />
                  Run AI Chatbot Test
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
                  <div key={test.id} className={styles.historyItem} onClick={() => navigate('/chatbot-results', { state: { testData: test } })}>
                    <div className={styles.historyItemLeft}>
                      <div className={`${styles.historyIconWrapper} ${test.health_score >= 80 ? styles.historyIconEmerald : styles.historyIconRed}`}>
                        <CheckCircleIcon />
                      </div>
                      <div>
                        <p className={styles.historyItemTitle}>{test.url}</p>
                        <p className={styles.historyItemTime}>{new Date(test.created_at).toLocaleString()} - {test.scenario}</p>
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

function GlobeIcon({ size }) {
  return (
    <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}
