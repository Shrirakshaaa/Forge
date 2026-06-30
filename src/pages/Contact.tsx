import React from 'react';
import { Phone, Mail, MapPin, Landmark, Clock, MessageSquare } from 'lucide-react';
import ForgeAssistant from '../components/ai-assistant/ForgeAssistant';

export default function Contact() {
  return (
    <div className="space-y-12 pb-16 text-left text-slate-100">
      {/* Banner */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl bg-gradient-to-br from-slate-950 to-slate-900 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="relative max-w-2xl space-y-4">
          <span className="text-cyan-400 font-bold uppercase tracking-wider text-xs px-3 py-1 bg-cyan-500/10 rounded-full border border-cyan-500/20 shadow-inner">Direct Coordination & Intake Desk</span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black">Contact Forge Consulting</h1>
          <p className="text-slate-400 md:text-lg">
            Reach out via our official communication desks, or consult our conversational intake engine below to map your requirement to our team.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Info Columns */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Official Touchpoints</h2>
          <p className="text-sm text-slate-550 dark:text-slate-400 leading-relaxed">
            Need urgent alignment on active hiring contract terms, bulk staffing placements, or training curriculum audits? Get in touch directly using our Hyderabad headquarters information below.
          </p>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 shadow-sm space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-550 flex items-center justify-center shrink-0 border border-amber-500/20">
                <Phone size={20} />
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Office Phone</p>
                <a href="tel:+914048549333" className="text-sm font-bold text-slate-900 dark:text-white hover:text-amber-500 transition-colors">040-48549333</a>
                <p className="text-xs text-slate-505">Available Mon-Sat, 9:30 AM - 6:30 PM</p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-slate-100 dark:border-slate-750 pt-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center shrink-0 border border-cyan-500/20">
                <Mail size={20} />
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Corporate Email</p>
                <a href="mailto:vijay_thallada@forgeconsulting.co.in" className="text-sm font-bold text-slate-900 dark:text-white hover:text-cyan-500 transition-colors">vijay_thallada@forgeconsulting.co.in</a>
                <p className="text-xs text-slate-505">Fast response within 24 business hours</p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-slate-100 dark:border-slate-750 pt-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0 border border-emerald-500/20">
                <MessageSquare size={20} />
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">WhatsApp Hotline</p>
                <a href="https://wa.me/6305299986" target="_blank" rel="noreferrer" className="text-sm font-bold text-slate-900 dark:text-white hover:text-emerald-500 transition-colors">+91 63052 99986</a>
                <p className="text-xs text-slate-505">Chat directly with our talent coordinators</p>
              </div>
            </div>
          </div>

          {/* Headquarters Location card */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 shadow-sm space-y-4">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-slate-950 dark:text-white text-sm">Hyderabad HQ Office</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Plot No. 18, 1st Floor, Road No. 3, near Bethel Church, Sai Nagar, Nagole, Hyderabad, Telangana 500068
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 border-t border-slate-100 dark:border-slate-750 pt-3">
              <Landmark size={18} className="text-cyan-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-slate-950 dark:text-white text-xs">Satellite Branches</h4>
                <p className="text-xs text-slate-550 dark:text-slate-400 mt-1">
                  Bangalore · Pune · Mumbai (Pan-India candidate sourcing network)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Conversational intake Form */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Conversational Intake</h2>
          <p className="text-sm text-slate-550 dark:text-slate-400 leading-relaxed">
            Skip traditional forms. Consult our Forge AI onboarding intake below. It will analyze your request and route it immediately.
          </p>
          <ForgeAssistant embedded={true} />
        </div>
      </section>
    </div>
  );
}
