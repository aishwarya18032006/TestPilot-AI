import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, MessageSquare, BarChart3, FileText } from 'lucide-react';
import MarketingLayout from '../layouts/MarketingLayout';
import styles from './LandingPage.module.css';

const features = [
  {
    icon: Globe,
    title: 'Website Testing',
    description: 'Automated UI, functionality, and performance validation using advanced headless browsers.',
    bgClass: styles.bgBlueCyan
  },
  {
    icon: MessageSquare,
    title: 'AI Chatbot Testing',
    description: 'Evaluate intent accuracy, response quality, and hallucination risks of conversational AI.',
    bgClass: styles.bgPurpleFuchsia
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Real-time insights and beautiful visualizations for all your testing suites.',
    bgClass: styles.bgOrangeAmber
  },
  {
    icon: FileText,
    title: 'PDF Reporting',
    description: 'Generate professional, exportable PDF reports for stakeholders instantly.',
    bgClass: styles.bgEmeraldTeal
  }
];

export default function LandingPage() {
  return (
    <MarketingLayout>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.noiseOverlay}></div>
        <div className={styles.glowTopRight}></div>
        <div className={styles.glowTopLeft}></div>

        <div className={styles.heroContent}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.heroInner}
          >
            <div className={styles.versionBadge}>
              <span className={styles.pingIndicator}>
                <span className={styles.pingDotOuter}></span>
                <span className={styles.pingDotInner}></span>
              </span>
              QAForge AI Platform v2.0 is live
            </div>

            <h1 className={styles.heroTitle}>
              AI-Powered <br className={styles.heroTitleBr}/>
              <span className={styles.textGradient}>Quality Assurance</span>
            </h1>

            <p className={styles.heroSubtitle}>
              Automate quality assurance for websites and conversational AI systems. 
              Deploy with confidence using next-generation testing infrastructure.
            </p>

            <div className={styles.heroActions}>
              <Link to="/register" className={styles.getStartedBtn}>
                Get Started
                <ArrowRight size={16} />
              </Link>
              <a href="#features" className={styles.learnMoreBtn}>
                Learn More
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={styles.featuresSection}>
        <div className={styles.featuresContainer}>
          <div className={styles.featuresHeader}>
            <h2 className={styles.featuresTitle}>Complete Testing Arsenal</h2>
            <p className={styles.featuresSubtitle}>Everything you need to ensure your web properties and AI models are production-ready.</p>
          </div>

          <div className={styles.featuresGrid}>
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={styles.featureCard}
              >
                <div className={`${styles.featureHoverBg} ${feature.bgClass}`}></div>
                
                <div className={`${styles.featureIconWrapper} ${feature.bgClass}`}>
                  <feature.icon size={24} className={styles.featureIcon} />
                </div>
                
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDesc}>
                  {feature.description}
                </p>
                
                <div className={styles.featureExplore}>
                  Explore <ArrowRight size={16} style={{ marginLeft: '4px' }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
