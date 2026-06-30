import React, { useState } from 'react';
import { Users, Sparkles, Check, X, ShieldAlert, Calendar, Clock, ChevronRight, CheckCircle2 } from 'lucide-react';

interface Candidate {
  id: string;
  name: string;
  role: string;
  experience: string;
  skills: string[];
  missingSkill: string;
  score: number;
  matchPercentage: number;
  location: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Interview Scheduled';
}

export default function RecruiterDashboard() {
  const [candidates, setCandidates] = useState<Candidate[]>([
    { id: 'c-1', name: 'Nikhil Reddy', role: 'AI Engineer', experience: '4 Years', skills: ['Python', 'PyTorch', 'Transformers', 'LLMs', 'SQL'], missingSkill: 'Docker', score: 92, matchPercentage: 89, location: 'Hyderabad', status: 'Pending' },
    { id: 'c-2', name: 'Sneha Kulkarni', role: 'Senior Full Stack Developer', experience: '6 Years', skills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'], missingSkill: 'Docker', score: 87, matchPercentage: 83, location: 'Bangalore', status: 'Pending' },
    { id: 'c-3', name: 'Amit Patil', role: 'DevOps Engineer', experience: '3 Years', skills: ['Python', 'Docker', 'AWS', 'CI/CD'], missingSkill: 'Kubernetes', score: 81, matchPercentage: 78, location: 'Pune', status: 'Pending' },
    { id: 'c-4', name: 'Priya Sharma', role: 'React Frontend Developer', experience: '2 Years', skills: ['React', 'JavaScript', 'Git'], missingSkill: 'Tailwind CSS', score: 79, matchPercentage: 75, location: 'Mumbai', status: 'Pending' }
  ]);

  const [selectedCandidateId, setSelectedCandidateId] = useState<string>('c-1');
  const selectedCandidate = candidates.find(c => c.id === selectedCandidateId) || candidates[0];

  // Mock human handoff logs from assistant escalations
  const [handoffQueue, setHandoffQueue] = useState([
    {
      id: 'h-1',
      name: 'Ramesh Chenoy',
      type: 'Employer',
      purpose: 'Bulk Sourcing Mandate',
      priority: 'Urgent',
      reason: 'Urgent timeline & high volume (15 headcount)',
      summary: 'Urgent hiring for 15 React developers in Hyderabad within 2 weeks. Budget range is open for mid-tier.',
      time: '10 mins ago',
      dept: 'Staffing'
    },
    {
      id: 'h-2',
      name: 'Anita Sen',
      type: 'Existing Client',
      purpose: 'Billing Dispute',
      priority: 'High',
      reason: 'Billing detail correction requested by client',
      summary: 'Inquiry on corporate invoice 104. Client disputes tax deductions on professional training modules.',
      time: '45 mins ago',
      dept: 'HR Consulting'
    },
    {
      id: 'h-3',
      name: 'Vikram Joshi',
      type: 'Job Seeker',
      purpose: 'Manual Resume Review',
      priority: 'Standard',
      reason: 'User explicitly requested recruiter call',
      summary: 'Applied for DevOps Engineer role but has specialized military logistics tech background needing manual mapping.',
      time: '2 hours ago',
      dept: 'Recruitment'
    }
  ]);

  // Mock calendar schedule
  const [schedule, setSchedule] = useState([
    { id: 's-1', candidate: 'Nikhil Reddy', role: 'AI Engineer', time: '11:00 AM Today', type: 'Technical Review' },
    { id: 's-2', candidate: 'Sneha Kulkarni', role: 'Full Stack Dev', time: '03:30 PM Today', type: 'Culture Alignment' },
    { id: 's-3', candidate: 'Amit Patil', role: 'DevOps Engineer', time: '10:00 AM Tomorrow', type: 'Initial Sourcing' }
  ]);

  const handleStatusChange = (id: string, newStatus: 'Approved' | 'Rejected' | 'Interview Scheduled') => {
    setCandidates(prev => prev.map(c => c.id === id ? { ...c, status: newStatus } : c));
    
    if (newStatus === 'Interview Scheduled') {
      const cand = candidates.find(c => c.id === id);
      if (cand) {
        const newSched = { id: `s-${Date.now()}`, candidate: cand.name, role: cand.role, time: '02:00 PM Tomorrow', type: 'Technical Review' };
        setSchedule(prev => [...prev, newSched]);
      }
    }
  };

  const handleHandoffResolve = (id: string) => {
    setHandoffQueue(prev => prev.filter(h => h.id !== id));
  };

  return (
    <div className="space-y-8 pb-16 text-left text-slate-100 font-sans">
      
      {/* Stats Widgets */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm flex items-center justify-between glow-hover-orange transition-all duration-300">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Total Evaluated</span>
            <p className="text-2xl font-black text-white">1,482</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20 shrink-0">
            <Users size={20} />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm flex items-center justify-between glow-hover-cyan transition-all duration-300">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">AI Match Rate</span>
            <p className="text-2xl font-black text-white">88.4%</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20 shrink-0">
            <Sparkles size={20} />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm flex items-center justify-between glow-hover-orange transition-all duration-300">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">AI Handoffs</span>
            <p className="text-2xl font-black text-white">{handoffQueue.length}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center border border-rose-500/20 shrink-0">
            <ShieldAlert size={20} />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm flex items-center justify-between glow-hover-cyan transition-all duration-300">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Interviews Scheduled</span>
            <p className="text-2xl font-black text-white">8</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20 shrink-0">
            <Calendar size={20} />
          </div>
        </div>
      </section>

      {/* Main Recruiter workspace */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Candidates applications list */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950/40 border border-white/5 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <h2 className="text-lg font-bold text-white uppercase tracking-wider">Active Candidate Pipeline</h2>
              <span className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase">Select profile for Copilot</span>
            </div>

            <div className="space-y-3.5">
              {candidates.map((cand) => (
                <div 
                  key={cand.id} 
                  onClick={() => setSelectedCandidateId(cand.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-wrap md:flex-nowrap items-center justify-between gap-4 ${
                    selectedCandidateId === cand.id 
                      ? 'border-orange-500 bg-orange-500/5' 
                      : 'border-white/5 hover:bg-white/5'
                  }`}
                >
                  <div className="space-y-1 text-left">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm">{cand.name}</span>
                      <span className="text-xs text-slate-500">({cand.experience} exp)</span>
                    </div>
                    <p className="text-xs text-slate-400 font-semibold">{cand.role} · {cand.location}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {cand.skills.map((s, i) => (
                        <span key={i} className="text-[9px] bg-white/5 border border-white/5 text-slate-350 px-2 py-0.5 rounded">{s}</span>
                      ))}
                    </div>
                  </div>

                  {/* Triage controls */}
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right">
                      <span className="text-[9px] text-slate-500 block font-bold uppercase tracking-widest leading-none mb-1">Match Score</span>
                      <span className="text-sm font-black text-cyan-400">{cand.matchPercentage}%</span>
                    </div>

                    <div className="flex items-center gap-2.5 border-l border-white/5 pl-4">
                      {cand.status === 'Pending' ? (
                        <>
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleStatusChange(cand.id, 'Approved'); }}
                            title="Approve candidate"
                            className="p-2 hover:bg-emerald-500/10 text-slate-500 hover:text-emerald-500 rounded-lg border border-white/5 bg-slate-900 transition-colors"
                          >
                            <Check size={16} />
                          </button>
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleStatusChange(cand.id, 'Rejected'); }}
                            title="Reject candidate"
                            className="p-2 hover:bg-rose-500/10 text-slate-500 hover:text-rose-500 rounded-lg border border-white/5 bg-slate-900 transition-colors"
                          >
                            <X size={16} />
                          </button>
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleStatusChange(cand.id, 'Interview Scheduled'); }}
                            className="px-3 py-1.5 bg-orange-500 hover:bg-orange-655 text-white text-xs font-bold rounded-lg transition-all"
                          >
                            Schedule
                          </button>
                        </>
                      ) : (
                        <span className={`text-[10px] font-bold px-2 py-1 rounded border ${
                          cand.status === 'Approved' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' :
                          cand.status === 'Rejected' ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
                        }`}>
                          {cand.status}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Recruiter Copilot Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950/40 border border-cyan-500/30 shadow-2xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl"></div>
            
            <div className="flex items-center gap-2.5 border-b border-white/5 pb-3">
              <Sparkles size={18} className="text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
              <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">AI Recruiter Copilot</h3>
            </div>

            {/* Structured visual copilot information panel */}
            <div className="p-4 rounded-xl bg-slate-900 border border-white/5 space-y-4 text-xs text-left">
              <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase tracking-wider pb-2 border-b border-white/5">
                <span>Verification Insight</span>
                <span className="text-cyan-400">{selectedCandidate.name}</span>
              </div>
              
              <div className="space-y-2.5 leading-relaxed font-semibold">
                <div className="flex justify-between">
                  <span className="text-slate-400 text-[10px]">Resume Score:</span>
                  <span className="text-white">{selectedCandidate.score}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 text-[10px]">Recommended Role:</span>
                  <span className="text-white">{selectedCandidate.role}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 text-[10px]">Job Match:</span>
                  <span className="text-white">{selectedCandidate.matchPercentage}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 text-[10px]">Missing Skill:</span>
                  <span className="text-orange-500">{selectedCandidate.missingSkill}</span>
                </div>
                <div className="pt-3 border-t border-white/5 flex flex-col gap-1 text-left">
                  <span className="text-slate-550 text-[9px] uppercase tracking-wider">Recommendation:</span>
                  <span className="font-black text-cyan-400 animate-pulse text-[11px]">Schedule Technical Interview</span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-3.5 text-xs text-left">
              <p className="font-bold text-slate-500 uppercase tracking-widest text-[9px]">Copilot Action Desk</p>
              <div className="space-y-2">
                <button 
                  onClick={() => handleStatusChange(selectedCandidate.id, 'Approved')}
                  className="w-full py-2.5 rounded-lg border border-white/5 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors"
                >
                  Approve Qualification Dossier
                </button>
                <button 
                  onClick={() => handleStatusChange(selectedCandidate.id, 'Interview Scheduled')}
                  className="w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-655 text-white font-bold text-[11px] flex items-center justify-center gap-1.5 transition-all shadow-md shadow-orange-500/10 select-none"
                >
                  Book Technical Interview
                </button>
              </div>
            </div>

          </div>
        </div>

      </section>

      {/* Recruiter human handoff queue */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-8 space-y-4">
          <div className="p-6 rounded-2xl bg-slate-950/40 border border-white/5 shadow-sm space-y-4 text-left">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">Active Human Handoff Queue</h3>
              <span className="bg-rose-500/15 border border-rose-500/20 text-rose-500 text-xs font-bold px-2 py-0.5 rounded">{handoffQueue.length} Active Escalations</span>
            </div>

            {handoffQueue.length > 0 ? (
              <div className="space-y-4">
                {handoffQueue.map((item) => (
                  <div key={item.id} className="p-4 rounded-xl border border-white/5 bg-slate-900/50 grid grid-cols-1 md:grid-cols-12 gap-4 items-start relative">
                    <div className="md:col-span-9 space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-bold text-slate-200">{item.name}</span>
                        <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] text-slate-400 font-semibold">{item.type}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold border ${
                          item.priority === 'Urgent' ? 'bg-red-500/10 border-red-500/20 text-red-500 animate-pulse' : item.priority === 'High' ? 'bg-orange-500/10 border-orange-500/20 text-orange-500' : 'bg-white/5 border-white/10 text-slate-500'
                        }`}>{item.priority} Priority</span>
                        <span className="text-[10px] text-slate-500 font-semibold flex items-center gap-0.5 ml-auto md:ml-0">
                          <Clock size={10} />
                          {item.time}
                        </span>
                      </div>
                      
                      <div className="text-xs text-slate-400">
                        <p className="font-semibold text-slate-350">Escalation Verdict: <span className="text-slate-500 font-medium italic">"{item.reason}"</span></p>
                        <p className="mt-1 leading-relaxed">{item.summary}</p>
                      </div>
                      
                      <div className="flex items-center gap-2 text-[10px] text-slate-500">
                        <span>Target Department:</span>
                        <span className="font-bold text-cyan-400">{item.dept}</span>
                      </div>
                    </div>

                    <div className="md:col-span-3 flex md:flex-col gap-2 justify-end items-end h-full mt-2 md:mt-0">
                      <button 
                        onClick={() => handleHandoffResolve(item.id)}
                        className="w-full py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-lg text-[10px] text-center transition-colors shadow-sm select-none"
                      >
                        Claim Handoff
                      </button>
                      
                      <a 
                        href={`mailto:vijay_thallada@forgeconsulting.co.in?subject=Escalation Handoff - ${item.name}`}
                        className="w-full py-1.5 border border-white/5 bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white font-bold rounded-lg text-[10px] text-center transition-colors block select-none"
                      >
                        Email Client
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center border border-dashed border-white/10 rounded-xl text-slate-550 text-sm">
                No active human handoffs. All inquiries resolved by AI.
              </div>
            )}
          </div>
        </div>

        {/* Schedule panel */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-6 rounded-2xl bg-slate-950/40 border border-white/5 shadow-sm space-y-4 text-left font-sans">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">Active Calendar</h3>
              <Calendar size={18} className="text-cyan-400" />
            </div>

            <div className="space-y-3 text-xs">
              {schedule.map((item) => (
                <div key={item.id} className="p-3 border border-white/5 bg-slate-900/50 rounded-xl flex items-center justify-between">
                  <div className="space-y-0.5 text-left">
                    <p className="font-bold text-slate-200">{item.candidate}</p>
                    <p className="text-[10px] text-slate-450">{item.role} · {item.type}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[9px] font-bold text-orange-500 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded flex items-center gap-0.5">
                      <Clock size={10} />
                      {item.time.split(' ')[0] + ' ' + item.time.split(' ')[1]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}
