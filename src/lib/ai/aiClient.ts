// Forge Consulting AI Client Module
// This module contains the core business logic for resume parsing, job matching, roadmap generation,
// and conversational replies. It is designed to easily plug in a real LLM (like Gemini or OpenAI) later.

export interface ResumeAnalysisResult {
  score: number;
  detectedSkills: string[];
  missingSkills: string[];
  improvements: string[];
  jobMatches: { title: string; matchPercentage: number }[];
  careerSuggestions: string[];
  roadmap: { step: string; description: string; resources: string[]; duration: string }[];
  interviewQuestions: { question: string; answer: string }[];
}

export interface HiringSummaryResult {
  summary: string;
  priority: 'Standard' | 'High' | 'Urgent';
  urgencyScore: number; // 1 to 10
  recommendedService: string;
}

// Config file for LLM integration
export const AI_CONFIG = {
  useMock: true,
  apiKey: "",
  apiEndpoint: "",
};

// Seeded Job Database
export const OPEN_JOBS = [
  { id: 'job-1', title: 'AI / Machine Learning Engineer', location: 'Hyderabad (HQ) / Remote', skills: ['Python', 'PyTorch', 'Transformers', 'TensorFlow', 'LLMs', 'SQL'], experience: '2-5 Years' },
  { id: 'job-2', title: 'Senior Full Stack Developer', location: 'Bangalore / Hybrid', skills: ['TypeScript', 'React', 'Node.js', 'Tailwind CSS', 'Docker', 'PostgreSQL'], experience: '5+ Years' },
  { id: 'job-3', title: 'HR Analyst & Operations Specialist', location: 'Hyderabad (HQ)', skills: ['Recruiting', 'HR Policy', 'ATS Tools', 'Excel', 'Communication'], experience: '1-3 Years' },
  { id: 'job-4', title: 'DevOps / MLOps Engineer', location: 'Pune / Remote', skills: ['Python', 'Docker', 'Kubernetes', 'AWS', 'CI/CD', 'MLflow'], experience: '3-6 Years' },
  { id: 'job-5', title: 'React Frontend Developer', location: 'Mumbai', skills: ['React', 'JavaScript', 'Tailwind CSS', 'Redux', 'Git'], experience: '2-4 Years' },
];

// Seeded Course Recommendations based on missing skills
const COURSE_LIBRARY: Record<string, { course: string; platform: string; duration: string }> = {
  'LLMs': { course: 'DeepLearning.AI: Generative AI with LLMs', platform: 'Coursera', duration: '3 weeks' },
  'Transformers': { course: 'Hugging Face NLP Course', platform: 'Hugging Face', duration: '2 weeks' },
  'Docker': { course: 'Docker & Kubernetes: The Practical Guide', platform: 'Udemy', duration: '4 weeks' },
  'Kubernetes': { course: 'Certified Kubernetes Administrator (CKA)', platform: 'Udemy', duration: '6 weeks' },
  'React': { course: 'Epic React by Kent C. Dodds', platform: 'EpicReact.Dev', duration: '8 weeks' },
  'Python': { course: 'Python for Data Science and Machine Learning', platform: 'Coursera', duration: '5 weeks' },
  'TypeScript': { course: 'Understanding TypeScript', platform: 'Udemy', duration: '3 weeks' },
  'Node.js': { course: 'Node.js Developer Bootcamp', platform: 'Udemy', duration: '5 weeks' },
};

/**
 * Analyzes candidate details or a simulated resume upload
 */
