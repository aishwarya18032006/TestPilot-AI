import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Beaker, ArrowRight, Loader } from 'lucide-react';
import { authAPI } from '../services/api';
import styles from './Auth.module.css';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await authAPI.login(email, password);
      localStorage.setItem('token', response.data.access_token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.authContainer}>
      {/* Background gradients */}
      <div className={styles.glowTopRight}></div>
      <div className={styles.glowBottomLeft}></div>

      <div className={styles.headerSection}>
        <Link to="/" className={styles.logoLink}>
          <div className={styles.logoIconWrapper}>
            <Beaker size={24} className={styles.logoIcon} color="white" />
          </div>
          <span className={styles.logoText}>
            QAForge <span className={styles.logoHighlight}>AI</span>
          </span>
        </Link>
        <h2 className={styles.title}>Welcome back</h2>
        <p className={styles.subtitle}>
          Or{' '}
          <Link to="/register" className={styles.textLink}>
            create a new account
          </Link>
        </p>
      </div>

      <div className={styles.formSection}>
        <div className={styles.glassCard}>
          <form className={styles.form} onSubmit={handleSubmit}>
            {error && <div className={styles.errorBanner}>{error}</div>}
            
            <div className={styles.formGroup}>
              <label className={styles.label}>Email address</label>
              <div className={styles.inputWrapper}>
                <div className={styles.inputIcon}>
                  <Mail size={20} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.input}
                  placeholder="Enter your email address"
                  disabled={loading}
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Password</label>
              <div className={styles.inputWrapper}>
                <div className={styles.inputIcon}>
                  <Lock size={20} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${styles.input} ${styles.inputHasRightIcon}`}
                  placeholder="Create a secure password"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={styles.rightIconButton}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className={styles.actionsRow}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                />
                <span className={styles.checkboxText}>Remember me</span>
              </label>

              <div className={styles.textLink}>
                <a href="#" className={styles.textLink}>
                  Forgot your password?
                </a>
              </div>
            </div>

            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? <Loader size={16} className={styles.spinner} /> : 'Sign in'}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
