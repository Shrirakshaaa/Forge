import React from 'react';
import { Target, ShieldCheck, HelpCircle, Layers, HeartHandshake, Eye } from 'lucide-react';

interface AboutUsProps {
  onNavigate: (page: string) => void;
}

export default function AboutUs({ onNavigate }: AboutUsProps) {
  return (
    <div className="space-y-12 pb-16 text-left text-slate-100">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl bg-gradient-to-br from-slate-950 to-slate-900 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="relative max-w-3xl space-y-4">
          <span className="text-amber-500 font-bold uppercase tracking-wider text-xs px-3 py-1 bg-amber-500/10 rounded-full border border-amber-500/20">Established 2016</span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black">Our Brand Story</h1>
          <p className="text-slate-400 md:text-lg">
            Forge Consulting serves as a strategic HR partner, offering end-to-end recruitment, contract staffing, corporate training, and background qualification services across India.
          </p>
        </div>
      </section>

      {/* Main Brand Narrative */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-8 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">Why Forge Was Founded</h2>
          <p className="text-slate-650 dark:text-slate-300 leading-relaxed">
            Forge Consulting was launched in 2016 to deliver professional talent acquisition solutions specifically designed for small and medium-sized enterprises (SMEs). In a landscape where high-tier HR services were typically structured for large conglomerates, smaller businesses faced major hurdles in locating qualified candidates within viable budget models.
          </p>
          <p className="text-slate-650 dark:text-slate-300 leading-relaxed">
            Our approach has always been pragmatic. Instead of functioning as an outside agency delivering resume batches, Forge positions itself as an integrated extension of our client's talent acquisition division. We work alongside hiring managers to digest the brand culture, workplace ethos, and specific technical requirements to handle part or all of the recruitment lifecycle.
          </p>
          <p className="text-slate-655 dark:text-slate-300 leading-relaxed">
            By combining deep domain expertise, a rigorous process, and flexible operational technology, we guarantee active involvement of our top-level executive leadership on every mandate. We pledge a direct, common-sense approach to HR and staffing.
          </p>
        </div>
        
        {/* Office Network Widget */}
        <div className="md:col-span-4 p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-700">Office Network</h3>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-semibold text-amber-500">Hyderabad (Headquarters)</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Plot No. 18, 1st Floor, Sai Nagar, Nagole, Hyderabad - 500068</p>
            </div>
            <div>
              <p className="font-semibold text-slate-750 dark:text-slate-200">Bangalore Office</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Serving technical hubs and global development centers.</p>
            </div>
            <div>
              <p className="font-semibold text-slate-750 dark:text-slate-200">Pune Office</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Coordinating manufacturing and automotive IT sourcing.</p>
            </div>
            <div>
              <p className="font-semibold text-slate-750 dark:text-slate-200">Mumbai Office</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Managing financial services and enterprise operations client accounts.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-inner">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/20">
            <Target size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Our Mission</h3>
          <p className="text-slate-650 dark:text-slate-400 text-sm">
            To become the premier HR consulting and recruitment firm in India, recognized for introducing cutting-edge, value-driven matching technology and robust pre-screening practices that enable our clients to compete on a global scale.
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-inner">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center border border-cyan-500/20">
            <Eye size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Our Vision</h3>
          <p className="text-slate-650 dark:text-slate-400 text-sm">
            To build a cohesive ecosystem where talent qualification is seamless, recruitment is objective, and job placements are durable. We strive to lead in HR integrity and execution, ensuring every client engagement yields operational success.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="space-y-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white text-center">Core Pillars of Integrity</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 shadow-sm text-center">
            <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-4 border border-amber-500/20">
              <ShieldCheck size={24} />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-2">Honesty</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Clear parameters, transparent candidate profiles, and direct fee structures with zero surprise charges.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 shadow-sm text-center">
            <div className="w-12 h-12 rounded-full bg-cyan-550/10 text-cyan-500 flex items-center justify-center mx-auto mb-4 border border-cyan-500/20">
              <HeartHandshake size={24} />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-2">Follow-Through</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              We never promise what we cannot fulfill. Commitment to delivering candidate replacements or mandates as agreed.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 shadow-sm text-center">
            <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-4 border border-amber-500/20">
              <Layers size={24} />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-2">Collaboration</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Working inside our client's team systems, understanding specific operational cultures, rather than operating in an agency silo.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 shadow-sm text-center">
            <div className="w-12 h-12 rounded-full bg-cyan-550/10 text-cyan-500 flex items-center justify-center mx-auto mb-4 border border-cyan-500/20">
              <HelpCircle size={24} />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-2">Fast Turnaround</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Leveraging regional databases, local networks, and AI-matching to source validated candidates within 48 to 72 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive CTA Section */}
      <section className="p-8 rounded-2xl bg-slate-950/40 border border-white/5 text-center max-w-xl mx-auto space-y-5">
        <h3 className="text-xl font-bold text-white">Empowering SME Growth Across India Since 2016</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          Want to know more about our 8 specialized service lines or start a direct staffing enquiry? Contact our team today.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button 
            onClick={() => onNavigate('services')}
            className="bg-slate-900 hover:bg-slate-850 text-amber-450 border border-amber-500/20 hover:border-amber-500/40 font-bold px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-1.5 text-xs shadow-amber-500/10"
          >
            Review Services
          </button>
          <button 
            onClick={() => onNavigate('contact')}
            className="bg-slate-900 hover:bg-slate-850 text-white px-6 py-3 border border-white/5 hover:border-white/10 rounded-xl font-bold transition-all text-xs"
          >
            Direct Contact
          </button>
        </div>
      </section>
    </div>
  );
}
