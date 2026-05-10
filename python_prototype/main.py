import os
import json
import re

# This is a sample Python script for the "Automated Resume Screening Tool"
# It demonstrates the core logic used in our full-stack application (Python version).

def clean_text(text):
    """Clean resume text for better processing."""
    text = re.sub(r'\s+', ' ', text).strip()
    return text.lower()

def extract_skills(text, skill_database):
    """Simple keyword-based skill extraction."""
    found_skills = []
    for skill in skill_database:
        if skill.lower() in text:
            found_skills.append(skill)
    return list(set(found_skills))

def calculate_match_score(resume_text, jd_text, required_skills):
    """
    Calculate a simple weighted score.
    - 60% based on Skill Overlap
    - 40% based on Keyword Density in JD context
    """
    resume_cleaned = clean_text(resume_text)
    jd_cleaned = clean_text(jd_text)
    
    # 1. Skill Match
    matched_skills = extract_skills(resume_cleaned, required_skills)
    skill_score = (len(matched_skills) / len(required_skills)) * 100 if required_skills else 0
    
    # 2. Keyword Context (Simple simulation of similarity)
    common_words = set(resume_cleaned.split()) & set(jd_cleaned.split())
    context_score = min(100, (len(common_words) / 10)) # Arbitrary cap for demo
    
    # Final Formula
    final_score = (0.6 * skill_score) + (0.4 * context_score)
    return round(final_score, 2), matched_skills

# Example Simulation
if __name__ == "__main__":
    job_desc = "Looking for a Python Developer with experience in SQL, React, and Machine Learning."
    resume = "John Doe. Experienced Python developer skilled in SQL and Django. Interested in ML."
    must_have = ["Python", "SQL", "React", "Machine Learning"]

    score, skills = calculate_match_score(resume, job_desc, must_have)
    
    print("--- RESUME SCREENING LOG (PYTHON PROTOTYPE) ---")
    print(f"Candidate Match Score: {score}%")
    print(f"Matched Skills: {', '.join(skills)}")
    print("Status: " + ("Shortlisted" if score > 50 else "Rejected"))
