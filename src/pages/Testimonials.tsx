import React from 'react';
import { Quote, Star } from 'lucide-react';

interface TestimonialsProps {
  onNavigate: (page: string) => void;
  onOpenAssistant: (type?: string) => void;
}

export default function Testimonials({ onNavigate, onOpenAssistant }: TestimonialsProps) {
  const corporateTestimonials = [
    {
      quote: "Forge Consulting transformed our technical hiring pipeline. Sourcing qualified developers in Hyderabad had become a bottleneck, but their pre-screened candidate dossiers saved our engineering managers countless hours.",
      author: "Technical Director",
      company: "Enterprise Cloud Systems",
      location: "Hyderabad"
    },
    {
      quote: "As a small manufacturing setup near Pune, we struggled to find recruiters who understood our budget models. Forge provided a dedicated contract staffing service that aligned perfectly with our hiring timeline.",
      author: "Head of Human Resources",
      company: "AutoComponents India",
      location: "Pune"
    },
    {
      quote: "Their executive search service is highly professional. They managed a sensitive VP-level hire for our Mumbai office with total confidentiality and complete transparency.",
      author: "Chief Operations Officer",
      company: "FinServices Solutions",
      location: "Mumbai"
    }
  ];

  const candidateTestimonials = [
    {
      quote: "Unlike generic portal agencies, Forge's team spent time qualifying my technical skills. They mapped me against an ML role in Bangalore that fit my exact career path and guided me through every interview stage.",
      author: "AI Engineer",
      role: "Candidate Placed in 2025",
      location: "Bangalore"
    },
    {
      quote: "The resume review and skills suggestion they provided helped me close a React developer opportunity. Their follow-through is exceptional — they actually call back with feedback.",
      author: "Frontend Developer",
      role: "Candidate Placed in 2026",
      location: "Hyderabad"
    }
  ];

  return (
    <div className="space-y-12 pb-16 text-left text-slate-100">
      {/* Banner */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl bg-gradient-to-br from-slate-950 to-slate-900 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="relative max-w-2xl space-y-4">
          <span className="text-amber-500 font-bold uppercase tracking-wider text-xs px-3 py-1 bg-amber-500/10 rounded-full border border-amber-500/20">Client & Candidate Stories</span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black">Trusted Testimonials</h1>
          <p className="text-slate-400 md:text-lg">
            Hear from the business owners and professional candidates we have supported across India since 2016.
          </p>
        </div>
      </section>

      {/* Corporate Feedback */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Employer Reviews</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {corporateTestimonials.map((t, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 shadow-sm flex flex-col justify-between relative">
              <Quote className="absolute right-6 top-6 text-slate-100 dark:text-slate-700/40 w-12 h-12 -z-0" />
              <div className="space-y-4 relative z-10">
                <div className="flex gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-xs text-slate-655 dark:text-slate-300 italic leading-relaxed">
                  "{t.quote}"
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 mt-4 relative z-10 text-xs">
                <p className="font-bold text-slate-900 dark:text-white">{t.author}</p>
                <p className="text-slate-400">{t.company} ({t.location})</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Candidate Feedback */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Placed Candidates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {candidateTestimonials.map((t, i) => (
            <div key={i} className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between relative">
              <Quote className="absolute right-6 top-6 text-slate-205 dark:text-slate-800/40 w-12 h-12 -z-0" />
              <div className="space-y-4 relative z-10">
                <div className="flex gap-0.5 text-cyan-500">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-xs text-slate-655 dark:text-slate-300 italic leading-relaxed">
                  "{t.quote}"
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 mt-4 relative z-10 text-xs">
                <p className="font-bold text-slate-900 dark:text-white">{t.author}</p>
                <p className="text-slate-400">{t.role} ({t.location})</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive CTA Section */}
      <section className="p-8 rounded-2xl bg-slate-950/40 border border-white/5 text-center max-w-xl mx-auto space-y-5">
        <h3 className="text-xl font-bold text-white">Ready to start your sourcing sprint or find your next role?</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          Whether you want to file corporate hiring requirements or search for verified career openings, our AI onboarding assistant is ready to help.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button 
            onClick={() => onOpenAssistant('employer')}
            className="bg-slate-900 hover:bg-slate-850 text-amber-400 border border-amber-500/20 hover:border-amber-500/40 font-bold px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-1.5 text-xs shadow-amber-500/10"
          >
            I am Hiring
          </button>
          <button 
            onClick={() => onOpenAssistant('job_seeker')}
            className="bg-slate-900 hover:bg-slate-850 text-white px-6 py-3 border border-white/5 hover:border-white/10 rounded-xl font-bold transition-all text-xs"
          >
            I am a Job Seeker
          </button>
        </div>
      </section>
    </div>
  );
}
