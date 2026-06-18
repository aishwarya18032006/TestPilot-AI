import React, { useState } from 'react';
import { User, Bell, Lock, Key } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import styles from './SettingsPage.module.css';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', name: 'Profile Settings', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Lock },
    { id: 'api', name: 'API Keys', icon: Key },
  ];

  return (
    <DashboardLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Settings</h1>
          <p className={styles.subtitle}>Manage your account settings and preferences.</p>
        </div>

        <div className={styles.grid}>
          {/* Tabs Sidebar */}
          <div className={styles.tabsList}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabActive : ''}`}
              >
                <tab.icon size={18} />
                {tab.name}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className={styles.contentArea}>
            {activeTab === 'profile' && (
              <div className={styles.glassCard}>
                <div className={styles.cardHeader}>
                  <h2 className={styles.cardTitle}>Profile Information</h2>
                  <p className={styles.cardSubtitle}>Update your account's profile information and email address.</p>
                </div>
                
                <form className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Full Name</label>
                    <input type="text" className={styles.input} defaultValue="Demo User" />
                  </div>
                  
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Email Address</label>
                    <input type="email" className={styles.input} defaultValue="demo@qaforge.ai" />
                  </div>

                  <button type="button" className={styles.saveBtn}>Save Changes</button>
                </form>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className={styles.glassCard}>
                <div className={styles.cardHeader}>
                  <h2 className={styles.cardTitle}>Notification Preferences</h2>
                  <p className={styles.cardSubtitle}>Choose what updates you want to receive.</p>
                </div>
                
                <div>
                  <div className={styles.toggleRow}>
                    <div className={styles.toggleInfo}>
                      <span className={styles.toggleTitle}>Email Alerts for Failed Tests</span>
                      <span className={styles.toggleDesc}>Receive an email immediately when a test fails.</span>
                    </div>
                    <label className={styles.toggleWrapper}>
                      <input type="checkbox" defaultChecked className={styles.toggleInput} />
                      <div className={styles.toggleBg}>
                        <div className={styles.toggleDot}></div>
                      </div>
                    </label>
                  </div>
                  
                  <div className={styles.toggleRow}>
                    <div className={styles.toggleInfo}>
                      <span className={styles.toggleTitle}>Weekly Report Summary</span>
                      <span className={styles.toggleDesc}>Receive a weekly summary of all test activities.</span>
                    </div>
                    <label className={styles.toggleWrapper}>
                      <input type="checkbox" defaultChecked className={styles.toggleInput} />
                      <div className={styles.toggleBg}>
                        <div className={styles.toggleDot}></div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className={styles.glassCard}>
                <div className={styles.cardHeader}>
                  <h2 className={styles.cardTitle}>Update Password</h2>
                  <p className={styles.cardSubtitle}>Ensure your account is using a long, random password to stay secure.</p>
                </div>
                
                <form className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Current Password</label>
                    <input type="password" className={styles.input} />
                  </div>
                  
                  <div className={styles.formGroup}>
                    <label className={styles.label}>New Password</label>
                    <input type="password" className={styles.input} />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Confirm Password</label>
                    <input type="password" className={styles.input} />
                  </div>

                  <button type="button" className={styles.saveBtn}>Update Password</button>
                </form>
              </div>
            )}

            {activeTab === 'api' && (
              <div className={styles.glassCard}>
                <div className={styles.cardHeader}>
                  <h2 className={styles.cardTitle}>API Access</h2>
                  <p className={styles.cardSubtitle}>Manage your API keys for programmatic access to QAForge testing endpoints.</p>
                </div>
                
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Production API Key</label>
                    <input 
                      type="text" 
                      className={styles.input} 
                      defaultValue="pk_live_xxxxxxxxxxxxxxxxxxxx" 
                      readOnly 
                    />
                  </div>
                  <button type="button" className={styles.saveBtn}>Generate New Key</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
