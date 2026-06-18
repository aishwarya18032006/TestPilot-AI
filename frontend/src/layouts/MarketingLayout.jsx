import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Beaker, Sun, Moon } from 'lucide-react';
import GlobalAIAssistant from '../components/GlobalAIAssistant';
import { useTheme } from '../context/ThemeContext';
import styles from './MarketingLayout.module.css';

export default function MarketingLayout({ children }) {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/#features' },
  ];

  return (
    <div className={styles.layout}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <div className={styles.navInner}>
            {/* Logo */}
            <div className={styles.logoContainer}>
              <Link to="/" className={styles.logoLink}>
                <div className={styles.logoIconWrapper}>
                  <Beaker size={20} className={styles.logoIcon} />
                </div>
                <span className={styles.logoText}>
                  QAForge <span className={styles.logoHighlight}>AI</span>
                </span>
              </Link>
            </div>

            {/* Links */}
            <div className={styles.linksContainer}>
              <div className={styles.linksInner}>
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`${styles.navLink} ${location.pathname === link.path ? styles.navLinkActive : ''}`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Auth Buttons */}
            <div className={styles.authContainer}>
              <button onClick={toggleTheme} className={styles.themeToggleBtn} aria-label="Toggle Theme">
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <Link to="/login" className={styles.loginLink}>
                Login
              </Link>
              <Link to="/register" className={styles.registerLink}>
                Register
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className={styles.mainContent}>
        {children}
      </main>

      {/* Global AI Assistant */}
      <GlobalAIAssistant />
    </div>
  );
}
