import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { assistantAPI } from '../services/api';
import styles from './GlobalAIAssistant.module.css';

export default function GlobalAIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', content: "Hello! I'm your QAForge AI assistant. I can explain test results, analyze SEO metrics, and provide QA recommendations. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    
    const userMessage = input.trim();
    const newMessages = [...messages, { id: Date.now(), role: 'user', content: userMessage }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);
    
    try {
      // Pass the previous conversation history (excluding the current user message to avoid duplication if the backend appends it)
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      const res = await assistantAPI.chat(userMessage, history);
      
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'assistant', content: res.data.response }]);
    } catch (error) {
      // In case of API failure, don't expose error directly, but fail gracefully
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'assistant', content: "I encountered an error connecting to the AI services. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`${styles.assistantButton} ${isOpen ? styles.hidden : ''}`}
        aria-label="Open QAForge Assistant"
      >
        <MessageSquare size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={styles.modal}
          >
            {/* Header */}
            <div className={styles.header}>
              <div className={styles.title}>
                <div className={styles.statusDot} />
                <span>QAForge Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} className={styles.closeBtn}>
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className={styles.messagesContainer}>
              {messages.map((msg, idx) => (
                <motion.div 
                  key={msg.id} 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: idx > 0 ? 0.1 : 0 }}
                  className={`${styles.messageRow} ${msg.role === 'assistant' ? styles.messageRowBot : styles.messageRowUser}`}
                >
                  <div className={`${styles.messageBubble} ${msg.role === 'assistant' ? styles.messageBubbleBot : styles.messageBubbleUser}`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`${styles.messageRow} ${styles.messageRowBot}`}
                >
                   <div className={`${styles.messageBubble} ${styles.messageBubbleBot} ${styles.typingIndicator}`}>
                     <Bot size={16} style={{marginRight: '8px', display: 'inline'}}/> Generating response...
                   </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className={styles.inputForm}>
              <div className={styles.inputWrapper}>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything..."
                  className={styles.inputField}
                  disabled={isTyping}
                />
                <button 
                  type="submit"
                  className={styles.sendButton}
                  disabled={isTyping}
                >
                  <Send size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
