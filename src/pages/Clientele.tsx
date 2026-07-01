import React from 'react';
import { ShieldCheck, Target, HeartHandshake, Briefcase } from 'lucide-react';

interface ClienteleProps {
  onNavigate: (page: string) => void;
  onOpenAssistant: (type?: string) => void;
}

export default function Clientele({ onNavigate, onOpenAssistant }: ClienteleProps) {
  const industries = [
    { title: 'Information Technology', desc: 'Sourcing full stack, AI/ML, DevOps, and cloud architects for development centers in Bangalore and Hyderabad.' },
    { title: 'BFSI (Banking & Financial Services)', desc: 'Placements in investment banks, credit operations, risk management, and operations desks in Mumbai.' },
    { title: 'Manufacturing & Automotive', desc: 'Staffing for engineering design teams, operations supervisors, and supply chain managers in Pune.' },
    { title: 'SMEs & Emerging Startups', desc: 'Affordable, comprehensive recruitment outsourcing specifically designed to ease startup scaling burdens.' },
    { title: 'Healthcare & Pharmaceuticals', desc: 'Recruiting for clinical research leads, operational staff, and medical representatives.' },
    { title: 'Retail & E-Commerce', desc: 'Bulk staffing solutions for fulfillment centers, customer service teams, and supply operations.' }
  ];

  return (
    <div className="space-y-12 pb-16 text-left text-slate-100">
      {/* Banner */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl bg-gradient-to-br from-slate-950 to-slate-900 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="relative max-w-2xl space-y-4">
          <span className="text-cyan-400 font-bold uppercase tracking-wider text-xs px-3 py-1 bg-cyan-500/10 rounded-full border border-cyan-500/20 shadow-inner">Trusted Hiring Partner</span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black">Our Corporate Clientele</h1>
          <p className="text-slate-400 md:text-lg">
            Forge Consulting is proud to partner with businesses across India, delivering qualified talent models to fuel regional growth.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="space-y-6">
        <div className="max-w-2xl text-left space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">Sectors We Serve</h2>
          <p className="text-sm text-slate-500 dark:text-slate-455">
            Providing tailored permanent placements and flexible contract staffing for diverse industry verticals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 shadow-sm space-y-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-50 dark:border-slate-700/60 pb-2">
                {ind.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {ind.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* B2B Trust stats */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8">
        <div className="space-y-4">
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Extension of Your Team</h3>
          <p className="text-sm text-slate-650 dark:text-slate-400 leading-relaxed">
            By avoiding batch-resume forwarding and conducting rigorous pre-employment screenings, we protect your interview cycles. We work with hiring teams to match candidate aspirations to client cultures, resulting in placement retention metrics well above the industry average.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6 text-center">
          <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750">
            <p className="text-3xl font-black text-amber-500">200+</p>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Active SME Clients</p>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750">
            <p className="text-3xl font-black text-cyan-500">95%</p>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Mandate Fulfillment</p>
          </div>
        </div>
      </section>

      {/* Interactive CTA Section */}
      <section className="p-8 rounded-2xl bg-slate-950/40 border border-white/5 text-center max-w-xl mx-auto space-y-5">
        <h3 className="text-xl font-bold text-white">Partner with Forge Consulting</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          Ready to scale your team or hire contract professionals? Discuss your mandate with our onboarding assistant or get in touch directly.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button 
            onClick={() => onOpenAssistant('employer')}
            className="bg-slate-900 hover:bg-slate-850 text-amber-400 border border-amber-500/20 hover:border-amber-500/40 font-bold px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-1.5 text-xs shadow-amber-500/10"
          >
            Consult Staffing AI
          </button>
          <button 
            onClick={() => onNavigate('contact')}
            className="bg-slate-900 hover:bg-slate-850 text-white px-6 py-3 border border-white/5 hover:border-white/10 rounded-xl font-bold transition-all text-xs"
          >
            Direct Enquiry
          </button>
        </div>
      </section>
    </div>
  );
}
