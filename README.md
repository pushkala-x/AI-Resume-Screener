# 🚀 AI-Powered Automated Resume Screening Tool

![Project Badge](https://img.shields.io/badge/Status-Industrial_Grade-green)
![Tech Stack](https://img.shields.io/badge/Stack-React_|_Node_|_Gemini_AI-blue)
![Python Skills](https://img.shields.io/badge/Logic-Python_NLP-yellow)

## 📌 Project Overview
The **Automated Resume Screening Tool** is an AI-driven Applicant Tracking System (ATS) component designed to help HR teams handle high-volume recruitment. By leveraging **Gemini AI**, this tool parses resumes and ranks candidates based on semantic matching rather than just simple keyword counts.

### 🎯 Objective
- **Problem**: Recruiters spend 23 hours on average screening resumes for a single hire.
- **Solution**: Automated parsing, smart skill extraction, and candidate ranking.
- **Goal**: Provide a weighted "Match Score" with AI-driven reasoning for each candidate.

---

## 🛠️ Tech Stack & Architecture
### Backend (Infrastructure)
- **Node.js & Express**: Handles API requests and AI orchestration.
- **Google Gemini 1.5 Flash**: High-speed NLP for parsing and semantic analysis.
- **REST API Architecture**: JSON-based communication.

### Frontend (Dashboard)
- **React 19 & Vite**: Ultra-fast user interface.
- **Tailwind CSS**: Professional, utility-first styling.
- **Lucide Icons**: Clean, consistent iconography.
- **Motion (Framer)**: Smooth UI transitions.

### Python Engine (Logic Prototype)
- Included in `/python_prototype/` for course requirements (NLP logic demonstration).

---

## 🏗️ Folder Structure
```text
Automated-Resume-Screening-Tool/
│
├── server.ts            # Main API & AI Orchestration logic
├── python_prototype/    # Core NLP logic in Python for course submission
│   └── main.py
├── src/                 # React Frontend
│   ├── App.tsx          # Real-time Dashboard
│   └── main.tsx
├── public/              # Assets
├── .env.example         # Environment variables
└── package.json         # Project configuration
```

---

## 🚦 How to Run
1. **Clone the repository**:
   ```bash
   git clone <your-repo-link>
   ```
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Configure API Key**:
   - Create a `.env` file and add `GEMINI_API_KEY=your_key_here`.
4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
5. **View Dashboard**: Open `http://localhost:3000`.

---

## 🧠 Core Screening Logic (The Algorithm)
The Match Score is calculated using a weighted formula:
- **55% Semantic Similarity**: Using Gemini AI to understand if "Specialist" equals "Expert".
- **35% Must-Have Accuracy**: Direct overlap with the required skills provided in the JD.
- **10% Experience Alignment**: Verifying total years of professional history.

---

## 🎓 Learning Outcomes
1. **AI Integration**: Implementing LLMs for real-world business extraction.
2. **Data Structuring**: Converting unstructured PDF/Text into clean JSON.
3. **Full-stack Development**: Building responsive dashboards with a modern stack.
4. **Human-AI Interaction**: Designing "Explainability" (Why did the AI score this candidate 80%?).

---

## 📞 Interview Preparation (Top 3 Questions)
1. **"How does your tool handle bias?"**
   - *Answer*: Our system focuses on skills and experience extraction. We minimize bias by ignoring PII (Personal Identifiable Information) like name or gender during the scoring phase, though they are kept for the recruiter dashboard.
2. **"What is the difference between keyword matching and semantic matching?"**
   - *Answer*: Keyword matching looks for exact strings. Semantic matching (used here) understands the meaning. It knows that "Backend" implies "Server-side logic" or "Database management".
3. **"How would you scale this for 10,000 resumes?"**
   - *Answer*: I would implement a message queue (like BullMQ) and use distributed processing to rank resumes in batches, storing the final rankings in a database for fast retrieval.

---
**Disclaimer**: This project uses simulated data for demonstration purposes. AI responses may vary based on the model version used.
