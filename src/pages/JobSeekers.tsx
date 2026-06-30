import React, { useState } from 'react';
import { Sparkles, ArrowRight, Clock, FileText, CheckCircle2 } from 'lucide-react';
import { analyzeCandidate } from '../lib/ai/aiClient';
import type { ResumeAnalysisResult } from '../lib/ai/aiClient';

interface JobSeekersProps {
  onOpenAssistant: (type?: string, extraData?: Record<string, any>) => void;
}

export default function JobSeekers({ onOpenAssistant }: JobSeekersProps) {
  const [skillsText, setSkillsText] = useState('');
  const [roleText, setRoleText] = useState('');
  const [analysis, setAnalysis] = useState<ResumeAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleQuickAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillsText.trim()) return;
    
    setIsAnalyzing(true);
    setTimeout(() => {
      const res = analyzeCandidate(skillsText, roleText, "3");
      setAnalysis(res);
      setIsAnalyzing(false);
    }, 1200);
  };

  return (
    <div className="space-y-12 pb-16 text-left text-slate-100 font-sans">
      
      {/* Banner */}
      <section className="relative overflow-hidden rounded-3xl p-8 md:p-12 border border-white/5 bg-slate-950/20 backdrop-blur-md">
        <div className="absolute right-0 top-0 w-80 h-80 bg-amber-500/5 rounded-full blur-[100px] animate-pulse-soft"></div>
        <div className="relative max-w-2xl space-y-5">
          <span className="text-cyan-400 font-bold uppercase tracking-wider text-xs px-3.5 py-1 bg-cyan-500/10 rounded-full border border-cyan-500/20 shadow-inner">Job Seekers & Talent</span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">Find Your Next Corporate Role</h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Sourcing talent pan-India and matching candidates with top small, medium, and enterprise partners.
          </p>
          <button 
            onClick={() => onOpenAssistant('job_seeker')}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-850 text-amber-400 border border-amber-500/20 hover:border-amber-500/40 font-bold px-6 py-3 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5 text-xs shadow-amber-500/5"
          >
            Start Job Seeker AI Flow
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Interactive Quick Skill Analyzer */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="text-2xl font-black text-white">Profile Skill Evaluator</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Curious how your profile matches up with current open requirements? Input your skills and preferred job title below. Our AI engine will instantly compute your compatibility score, identify skill gaps, and generate course recommendations.
          </p>

          <form onSubmit={handleQuickAnalyze} className="p-6 rounded-2xl bg-slate-900/35 border border-white/5 shadow-md space-y-4">
            <div className="space-y-1 text-xs">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target Job Role</label>
              <input 
                type="text"
                placeholder="e.g. AI Engineer, Full Stack Developer, DevOps"
                value={roleText}
                onChange={(e) => setRoleText(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-950/60 text-slate-200 text-xs focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
              />
            </div>
            
            <div className="space-y-1 text-xs">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Your Skills / Tech Stack</label>
              <textarea 
                placeholder="e.g. Python, SQL, Git, React, TypeScript..."
                rows={3}
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-slate-950/60 text-slate-200 text-xs focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
                required
              />
            </div>

            <button 
              type="submit"
              disabled={isAnalyzing}
              className="w-full bg-slate-950 hover:bg-slate-900 text-white font-bold py-3 rounded-xl border border-white/5 transition-all shadow-md flex items-center justify-center gap-2 text-xs"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Analyzing Skills...
                </>
              ) : (
                <>
                  <Sparkles size={14} className="text-amber-500 animate-pulse" />
                  Analyze Profile
                </>
              )}
            </button>
          </form>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-6">
          {analysis ? (
            <div className="p-6 rounded-2xl bg-slate-950/60 border border-cyan-500/30 shadow-2xl space-y-6 animate-fade-in text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">Analysis Results</span>
                <div className="flex items-center gap-1 text-white font-black text-sm">
                  Match Index: 
                  <span className="text-amber-500">{analysis.score}%</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                <div 
                  className="h-full bg-gradient-to-r from-amber-500 to-cyan-400 transition-all duration-500"
                  style={{ width: `${analysis.score}%` }}
                ></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold text-slate-500 uppercase tracking-widest text-[9px] mb-2">Detected Skills</h4>
                  <div className="flex flex-wrap gap-1">
                    {analysis.detectedSkills.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[10px] text-slate-350 font-medium">{s}</span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-bold text-slate-500 uppercase tracking-widest text-[9px] mb-2">Target Skill Gaps</h4>
                  <div className="flex flex-wrap gap-1">
                    {analysis.missingSkills.length > 0 ? (
                      analysis.missingSkills.map((s, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-550 font-bold text-[10px]">{s}</span>
                      ))
                    ) : (
                      <span className="text-emerald-500 font-semibold text-[10px]">No gaps! Match found.</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Job matches */}
              <div>
                <h4 className="text-slate-500 uppercase tracking-widest text-[9px] mb-2 font-bold">Estimated Job Openings</h4>
                <div className="space-y-2">
                  {analysis.jobMatches.slice(0, 2).map((match, i) => (
                    <div key={i} className="flex items-center justify-between text-xs p-2.5 rounded bg-slate-900/60 border border-white/5">
                      <span className="font-bold text-slate-200">{match.title}</span>
                      <span className="font-black text-cyan-400">{match.matchPercentage}% suitability</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggested next step */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-slate-500 text-[10px]">Need a full learning Roadmap timeline?</span>
                <button 
                  onClick={() => onOpenAssistant('job_seeker', { skills: skillsText, role: roleText })}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-amber-500/25 hover:border-amber-500/55 text-amber-400 text-[11px] font-bold flex items-center gap-1 transition-all shadow select-none"
                >
                  Generate Roadmap <ArrowRight size={12} />
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[300px] border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center p-6 text-center text-slate-550 bg-slate-950/20">
              <FileText size={42} className="mb-4 text-slate-700 animate-pulse" />
              <p className="text-xs">Submit target role and current skills on the left to compute suitability analytics.</p>
            </div>
          )}
        </div>
      </section>

      {/* Sourcing offices */}
      <section className="space-y-6">
        <h2 className="text-2xl font-black text-white text-center font-sans">Pan-India Opportunities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm text-left">
            <h4 className="font-bold text-white mb-2 text-sm">Hyderabad (HQ)</h4>
            <p className="text-[11px] text-slate-550 leading-relaxed">
              Our central operations office, managing placements and mandates across major corporate complexes and tech corridors.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm text-left">
            <h4 className="font-bold text-white mb-2 text-sm">Bangalore Branch</h4>
            <p className="text-[11px] text-slate-550 leading-relaxed">
              Coordinating technical contracts, product engineering placements, and corporate training schedules.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm text-left">
            <h4 className="font-bold text-white mb-2 text-sm">Pune Branch</h4>
            <p className="text-[11px] text-slate-550 leading-relaxed">
              Connecting manufacturing hubs, design engineering setups, and IT operations centers with local talent.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/35 border border-white/5 shadow-sm text-left">
            <h4 className="font-bold text-white mb-2 text-sm">Mumbai Branch</h4>
            <p className="text-[11px] text-slate-550 leading-relaxed">
              Servicing financial systems placements, corporate administration hiring, and background verification operations.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