export function analyzeCandidate(skillsInput: string, preferredRole: string = "", experience: string = ""): ResumeAnalysisResult {
  // Parse input skills (comma separated or words)
  const normalizedInput = skillsInput.toLowerCase();
  const detectedSkills: string[] = [];
  
  const allKnownSkills = [
    'python', 'pytorch', 'tensorflow', 'transformers', 'llms', 'javascript', 
    'typescript', 'react', 'node.js', 'tailwind css', 'docker', 'kubernetes', 
    'aws', 'sql', 'postgresql', 'recruiting', 'hr policy', 'excel', 'git', 'ci/cd'
  ];

  allKnownSkills.forEach(skill => {
    if (normalizedInput.includes(skill)) {
      // capitalizes first letter
      detectedSkills.push(skill.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
    }
  });

  // Default skills if none detected
  if (detectedSkills.length === 0) {
    detectedSkills.push('JavaScript', 'CSS', 'SQL');
  }

  // Calculate missing skills based on the preferred role
  let targetSkills: string[] = [];
  let roleTitle = preferredRole || "Software Developer";

  if (roleTitle.toLowerCase().includes('ai') || roleTitle.toLowerCase().includes('machine') || roleTitle.toLowerCase().includes('ml')) {
    roleTitle = "AI / Machine Learning Engineer";
    targetSkills = ['Python', 'PyTorch', 'Transformers', 'LLMs', 'SQL'];
  } else if (roleTitle.toLowerCase().includes('full stack') || roleTitle.toLowerCase().includes('backend')) {
    roleTitle = "Senior Full Stack Developer";
    targetSkills = ['TypeScript', 'React', 'Node.js', 'Docker', 'PostgreSQL'];
  } else if (roleTitle.toLowerCase().includes('devops') || roleTitle.toLowerCase().includes('mlops') || roleTitle.toLowerCase().includes('infra')) {
    roleTitle = "DevOps / MLOps Engineer";
    targetSkills = ['Python', 'Docker', 'Kubernetes', 'AWS', 'CI/CD'];
  } else if (roleTitle.toLowerCase().includes('front') || roleTitle.toLowerCase().includes('react')) {
    roleTitle = "React Frontend Developer";
    targetSkills = ['React', 'JavaScript', 'Tailwind CSS', 'Git'];
  } else {
    roleTitle = "Software Developer";
    targetSkills = ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Git', 'SQL'];
  }

  const missingSkills = targetSkills.filter(ts => 
    !detectedSkills.some(ds => ds.toLowerCase() === ts.toLowerCase())
  );

  // Resume Score based on detected skills out of target
  const overlap = targetSkills.filter(ts => 
    detectedSkills.some(ds => ds.toLowerCase() === ts.toLowerCase())
  ).length;
  
  // Base score 60, goes up with skill overlaps and experience
  let score = 60 + Math.round((overlap / Math.max(1, targetSkills.length)) * 30);
  if (experience && parseInt(experience) > 2) score += 8;
  score = Math.min(score, 99);

  // Suggested Improvements
  const improvements: string[] = [];
  if (missingSkills.length > 0) {
    improvements.push(`Acquire core missing skills: ${missingSkills.slice(0, 3).join(', ')}.`);
  }
  if (!normalizedInput.includes('docker') && !normalizedInput.includes('kubernetes')) {
    improvements.push("Add containerization exposure (Docker) to increase placement rate by 25%.");
  }
  if (!normalizedInput.includes('git') && !normalizedInput.includes('github')) {
    improvements.push("Link your GitHub profile or project repositories to showcase practical work.");
  }
  if (improvements.length === 0) {
    improvements.push("Your resume is well optimized! Consider adding certification badges directly in your header.");
  }

  // Job Matches
  const jobMatches = OPEN_JOBS.map(job => {
    const jobOverlap = job.skills.filter(js => 
      detectedSkills.some(ds => ds.toLowerCase() === js.toLowerCase())
    ).length;
    const matchPercentage = 50 + Math.round((jobOverlap / job.skills.length) * 45);
    return { title: job.title, matchPercentage };
  }).sort((a, b) => b.matchPercentage - a.matchPercentage);

  // Career Suggestions
  const careerSuggestions: string[] = [];
  if (score > 85) {
    careerSuggestions.push(`Excellent fit for immediate placement in roles like ${roleTitle}.`);
    careerSuggestions.push("Prepare for high-level system design and architectural questions.");
  } else {
    careerSuggestions.push(`Solid baseline. Focus on upskilling in ${missingSkills.slice(0, 2).join(' or ') || 'modern frameworks'} to unlock higher-tier positions.`);
    careerSuggestions.push("Work on building one major production-like portfolio project to bridge the gap.");
  }

  // Generate Career Roadmap
  const roadmapSteps = [
    { step: "Foundations Check", description: `Validate existing strength in ${detectedSkills.slice(0, 2).join(', ')}.`, duration: "1 Week", resources: ["MDN Web Docs", "Official Documentation"] }
  ];

  missingSkills.forEach((ms, idx) => {
    const rec = COURSE_LIBRARY[ms] || { course: `${ms} Crash Course`, platform: 'YouTube / Udemy', duration: '2 weeks' };
    roadmapSteps.push({
      step: `Learn ${ms}`,
      description: `Master ${ms} principles and apply them by integrating into a demo application.`,
      duration: rec.duration,
      resources: [`${rec.course} (${rec.platform})`]
    });
  });

  roadmapSteps.push({
    step: "Portfolio Building",
    description: `Construct a unified project combining ${detectedSkills.slice(0, 2).join(', ')} with new tech.`,
    duration: "2 Weeks",
    resources: ["GitHub Pages hosting", "Forge Mock Projects repository"]
  });
  
  roadmapSteps.push({
    step: "Interview Simulation",
    description: "Mock practice with technical questionnaires and behavioral alignment.",
    duration: "3 Days",
    resources: ["Forge Interview Prep materials"]
  });

  // Role specific Mock Interview Questions
  const interviewQuestions = [
    {
      question: `What are the typical pitfalls of using ${detectedSkills[0] || 'your core language'} in high-concurrency environments?`,
      answer: "Pitfalls include CPU-blocking operations, thread context switching, or memory leaks due to circular references. Solutions involve utilizing async event loops, worker threads, or cluster clustering models."
    },
    {
      question: `Explain how you would architect a microservice stack requiring fast data updates using ${targetSkills[1] || 'SQL'}?`,
      answer: "Use write-through or cache-aside caching structures with Redis in front of the database. Partition tables or setup Read Replicas to divide select vs insert operations, and leverage database connection pooling."
    }
  ];

  return {
    score,
    detectedSkills,
    missingSkills,
    improvements,
    jobMatches,
    careerSuggestions,
    roadmap: roadmapSteps,
    interviewQuestions
  };
}

/**
 * Qualifies and summarizes employer requirements
 */
export function processEmployerRequirements(data: {
  companyName: string;
  jobRole: string;
  headcount: string;
  urgency: string;
  budgetRange: string;
  employmentType: string;
  location: string;
  industry: string;
}): HiringSummaryResult {
  const headcountNum = parseInt(data.headcount) || 1;
  const isUrgent = data.urgency === 'Immediate (< 2 weeks)' || data.urgency === 'Very Urgent';
  
  // Calculate priority score out of 10
  let score = 2;
  if (isUrgent) score += 4;
  if (headcountNum > 5) score += 3;
  if (data.budgetRange.includes('High') || data.budgetRange.includes('Enterprise') || data.budgetRange.includes('Above')) score += 2;
  score = Math.min(score, 10);

  let priority: 'Standard' | 'High' | 'Urgent' = 'Standard';
  if (score >= 8) priority = 'Urgent';
  else if (score >= 5) priority = 'High';

  // Recommend services based on role, type, headcount
  let recommendedService = "Recruitment Services";
  if (data.employmentType.toLowerCase().includes('contract')) {
    recommendedService = "Contract Staffing";
  } else if (headcountNum >= 10) {
    recommendedService = "Bulk Hiring Solutions";
  } else if (data.jobRole.toLowerCase().includes('director') || data.jobRole.toLowerCase().includes('head') || data.jobRole.toLowerCase().includes('cxo') || data.jobRole.toLowerCase().includes('lead')) {
    recommendedService = "Executive Search";
  } else {
    recommendedService = "Permanent Staffing";
  }

  const summary = `Requirement for ${headcountNum} x ${data.jobRole} at ${data.companyName} (${data.location}). Service Type: ${recommendedService}. Budget Bracket: ${data.budgetRange}. Timeline: ${data.urgency}.`;

  return {
    summary,
    priority,
    urgencyScore: score,
    recommendedService
  };
}

/**
 * Simulates a conversational text assistant
 */
export function getChatResponse(message: string, flowState: string, historyLength: number): string {
  const msg = message.toLowerCase();
  
  if (flowState === 'existing_client') {
    if (msg.includes('shortlist') || msg.includes('candidates')) {
      return "I can check that for you. For our ongoing search, we've screened 18 candidates this week and selected 4 matching resumes. Would you like to review their profiles, or should I arrange a feedback call with our account lead?";
    }
    if (msg.includes('invoice') || msg.includes('billing') || msg.includes('payment')) {
      return "Regarding your billing details: our accounts team processed the last training/staffing invoice on the 15th. To avoid any confusion, I can retrieve the copy, or if there is a dispute or question on rates, I'll connect you directly to our finance desk.";
    }
    if (msg.includes('change') || msg.includes('modify') || msg.includes('job description') || msg.includes('jd')) {
      return "Understood. Updating the job profile requires aligning our sourcing filters. Please details the new stack or experience requirements here, or I can schedule a quick 10-minute briefing with Vijay Thallada.";
    }
    return "Our team at Forge is actively working on your mandates. Can you provide specific details about your query (e.g., candidate shortlist status, JD adjustments, invoicing, or direct coordination)?";
  }

  if (flowState === 'general') {
    if (msg.includes('address') || msg.includes('location') || msg.includes('office')) {
      return "Forge Consulting is headquartered at Plot No. 18, 1st Floor, Road No. 3, near Bethel Church, Sai Nagar, Nagole, Hyderabad, Telangana 500068. We also have branch networks in Bangalore, Pune, and Mumbai for pan-India coverage.";
    }
    if (msg.includes('phone') || msg.includes('contact') || msg.includes('number')) {
      return "You can call our main office at 040-48549333, or contact Vijay Thallada at vijay_thallada@forgeconsulting.co.in or on WhatsApp at +91 63052 99986.";
    }
    if (msg.includes('founded') || msg.includes('history') || msg.includes('year') || msg.includes('started')) {
      return "Forge Consulting was founded in 2016 to deliver high-quality, pre-screened recruitment, staffing, and training solutions, particularly supporting small and medium enterprises across India.";
    }
    if (msg.includes('services') || msg.includes('what do you do')) {
      return "We offer a range of professional talent solutions: Permanent Staffing, Contract Staffing, Bulk Hiring, Executive Search, HR Consulting, Pre-Employment Screening/Background Verification, and corporate training.";
    }
    return "I am the Forge AI Assistant. I can help with information about our hiring services, company background, offices (Hyderabad, Bangalore, Pune, Mumbai), or connect you to our support channels.";
  }

  return "I'm processing your query. Can you clarify if this is regarding job opportunities, setting up a hiring mandate, or asking general questions about our processes?";
}
