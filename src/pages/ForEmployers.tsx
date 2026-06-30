import React from 'react';
import { Briefcase, ArrowRight, UserCheck, FastForward, BadgePercent, Sparkles } from 'lucide-react';

interface ForEmployersProps {
  onOpenAssistant: (type?: string) => void;
}

export default function ForEmployers({ onOpenAssistant }: ForEmployersProps) {
  return (
    <div className="space-y-12 pb-16 text-left text-slate-100">
      
      {/* Banner */}
      <section className="relative overflow-hidden rounded-3xl p-8 md:p-12 border border-white/5 bg-slate-950/20 backdrop-blur-md">
        <div className="absolute right-0 top-0 w-80 h-80 bg-amber-500/5 rounded-full blur-[100px] animate-pulse-soft"></div>
        <div className="relative max-w-2xl space-y-5">
          <span className="text-amber-500 font-bold uppercase tracking-wider text-xs px-3.5 py-1 bg-amber-500/10 rounded-full border border-amber-500/20 shadow-inner">Corporate Client Desks</span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">Hire High-Quality Candidates, Faster</h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            We act as a direct extension of your talent acquisition team, screening candidates thoroughly for technical alignment and cultural fit.
          </p>
          <button 
            onClick={() => onOpenAssistant('employer')}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-850 text-amber-400 border border-amber-500/20 hover:border-amber-500/40 font-bold px-6 py-3 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5 text-xs shadow-amber-500/5"
          >
            Launch Employer AI Intake
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Main Advantage Cards */}
      <section className="space-y-6">
        <h2 className="text-2xl font-black text-white text-center">The Forge Sourcing Advantage</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm space-y-4 glow-border-orange transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/20">
              <UserCheck size={20} />
            </div>
            <h3 className="text-md font-bold text-white">Rigorous Pre-Screening</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              We conduct initial vetting, verifying background information, academic records, and previous employment histories before candidate dossiers are routed to your team.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm space-y-4 glow-border-cyan transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20">
              <FastForward size={20} />
            </div>
            <h3 className="text-md font-bold text-white">Rapid Response Time</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Leveraging our active regional candidate pipelines and offices in Hyderabad, Bangalore, Pune, and Mumbai, we deliver verified matches within 48 to 72 hours.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm space-y-4 glow-border-orange transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-550 flex items-center justify-center border border-amber-500/20">
              <BadgePercent size={20} />
            </div>
            <h3 className="text-md font-bold text-white">Cost-Effective Integrity</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Tailored specifically to optimize operations for small and medium-sized enterprises. Honest pricing models without hidden operational charges.
            </p>
          </div>
        </div>
      </section>

      {/* Sourcing Sprints Workflow */}
      <section className="bg-slate-950/40 border border-white/5 rounded-2xl p-8 space-y-8">
        <h3 className="text-xl font-bold text-white">Our Sourcing & Matching Flow</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="space-y-2 text-left">
            <div className="text-2xl font-black text-amber-550 font-mono-nums">01</div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Mandate Qualification</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              We align with your technical team to lock down specific skill filters, organizational culture, and expected salary brackets.
            </p>
          </div>
          <div className="space-y-2 text-left">
            <div className="text-2xl font-black text-cyan-400 font-mono-nums">02</div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Targeted Sourcing</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              We pull from our local office databases across Hyderabad, Bangalore, Pune, and Mumbai, coupled with online sourcing.
            </p>
          </div>
          <div className="space-y-2 text-left">
            <div className="text-2xl font-black text-amber-550 font-mono-nums">03</div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Pre-Screen Verification</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Each profile is verified by a dedicated recruitment lead, conducting reference checks and initial technical reviews.
            </p>
          </div>
          <div className="space-y-2 text-left">
            <div className="text-2xl font-black text-cyan-400 font-mono-nums">04</div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Dossier Presentation</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              You receive a structured candidate briefing containing resumes, verified credentials, and suitability comments.
            </p>
          </div>
        </div>
      </section>

      {/* Engagement intake Call */}
      <section className="p-8 rounded-2xl bg-slate-905/35 border border-white/5 shadow-sm text-center max-w-xl mx-auto space-y-5">
        <h3 className="text-lg font-bold text-white">Ready to File a Requirement?</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          Provide your hiring volume, budget brackets, and target skill filters. Our conversational AI assistant will qualify your mandate instantly and connect you to the staffing desk.
        </p>
        <button 
          onClick={() => onOpenAssistant('employer')}
          className="bg-slate-900 hover:bg-slate-850 text-amber-400 border border-amber-500/20 hover:border-amber-500/40 font-bold px-6 py-3 rounded-xl transition-all shadow-md inline-flex items-center gap-1.5 text-xs shadow-amber-500/10"
        >
          <Sparkles size={14} className="text-amber-550 animate-pulse" />
          Consult Employer Assistant
        </button>
      </section>
    </div>
  );
}
