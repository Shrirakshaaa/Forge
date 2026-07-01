import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, MessageSquare, X, ChevronRight, Phone, Mail, MessageCircle, Clock, Calendar, CheckCircle2, Send, Trash2, ShieldAlert } from 'lucide-react';
import { analyzeCandidate, processEmployerRequirements, getChatResponse } from '../../lib/ai/aiClient';
import type { ResumeAnalysisResult, HiringSummaryResult } from '../../lib/ai/aiClient';
import { evaluateEscalation } from '../../lib/ai/escalation';
import type { ConversationSession } from '../../lib/ai/escalation';

interface ForgeAssistantProps {
  embedded?: boolean;
  initialFlow?: 'job_seeker' | 'employer' | 'support' | 'services' | 'general' | null;
  initialDetails?: Record<string, any> | null;
}

interface Message {
  sender: 'user' | 'ai' | 'system';
  text: string;
  timestamp: Date;
  options?: string[];
  card?: {
    type: 'resume_analysis' | 'roadmap' | 'interview_prep' | 'hiring_summary' | 'handoff_summary';
    data: any;
  };
}

export default function ForgeAssistant({ embedded = false, initialFlow = null, initialDetails = null }: ForgeAssistantProps) {
  const [isOpen, setIsOpen] = useState(embedded);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [session, setSession] = useState<ConversationSession>({
    visitorType: 'General Inquiry',
    collectedDetails: {},
    messages: [],
    unresolvedAttempts: 0
  });

  const [flowState, setFlowState] = useState<'welcome' | 'job_seeker' | 'employer' | 'support' | 'services' | 'general' | 'escalated'>('welcome');
  const [stepIndex, setStepIndex] = useState(0);
  const [isEscalated, setIsEscalated] = useState(false);
  const [escalationSummary, setEscalationSummary] = useState<any>(null);

  // Callback form fields
  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbTime, setCbTime] = useState('');
  const [cbReason, setCbReason] = useState('');
  const [cbSubmitted, setCbSubmitted] = useState(false);
  const [showCallbackForm, setShowCallbackForm] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom helper
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Init welcome
  useEffect(() => {
    if (messages.length === 0) {
      resetAssistant();
    }
  }, []);

  // Handle flow route triggers from main pages
  useEffect(() => {
    if (initialFlow) {
      setIsOpen(true);
      if (initialFlow === 'job_seeker') {
        if (initialDetails && (initialDetails.skills || initialDetails.role)) {
          setFlowState('job_seeker');
          const prefilled = {
            role: initialDetails.role || '',
            skills: initialDetails.skills || '',
            experience: '3-5 Years',
            location: 'Hyderabad (HQ)',
            salary: '5-10 LPA'
          };
          
          setSession(prev => ({
            ...prev,
            visitorType: 'Job Seeker',
            collectedDetails: prefilled
          }));

          setIsTyping(true);
          setTimeout(() => {
            setIsTyping(false);
            const result = analyzeCandidate(prefilled.skills, prefilled.role, "3");
            const userMsg: Message = { sender: 'user', text: `Analyze my profile for ${prefilled.role || 'Software Developer'}`, timestamp: new Date() };
            const aiMsg: Message = {
              sender: 'ai',
              text: `Matrix complete. Sourced match score is computed at ${result.score}% for role: ${prefilled.role || 'Software Developer'}.`,
              timestamp: new Date(),
              card: {
                type: 'resume_analysis',
                data: { details: prefilled, result }
              },
              options: ["Get Career Roadmap", "Practice Mock Interview", "Talk to Recruiter", "Finished"]
            };
            setMessages([userMsg, aiMsg]);
            setSession(prev => ({
              ...prev,
              collectedDetails: { ...prefilled, analysisResult: result }
            }));
          }, 800);
        } else {
          handleSelectOption("I'm looking for a job");
        }
      }
      else if (initialFlow === 'employer') handleSelectOption("I'm hiring / I'm an employer");
      else if (initialFlow === 'support') handleSelectOption("I have a question about an existing engagement with Forge");
      else if (initialFlow === 'services') handleSelectOption("I want to know more about Forge's services");
    }
  }, [initialFlow, initialDetails]);

  const resetAssistant = () => {
    const welcomeMsg: Message = {
      sender: 'ai',
      text: "Hello! I am the Forge AI Assistant. Sourcing candidates pan-India from our Hyderabad HQ and branches in Bangalore, Pune, and Mumbai. How can I assist you today?",
      timestamp: new Date(),
      options: [
        "I'm looking for a job",
        "I'm hiring / I'm an employer",
        "I have a question about an existing engagement with Forge",
        "I want to know more about Forge's services",
        "I'd like to speak to someone directly"
      ]
    };
    setMessages([welcomeMsg]);
    setSession({
      visitorType: 'General Inquiry',
      collectedDetails: {},
      messages: [{ sender: 'ai', text: welcomeMsg.text, timestamp: welcomeMsg.timestamp }],
      unresolvedAttempts: 0
    });
    setFlowState('welcome');
    setStepIndex(0);
    setIsEscalated(false);
    setEscalationSummary(null);
    setShowCallbackForm(false);
    setCbSubmitted(false);
  };

  // State Machine Questions
  const jobSeekerQuestions = [
    { key: 'role', text: "What role or technology stack are you interested in? (e.g. AI Engineer, Full Stack Developer, DevOps)" },
    { key: 'experience', text: "What is your experience level (in years)?", options: ["0-1 Year", "1-3 Years", "3-5 Years", "5+ Years"] },
    { key: 'location', text: "What is your preferred location?", options: ["Hyderabad (HQ)", "Bangalore", "Pune", "Mumbai", "Remote"] },
    { key: 'skills', text: "Please list your core technical skills (comma separated, e.g. Python, SQL, React, Git)" },
    { key: 'salary', text: "What is your expected annual salary (LPA)?", options: ["Less than 5 LPA", "5-10 LPA", "10-15 LPA", "15+ LPA"] }
  ];

  const employerQuestions = [
    { key: 'companyName', text: "What is your company name?" },
    { key: 'industry', text: "Which industry are you in? (e.g. IT, Finance, Manufacturing)" },
    { key: 'jobRole', text: "What is the job role or profile you need to fill? (e.g. Senior Java Developer)" },
    { key: 'headcount', text: "How many employees do you require?", options: ["1-2", "3-5", "5-10", "10+ (Bulk Sourcing)"] },
    { key: 'experience', text: "What experience level is required?", options: ["Junior (0-2 Years)", "Mid-level (2-5 Years)", "Senior (5+ Years)", "Executive / Lead"] },
    { key: 'location', text: "What is the primary job location?", options: ["Hyderabad (HQ)", "Bangalore", "Pune", "Mumbai", "Remote"] },
    { key: 'urgency', text: "What is your hiring timeline/urgency?", options: ["Immediate (< 2 weeks)", "Urgent (2-4 weeks)", "Standard (1-2 months)", "Planning / Sourcing phase"] },
    { key: 'employmentType', text: "What is the employment type?", options: ["Permanent Staffing", "Contract Staffing", "Bulk Hiring"] },
    { key: 'budgetRange', text: "What is your estimated annual budget per position?", options: ["Under 8 LPA", "8-15 LPA", "15-25 LPA", "Enterprise Bracket"] }
  ];

  const triggerEscalation = (reasonText: string, priorityLvl: 'Standard' | 'High' | 'Urgent' = 'Standard', dept: any = 'Recruitment') => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setIsEscalated(true);
      setFlowState('escalated');

      const collected = session.collectedDetails;
      let targetDept = dept;
      
      const summaryText = reasonText || (session.visitorType === 'Employer'
        ? `Employer Inquiry: Sourcing ${collected.headcount || 1} x ${collected.jobRole || 'staff'} for ${collected.companyName || 'client'}. Urgency: ${collected.urgency || 'Standard'}.`
        : session.visitorType === 'Job Seeker'
        ? `Job Seeker Profile: Sourced for ${collected.role || 'general role'} with ${collected.experience || 'some'} experience. Skills: ${collected.skills || 'N/A'}.`
        : `Existing Client Inquiry: Coordinate account query regarding active mandate.`);

      const summaryCardData = {
        visitorType: session.visitorType,
        purpose: session.visitorType === 'Employer' ? 'Employer Sourcing Mandate' : session.visitorType === 'Job Seeker' ? 'Job Match & Profile Qualification' : 'Active Account Support',
        details: collected,
        priority: priorityLvl,
        recommendedDepartment: targetDept,
        conversationSummary: summaryText,
        estimatedResponseTime: priorityLvl === 'Urgent' ? 'Immediate Handoff (Under 5 mins)' : priorityLvl === 'High' ? 'Under 1 Hour' : 'Within 4 Hours'
      };

      setEscalationSummary(summaryCardData);

      const systemMsg: Message = {
        sender: 'system',
        text: "Your request requires a Recruitment Specialist. We've prepared a conversation summary so you don't need to repeat your information.",
        timestamp: new Date(),
        card: {
          type: 'handoff_summary',
          data: summaryCardData
        }
      };

      setMessages(prev => [...prev, systemMsg]);
      setSession(prev => ({
        ...prev,
        messages: [...prev.messages, { sender: 'system', text: systemMsg.text, timestamp: systemMsg.timestamp }]
      }));
    }, 1000);
  };

  const handleSelectOption = (option: string) => {
    const userMsg: Message = { sender: 'user', text: option, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    
    if (option === "Talk to Recruiter" || option === "I need to talk to a person") {
      const dept = flowState === 'services' && session.collectedDetails.targetService?.includes('Consulting') ? 'HR Consulting' : 'Recruitment';
      triggerEscalation("User requested human connection.", "Standard", dept);
      return;
    }
    
    if (flowState === 'welcome') {
      if (option.includes('job')) {
        setFlowState('job_seeker');
        setSession(prev => ({ ...prev, visitorType: 'Job Seeker', messages: [...prev.messages, { sender: 'user', text: option, timestamp: new Date() }] }));
        askStateQuestion('job_seeker', 0);
      } else if (option.includes('hiring') || option.includes('employer')) {
        setFlowState('employer');
        setSession(prev => ({ ...prev, visitorType: 'Employer', messages: [...prev.messages, { sender: 'user', text: option, timestamp: new Date() }] }));
        askStateQuestion('employer', 0);
      } else if (option.includes('engagement') || option.includes('existing')) {
        setFlowState('support');
        setSession(prev => ({ ...prev, visitorType: 'Existing Client', messages: [...prev.messages, { sender: 'user', text: option, timestamp: new Date() }] }));
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          const aiMsg: Message = {
            sender: 'ai',
            text: "Certainly. Regarding your active mandate, are you inquiring about candidate shortlist status, JD adjustments, invoicing/billing, or general logistics?",
            timestamp: new Date(),
            options: ["Candidate Shortlist Status", "Modify Requirements / JD", "Billing / Invoice Question", "Speak to Account Lead"]
          };
          setMessages(prev => [...prev, aiMsg]);
        }, 800);
      } else if (option.includes('services')) {
        setFlowState('services');
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          const aiMsg: Message = {
            sender: 'ai',
            text: "Forge Consulting provides comprehensive talent services. Which service area would you like to review?",
            timestamp: new Date(),
            options: ["Recruitment & Staffing", "Executive Search", "HR Consulting & Audits", "Corporate Training Solutions", "Speak to Coordinator"]
          };
          setMessages(prev => [...prev, aiMsg]);
        }, 800);
      } else if (option.includes('speak') || option.includes('directly')) {
        triggerEscalation("User requested direct human connection.", "Standard", "General Operations");
      }
      return;
    }

    if (flowState === 'support') {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        if (option === "Speak to Account Lead") {
          triggerEscalation("Client requested direct account coordination.", "High", "HR Consulting");
          return;
        }
        
        let response = "";
        if (option.includes("Shortlist")) {
          response = "I can check that. For our ongoing search, we've screened 18 candidates this week and selected 4 matching resumes. To schedule candidate rounds or modify constraints, I can route this mandate straight to our Recruitment desk.";
        } else if (option.includes("Modify")) {
          response = "Understood. Adjusting key filters or tech skills requires matching our ATS filters. To lock this in, I can forward this update directly to Vijay Thallada for a brief synchronization call.";
        } else if (option.includes("Billing")) {
          response = "Our accounting desk processed the latest corporate invoices on the 15th. For fee adjustments, billing terms, or payment updates, this triggers our sensitive operations route. Let me transfer you directly to our finance lead.";
        }

        const aiMsg: Message = {
          sender: 'ai',
          text: response,
          timestamp: new Date(),
          options: ["This was helpful, thank you", "I need to talk to a person"]
        };
        setMessages(prev => [...prev, aiMsg]);
        setSession(prev => ({ ...prev, collectedDetails: { ...prev.collectedDetails, supportReason: option } }));
      }, 800);
      return;
    }

    if (flowState === 'services') {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        if (option === "Speak to Coordinator") {
          triggerEscalation("Service inquiry requires direct alignment.", "Standard", "General Operations");
          return;
        }
        let response = "";
        if (option.includes("Recruitment")) {
          response = "Forge manages Permanent and Contract Staffing pan-India. We deliver pre-employment screened talent in 48-72 hours. Would you like to file a requirement or speak with a staffing expert?";
        } else if (option.includes("Executive")) {
          response = "Our Executive Search team conducts confidential VP, Director, and CXO search mandates, led entirely by our senior management. Would you like to schedule an advisory call?";
        } else if (option.includes("Consulting")) {
          response = "We conduct comprehensive HR auditing, compliance reviews, and custom operational policy builds. Shall I arrange a briefing with our lead HR Auditor?";
        } else if (option.includes("Training")) {
          response = "Forge delivers corporate upskilling programs covering software stacks, leadership pipelines, and compliance modules. Would you like to review our curriculum details?";
        }

        const aiMsg: Message = {
          sender: 'ai',
          text: response,
          timestamp: new Date(),
          options: ["Talk to Recruiter", "File a Requirement", "Back to Menu"]
        };
        setMessages(prev => [...prev, aiMsg]);
        setSession(prev => ({ ...prev, collectedDetails: { ...prev.collectedDetails, targetService: option } }));
      }, 800);
      return;
    }

    if (option === "Back to Menu") {
      resetAssistant();
      return;
    }
    if (option === "File a Requirement") {
      setFlowState('employer');
      setSession(prev => ({ ...prev, visitorType: 'Employer' }));
      askStateQuestion('employer', 0);
      return;
    }
    if (option === "This was helpful, thank you") {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const aiMsg: Message = {
          sender: 'ai',
          text: "Excellent! I'm glad I could assist. Please let me know if you have any other questions.",
          timestamp: new Date(),
          options: ["Restart Assistant", "Finish"]
        };
        setMessages(prev => [...prev, aiMsg]);
      }, 800);
      return;
    }
    if (option === "Restart Assistant") {
      resetAssistant();
      return;
    }

    if (flowState === 'job_seeker') {
      const currentQ = jobSeekerQuestions[stepIndex];
      setSession(prev => ({
        ...prev,
        collectedDetails: { ...prev.collectedDetails, [currentQ.key]: option }
      }));
      processNextQuestion('job_seeker', stepIndex + 1);
    } else if (flowState === 'employer') {
      const currentQ = employerQuestions[stepIndex];
      setSession(prev => ({
        ...prev,
        collectedDetails: { ...prev.collectedDetails, [currentQ.key]: option }
      }));
      processNextQuestion('employer', stepIndex + 1);
    }
  };

  const askStateQuestion = (flow: 'job_seeker' | 'employer', index: number) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const q = flow === 'job_seeker' ? jobSeekerQuestions[index] : employerQuestions[index];
      const aiMsg: Message = {
        sender: 'ai',
        text: q.text,
        timestamp: new Date(),
        options: q.options || undefined
      };
      setMessages(prev => [...prev, aiMsg]);
      setStepIndex(index);
    }, 600);
  };

  const processNextQuestion = (flow: 'job_seeker' | 'employer', nextIndex: number) => {
    const list = flow === 'job_seeker' ? jobSeekerQuestions : employerQuestions;
    if (nextIndex < list.length) {
      askStateQuestion(flow, nextIndex);
    } else {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        if (flow === 'job_seeker') {
          const details = session.collectedDetails;
          const result = analyzeCandidate(details.skills || "", details.role || "", details.experience || "");
          
          setSession(prev => ({
            ...prev,
            collectedDetails: { ...prev.collectedDetails, analysisResult: result }
          }));

          const aiMsg: Message = {
            sender: 'ai',
            text: `Matrix complete. Sourced match score is computed at ${result.score}% for role: ${details.role || 'Software Developer'}.`,
            timestamp: new Date(),
            card: {
              type: 'resume_analysis',
              data: { details, result }
            },
            options: ["Get Career Roadmap", "Practice Mock Interview", "Talk to Recruiter", "Finished"]
          };
          setMessages(prev => [...prev, aiMsg]);
        } else {
          const details = session.collectedDetails;
          const result = processEmployerRequirements({
            companyName: details.companyName || "Client Business",
            jobRole: details.jobRole || "Staff member",
            headcount: details.headcount || "1",
            urgency: details.urgency || "Standard",
            budgetRange: details.budgetRange || "Standard",
            employmentType: details.employmentType || "Permanent Staffing",
            location: details.location || "Hyderabad",
            industry: details.industry || "General IT"
          });

          setSession(prev => ({
            ...prev,
            collectedDetails: { ...prev.collectedDetails, summaryResult: result }
          }));

          const headcountNum = parseInt(details.headcount) || 1;
          const isUrgent = details.urgency?.includes('Immediate') || details.urgency?.includes('Urgent');

          let responseText = `Mandate qualified successfully! Suggested Service Line: ${result.recommendedService}. Priority Assignment: ${result.priority}.`;
          let options = ["Confirm & Connect", "Revise Mandate", "Restart Assistant"];
          
          if (headcountNum >= 10 || isUrgent) {
            responseText += " Due to the scale/urgency of this mandate, we have flagged it for immediate routing to our recruitment consultants.";
            options = ["Route to Recruiter", "Revise Mandate", "Back to Menu"];
          }

          const aiMsg: Message = {
            sender: 'ai',
            text: responseText,
            timestamp: new Date(),
            card: {
              type: 'hiring_summary',
              data: { details, result }
            },
            options
          };
          setMessages(prev => [...prev, aiMsg]);
        }
      }, 1000);
    }
  };

  const handleCardAction = (action: string) => {
    const userMsg: Message = { sender: 'user', text: action, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      
      if (action === "Get Career Roadmap") {
        const result = session.collectedDetails.analysisResult as ResumeAnalysisResult;
        const aiMsg: Message = {
          sender: 'ai',
          text: "Timeline Roadmap generated. Please verify the active upskilling nodes displayed.",
          timestamp: new Date(),
          card: {
            type: 'roadmap',
            data: result.roadmap
          },
          options: ["Practice Mock Interview", "Talk to Recruiter", "Back to Menu"]
        };
        setMessages(prev => [...prev, aiMsg]);
      } else if (action === "Practice Mock Interview") {
        const result = session.collectedDetails.analysisResult as ResumeAnalysisResult;
        const aiMsg: Message = {
          sender: 'ai',
          text: "Technical mock questions loaded. Toggle answers in the panel to inspect structural answers.",
          timestamp: new Date(),
          card: {
            type: 'interview_prep',
            data: result.interviewQuestions
          },
          options: ["Get Career Roadmap", "Talk to Recruiter", "Finished"]
        };
        setMessages(prev => [...prev, aiMsg]);
      } else if (action === "Talk to Recruiter" || action === "Route to Recruiter" || action === "Confirm & Connect") {
        const priority = session.visitorType === 'Employer' && session.collectedDetails.summaryResult?.priority === 'Urgent' ? 'Urgent' : 'Standard';
        const targetDept = session.visitorType === 'Employer' ? 'Staffing' : 'Recruitment';
        triggerEscalation("User finalized questionnaire and requested recruiter routing.", priority, targetDept);
      } else if (action === "Finished") {
        const aiMsg: Message = {
          sender: 'ai',
          text: "Thank you for consulting Forge Consulting. Good luck with your professional search! If you need anything else, feel free to ask.",
          timestamp: new Date(),
          options: ["Restart Assistant"]
        };
        setMessages(prev => [...prev, aiMsg]);
      } else if (action === "Revise Mandate") {
        setFlowState('employer');
        setStepIndex(0);
        askStateQuestion('employer', 0);
      }
    }, 800);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userText = inputText;
    setInputText('');

    const userMsg: Message = { sender: 'user', text: userText, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);

    const updatedHistory = [...session.messages, { sender: 'user' as const, text: userText, timestamp: new Date() }];
    const updatedSession = {
      ...session,
      messages: updatedHistory
    };

    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      
      const verdict = evaluateEscalation(updatedSession, userText);
      
      if (verdict.shouldEscalate) {
        setSession(updatedSession);
        triggerEscalation(verdict.reason, verdict.priority, verdict.targetDepartment);
        return;
      }

      if (flowState === 'job_seeker' || flowState === 'employer') {
        const currentQ = flowState === 'job_seeker' ? jobSeekerQuestions[stepIndex] : employerQuestions[stepIndex];
        const nextSession = {
          ...updatedSession,
          collectedDetails: { ...updatedSession.collectedDetails, [currentQ.key]: userText }
        };
        setSession(nextSession);
        processNextQuestion(flowState, stepIndex + 1);
        return;
      }

      let response = "";
      if (flowState === 'support' || flowState === 'general') {
        response = getChatResponse(userText, flowState, updatedHistory.length);
        
        const isUnresolved = userText.toLowerCase().includes('no') || userText.toLowerCase().includes('not') || userText.toLowerCase().includes('wrong') || userText.toLowerCase().includes('again');
        const nextAttempts = isUnresolved ? session.unresolvedAttempts + 1 : session.unresolvedAttempts;
        
        const nextSession = {
          ...updatedSession,
          unresolvedAttempts: nextAttempts,
          messages: [...updatedHistory, { sender: 'ai' as const, text: response, timestamp: new Date() }]
        };
        setSession(nextSession);

        if (nextAttempts >= 2) {
          triggerEscalation("Repetitive Inquiries without clear resolution.", "High", flowState === 'support' ? 'HR Consulting' : 'General Operations');
          return;
        }
      } else {
        response = "I can guide you through our specific hiring processes. Please tell me if you are looking for job openings, trying to file a staff requirement, or coordinating a support request.";
      }

      const aiMsg: Message = {
        sender: 'ai',
        text: response,
        timestamp: new Date(),
        options: ["Talk to Recruiter", "Back to Menu"]
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 1000);
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cbName || !cbPhone) return;

    console.log("Structured Callback Requested:", {
      name: cbName,
      phone: cbPhone,
      time: cbTime,
      reason: cbReason || escalationSummary?.conversationSummary || "General coordination",
      priority: escalationSummary?.priority || "Standard",
      timestamp: new Date()
    });

    setCbSubmitted(true);
  };

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  // Upgraded Premium Cards for mobile/inline view
  const renderCard = (type: string, data: any) => {
    switch (type) {
      case 'resume_analysis': {
        const res = data.result as ResumeAnalysisResult;
        const radius = 26;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (res.score / 100) * circumference;

        return (
          <div className="p-4 rounded-xl bg-slate-900 border border-white/5 space-y-4 text-xs shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl"></div>
            
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="text-left">
                <span className="font-bold text-slate-400 uppercase tracking-widest text-[9px] block">Qualification Index</span>
                <span className="text-[10px] text-slate-500">Forge AI Sourced Evaluation</span>
              </div>
              <div className="relative flex items-center justify-center shrink-0">
                <svg className="w-14 h-14 transform -rotate-90">
                  <circle cx="28" cy="28" r={radius} className="stroke-current text-slate-850" strokeWidth="3" fill="transparent" />
                  <circle 
                    cx="28" 
                    cy="28" 
                    r={radius} 
                    className="stroke-current text-amber-550 transition-all duration-705" 
                    strokeWidth="3.5" 
                    strokeDasharray={circumference} 
                    strokeDashoffset={offset} 
                    fill="transparent" 
                  />
                </svg>
                <span className="absolute text-[10px] font-black text-white">{res.score}%</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-bold text-slate-550 text-[9px] uppercase tracking-wider mb-2">Detected Skills</p>
                <div className="flex flex-wrap gap-1">
                  {res.detectedSkills.slice(0, 4).map((s, i) => (
                    <span key={i} className="px-1.5 py-0.5 rounded bg-white/5 text-[9px] text-slate-350 border border-white/5">{s}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-bold text-slate-555 text-[9px] uppercase tracking-wider mb-2">Target Skill Gaps</p>
                <div className="flex flex-wrap gap-1">
                  {res.missingSkills.length > 0 ? (
                    res.missingSkills.slice(0, 3).map((s, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-500 font-bold text-[9px]">{s}</span>
                    ))
                  ) : (
                    <span className="text-emerald-505 text-[9px] font-semibold">No gaps found</span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-1 text-left">
              <p className="font-bold text-slate-550 text-[9px] uppercase tracking-wider">Suggested Enhancements</p>
              <ul className="list-disc pl-4 space-y-1 text-[10px] text-slate-400">
                {res.improvements.map((imp, i) => <li key={i}>{imp}</li>)}
              </ul>
            </div>

            <div className="space-y-1 text-left border-t border-white/5 pt-3">
              <p className="font-bold text-slate-550 text-[9px] uppercase tracking-wider">Top Job Matches</p>
              <div className="space-y-1.5">
                {res.jobMatches.slice(0, 2).map((match, i) => (
                  <div key={i} className="flex justify-between items-center bg-[#0d1322] px-2.5 py-1.5 rounded border border-white/5">
                    <span className="font-bold text-slate-200">{match.title}</span>
                    <span className="text-cyan-400 font-black">{match.matchPercentage}% match</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }

      case 'roadmap': {
        const steps = data as { step: string; description: string; duration: string; resources: string[] }[];
        return (
          <div className="p-4 rounded-xl bg-slate-900 border border-white/5 space-y-4 text-xs max-h-64 overflow-y-auto shadow-2xl text-left">
            <h4 className="font-bold text-slate-450 uppercase tracking-widest text-[9px]">AI Sourced Learning Pathway</h4>
            <div className="relative pl-4 border-l border-amber-500/20 space-y-5 ml-1.5 pt-1">
              {steps.map((st, i) => (
                <div key={i} className="relative space-y-1">
                  <div className="absolute -left-[21px] top-0.5 w-2.5 h-2.5 rounded-full bg-slate-950 border border-amber-550 flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full bg-amber-500 animate-ping"></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <h5 className="font-bold text-white text-[11px]">{st.step}</h5>
                    <span className="text-[9px] text-amber-500 font-bold flex items-center gap-0.5 bg-amber-500/5 px-1.5 py-0.5 rounded border border-amber-500/10">
                      <Clock size={10} />
                      {st.duration}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">{st.description}</p>
                  <p className="text-[9px] text-cyan-400 font-bold bg-cyan-500/5 px-1.5 py-0.5 rounded border border-cyan-500/10 inline-block">Study: {st.resources.join(', ')}</p>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'interview_prep': {
        const questions = data as { question: string; answer: string }[];
        return <InterviewPrepPanel questions={questions} />;
      }

      case 'hiring_summary': {
        const detail = data.details;
        const res = data.result as HiringSummaryResult;
        return (
          <div className="p-4 rounded-xl bg-slate-900 border border-white/5 space-y-3.5 text-xs text-left shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl"></div>
            
            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="font-bold text-slate-550 uppercase tracking-widest text-[9px]">Sourcing Mandate Details</span>
              <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${
                res.priority === 'Urgent' ? 'bg-rose-500/10 border-rose-500/20 text-rose-500 animate-pulse' : res.priority === 'High' ? 'bg-amber-500/10 border-amber-500/20 text-amber-550' : 'bg-white/5 border-white/10 text-slate-400'
              }`}>{res.priority} Priority</span>
            </div>
            
            <div className="space-y-2 text-[11px]">
              <div>
                <span className="text-slate-500 font-semibold block text-[9px] uppercase tracking-wider">Company Partner</span>
                <span className="font-bold text-white">{detail.companyName} ({detail.industry} industry)</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-slate-555 font-semibold block text-[9px] uppercase tracking-wider">Positions</span>
                  <span className="font-bold text-white">{detail.headcount} x {detail.jobRole}</span>
                </div>
                <div>
                  <span className="text-slate-555 font-semibold block text-[9px] uppercase tracking-wider">Model</span>
                  <span className="font-bold text-white">{detail.employmentType}</span>
                </div>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block text-[9px] uppercase tracking-wider">Recommended Service Line</span>
                <span className="font-black text-cyan-400">{res.recommendedService}</span>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block text-[9px] uppercase tracking-wider">Brief</span>
                <p className="text-slate-400 italic bg-[#0d1322] p-2.5 rounded border border-white/5 mt-1 leading-relaxed">
                  "{res.summary}"
                </p>
              </div>
            </div>
          </div>
        );
      }

      case 'handoff_summary': {
        const sum = data as any;
        return (
          <div className="p-4 rounded-xl bg-slate-950 text-white border border-white/10 space-y-4 text-xs text-left shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-xl"></div>
            
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="font-bold text-amber-500 tracking-widest uppercase text-[9px]">Pre-Escalation Summary</span>
              <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${
                sum.priority === 'Urgent' ? 'bg-red-500/20 border-red-500/30 text-red-500 animate-pulse' : sum.priority === 'High' ? 'bg-amber-500/20 border-amber-500/20 text-amber-500' : 'bg-white/5 border-white/10 text-slate-455'
              }`}>{sum.priority}</span>
            </div>

            <div className="space-y-3.5 text-[11px]">
              <div>
                <span className="text-slate-550 font-bold block text-[9px] uppercase tracking-widest">Enquiry Profile</span>
                <span className="font-bold text-white">{sum.visitorType} · {sum.purpose}</span>
              </div>
              
              <div>
                <span className="text-slate-555 font-bold block text-[9px] uppercase tracking-widest">Target Department Routing</span>
                <span className="font-black text-cyan-400">{sum.recommendedDepartment}</span>
              </div>

              <div>
                <span className="text-slate-555 font-bold block text-[9px] uppercase tracking-widest">AI Sourced Description</span>
                <p className="text-slate-355 bg-[#070b13] p-2.5 rounded border border-white/5 mt-1 leading-relaxed italic">
                  "{sum.conversationSummary}"
                </p>
              </div>

              <div className="flex justify-between items-center text-[10px] text-slate-550 pt-3 border-t border-white/5">
                <span>Est. Human Response Time:</span>
                <span className="font-bold text-white flex items-center gap-1">
                  <Clock size={12} className="text-amber-550 animate-pulse" />
                  {sum.estimatedResponseTime}
                </span>
              </div>
            </div>
          </div>
        );
      }

      default:
        return null;
    }
  };

  const renderLayout = () => {
    return (
      <div className={`flex flex-col bg-[#0b101c] border border-white/5 rounded-2xl overflow-hidden ${
        embedded ? 'shadow-sm h-full min-h-[580px] w-full' : 'w-[360px] sm:w-[410px] h-[550px] max-h-[calc(100vh-120px)] shadow-2xl fixed bottom-24 right-6 z-[9998] animate-slide-up'
      }`}>
        
        {/* Assistant Header */}
        <div className="px-4 py-4 bg-slate-950 text-white flex items-center justify-between border-b border-white/5 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-center text-amber-500 shadow-lg">
              <Sparkles size={16} />
            </div>
            <div className="text-left">
              <h3 className="font-black text-sm leading-none flex items-center gap-1.5">
                Forge AI Consultant
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              </h3>
              <span className="text-[10px] text-slate-550 font-semibold uppercase tracking-wider">Staffing desk</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button 
              onClick={resetAssistant}
              title="Reset conversation"
              className="p-1.5 hover:bg-white/5 rounded-lg text-slate-500 hover:text-white transition-colors"
            >
              <Trash2 size={14} />
            </button>
            {!embedded && (
              <button 
                onClick={toggleOpen}
                className="p-1.5 hover:bg-white/5 rounded-lg text-slate-500 hover:text-white transition-colors"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {/* Conversation history area */}
        <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-950/25">
          {messages.map((msg, index) => (
            <div 
              key={index}
              className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender !== 'user' && (
                <div className={`w-7.5 h-7.5 rounded-lg flex items-center justify-center border text-[9px] font-black shrink-0 ${
                  msg.sender === 'system' 
                    ? 'bg-rose-955/30 border-rose-500/20 text-rose-450' 
                    : 'bg-slate-900 border-slate-750 text-cyan-400 shadow-sm'
                }`}>
                  {msg.sender === 'system' ? 'HR' : 'AI'}
                </div>
              )}
              
              <div className="space-y-2 max-w-[80%] text-left">
                {/* Refined slate bubble for user messages instead of bold orange */}
                <div className={`px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                  msg.sender === 'user' 
                    ? 'bg-slate-800 border border-slate-700 text-slate-100 rounded-tr-none'
                    : msg.sender === 'system'
                    ? 'bg-rose-955/15 border border-rose-500/15 text-rose-400 rounded-tl-none font-semibold'
                    : 'bg-[#151c2e] border border-white/5 text-slate-200 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>

                {msg.card && renderCard(msg.card.type, msg.card.data)}

                {msg.options && msg.options.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          if (msg.card) {
                            handleCardAction(opt);
                          } else {
                            handleSelectOption(opt);
                          }
                        }}
                        className="px-3 py-1.5 rounded-xl border border-white/5 bg-slate-900 hover:bg-[#1c2438] text-slate-350 hover:text-white text-[11px] font-bold transition-all shadow hover:border-amber-500/20"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-start gap-2.5 justify-start">
              <div className="w-7.5 h-7.5 rounded-lg bg-slate-900 border border-slate-750 text-[9px] font-black text-cyan-400 flex items-center justify-center shrink-0">
                AI
              </div>
              <div className="bg-[#151c2e] border border-white/5 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500 typing-dot"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500 typing-dot"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500 typing-dot"></span>
              </div>
            </div>
          )}

          {/* Handoff screen */}
          {isEscalated && (
            <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 space-y-4 text-xs text-left shadow-xl">
              <h4 className="font-extrabold text-slate-350 text-[10px] uppercase tracking-wider">Handoff Channels</h4>
              
              <div className="grid grid-cols-3 gap-2">
                <a 
                  href="tel:+914048549333" 
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-white/5 bg-slate-900 hover:bg-slate-850 text-white font-bold transition-all text-[11px]"
                >
                  <Phone size={13} className="text-emerald-500" />
                  Call
                </a>
                
                <a 
                  href="https://wa.me/6305299986" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-white/5 bg-slate-900 hover:bg-slate-850 text-white font-bold transition-all text-[11px]"
                >
                  <MessageCircle size={13} className="text-emerald-500 fill-emerald-500" />
                  WhatsApp
                </a>

                <a 
                  href="mailto:vijay_thallada@forgeconsulting.co.in" 
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-white/5 bg-slate-900 hover:bg-slate-850 text-white font-bold transition-all text-[11px]"
                >
                  <Mail size={13} className="text-cyan-400" />
                  Email
                </a>
              </div>

              {!showCallbackForm && !cbSubmitted && (
                <button 
                  onClick={() => setShowCallbackForm(true)}
                  className="w-full bg-slate-950 border border-white/10 hover:border-white/20 text-white font-bold py-2.5 rounded-xl text-center transition-all shadow-md text-xs select-none"
                >
                  Request Callback
                </button>
              )}

              {showCallbackForm && !cbSubmitted && (
                <form onSubmit={handleCallbackSubmit} className="p-4 bg-slate-900 border border-white/5 rounded-xl space-y-3 animate-slide-up text-left">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="font-bold text-slate-400 text-[9px] uppercase tracking-wider">Callback Request form</span>
                    <button type="button" onClick={() => setShowCallbackForm(false)} className="text-slate-500 hover:text-white">
                      <X size={12} />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-0.5">
                      <label className="text-[8px] text-slate-500 font-bold uppercase tracking-wider block">Full Name</label>
                      <input 
                        type="text" 
                        required 
                        value={cbName} 
                        onChange={e => setCbName(e.target.value)} 
                        className="w-full px-2.5 py-1.5 border border-white/5 rounded-lg bg-slate-950 text-[10px] text-slate-200 outline-none focus:ring-1 focus:ring-amber-500/50"
                      />
                    </div>
                    <div className="space-y-0.5">
                      <label className="text-[8px] text-slate-500 font-bold uppercase tracking-wider block">Phone Number</label>
                      <input 
                        type="tel" 
                        required 
                        value={cbPhone} 
                        onChange={e => setCbPhone(e.target.value)} 
                        className="w-full px-2.5 py-1.5 border border-white/5 rounded-lg bg-slate-950 text-[10px] text-slate-200 outline-none focus:ring-1 focus:ring-amber-500/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-0.5">
                      <label className="text-[8px] text-slate-500 font-bold uppercase tracking-wider block">Preferred Time</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 3 PM Today" 
                        value={cbTime} 
                        onChange={e => setCbTime(e.target.value)} 
                        className="w-full px-2.5 py-1.5 border border-white/5 rounded-lg bg-slate-950 text-[10px] text-slate-200 outline-none focus:ring-1 focus:ring-amber-500/50"
                      />
                    </div>
                    <div className="space-y-0.5">
                      <label className="text-[8px] text-slate-500 font-bold uppercase tracking-wider block">Reason</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Salary terms" 
                        value={cbReason} 
                        onChange={e => setCbReason(e.target.value)} 
                        className="w-full px-2.5 py-1.5 border border-white/5 rounded-lg bg-slate-950 text-[10px] text-slate-200 outline-none focus:ring-1 focus:ring-amber-500/50"
                      />
                    </div>
                  </div>

                  {/* Refined amber button */}
                  <button 
                    type="submit" 
                    className="w-full bg-slate-900 border border-amber-500/25 text-amber-400 font-bold py-2 rounded-lg text-xs shadow-md select-none hover:border-amber-500/55 transition-colors"
                  >
                    Submit Callback Request
                  </button>
                </form>
              )}

              {cbSubmitted && (
                <div className="p-3.5 bg-emerald-500/5 border border-emerald-500/20 rounded-xl flex items-center gap-2.5 text-[11px] text-slate-350">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                  <div className="text-left">
                    <p className="font-bold text-white">Callback Scheduled</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">We will call you back at {cbTime || "your preferred time"}.</p>
                  </div>
                </div>
              )}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input box */}
        {!isEscalated && (
          <form 
            onSubmit={handleSendMessage}
            className="p-3 bg-slate-950 border-t border-white/5 flex gap-2 items-center shrink-0"
          >
            <input 
              type="text"
              placeholder="Type your message here..."
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              className="flex-1 bg-slate-900 border border-white/5 rounded-xl px-4 py-2.5 text-xs text-slate-100 outline-none focus:ring-2 focus:ring-amber-500/20 transition-all font-medium"
            />
            <button 
              type="submit"
              className="w-9 h-9 rounded-xl bg-slate-900 border border-white/5 hover:border-white/10 text-white flex items-center justify-center shrink-0 transition-all shadow-sm animate-pulse"
            >
              <Send size={13} className="text-slate-400" />
            </button>
          </form>
        )}
      </div>
    );
  };

  if (embedded) {
    return renderLayout();
  }

  return (
    <>
      <button 
        onClick={toggleOpen}
        style={{ zIndex: 9999 }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-slate-950 text-white flex items-center justify-center shadow-2xl border border-white/10 hover:border-amber-500/40 hover:scale-105 active:scale-95 transition-all duration-200"
      >
        {isOpen ? <X size={20} /> : <MessageSquare size={20} className="animate-pulse text-amber-500" />}
      </button>

      {isOpen && renderLayout()}
    </>
  );
}

// Q&A card accordion
interface InterviewPrepPanelProps {
  questions: { question: string; answer: string }[];
}

function InterviewPrepPanel({ questions }: InterviewPrepPanelProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAnswer = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="p-4 rounded-xl bg-slate-900 border border-white/5 space-y-3.5 text-xs text-left max-h-64 overflow-y-auto shadow-2xl">
      <h4 className="font-bold text-slate-450 uppercase tracking-widest text-[9px]">Technical Mock Q&A</h4>
      <div className="space-y-2">
        {questions.map((q, idx) => (
          <div key={idx} className="border border-white/5 rounded-lg bg-slate-950 overflow-hidden">
            <button 
              type="button" 
              onClick={() => toggleAnswer(idx)}
              className="w-full p-2.5 text-left font-bold text-slate-200 hover:bg-white/5 flex items-center justify-between text-[10px] gap-2"
            >
              <span>{q.question}</span>
              <ChevronRight size={14} className={`transform transition-transform shrink-0 ${openIndex === idx ? 'rotate-90 text-amber-500' : 'text-slate-500'}`} />
            </button>
            {openIndex === idx && (
              <div className="p-2.5 border-t border-white/5 bg-[#090d18] text-[10px] text-slate-400 leading-relaxed border-l-2 border-l-amber-500">
                {q.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
