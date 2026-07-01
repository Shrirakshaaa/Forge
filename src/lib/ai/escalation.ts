// Forge Consulting AI Escalation Logic
// Evaluates conversation context, user messages, and state to decide when to trigger a human recruiter handoff.

export interface ConversationSession {
  visitorType: 'Job Seeker' | 'Employer' | 'Existing Client' | 'General Inquiry';
  collectedDetails: Record<string, any>;
  messages: { sender: 'user' | 'ai' | 'system'; text: string; timestamp: Date }[];
  unresolvedAttempts: number;
}

export interface EscalationVerdict {
  shouldEscalate: boolean;
  reason: string;
  priority: 'Standard' | 'High' | 'Urgent';
  targetDepartment: 'Recruitment' | 'Staffing' | 'HR Consulting' | 'Training' | 'General Operations';
}

// Explicit keywords indicating user wants human
const HUMAN_KEYWORDS = [
  'human', 'agent', 'person', 'representative', 'recruiter', 'vijay', 
  'talk', 'speak', 'call', 'support', 'contact', 'connect',
  'escalate', 'operator', 'employee', 'staff', 'company', 'office', 'team',
  'tak', 'tlk', 'ppl', 'help', 'hlp'
];

// Keywords indicating frustration / dissatisfaction
const FRUSTRATION_KEYWORDS = [
  'useless', 'unhelpful', 'terrible', 'bad chatbot', 'waste of time', 
  'stupid', 'horrible', 'wrong answer', 'annoyed', 'frustrated', 'not helpful',
  'don\'t understand', 'cannot help', 'nonsense', 'crap', 'garbage', 'broken'
];

// Complex/sensitive topics that require human expertise immediately
const SENSITIVE_TOPICS = [
  'billing', 'dispute', 'contract', 'agreement', 'legal', 'compliance', 
  'salary negotiation', 'confidential hiring', 'complaint', 'refund', 'charge',
  'partnership', 'commission', 'rates', 'pricing'
];

/**
 * Evaluates the current session state and latest user message to check if escalation triggers are met.
 */
export function evaluateEscalation(
  session: ConversationSession,
  latestMessage: string
): EscalationVerdict {
  const msg = latestMessage.toLowerCase();
  
  // Rule 1: Explicit human request
  const hasHumanRequest = HUMAN_KEYWORDS.some(kw => msg.includes(kw));
  if (hasHumanRequest) {
    return {
      shouldEscalate: true,
      reason: "User explicitly requested human assistance.",
      priority: "Standard",
      targetDepartment: determineTargetDepartment(session)
    };
  }

  // Rule 2: Frustration / dissatisfaction detected
  const hasFrustration = FRUSTRATION_KEYWORDS.some(kw => msg.includes(kw));
  if (hasFrustration) {
    return {
      shouldEscalate: true,
      reason: "Detected user frustration / negative feedback.",
      priority: "High",
      targetDepartment: determineTargetDepartment(session)
    };
  }

  // Rule 3: Complex or sensitive topics
  const hasSensitiveTopic = SENSITIVE_TOPICS.some(kw => msg.includes(kw));
  if (hasSensitiveTopic) {
    return {
      shouldEscalate: true,
      reason: `Sensitive / complex topic detected: "${latestMessage.substring(0, 30)}..."`,
      priority: msg.includes('billing') || msg.includes('dispute') ? 'High' : 'Standard',
      targetDepartment: msg.includes('billing') ? 'General Operations' : 'HR Consulting'
    };
  }

  // Rule 4: Too many unsuccessful loops (AI fails to resolve after 3 attempts)
  if (session.unresolvedAttempts >= 2) {
    return {
      shouldEscalate: true,
      reason: "AI Assistant was unable to resolve the query after repeated attempts.",
      priority: "Standard",
      targetDepartment: determineTargetDepartment(session)
    };
  }

  // Rule 5: High-value or urgent enterprise/bulk hiring mandates
  if (session.visitorType === 'Employer') {
    const headcount = parseInt(session.collectedDetails.headcount) || 1;
    const isUrgent = session.collectedDetails.urgency === 'Immediate (< 2 weeks)' || session.collectedDetails.urgency === 'Very Urgent';
    
    if (headcount >= 10 || isUrgent) {
      return {
        shouldEscalate: true,
        reason: `High priority mandate: ${headcount} headcount / Urgent timeline.`,
        priority: isUrgent ? 'Urgent' : 'High',
        targetDepartment: 'Staffing'
      };
    }
  }

  // Fallback: No escalation needed yet
  return {
    shouldEscalate: false,
    reason: "",
    priority: "Standard",
    targetDepartment: "Recruitment"
  };
}

/**
 * Determines the target department based on the visitor type and details
 */
function determineTargetDepartment(session: ConversationSession): 'Recruitment' | 'Staffing' | 'HR Consulting' | 'Training' | 'General Operations' {
  switch (session.visitorType) {
    case 'Job Seeker':
      return 'Recruitment';
    case 'Employer':
      if (session.collectedDetails.employmentType?.toLowerCase().includes('contract')) {
        return 'Staffing';
      }
      return 'Recruitment';
    case 'Existing Client':
      if (session.collectedDetails.reason?.toLowerCase().includes('training')) {
        return 'Training';
      }
      return 'HR Consulting';
    default:
      return 'General Operations';
  }
}
