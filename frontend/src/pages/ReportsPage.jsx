import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Filter, Globe, MessageSquare, Loader } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import { websiteTestAPI, chatbotTestAPI } from '../services/api';
import styles from './ReportsPage.module.css';

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const [webRes, chatRes] = await Promise.all([
        websiteTestAPI.getTests(),
        chatbotTestAPI.getTests()
      ]);
      
      const formattedWeb = webRes.data.map(r => ({
        ...r,
        target: r.url,
        type: 'website',
        date: new Date(r.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        timestamp: new Date(r.created_at).getTime()
      }));

      const formattedChat = chatRes.data.map(r => ({
        ...r,
        target: r.url,
        type: 'chatbot',
        date: new Date(r.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        timestamp: new Date(r.created_at).getTime()
      }));

      const combined = [...formattedWeb, ...formattedChat].sort((a, b) => b.timestamp - a.timestamp);
      setReports(combined);
    } catch (err) {
      console.error("Failed to load reports", err);
    } finally {
      setLoading(false);
    }
  };

  const handleView = (report) => {
    if (report.type === 'website') {
      navigate('/website-results', { state: { testData: report } });
    } else {
      navigate('/chatbot-results', { state: { testData: report } });
    }
  };

  const handleDownloadPdf = (e, report) => {
    e.stopPropagation(); // prevent row click if we had one
    if (report.report_path) {
      window.open(`http://localhost:8000${report.report_path}`, '_blank');
    } else {
      alert("No PDF generated for this test.");
    }
  };

  return (
    <DashboardLayout>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Testing Reports</h1>
          <p className={styles.subtitle}>View and export historical test results.</p>
        </div>
        <div className={styles.actions}>
          <button className={styles.exportBtn}>
            <Download size={16} /> Export All
          </button>
          <button className={styles.filterBtn}>
            <Filter size={16} /> Filter
          </button>
        </div>
      </div>

      <div className={styles.glassCard}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
            <Loader size={32} style={{ animation: 'spin 1s linear infinite' }} />
          </div>
        ) : reports.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            No tests run yet. Head over to Website Testing to run your first test!
          </div>
        ) : (
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.th}>Target</th>
                  <th className={styles.th}>Status</th>
                  <th className={styles.th}>Score</th>
                  <th className={styles.th}>Date</th>
                  <th className={styles.th}>Action</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id} className={styles.tr}>
                    <td className={styles.td}>
                      <div className={styles.nameCell}>
                        <div className={`${styles.iconWrapper} ${report.type === 'website' ? styles.iconBlue : styles.iconPurple}`}>
                          {report.type === 'website' ? <Globe size={16} /> : <MessageSquare size={16} />}
                        </div>
                        <div>
                          <span className={styles.targetText}>{report.target}</span>
                          <span className={styles.typeText}>
                            {report.type === 'website' ? 'Website Test' : 'Chatbot Evaluation'}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className={styles.td}>
                      <span className={`${styles.statusBadge} ${report.health_score >= 80 ? styles.badgeEmerald : styles.badgeRed}`}>
                        {report.status}
                      </span>
                    </td>
                    <td className={styles.td}>
                      <span className={`${styles.scoreText} ${report.health_score >= 80 ? styles.textEmerald : styles.textOrange}`}>
                        {report.health_score}/100
                      </span>
                    </td>
                    <td className={styles.td}>
                      <span className={styles.dateText}>{report.date}</span>
                    </td>
                    <td className={styles.td}>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button 
                          onClick={() => handleView(report)}
                          className={styles.viewBtn}
                        >
                          View Details
                        </button>
                        {report.report_path && (
                          <button 
                            onClick={(e) => handleDownloadPdf(e, report)}
                            className={styles.viewBtn}
                            style={{ backgroundColor: 'transparent', color: 'var(--color-blue-400)' }}
                            title="Download PDF"
                          >
                            <Download size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
