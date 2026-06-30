import React from 'react';
import { Sparkles, Users, Award, ShieldAlert, GraduationCap, FileCheck, Layers, Landmark } from 'lucide-react';

interface ServicesProps {
  onOpenAssistant: (serviceType: string) => void;
}

export default function Services({ onOpenAssistant }: ServicesProps) {
  const serviceList = [
    {
      id: 'recruitment',
      title: 'Recruitment Solutions',
      description: 'End-to-end permanent placement matching. We cover candidate sourcing, initial screening, technical evaluation alignment, and coordination of executive schedules.',
      icon: Users,
      color: 'text-amber-505',
      bgColor: 'bg-amber-500/10',
      tag: 'Permanent placement'
    },
    {
      id: 'permanent-staffing',
      title: 'Permanent Staffing',
      description: 'Structured placements focused on long-term retention. We screen for cultural alignment, career stability, and immediate core competency validation.',
      icon: Landmark,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      tag: 'Direct hire mapping'
    },
    {
      id: 'contract-staffing',
      title: 'Contract Staffing',
      description: 'Flexible contract-based resources to handle project surges, seasonal mandates, or specialized technical gaps. Minimum downtime, rapid onboarding.',
      icon: Layers,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      tag: 'Contractual sprints'
    },
    {
      id: 'bulk-hiring',
      title: 'Bulk Sourcing Solutions',
      description: 'Mass recruitment operations for service centers, operations units, or corporate expansions. Leverages our regional satellite databases for high-speed delivery.',
      icon: GraduationCap,
      color: 'text-amber-550',
      bgColor: 'bg-amber-500/10',
      tag: 'Volume talent channels'
    },
    {
      id: 'executive-search',
      title: 'Executive Search',
      description: 'Bespoke, confidential search mandates for director, VP, and CXO-level roles. Fully managed by our senior partners with thorough validation pipelines.',
      icon: Award,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      tag: 'Confidential searches'
    },
    {
      id: 'hr-consulting',
      title: 'HR Auditing & Consulting',
      description: 'Comprehensive auditing, HR structural setup, compliance review, and salary benchmarking studies designed specifically to align SME operations.',
      icon: ShieldAlert,
      color: 'text-amber-550',
      bgColor: 'bg-amber-500/10',
      tag: 'Audit & Compliance'
    },
    {
      id: 'training',
      title: 'Corporate Training',
      description: 'Custom corporate training programs covering software tool stacks, soft skills alignment, leadership frameworks, and technical skill upgrades.',
      icon: GraduationCap,
      color: 'text-amber-550',
      bgColor: 'bg-amber-500/10',
      tag: 'Upskilling cohorts'
    },
    {
      id: 'pre-employment-screening',
      title: 'Pre-Employment Verification',
      description: 'Thorough background checks, reference checks, academic validation, and previous employment verification to secure your onboarding pipelines.',
      icon: FileCheck,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      tag: 'Background verification'
    }
  ];

  return (
    <div className="space-y-12 pb-16 text-left text-slate-100">
      
      {/* Intro Header */}
      <section className="relative overflow-hidden rounded-3xl p-8 md:p-12 border border-white/5 bg-slate-950/20 backdrop-blur-md">
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[100px] animate-pulse-soft"></div>
        <div className="relative max-w-2xl space-y-4">
          <span className="text-cyan-400 font-bold uppercase tracking-wider text-xs px-3.5 py-1 bg-cyan-500/10 rounded-full border border-cyan-500/20 shadow-inner">Comprehensive HR Offerings</span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white">Our Sourcing & Staffing Services</h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            We act as an integrated extension of your talent acquisition team, providing candidate validation, flexible contract parameters, and executive advisory.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {serviceList.map((service) => {
          const IconComponent = service.icon;
          return (
            <div 
              key={service.id}
              className={`p-6 rounded-2xl bg-slate-900/35 border border-white/5 hover:border-amber-500/25 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group ${
                service.color.includes('amber') ? 'hover:shadow-amber-500/5 glow-border-orange' : 'hover:shadow-cyan-500/5 glow-border-cyan'
              }`}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className={`w-11 h-11 rounded-xl ${service.bgColor} ${service.color} flex items-center justify-center border border-white/5 shadow-inner`}>
                    <IconComponent size={20} />
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[9px] font-bold text-slate-400 tracking-wide uppercase">{service.tag}</span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-amber-550 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-slate-450 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-white/5 flex items-center justify-between text-[10px] select-none">
                <span className="text-slate-500 font-semibold uppercase tracking-wider font-mono">[SYS.HQ_HYD]</span>
                <button 
                  onClick={() => onOpenAssistant(`services:${service.id}`)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-500 hover:text-amber-600 transition-colors animate-pulse"
                >
                  <Sparkles size={12} className="text-amber-500" />
                  Inquire via AI
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Engagement Model Banner */}
      <section className="p-8 rounded-2xl bg-slate-950/20 border border-white/5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full blur-[80px]"></div>
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-xl font-bold text-white">Need a Tailored Sourcing Mandate?</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            We adapt our models to the specific scope of our clients. Whether you require full lifecycle recruitment outsourcing (RPO), candidate screening parameters, or a localized contract staffing team for immediate project sprints, our senior management works directly with your decision-makers to structure an optimized partnership.
          </p>
        </div>
        <div className="lg:col-span-4 text-center">
          <button 
            onClick={() => onOpenAssistant('services:general')}
            className="w-full bg-slate-900 hover:bg-slate-850 text-white py-3 rounded-xl border border-white/5 font-bold transition-all shadow-md text-xs hover:border-white/10 select-none"
          >
            Custom Consult
          </button>
        </div>
      </section>
    </div>
  );
}
