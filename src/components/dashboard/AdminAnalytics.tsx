import React, { useState } from 'react';
import { Eye, Clock, MessageSquare, ChevronRight, BarChart2, Sparkles } from 'lucide-react';

interface ConversationSession {
  id: string;
  name: string;
  type: 'Candidate' | 'Employer' | 'Client';
  activeTime: string;
  sentiment: 'Positive' | 'Neutral' | 'Frustrated';
  resolution: 'AI Active' | 'Escalated' | 'Resolved';
  messages: { sender: 'user' | 'ai' | 'system'; text: string; time: string }[];
}

export default function AdminAnalytics() {
  const [sessions] = useState<ConversationSession[]>([
    {
      id: 's-101',
      name: 'Ramesh Chenoy (Employer)',
      type: 'Employer',
      activeTime: '2 mins ago',
      sentiment: 'Frustrated',
      resolution: 'Escalated',
      messages: [
        { sender: 'ai', text: "Hello! What is your company name?", time: "23:25" },
        { sender: 'user', text: "Ramesh Chenoy (Fintech Corp)", time: "23:26" },
        { sender: 'ai', text: "Great. What job role do you need to fill?", time: "23:26" },
        { sender: 'user', text: "Need 15 React devs immediately in Hyderabad. Highly urgent.", time: "23:27" },
        { sender: 'system', text: "Your request requires a Recruitment Specialist. We've prepared a conversation summary...", time: "23:27" }
      ]
    },
    {
      id: 's-102',
      name: 'Karan Malhotra (Candidate)',
      type: 'Candidate',
      activeTime: '8 mins ago',
      sentiment: 'Positive',
      resolution: 'Resolved',
      messages: [
        { sender: 'ai', text: "What role or technology are you interested in?", time: "23:18" },
        { sender: 'user', text: "AI Engineer, Python/PyTorch", time: "23:19" },
        { sender: 'ai', text: "Qualifying details... Sourced match score: 92%.", time: "23:20" },
        { sender: 'user', text: "Get Career Roadmap", time: "23:20" },
        { sender: 'ai', text: "AI career roadmap timeline generated.", time: "23:21" },
        { sender: 'user', text: "Finished", time: "23:21" }
      ]
    },
    {
      id: 's-103',
      name: 'Sneha Kulkarni (Client)',
      type: 'Client',
      activeTime: '12 mins ago',
      sentiment: 'Neutral',
      resolution: 'AI Active',
      messages: [
        { sender: 'ai', text: "How can I help you today?", time: "23:10" },
        { sender: 'user', text: "I want to modify the senior developer JD", time: "23:11" },
        { sender: 'ai', text: "Updating key filters or tech skills requires matching our ATS filters...", time: "23:12" }
      ]
    }
  ]);

  const [selectedSessionId, setSelectedSessionId] = useState<string>('s-101');
  const selectedSession = sessions.find(s => s.id === selectedSessionId) || sessions[0];

  const funnelData = [
    { stage: 'Sourced Candidates', count: 1842, percentage: 100, color: 'bg-slate-900 border border-white/5' },
    { stage: 'Pre-Screen Verified', count: 1240, percentage: 67, color: 'bg-slate-850 border border-white/5' },
    { stage: 'Client Interviewed', count: 682, percentage: 37, color: 'bg-orange-500/80 border border-orange-500/20 shadow-[0_0_15px_rgba(249,115,22,0.1)]' },
    { stage: 'Offered Positions', count: 240, percentage: 13, color: 'bg-cyan-500/80 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]' },
    { stage: 'Placed & Retained', count: 218, percentage: 11, color: 'bg-emerald-500/80 border border-emerald-500/20' }
  ];

  const serviceDemand = [
    { name: 'Permanent Staffing', share: 45, color: 'bg-orange-500' },
    { name: 'Contract Staffing', share: 30, color: 'bg-cyan-400' },
    { name: 'Corporate Training', share: 15, color: 'bg-slate-700' },
    { name: 'HR Consulting', share: 10, color: 'bg-slate-800' }
  ];

  const skillDemand = [
    { skill: 'Python / ML Stack', count: 320, percentage: 90 },
    { skill: 'React / TypeScript', count: 285, percentage: 80 },
    { skill: 'Docker / Kubernetes', count: 210, percentage: 59 },
    { skill: 'AWS / DevOps CI-CD', count: 195, percentage: 55 },
    { skill: 'SQL / PostgreSQL', count: 180, percentage: 51 }
  ];

  return (
    <div className="space-y-8 pb-16 text-left text-slate-100 font-sans">
      
      {/* Stat Cards Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm text-left">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Conversations Today</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-black text-white">342</span>
            <span className="text-xs text-emerald-500 font-bold">+18.4%</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm text-left">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">AI Resolution Rate</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-black text-white">74.2%</span>
            <span className="text-xs text-emerald-500 font-bold">+2.1%</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm text-left">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Human Handoffs</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-black text-white">25.8%</span>
            <span className="text-xs text-orange-500 font-bold">Monitor Active</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm text-left">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Avg Resolution Time</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-black text-white">62s</span>
            <span className="text-xs text-emerald-500 font-bold">Fast Sourcing</span>
          </div>
        </div>
      </section>

      {/* Main Graphs Area */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Funnel Graph */}
        <div className="lg:col-span-8 p-6 rounded-2xl bg-slate-950/40 border border-white/5 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-white/5 pb-3">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <BarChart2 size={18} className="text-orange-500" />
              Recruitment Conversion Funnel
            </h3>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Pan-India Placements</span>
          </div>

          <div className="space-y-4">
            {funnelData.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-300">
                  <span>{item.stage}</span>
                  <span className="text-slate-500">{item.count} candidates ({item.percentage}%)</span>
                </div>
                <div className="w-full h-7 bg-slate-900/50 rounded-lg overflow-hidden border border-white/5 flex items-center pr-4">
                  <div 
                    className={`h-full ${item.color} flex items-center justify-end px-3 transition-all duration-500`}
                    style={{ width: `${item.percentage}%` }}
                  >
                    {item.percentage > 15 && (
                      <span className="text-[10px] font-black text-white">{item.percentage}%</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Services & Skills Demand Cards */}
        <div className="lg:col-span-4 space-y-6">
          {/* Services Demand */}
          <div className="p-6 rounded-2xl bg-slate-950/40 border border-white/5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-white/5 pb-2.5 uppercase tracking-wider">
              Services Demand Distribution
            </h3>
            <div className="space-y-3">
              {serviceDemand.map((item, idx) => (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-400 font-semibold">
                    <span>{item.name}</span>
                    <span className="font-bold">{item.share}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                    <div className={`h-full ${item.color}`} style={{ width: `${item.share}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sourcing Tech Gaps */}
          <div className="p-6 rounded-2xl bg-slate-950/40 border border-white/5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-white/5 pb-2.5 uppercase tracking-wider">
              In-Demand Sourcing Skills
            </h3>
            <div className="space-y-3">
              {skillDemand.map((item, idx) => (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-400 font-semibold">
                    <span>{item.skill}</span>
                    <span className="font-bold text-cyan-400">{item.count} mandates</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                    <div className="h-full bg-cyan-450" style={{ width: `${item.percentage}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live active conversation monitor */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-8 p-6 rounded-2xl bg-slate-950/40 border border-white/5 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-white/5 pb-3">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <MessageSquare size={18} className="text-cyan-400 animate-pulse" />
              Active AI Conversations Monitor
            </h3>
            <span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold px-2.5 py-0.5 rounded border border-emerald-500/20">Live Sessions</span>
          </div>

          <div className="space-y-3">
            {sessions.map((item) => (
              <div 
                key={item.id} 
                onClick={() => setSelectedSessionId(item.id)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-4 ${
                  selectedSessionId === item.id 
                    ? 'border-cyan-500 bg-cyan-500/5' 
                    : 'border-white/5 hover:bg-white/5'
                }`}
              >
                <div className="text-left space-y-1 text-xs">
                  <p className="font-bold text-slate-200">{item.name}</p>
                  <p className="text-[10px] text-slate-500">Active: {item.activeTime} · Resolution: <span className="font-bold">{item.resolution}</span></p>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${
                    item.sentiment === 'Frustrated' ? 'bg-rose-500/10 border-rose-500/20 text-rose-500 animate-pulse' :
                    item.sentiment === 'Positive' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-white/5 border-white/10 text-slate-400'
                  }`}>
                    {item.sentiment}
                  </span>
                  <ChevronRight size={14} className="text-slate-500" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live transcript viewer */}
        <div className="lg:col-span-4 p-6 rounded-2xl bg-slate-950/40 border border-white/5 shadow-sm flex flex-col justify-between h-[360px]">
          <div className="space-y-4 overflow-y-auto flex-1 pr-2">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Live Chat Transcript</span>
              <span className="text-[10px] font-bold text-cyan-400">{selectedSession.id}</span>
            </div>

            <div className="space-y-3.5 text-xs text-left">
              {selectedSession.messages.map((m, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[9px] font-black uppercase tracking-wider ${
                      m.sender === 'user' ? 'text-orange-500' : m.sender === 'system' ? 'text-rose-500 font-bold' : 'text-cyan-400'
                    }`}>{m.sender === 'system' ? 'HR ROUTING' : m.sender}</span>
                    <span className="text-[8px] text-slate-500 font-medium">{m.time}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/50 p-2.5 rounded border border-white/5">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-semibold">
            <span className="text-slate-500">Auto-Escalation State</span>
            {selectedSession.resolution === 'Escalated' ? (
              <span className="text-[9px] font-bold text-rose-500 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded">Rerouted Human</span>
            ) : selectedSession.resolution === 'Resolved' ? (
              <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">AI Complete</span>
            ) : (
              <span className="text-[9px] font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded animate-pulse">Monitoring...</span>
            )}
          </div>
        </div>

      </section>
    </div>
  );
}
