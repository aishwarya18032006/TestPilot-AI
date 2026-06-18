import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, MessageSquare, ArrowRight, Activity, Zap } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import PageTransition from '../components/PageTransition';
import styles from './DashboardPage.module.css';

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <PageTransition>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1 className={styles.title}>QAForge AI Dashboard</h1>
            <p className={styles.subtitle}>Select a testing module to begin.</p>
          </div>

          <div className={styles.actionsGrid}>
            {/* Website Testing Card */}
            <div className={`${styles.glassCard} ${styles.actionCard}`}>
              <div className={`${styles.actionHoverBg} ${styles.actionBlueBg}`}></div>
              <div className={styles.actionContent}>
                <div className={`${styles.actionIcon} ${styles.actionIconBlue}`}>
                  <Globe size={32} />
                </div>
                <h3 className={styles.actionTitle}>Website Testing</h3>
                <p className={styles.actionDesc}>Automated website quality validation using Playwright. Test UI, performance, SEO, accessibility, and functionality across browsers. Get AI-powered failure explanations.</p>
                <Link 
                  to="/website-testing"
                  className={`${styles.actionBtn} ${styles.actionBtnBlue}`}
                >
                  Start Website Testing
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* AI Chatbot Testing Card */}
            <div className={`${styles.glassCard} ${styles.actionCard}`}>
              <div className={`${styles.actionHoverBg} ${styles.actionPurpleBg}`}></div>
              <div className={styles.actionContent}>
                <div className={`${styles.actionIcon} ${styles.actionIconPurple}`}>
                  <MessageSquare size={32} />
                </div>
                <h3 className={styles.actionTitle}>AI Chatbot Testing</h3>
                <p className={styles.actionDesc}>AI-powered chatbot quality evaluation. Automatically interact with live widgets and evaluate Intent Accuracy, Hallucinations, Helpfulness, and Context Retention.</p>
                <Link 
                  to="/chatbot-testing"
                  className={`${styles.actionBtn} ${styles.actionBtnPurple}`}
                >
                  Start AI Testing
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    </DashboardLayout>
  );
}
