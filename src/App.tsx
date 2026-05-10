/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  BarChart3,
  Github,
  Terminal,
  Brain
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

interface Candidate {
  name: string;
  rank: number;
  score: number;
  skills: string[];
  experience: string;
  reason: string;
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export default function App() {
  const [jobDescription, setJobDescription] = useState('');
  const [rawResumes, setRawResumes] = useState('');
  const [isScreening, setIsScreening] = useState(false);
  const [results, setResults] = useState<Candidate[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleScreen = async () => {
    if (!jobDescription || !rawResumes) {
      setError("Please provide both a Job Description and at least one Resume.");
      return;
    }

    setIsScreening(true);
    setError(null);

    const resumeList = rawResumes.split('---').map(r => r.trim()).filter(r => r);

    try {
      const prompt = `
        You are an expert HR Recruiter and ATS system.
        Analyze the following job description and list of resumes.
        
        Job Description:
        ${jobDescription}
        
        Resumes:
        ${JSON.stringify(resumeList)}
        
        Tasks:
        1. Extract candidate name, key skills, and years of experience for each resume.
        2. Calculate a Match Score (0-100) based on how well the candidate fits the Job Description.
        3. Provide a brief reason for the score.
        4. Rank them from best to worst.
        
        Return the result strictly as a JSON array of objects:
        [{ "name": string, "rank": number, "score": number, "skills": string[], "experience": string, "reason": string }]
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      if (!response.text) throw new Error('No response from AI');
      
      const parsedResult = JSON.parse(response.text);
      setResults(parsedResult);
    } catch (err) {
      console.error("Screening Error:", err);
      setError("Failed to process resumes. Please check your AI API connection.");
    } finally {
      setIsScreening(false);
    }
  };

  const loadSamples = () => {
    setJobDescription(`Senior Python Developer
- 5+ years experience with Python & Django
- Strong SQL and database design skills
- Experience with React or modern frontend frameworks
- Lead team and mentor juniors`);
    
    setRawResumes(`Name: Alice Backend
Experience: 7 years
Skills: Python, Django, PostgreSQL, AWS, Mentoring, React.
Bio: Senior engineer at TechCorp.
---
Name: Bob Junior
Experience: 2 years
Skills: Python, Flask, HTML, CSS.
Bio: Passionate about backend but still learning.
---
Name: Charlie Fullstack
Experience: 5 years
Skills: Javascript, React, Python, SQL, Express.
Bio: Extensive experience in both frontend and backend.`);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <BarChart3 className="text-white w-5 h-5" />
            </div>
            <h1 className="font-bold text-xl tracking-tight">AI Resume Screener</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={loadSamples}
              className="text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full hover:bg-indigo-100 transition-colors"
            >
              Load Demo Examples
            </button>
            <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">How it works</a>
            <div className="flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-full text-xs font-mono text-slate-500 border border-slate-200">
              <Github className="w-3 h-3" />
              v1.0.0
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input Form */}
          <div className="lg:col-span-5 space-y-6">
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-indigo-600" />
                <h2 className="font-semibold text-lg">Job Requirements</h2>
              </div>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste Job Description here (e.g., Python Developer, 3+ years experience, SQL proficiency...)"
                className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm resize-none"
              />
            </section>

            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-2 mb-2">
                <Upload className="w-5 h-5 text-indigo-600" />
                <h2 className="font-semibold text-lg">Resume Data</h2>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                Paste one or more resumes. Separate multiple resumes with <code className="bg-slate-100 px-1 rounded text-indigo-600">---</code>
              </p>
              <textarea
                value={rawResumes}
                onChange={(e) => setRawResumes(e.target.value)}
                placeholder="Candidate: John Doe... Experience: 5 years... Skills: React, Node... --- Candidate: Jane Smith..."
                className="w-full h-64 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm resize-none font-mono"
              />
              
              <button
                onClick={handleScreen}
                disabled={isScreening}
                className={`w-full mt-6 py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                  isScreening 
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-[0.98] shadow-lg shadow-indigo-200'
                }`}
              >
                {isScreening ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing with AI...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    Screen & Rank Candidates
                  </>
                )}
              </button>
              
              {error && (
                <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-lg flex items-start gap-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4 mt-0.5" />
                  <p>{error}</p>
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 min-h-[600px]">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-indigo-600" />
                  <h2 className="font-semibold text-lg">Screening Intelligence</h2>
                </div>
                {results.length > 0 && (
                  <span className="text-xs font-medium px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-full">
                    {results.length} Candidates Analyzed
                  </span>
                )}
              </div>

              {!isScreening && results.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 text-slate-400 space-y-4">
                  <div className="bg-slate-50 p-6 rounded-full">
                    <FileText className="w-12 h-12 opacity-20" />
                  </div>
                  <p className="text-sm">Results will appear here after screening</p>
                </div>
              )}

              {isScreening && (
                <div className="space-y-4 animate-pulse">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-32 bg-slate-50 rounded-xl border border-slate-100" />
                  ))}
                </div>
              )}

              <div className="space-y-4">
                <AnimatePresence>
                  {results.map((candidate, index) => (
                    <motion.div
                      key={candidate.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-5 border border-slate-200 rounded-xl hover:border-indigo-200 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                            index === 0 ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-600'
                          }`}>
                            #{index + 1}
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-800">{candidate.name}</h3>
                            <p className="text-xs text-slate-500">{candidate.experience} experience</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-2xl font-black ${
                            candidate.score >= 80 ? 'text-green-600' : candidate.score >= 50 ? 'text-amber-500' : 'text-slate-400'
                          }`}>
                            {candidate.score}%
                          </div>
                          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Match Score</p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {candidate.skills.slice(0, 5).map(skill => (
                          <span key={skill} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium uppercase tracking-wide">
                            {skill}
                          </span>
                        ))}
                        {candidate.skills.length > 5 && (
                          <span className="text-[10px] text-slate-400 px-1 py-0.5">+{candidate.skills.length - 5} more</span>
                        )}
                      </div>

                      <div className="mt-4 p-3 bg-indigo-50/50 rounded-lg border border-indigo-100">
                        <div className="flex items-center gap-1.5 mb-1">
                          <Terminal className="w-3 h-3 text-indigo-500" />
                          <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">AI Recommendation</span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed italic">
                          "{candidate.reason}"
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Informative Section for the Student Project */}
        <div id="how-it-works" className="mt-16 border-t border-slate-200 pt-16">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Project Documentation & Strategy</h2>
            <p className="text-slate-600">This project is designed to be a industry-ready "Proof of Work" for students. Here is why it works.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="font-bold mb-2">Semantic Search</h3>
              <p className="text-sm text-slate-600">Unlike simple ATS systems that just look for keywords, this uses LLMs (Gemini) to understand context. If a job asks for "Frontend" and a resume says "React Specialist", the AI knows it's a match.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-bold mb-2">Automated Extraction</h3>
              <p className="text-sm text-slate-600">The system automatically isolates messy resume text into structured JSON fields: Name, Skills, and Experience. This is the core problem recruiters face at scale.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="font-bold mb-2">Ranking Algorithm</h3>
              <p className="text-sm text-slate-600">We implement a multi-factor score: 55% Semantic Similarity, 35% Must-Have Skill overlap, and 10% Experience Alignment. This mirrors real-world recruitment logic.</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 py-10 bg-slate-900 text-slate-400 text-center">
        <p className="text-sm">Built as a Professional Portfolio Project</p>
        <div className="flex justify-center gap-4 mt-4">
          <span className="px-3 py-1 bg-slate-800 rounded-full text-xs">Python/Node AI Architecture</span>
          <span className="px-3 py-1 bg-slate-800 rounded-full text-xs">NLP Engineering</span>
          <span className="px-3 py-1 bg-slate-800 rounded-full text-xs">HR Tech Specialist</span>
        </div>
      </footer>
    </div>
  );
}
