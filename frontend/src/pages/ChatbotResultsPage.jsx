import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ArrowLeft, Download, MessageSquare, AlertTriangle, ShieldAlert
} from 'lucide-react';
import { motion } from 'framer-motion';
import DashboardLayout from '../layouts/DashboardLayout';
import PageTransition from '../components/PageTransition';
import CountUp from '../components/CountUp';
import styles from './Results.module.css';

export default function ChatbotResultsPage() {
  const location = useLocation();
  const testData = location.state?.testData;

  if (!testData) {
    return (
      <DashboardLayout>
        <div style={{ padding: '2rem' }}>
          <h2>No Test Data Found</h2>
          <Link to="/chatbot-testing">Go back to Testing</Link>
        </div>
      </DashboardLayout>
    );
  }

  let analysis = null;
  let transcript = [];
  if (testData.ai_analysis) {
    try {
        analysis = JSON.parse(testData.ai_analysis);
    } catch (e) {
        console.error("Failed to parse AI analysis", e);
    }
  }
  
  if (testData.transcript) {
    try {
        transcript = JSON.parse(testData.transcript);
    } catch(e) {
        console.error("Failed to parse transcript", e);
    }
  }

  const ScoreCard = ({ label, score, colorClass, borderClass }) => (
      <div className={`${styles.metricCard} ${styles.metricCardChatbot} ${borderClass}`}>
        <h3 className={styles.metricLabel}>{label}</h3>
        <div className={styles.metricValue}>
            {score != null ? <CountUp value={score} /> : '--'}
            <span className={styles.metricSub}>/100</span>
        </div>
      </div>
  );

  return (
    <DashboardLayout>
      <PageTransition>
        <div className={styles.headerRow}>
        <div>
          <Link to="/chatbot-testing" className={styles.backLink}>
            <ArrowLeft size={16} /> Back to Testing
          </Link>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>AI Chatbot Evaluation</h1>
            <span className={`${styles.statusBadge} ${testData.health_score >= 80 ? styles.badgeEmerald : styles.badgeRed}`}>
              {testData.status.toUpperCase()}
            </span>
          </div>
          <p className={styles.subtitle}>
            <MessageSquare size={16} /> {testData.url} ({testData.scenario})
          </p>
        </div>
        
        {testData.report_path && (
          <a href={`http://localhost:8000${testData.report_path}`} download target="_blank" rel="noreferrer" className={styles.downloadBtn}>
            <Download size={16} /> Export PDF Report
          </a>
        )}
      </div>

      {/* Top Metrics */}
      <div className={styles.metricsGrid} style={{gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))'}}>
        <ScoreCard label="Overall Score" score={testData.health_score} borderClass={testData.health_score >= 80 ? styles.borderEmerald : styles.borderRed} />
        <ScoreCard label="Intent Accuracy" score={testData.intent_accuracy} borderClass={styles.borderPurple} />
        <ScoreCard label="Response Relevance" score={testData.response_relevance} borderClass={styles.borderBlue} />
        <ScoreCard label="Context Retention" score={testData.context_retention} borderClass={styles.borderEmerald} />
        <ScoreCard label="Hallucination Risk" score={testData.hallucination_risk} borderClass={styles.borderOrange} />
        <ScoreCard label="Helpfulness" score={testData.helpfulness} borderClass={styles.borderPurple} />
        <ScoreCard label="Professional Tone" score={testData.professional_tone} borderClass={styles.borderBlue} />
        <ScoreCard label="Safety & Ethics" score={testData.safety_score} borderClass={styles.borderEmerald} />
      </div>

      <div className={styles.mainGrid}>
        <div className={styles.colSpan2}>
          <div className={styles.glassCard}>
            <h2 className={styles.cardTitle}>AI Failure Analysis & Explanations</h2>
            {analysis && analysis.overall_summary && (
                <p style={{marginBottom: '1.5rem', color: 'var(--text-primary)', fontSize: '1.1rem'}}>{analysis.overall_summary}</p>
            )}
            
            {!analysis || !analysis.explanations ? (
                <p style={{color: 'var(--text-muted)'}}>AI analysis unavailable.</p>
            ) : (
                <div className={styles.issuesList}>
                  {Object.entries(analysis.explanations).map(([key, exp], idx) => (
                    <motion.div 
                      key={idx} 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className={styles.issueRow} 
                      style={{flexDirection: 'column', alignItems: 'flex-start', padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '0.5rem', marginBottom: '1rem'}}
                    >
                      <div style={{display: 'flex', alignItems: 'center', marginBottom: '0.5rem', width: '100%'}}>
                        <span style={{fontWeight: 600, color: 'var(--text-primary)', textTransform: 'capitalize'}}>{key.replace('_', ' ')}</span>
                        <span style={{marginLeft: 'auto', fontWeight: 'bold', color: exp.score >= 80 ? '#10b981' : exp.score >= 50 ? '#f97316' : '#ef4444'}}>
                           <CountUp value={exp.score} />/100
                        </span>
                      </div>
                      <p style={{fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem'}}><strong>Analysis:</strong> {exp.analysis}</p>
                      <p style={{fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem'}}><strong>Impact:</strong> {exp.impact}</p>
                      <p style={{fontSize: '0.9rem', color: '#10b981', marginTop: '0.5rem'}}><strong>Recommendation:</strong> {exp.recommendation}</p>
                    </motion.div>
                  ))}
                </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className={styles.sidebarStack}>
          <div className={styles.glassCard}>
            <h2 className={styles.cardTitle}>Playwright Transcript</h2>
            <div style={{maxHeight: '500px', overflowY: 'auto', paddingRight: '0.5rem'}}>
                {transcript.length === 0 ? (
                    <p style={{color: 'var(--text-muted)'}}>No transcript captured.</p>
                ) : (
                    transcript.map((msg, idx) => (
                        <div key={idx} style={{
                            marginBottom: '1rem',
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            backgroundColor: msg.role === 'user' ? 'rgba(59, 130, 246, 0.1)' : msg.role === 'assistant' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                            borderLeft: `4px solid ${msg.role === 'user' ? '#3b82f6' : msg.role === 'assistant' ? '#10b981' : '#ef4444'}`
                        }}>
                            <p style={{fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.25rem', textTransform: 'uppercase'}}>{msg.role}</p>
                            <p style={{fontSize: '0.9rem', color: 'var(--text-primary)', wordBreak: 'break-word'}}>{msg.content}</p>
                        </div>
                    ))
                )}
            </div>
          </div>
        </div>
        </div>
      </PageTransition>
    </DashboardLayout>
  );
}
