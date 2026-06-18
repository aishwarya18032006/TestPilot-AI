# 🚀 TestPilot AI

### AI-Powered Website & Chatbot Testing Platform

TestPilot AI is a full-stack AI-powered testing platform designed to automate website validation and chatbot quality evaluation. The platform leverages Playwright browser automation, FastAPI, PostgreSQL, and modern AI models to generate intelligent testing reports, identify issues, and provide actionable recommendations.

---

## 📌 Overview

Modern websites and AI chatbots require continuous quality monitoring to ensure reliability, performance, and user satisfaction.

TestPilot AI automates this process by:

* Testing websites using real browser automation
* Evaluating AI chatbots using conversational analysis
* Generating AI-powered recommendations
* Producing downloadable PDF reports
* Storing historical test results for future analysis

---

## ✨ Key Features

### 🌐 Website Testing

Perform automated website quality validation using Playwright.

Checks include:

* HTTP Status Validation
* Page Load Time Analysis
* Broken Link Detection
* Button Detection
* Form Detection
* Image Validation
* Console Error Monitoring
* Screenshot Capture
* Health Score Generation
* AI-Based Recommendations

---

### 🤖 AI Chatbot Testing

Evaluate chatbot performance using automated conversational testing.

Capabilities:

* Automatic Chatbot Detection
* Automated Prompt Execution
* Response Collection
* Intent Accuracy Analysis
* Response Relevance Evaluation
* Context Retention Assessment
* Hallucination Risk Detection
* Helpfulness Scoring
* Professional Tone Analysis
* AI-Generated Recommendations

---

### 📄 Smart PDF Reporting

Generate professional reports containing:

#### Website Testing Reports

* Executive Summary
* Website Metrics
* Issues Found
* AI Recommendations
* Screenshot Evidence

#### Chatbot Testing Reports

* Conversation Transcript
* Evaluation Scores
* Failure Analysis
* Improvement Suggestions
* AI Summary

---

### 🧠 Multi-AI Provider Architecture

The platform supports automatic AI provider failover.

Priority Order:

1. Groq
2. DeepSeek
3. OpenRouter

If one provider becomes unavailable or exceeds usage limits, the system automatically switches to the next available provider.

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* CSS Modules
* Framer Motion
* Recharts

### Backend

* FastAPI
* SQLAlchemy
* JWT Authentication

### Database

* PostgreSQL

### Automation Testing

* Playwright

### AI Models

* Groq
* DeepSeek
* OpenRouter

### Reporting

* ReportLab

---

## 📂 Project Structure

```text
TestPilot-AI/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── routers/
│   ├── services/
│   ├── models/
│   ├── database/
│   ├── main.py
│   └── requirements.txt
│
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/aishwarya18032006/TestPilot-AI.git

cd TestPilot-AI
```

---

### 2. Install Frontend Dependencies

```bash
cd frontend

npm install
```

---

### 3. Install Backend Dependencies

```bash
cd ../backend

pip install -r requirements.txt

playwright install
```

---

### 4. Configure Environment Variables

Create:

```env
backend/.env
```

Add:

```env
DATABASE_URL=postgresql://postgres:password@localhost/qaforge

JWT_SECRET_KEY=your_secret_key

GROQ_API_KEY=your_groq_key

DEEPSEEK_API_KEY=your_deepseek_key

OPENROUTER_API_KEY=your_openrouter_key
```

---

### 5. Run Application

From project root:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:8000
```

API Documentation:

```text
http://localhost:8000/docs
```

---

## 🔍 Workflow

### Website Testing

```text
Enter URL
      ↓
Playwright Browser Launch
      ↓
Website Analysis
      ↓
Metrics Collection
      ↓
Health Score Generation
      ↓
AI Recommendations
      ↓
PDF Report
```

### Chatbot Testing

```text
Enter Chatbot URL
      ↓
Chatbot Detection
      ↓
Automated Prompt Execution
      ↓
Response Collection
      ↓
AI Evaluation
      ↓
Performance Analysis
      ↓
PDF Report
```

---

## 🎯 Use Cases

* Website Quality Assurance
* AI Chatbot Validation
* Performance Testing
* Automated Regression Testing
* QA Automation Demonstrations
* SDET Portfolio Projects
* Hackathon Demonstrations

---

## 🚀 Future Enhancements

* Accessibility Testing
* Security Testing
* Mobile Responsiveness Analysis
* SEO Audit Engine
* Multi-Language Chatbot Evaluation
* Scheduled Automated Testing
* Cloud Deployment Support

---

## 👩‍💻 Author

**Aishwarya R**

Final Year B.E. Computer Science Engineering

GitHub:
https://github.com/aishwarya18032006

---

## ⭐ If you found this project useful, consider giving it a star.
