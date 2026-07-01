import React, { useState, useEffect } from 'react';
import { Sparkles, Moon, Sun, Phone, Mail, MapPin, ChevronDown, UserCheck, BarChart, Settings, ExternalLink, Globe } from 'lucide-react';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';
import ForEmployers from './pages/ForEmployers';
import JobSeekers from './pages/JobSeekers';
import Clientele from './pages/Clientele';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import RecruiterDashboard from './components/dashboard/RecruiterDashboard';
import AdminAnalytics from './components/dashboard/AdminAnalytics';
import ForgeAssistant from './components/ai-assistant/ForgeAssistant';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('forge-theme') as 'light' | 'dark') || 'light'; // Light theme by default
  });

  // Assistant coordination state
  const [assistantFlow, setAssistantFlow] = useState<'job_seeker' | 'employer' | 'support' | 'services' | 'general' | null>(null);
  const [assistantDetails, setAssistantDetails] = useState<Record<string, any> | null>(null);
  const [assistantKey, setAssistantKey] = useState<number>(0);
  const [isCorporateHubOpen, setIsCorporateHubOpen] = useState<boolean>(false);

  // Dark/Light theme class handler
  useEffect(() => {
    const body = window.document.body;
    if (theme === 'light') {
      body.classList.add('light');
    } else {
      body.classList.remove('light');
    }
    localStorage.setItem('forge-theme', theme);
  }, [theme]);

  // Navigate helper
  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper to force open assistant in specific state
  const openAssistantInFlow = (flow: string = 'general', extraDetails: Record<string, any> | null = null) => {
    if (flow.startsWith('services')) {
      setAssistantFlow('services');
    } else if (flow === 'job_seeker') {
      setAssistantFlow('job_seeker');
    } else if (flow === 'employer') {
      setAssistantFlow('employer');
    } else if (flow === 'general') {
      setAssistantFlow('general');
    } else {
      setAssistantFlow(null);
    }
    setAssistantDetails(extraDetails);
    setAssistantKey(prev => prev + 1);
  };

  // Toggle theme
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigateTo} onOpenAssistant={openAssistantInFlow} />;
      case 'about':
        return <AboutUs onNavigate={navigateTo} />;
      case 'services':
        return <Services onOpenAssistant={openAssistantInFlow} />;
      case 'employers':
        return <ForEmployers onOpenAssistant={openAssistantInFlow} />;
      case 'jobseekers':
        return <JobSeekers onOpenAssistant={openAssistantInFlow} />;
      case 'clientele':
        return <Clientele onNavigate={navigateTo} onOpenAssistant={openAssistantInFlow} />;
      case 'testimonials':
        return <Testimonials onNavigate={navigateTo} onOpenAssistant={openAssistantInFlow} />;
      case 'contact':
        return <Contact />;
      case 'recruiter':
        return <RecruiterDashboard />;
      case 'admin':
        return <AdminAnalytics />;
      default:
        return <Home onNavigate={navigateTo} onOpenAssistant={openAssistantInFlow} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-mesh transition-colors duration-300">
      
      {/* Top Contact Bar */}
      <div className="bg-slate-955/60 dark:bg-[#020617]/40 backdrop-blur text-slate-400 text-[10px] sm:text-xs py-2.5 px-4 md:px-8 border-b border-slate-900/50 flex justify-between items-center z-40 select-none">
        <div className="flex gap-4 items-center">
          <span className="flex items-center gap-1.5 font-medium hover:text-slate-200 transition-colors">
            <MapPin size={12} className="text-amber-500" />
            Nagole, Hyderabad (HQ)
          </span>
          <span className="hidden sm:flex items-center gap-1.5 font-medium hover:text-slate-200 transition-colors">
            <Phone size={12} className="text-amber-500" />
            <a href="tel:+914048549333">040-48549333</a>
          </span>
        </div>
        <div className="flex gap-4 items-center font-medium">
          <span className="hidden md:inline text-slate-500">Branches: Bangalore · Pune · Mumbai</span>
          <a 
            href="https://in.linkedin.com/company/forgeconsulting" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-slate-200 transition-colors flex items-center gap-1 text-[11px]"
          >
            LinkedIn <ExternalLink size={10} className="text-slate-550" />
          </a>
        </div>
      </div>

      {/* Floating Header */}
      <header className="sticky top-0 z-30 max-w-7xl w-full mx-auto px-4 md:px-6 pt-4">
        <div className="glass-panel border-white/5 rounded-2xl shadow-xl shadow-slate-950/20 px-4 md:px-6 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            <div className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-slate-900 border border-white/10 shadow-md group-hover:scale-105 transition-transform duration-200">
              <span className="text-white font-black text-xl select-none">F</span>
              {/* Refined Gold accent triangle */}
              <div 
                className="absolute bottom-1 right-1 w-0 h-0" 
                style={{
                  borderLeft: '4.5px solid transparent',
                  borderRight: '4.5px solid transparent',
                  borderBottom: '4.5px solid #D97706'
                }}
              ></div>
            </div>
            <div className="text-left leading-none">
              <span className="font-extrabold text-sm tracking-wider text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">FORGE</span>
              <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Recruitment | Staffing | Training</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 text-xs font-semibold text-slate-650 dark:text-slate-350">
            <button 
              onClick={() => navigateTo('home')}
              className={`px-3 py-2 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-white/5 transition-all ${currentPage === 'home' ? 'text-amber-500 dark:text-amber-500 bg-white/5 font-bold shadow-sm' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => navigateTo('about')}
              className={`px-3 py-2 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-white/5 transition-all ${currentPage === 'about' ? 'text-amber-500 dark:text-amber-500 bg-white/5 font-bold shadow-sm' : ''}`}
            >
              About Us
            </button>
            <button 
              onClick={() => navigateTo('services')}
              className={`px-3 py-2 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-white/5 transition-all ${currentPage === 'services' ? 'text-amber-500 dark:text-amber-500 bg-white/5 font-bold shadow-sm' : ''}`}
            >
              Services
            </button>
            <button 
              onClick={() => navigateTo('employers')}
              className={`px-3 py-2 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-white/5 transition-all ${currentPage === 'employers' ? 'text-amber-500 dark:text-amber-500 bg-white/5 font-bold shadow-sm' : ''}`}
            >
              For Employers
            </button>
            <button 
              onClick={() => navigateTo('jobseekers')}
              className={`px-3 py-2 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-white/5 transition-all ${currentPage === 'jobseekers' ? 'text-amber-500 dark:text-amber-500 bg-white/5 font-bold shadow-sm' : ''}`}
            >
              Job Seekers
            </button>
            <button 
              onClick={() => navigateTo('clientele')}
              className={`px-3 py-2 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-white/5 transition-all ${currentPage === 'clientele' ? 'text-amber-500 dark:text-amber-500 bg-white/5 font-bold shadow-sm' : ''}`}
            >
              Clientele
            </button>
            <button 
              onClick={() => navigateTo('testimonials')}
              className={`px-3 py-2 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-white/5 transition-all ${currentPage === 'testimonials' ? 'text-amber-500 dark:text-amber-500 bg-white/5 font-bold shadow-sm' : ''}`}
            >
              Testimonials
            </button>
            <button 
              onClick={() => navigateTo('contact')}
              className={`px-3 py-2 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-white/5 transition-all ${currentPage === 'contact' ? 'text-amber-500 dark:text-amber-500 bg-white/5 font-bold shadow-sm' : ''}`}
            >
              Contact Us
            </button>
          </nav>

          {/* Right Action buttons */}
          <div className="flex items-center gap-3">            {/* SaaS Console Selector */}
            <div className="relative group/portal z-50">
              <button 
                onClick={() => setIsCorporateHubOpen(prev => !prev)}
                className="flex items-center gap-1.5 bg-slate-900 text-white dark:bg-slate-800 border border-slate-700/50 hover:border-amber-500/35 text-xs font-bold px-4 py-2 rounded-xl hover:bg-slate-950 dark:hover:bg-slate-750 transition-all shadow-md"
              >
                Corporate Hub
                <ChevronDown size={14} className={`group-hover/portal:rotate-180 transition-transform ${isCorporateHubOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`absolute right-0 top-full mt-2 w-48 bg-slate-900 border border-white/5 rounded-xl shadow-2xl p-1.5 space-y-1 transition-all duration-200 ${
                isCorporateHubOpen 
                  ? 'opacity-100 pointer-events-auto' 
                  : 'opacity-0 pointer-events-none group-hover/portal:opacity-100 group-hover/portal:pointer-events-auto'
              }`}>
                <button 
                  onClick={() => { navigateTo('recruiter'); setIsCorporateHubOpen(false); }}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold hover:bg-white/5 text-slate-350 hover:text-white flex items-center gap-2"
                >
                  <UserCheck size={14} className="text-amber-550" />
                  Recruiter Workspace
                </button>
                <button 
                  onClick={() => { navigateTo('admin'); setIsCorporateHubOpen(false); }}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold hover:bg-white/5 text-slate-350 hover:text-white flex items-center gap-2"
                >
                  <BarChart size={14} className="text-cyan-400" />
                  Admin Console
                </button>
              </div>
            </div>

            {/* Dark mode switch */}
            <button 
              onClick={toggleTheme}
              className="p-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 text-slate-700 dark:text-slate-350 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors shrink-0 shadow-sm"
              title={theme === 'light' ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            </button>
          </div>
        </div>

        {/* Mobile Horizontal scroll navigators */}
        <div className="lg:hidden mt-2.5 border border-white/5 bg-slate-900/60 backdrop-blur rounded-xl py-2 overflow-x-auto flex justify-start gap-1 px-4 text-[10px] font-bold uppercase tracking-wider text-slate-500 select-none">
          <span onClick={() => navigateTo('home')} className={`px-2 shrink-0 ${currentPage==='home'?'text-amber-500 font-bold':''}`}>Home</span>
          <span onClick={() => navigateTo('about')} className={`px-2 shrink-0 ${currentPage==='about'?'text-amber-500 font-bold':''}`}>About</span>
          <span onClick={() => navigateTo('services')} className={`px-2 shrink-0 ${currentPage==='services'?'text-amber-500 font-bold':''}`}>Services</span>
          <span onClick={() => navigateTo('employers')} className={`px-2 shrink-0 ${currentPage==='employers'?'text-amber-500 font-bold':''}`}>Employers</span>
          <span onClick={() => navigateTo('jobseekers')} className={`px-2 shrink-0 ${currentPage==='jobseekers'?'text-amber-500 font-bold':''}`}>Job Seekers</span>
          <span onClick={() => navigateTo('clientele')} className={`px-2 shrink-0 ${currentPage==='clientele'?'text-amber-500 font-bold':''}`}>Clientele</span>
          <span onClick={() => navigateTo('testimonials')} className={`px-2 shrink-0 ${currentPage==='testimonials'?'text-amber-500 font-bold':''}`}>Reviews</span>
          <span onClick={() => navigateTo('contact')} className={`px-2 shrink-0 ${currentPage==='contact'?'text-amber-500 font-bold':''}`}>Contact</span>
          <span onClick={() => navigateTo('recruiter')} className={`px-2 shrink-0 ${currentPage==='recruiter'?'text-amber-500 font-bold':''}`}>Recruiter</span>
          <span onClick={() => navigateTo('admin')} className={`px-2 shrink-0 ${currentPage==='admin'?'text-amber-500 font-bold':''}`}>Admin</span>
        </div>
      </header>

      {/* Main Pages view wrapper */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 md:px-6 py-10">
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-450 text-xs border-t border-slate-900 py-16 px-6 select-none mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-4 space-y-4 text-left">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8.5 h-8.5 flex items-center justify-center rounded bg-slate-900 border border-slate-800">
                <span className="text-white font-black text-base select-none">F</span>
                <div 
                  className="absolute bottom-1 right-1 w-0 h-0" 
                  style={{
                    borderLeft: '4px solid transparent',
                    borderRight: '4px solid transparent',
                    borderBottom: '4px solid #D97706'
                  }}
                ></div>
              </div>
              <div>
                <span className="font-extrabold text-sm tracking-wider text-white">FORGE</span>
                <span className="block text-[7.5px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Recruitment | Staffing | Training</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px] max-w-xs">
              Forge Consulting is a premier B2B staffing, qualification and HR consultancy firm established in 2016. Sourcing top talent pan-India via offices in Hyderabad, Bangalore, Pune, and Mumbai.
            </p>
            <p className="text-[10px] text-slate-650">© 2026 Forge Consulting. All Rights Reserved.</p>
          </div>

          {/* Quick Links (Sitemap match) */}
          <div className="md:col-span-3 text-left space-y-3">
            <h4 className="font-extrabold text-white uppercase tracking-wider text-[10px] border-b border-slate-900 pb-2">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold text-slate-455">
              <span onClick={() => navigateTo('about')} className="hover:text-white transition-colors cursor-pointer">About Us</span>
              <span onClick={() => navigateTo('employers')} className="hover:text-white transition-colors cursor-pointer">For Employers</span>
              <span onClick={() => navigateTo('jobseekers')} className="hover:text-white transition-colors cursor-pointer">Job Seekers</span>
              <span onClick={() => navigateTo('clientele')} className="hover:text-white transition-colors cursor-pointer">Clientele</span>
              <span onClick={() => navigateTo('testimonials')} className="hover:text-white transition-colors cursor-pointer">Testimonials</span>
              <span onClick={() => navigateTo('contact')} className="hover:text-white transition-colors cursor-pointer">Contact Us</span>
            </div>
          </div>

          {/* Address and details */}
          <div className="md:col-span-5 text-left space-y-3.5 text-[11px]">
            <h4 className="font-extrabold text-white uppercase tracking-wider text-[10px] border-b border-slate-900 pb-2">HQ & Branch Locations</h4>
            <p className="leading-relaxed text-slate-400">
              <span className="font-bold text-slate-200">HQ Address:</span> Plot No. 18, 1st Floor, Road No. 3, near Bethel Church, Sai Nagar, Nagole, Hyderabad, Telangana 500068
            </p>
            <div className="space-y-1.5 font-medium text-slate-400">
              <p><span className="font-bold text-slate-350">Phone:</span> <a href="tel:+914048549333" className="hover:text-white">040-48549333</a></p>
              <p><span className="font-bold text-slate-355">Email:</span> <a href="mailto:vijay_thallada@forgeconsulting.co.in" className="hover:text-white">vijay_thallada@forgeconsulting.co.in</a></p>
              <p><span className="font-bold text-slate-350">WhatsApp:</span> <a href="https://wa.me/6305299986" className="hover:text-white" target="_blank" rel="noreferrer">+91 63052 99986</a></p>
            </div>
            <p className="text-[10px] text-slate-500 italic">Operating branches: Hyderabad (HQ) · Bangalore · Pune · Mumbai</p>
          </div>
        </div>
      </footer>

      {/* Floating persistent Assistant launcher */}
      <ForgeAssistant 
        key={assistantKey}
        embedded={false} 
        initialFlow={assistantFlow}
        initialDetails={assistantDetails}
      />
    </div>
  );
}
