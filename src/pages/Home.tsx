import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Users, Briefcase, Award, Globe } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
  onOpenAssistant: (type?: string) => void;
}

export default function Home({ onNavigate, onOpenAssistant }: HomeProps) {
  const [activeTab, setActiveTab] = useState<'job' | 'hire'>('job');
  const [matchPercent, setMatchPercent] = useState(70);

  useEffect(() => {
    // Subtle animation for the match indicator in the mock widget
    const interval = setInterval(() => {
      setMatchPercent(prev => {
        if (prev >= 94) return 72;
        return prev + 2;
      });
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-24 pb-20 text-slate-200">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl p-8 md:p-16 border border-white/5 bg-slate-950/20 backdrop-blur-md">
        
        {/* Glow ambient background orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] -mr-32 -mt-32 animate-pulse-soft"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] -ml-32 -mb-32 animate-pulse-soft" style={{ animationDelay: '2s' }}></div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Copy (Left 7 Columns) */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-bold uppercase tracking-wider shadow-inner select-none">
              <Sparkles size={12} className="text-amber-500" />
              Sourcing Excellence Since 2016
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white font-sans">
              One Stop Shop for All
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-yellow-450 to-amber-600">
                Hiring & Sourcing Services
              </span>
            </h1>

            <p className="text-base text-slate-400 leading-relaxed max-w-xl font-medium">
              Forge Consulting bridges B2B corporate mandates with verified talent pools across India. Operating from Hyderabad HQ with field branches in Bangalore, Pune, and Mumbai.
            </p>

            <div className="flex flex-wrap gap-4 select-none">
              <button 
                onClick={() => onOpenAssistant()}
                className="group flex items-center gap-2 bg-slate-900 hover:bg-slate-850 text-amber-400 border border-amber-500/20 hover:border-amber-500/40 font-bold px-7 py-3.5 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5 text-sm duration-300"
              >
                Talk to AI Assistant
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
              
              <button 
                onClick={() => onNavigate('contact')}
                className="bg-slate-900 hover:bg-slate-850 text-white border border-white/5 font-bold px-7 py-3.5 rounded-xl text-sm transition-all hover:border-white/10"
              >
                Enquire Directly
              </button>
            </div>
          </div>

          {/* Premium UI Mockup panel (Right 5 Columns) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm aspect-square bg-[#0c1220]/65 border border-white/5 rounded-2xl p-6 flex flex-col justify-between shadow-2xl overflow-hidden select-none">
              
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl"></div>
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                  <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase font-mono">FORGE SOURCING AGENT</span>
                </div>
                <div className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700"></span>
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700"></span>
                </div>
              </div>

              {/* Central mock matching graphic */}
              <div className="my-auto py-6 space-y-5 text-left">
                
                {/* Simulated search item */}
                <div className="p-3 bg-slate-900/60 border border-white/5 rounded-xl flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-550 flex items-center justify-center border border-amber-500/20">
                    <Users size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white leading-none">Nikhil Reddy</h4>
                    <p className="text-[10px] text-slate-500 mt-1">AI Stack: Python · PyTorch · LLMs</p>
                  </div>
                </div>

                {/* Live Match Progress Gauge */}
                <div className="bg-[#0b101c] p-4 rounded-xl border border-cyan-500/20 relative">
                  <div className="absolute top-2 right-3 text-[9px] font-mono text-cyan-400 font-bold uppercase">MATCH ENGINE</div>
                  
                  <div className="flex justify-between items-center text-xs mb-2">
                    <span className="text-slate-450 font-bold">Matching Suitability</span>
                    <span className="font-mono-nums font-black text-cyan-455">{matchPercent}%</span>
                  </div>
                  
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/[0.02]">
                    <div 
                      className="h-full bg-gradient-to-r from-amber-500 to-cyan-400 transition-all duration-300"
                      style={{ width: `${matchPercent}%` }}
                    ></div>
                  </div>
                </div>

                {/* Sourcing locations coordinates */}
                <div className="flex justify-between items-center text-[10px] text-slate-550 font-mono">
                  <span>LOC: HYDERABAD (HQ)</span>
                  <span>SLA RESPONSE: OK</span>
                </div>

              </div>

              {/* Stats Footer */}
              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4 text-center">
                <div>
                  <span className="text-[9px] text-slate-550 block uppercase tracking-wider font-semibold mb-0.5">Est. Year</span>
                  <span className="text-sm font-extrabold text-white">2016</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-550 block uppercase tracking-wider font-semibold mb-0.5">Coverage</span>
                  <span className="text-sm font-extrabold text-cyan-400">Pan-India</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Asymmetrical Mosaic Layout Section: Why Forge & Benefits */}
      <section className="space-y-8">
        <div className="text-left max-w-xl space-y-2">
          <span className="text-amber-500 text-xs font-bold uppercase tracking-wider">The Sourcing Advantage</span>
          <h2 className="text-3xl font-black text-white">Why B2B Companies Partner with Forge</h2>
        </div>

        {/* Asymmetric Mosaic Grid Layout - Human Designed feel */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Box 1 (Wider 7 Columns) - Focuses on screen vetting */}
          <div className="md:col-span-7 p-6 rounded-2xl bg-slate-900/35 border border-white/5 hover:border-amber-500/15 transition-all duration-300 flex flex-col justify-between text-left space-y-4 shadow-sm">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/20 shrink-0">
                <ShieldCheck size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">Rigorous Pre-Employment Screening</h3>
              <p className="text-xs text-slate-450 leading-relaxed">
                We perform thorough candidate qualifications and background evaluations before dossiers are presented. Forge covers verification of academic histories, credentials validation, reference calls, and previous employer alignments.
              </p>
            </div>
            <div className="text-[10px] text-slate-550 border-t border-white/5 pt-3 uppercase tracking-wider font-mono">
              [SLA status: Pre-Screening guaranteed on all placements]
            </div>
          </div>

          {/* Box 2 (Smaller 5 Columns) - Direct extension */}
          <div className="md:col-span-5 p-6 rounded-2xl bg-slate-900/35 border border-white/5 hover:border-cyan-500/15 transition-all duration-300 flex flex-col justify-between text-left space-y-4 shadow-sm">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20 shrink-0">
                <Users size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">Natural Extension of Team</h3>
              <p className="text-xs text-slate-455 leading-relaxed">
                Forge works directly within your ATS and communication workflows. We function as internal TA partners rather than external resume senders.
              </p>
            </div>
            <div className="text-[10px] text-slate-550 border-t border-white/5 pt-3 uppercase tracking-wider font-mono">
              [Operational Sync: Live Slack/Teams updates]
            </div>
          </div>

          {/* Box 3 (Smaller 5 Columns) - Pan-India */}
          <div className="md:col-span-5 p-6 rounded-2xl bg-slate-900/35 border border-white/5 hover:border-cyan-500/15 transition-all duration-300 flex flex-col justify-between text-left space-y-4 shadow-sm">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20 shrink-0">
                <Globe size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">Pan-India Operations</h3>
              <p className="text-xs text-slate-455 leading-relaxed">
                Coordinated from our Hyderabad HQ and branches in Bangalore, Pune, and Mumbai. Tap into local active recruitment databases instantly.
              </p>
            </div>
            <div className="text-[10px] text-slate-550 border-t border-white/5 pt-3 uppercase tracking-wider font-mono">
              [Regional nodes: 4 branches online]
            </div>
          </div>

          {/* Box 4 (Wider 7 Columns) - Executive Access */}
          <div className="md:col-span-7 p-6 rounded-2xl bg-slate-900/35 border border-white/5 hover:border-amber-500/15 transition-all duration-300 flex flex-col justify-between text-left space-y-4 shadow-sm">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-550 flex items-center justify-center border border-amber-500/20 shrink-0">
                <Award size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">Active Executive Vetting</h3>
              <p className="text-xs text-slate-450 leading-relaxed">
                Every corporate client requirement is directly supervised by our management. We guarantee active partner involvement in selecting profiles and scheduling interview processes.
              </p>
            </div>
            <div className="text-[10px] text-slate-550 border-t border-white/5 pt-3 uppercase tracking-wider font-mono">
              [Executive SLA: 100% partner-led validation]
            </div>
          </div>

        </div>
      </section>

      {/* Services Showcase Preview */}
      <section className="space-y-10 text-left border-t border-white/5 pt-16">
        <div className="flex flex-wrap justify-between items-end gap-4">
          <div className="space-y-2">
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider">Services Division</span>
            <h2 className="text-3xl font-black text-white">Core Staffing & Placement Lines</h2>
          </div>
          <button 
            onClick={() => onNavigate('services')}
            className="px-5 py-2 rounded-xl border border-white/5 hover:border-white/10 hover:bg-white/5 text-slate-350 hover:text-white font-bold text-xs transition-all"
          >
            Review All 8 Service Lines
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/35 border border-white/5 hover:border-amber-500/15 hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-[210px] text-left group">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white group-hover:text-amber-500 transition-colors">Recruitment Solutions</h3>
              <p className="text-slate-450 text-xs leading-relaxed">
                Process-driven sourcing and onboarding for permanent positions. Matches specialized candidates to your core roles.
              </p>
            </div>
            <span onClick={() => onNavigate('services')} className="text-xs font-bold text-amber-550 flex items-center gap-1 cursor-pointer">
              Explore Division <ArrowRight size={14} />
            </span>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/35 border border-white/5 hover:border-cyan-500/15 hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-[210px] text-left group">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">Staffing Solutions</h3>
              <p className="text-slate-450 text-xs leading-relaxed">
                Flexible contract and permanent staffing solutions tailored to headcount demands, budget constraints, and delivery timelines.
              </p>
            </div>
            <span onClick={() => onNavigate('services')} className="text-xs font-bold text-cyan-400 flex items-center gap-1 cursor-pointer">
              Explore Division <ArrowRight size={14} />
            </span>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/35 border border-white/5 hover:border-amber-500/15 hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-[210px] text-left group">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white group-hover:text-amber-500 transition-colors">Corporate Training</h3>
              <p className="text-slate-450 text-xs leading-relaxed">
                Upskilling and corporate training modules aligning candidate capabilities with modern business requirements.
              </p>
            </div>
            <span onClick={() => onNavigate('services')} className="text-xs font-bold text-amber-550 flex items-center gap-1 cursor-pointer">
              Explore Division <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </section>

      {/* Corporate Call to Action */}
      <section className="rounded-3xl p-8 md:p-14 text-center border border-white/5 bg-slate-950/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-[100px] animate-pulse-soft"></div>
        
        <div className="relative space-y-6 max-w-lg mx-auto">
          <h2 className="text-3xl font-black text-white">Partner with Forge Consulting</h2>
          <p className="text-slate-400 text-xs leading-relaxed">
            Ready to optimize your talent sourcing workflow? File your staffing requirement or consult our onboarding assistant today for candidate matching insights.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button 
              onClick={() => onNavigate('contact')}
              className="bg-slate-900 hover:bg-slate-850 text-white px-6 py-3 border border-white/5 hover:border-white/10 rounded-xl font-bold transition-all text-xs"
            >
              Enquire Now
            </button>
            <button 
              onClick={() => onOpenAssistant()}
              className="bg-slate-900 hover:bg-slate-850 text-amber-400 border border-amber-500/20 hover:border-amber-500/40 px-6 py-3 rounded-xl font-bold transition-all shadow-md flex items-center gap-1.5 text-xs shadow-amber-500/10 select-none"
            >
              <Sparkles size={13} className="text-amber-500" />
              Consult Onboarding AI
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
