import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Globe, 
  MessageSquare, 
  FileText, 
  Settings, 
  LogOut,
  Beaker,
  User,
  Sun,
  Moon,
  Menu,
  X
} from 'lucide-react';
import GlobalAIAssistant from '../components/GlobalAIAssistant';
import { useTheme } from '../context/ThemeContext';
import { authAPI } from '../services/api';
import styles from './DashboardLayout.module.css';

export default function DashboardLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await authAPI.getCurrentUser();
        setUser(response.data);
      } catch (err) {
        // If token is invalid or missing, redirect to login
        localStorage.removeItem('token');
        navigate('/login');
      }
    };
    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Website Testing', path: '/website-testing', icon: Globe },
    { name: 'Chatbot Testing', path: '/chatbot-testing', icon: MessageSquare },
    { name: 'Reports', path: '/reports', icon: FileText },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const closeDrawer = () => setIsDrawerOpen(false);

  // Do not render layout until user is authenticated
  if (!user) {
    return null;
  }

  return (
    <div className={styles.layout}>
      
      {/* Top Navbar */}
      <header className={styles.topbar}>
        {/* Left: Hamburger */}
        <div className={styles.leftSection}>
          <button 
            className={styles.hamburgerBtn} 
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Center: Logo */}
        <div className={styles.centerSection}>
          <Link to="/" className={styles.logoLink} onClick={closeDrawer}>
            <div className={styles.logoIconWrapper}>
              <Beaker size={20} className={styles.logoIcon} />
            </div>
            <span className={styles.logoText}>
              QAForge <span className={styles.logoHighlight}>AI</span>
            </span>
          </Link>
        </div>

        {/* Right: Theme Toggle & Logout */}
        <div className={styles.rightSection}>
          <button onClick={toggleTheme} className={styles.themeToggleBtn} aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button 
            onClick={handleLogout}
            className={styles.logoutBtn}
            aria-label="Logout"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Drawer Overlay & Panel */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className={styles.drawerBackdrop}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeDrawer}
            />

            {/* Slide-out Drawer */}
            <motion.div
              className={styles.drawerPanel}
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className={styles.drawerHeader}>
                <span className={styles.drawerTitle}>Navigation</span>
                <button className={styles.closeBtn} onClick={closeDrawer}>
                  <X size={20} />
                </button>
              </div>

              <div className={styles.drawerNav}>
                {menuItems.map((item) => {
                  const isActive = location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={closeDrawer}
                      className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                    >
                      <item.icon size={20} className={styles.navIcon} />
                      {item.name}
                    </Link>
                  )
                })}
              </div>

              <div className={styles.drawerFooter}>
                <div className={styles.userAvatar}>
                  <User size={16} />
                </div>
                <span className={styles.userName}>{user.name}</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className={styles.mainArea}>
        <main className={styles.contentContainer}>
          <div className={styles.contentInner}>
            {children}
          </div>
        </main>
      </div>

      {/* Global AI Assistant */}
      <GlobalAIAssistant />
    </div>
  );
}
