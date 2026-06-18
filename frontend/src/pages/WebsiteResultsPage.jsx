import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ArrowLeft, Download, AlertTriangle, 
  Globe, Zap, Shield, Image as ImageIcon
} from 'lucide-react';
import { motion } from 'framer-motion';
import DashboardLayout from '../layouts/DashboardLayout';
import PageTransition from '../components/PageTransition';
import CountUp from '../components/CountUp';
import styles from './Results.module.css';

export default function WebsiteResultsPage() {
  const location = useLocation();
  const testData = location.state?.testData;

  if (!testData) {
    return (
      <DashboardLayout>
        <div style={{ padding: '2rem' }}>
          <h2>No Test Data Found</h2>
          <Link to="/website-testing">Go back to Testing</Link>
        </div>
      </DashboardLayout>
    );
  }

  const formatVal = (val) => val != null ? val : 'Not Tested';
  
  let analysis = null;
  if (testData.ai_analysis) {
    try {
        analysis = JSON.parse(testData.ai_analysis);
    } catch (e) {
        console.error("Failed to parse AI analysis", e);
    }
  }

  return (
    <DashboardLayout>
      <PageTransition>
        <div className={styles.headerRow}>
        <div>
          <Link to="/website-testing" className={styles.backLink}>
            <ArrowLeft size={16} /> Back to Testing
          </Link>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>Website Test Results</h1>
            <span className={`${styles.statusBadge} ${testData.status === 'Passed' ? styles.badgeEmerald : styles.badgeRed}`}>
              {testData.status.toUpperCase()}
            </span>
          </div>
          <p className={styles.subtitle}>
            <Globe size={16} /> {testData.url}
          </p>
        </div>
        
        {testData.report_path && (
          <a href={`http://localhost:8000${testData.report_path}`} download target="_blank" rel="noreferrer" className={styles.downloadBtn}>
            <Download size={16} /> Export PDF Report
          </a>
        )}
      </div>

      {/* Top Metrics */}
      <div className={styles.metricsGrid}>
        <div className={`${styles.metricCard} ${testData.health_score > 80 ? styles.borderEmerald : styles.borderRed}`}>
          <h3 className={styles.metricLabel}>Health Score</h3>
          <div className={styles.metricValue}>
            {testData.health_score != null ? <CountUp value={testData.health_score} /> : 'Not Tested'}
            <span className={styles.metricSub}>/100</span>
          </div>
        </div>
        <div className={`${styles.metricCard} ${styles.borderPurple}`}>
          <h3 className={styles.metricLabel}>SEO Score</h3>
          <div className={styles.metricValue}>
            {testData.seo_score != null ? <CountUp value={testData.seo_score} /> : 'Not Tested'}
            <span className={styles.metricSub}>/100</span>
          </div>
        </div>
        <div className={`${styles.metricCard} ${styles.borderOrange}`}>
          <h3 className={styles.metricLabel}>Accessibility</h3>
          <div className={styles.metricValue}>
            {testData.accessibility_score != null ? <CountUp value={testData.accessibility_score} /> : 'Not Tested'}
            <span className={styles.metricSub}>/100</span>
          </div>
        </div>
        <div className={`${styles.metricCard} ${styles.borderRed}`}>
          <h3 className={styles.metricLabel}>Total Issues</h3>
          <div className={styles.metricValue}>
            {testData.issues_found != null ? <CountUp value={testData.issues_found} /> : 'Not Tested'}
          </div>
        </div>
      </div>

      <div className={styles.mainGrid}>
        <div className={styles.colSpan2}>
          {/* AI Analysis Explanations */}
          <div className={styles.glassCard}>
            <h2 className={styles.cardTitle}>AI Failure Analysis & Recommendations</h2>
            {!analysis || !analysis.explanations || analysis.explanations.length === 0 ? (
                <p style={{color: 'var(--text-muted)'}}>No critical issues detected or AI analysis unavailable.</p>
            ) : (
                <div className={styles.issuesList}>
                  {analysis.explanations.map((exp, idx) => (
                    <motion.div 
                      key={idx} 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className={styles.issueRow} 
                      style={{flexDirection: 'column', alignItems: 'flex-start', padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '0.5rem', marginBottom: '1rem'}}
                    >
                      <div style={{display: 'flex', alignItems: 'center', marginBottom: '0.5rem', width: '100%'}}>
                        <AlertTriangle size={18} className={exp.severity === 'High' || exp.severity === 'Critical' ? styles.textRed : styles.textOrange} style={{marginRight: '0.5rem'}} />
                        <span style={{fontWeight: 600, color: 'var(--text-primary)'}}>{exp.issue}</span>
                        <span style={{marginLeft: 'auto', fontSize: '0.8rem', padding: '0.2rem 0.5rem', borderRadius: '0.25rem', backgroundColor: exp.severity === 'High' || exp.severity === 'Critical' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(249, 115, 22, 0.1)', color: exp.severity === 'High' || exp.severity === 'Critical' ? '#ef4444' : '#f97316'}}>{exp.severity}</span>
                      </div>
                      <p style={{fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem'}}><strong>Problem:</strong> {exp.problem}</p>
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
          {/* Visual Regressions (Screenshot) */}
          <div className={styles.glassCard}>
            <h2 className={styles.cardTitle}>Page Screenshot</h2>
            <div className={styles.screenshotsGrid}>
              <div className={styles.screenshotItem}>
                <div className={styles.screenshotFrame}>
                  <div className={styles.browserHeader}>
                    <div className={`${styles.browserDot} ${styles.dotRed}`}></div>
                    <div className={`${styles.browserDot} ${styles.dotYellow}`}></div>
                    <div className={`${styles.browserDot} ${styles.dotGreen}`}></div>
                  </div>
                  <div className={styles.screenshotContent}>
                    {testData.screenshot_path ? (
                      <img 
                        src={`http://localhost:8000${testData.screenshot_path}`} 
                        alt="Test Capture" 
                        style={{ width: '100%', height: 'auto', display: 'block' }} 
                      />
                    ) : (
                      <div style={{ padding: '2rem', textAlign: 'center', opacity: 0.5 }}>
                        <ImageIcon size={48} />
                        <p>Not Tested</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className={styles.glassCard}>
            <h2 className={styles.cardTitle}>Raw Metrics</h2>
            <div className={styles.issuesList}>
              <div className={styles.issueRow}><span className={styles.issueType}>Load Time</span><span className={styles.issueCount}>{testData.load_time != null ? <><CountUp value={testData.load_time} decimals={2}/>s</> : 'Not Tested'}</span></div>
              <div className={styles.issueRow}><span className={styles.issueType}>HTTP Status</span><span className={styles.issueCount}>{testData.http_status != null ? <CountUp value={testData.http_status} /> : 'Not Tested'}</span></div>
              <div className={styles.issueRow}><span className={styles.issueType}>Broken Links</span><span className={styles.issueCount}>{testData.broken_links != null ? <CountUp value={testData.broken_links} /> : 'Not Tested'}</span></div>
              <div className={styles.issueRow}><span className={styles.issueType}>Console Errors</span><span className={styles.issueCount}>{testData.console_errors != null ? <CountUp value={testData.console_errors} /> : 'Not Tested'}</span></div>
            </div>
          </div>
        </div>
        </div>
      </PageTransition>
    </DashboardLayout>
  );
}
