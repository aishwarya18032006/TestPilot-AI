# QAForge AI 🚀

QAForge AI is a production-grade, AI-powered Software Development in Test (SDET) platform. It allows QA engineers to perform automated website and chatbot testing using intelligent heuristics, Playwright, and multi-provider Large Language Models (LLMs).

## Features

- **Automated Website Testing:** Analyze load times, broken links, image accessibility (alt tags), console errors, and SEO compliance via automated Playwright execution.
- **AI Chatbot Auditing:** Automatically detect and interact with web chatbot widgets, evaluate their intent accuracy, factual consistency, helpfulness, and safety.
- **Multi-Provider AI Analysis:** Fallback waterfall architecture utilizing Groq, DeepSeek API, and OpenRouter to ensure 99.9% uptime for AI evaluations.
- **PDF Reporting:** Automatically generate enterprise-grade PDF reports detailing test scores, failure analyses, transcripts, and screenshots.
- **Single-Command Startup:** Run the entire stack (React frontend and FastAPI backend) concurrently.

## Architecture

- **Frontend:** React + Vite, Recharts, Lucide Icons, CSS Modules
- **Backend:** FastAPI, SQLAlchemy, SQLite, Playwright, ReportLab, OpenAI Python SDK
- **AI Providers:** Groq (Primary), DeepSeek (Fallback), OpenRouter (Final Fallback)

## Prerequisites

- Node.js (v18+)
- Python (3.10+)
- Chromium browser installed via Playwright (`playwright install chromium`)

## Quickstart

1. Clone the repository.
2. Ensure Python virtual environment is activated and dependencies are installed.
3. Configure your API keys. Create a `.env` file in the `backend/` directory:

```env
GROQ_API_KEY=your_groq_key
DEEPSEEK_API_KEY=your_deepseek_key
OPENROUTER_API_KEY=your_openrouter_key
```

4. From the root directory, install concurrent dependencies:
```bash
npm install
```

5. Start the platform:
```bash
npm run dev
```

The application will launch both the backend (http://localhost:8000) and the frontend (http://localhost:5173).

## License
MIT License
