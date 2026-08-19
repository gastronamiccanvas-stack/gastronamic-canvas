import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PinShowcase } from './components/PinShowcase';
import { BotArchitecture } from './components/BotArchitecture';
import { InteractiveBotDemo } from './components/InteractiveBotDemo';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfService } from './components/TermsOfService';
import { ReviewerChecklist } from './components/ReviewerChecklist';
import { Footer } from './components/Footer';
import { ActiveTab } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');

  // Handle URL hash routing (e.g. #privacy, #terms, #pins, #architecture, #reviewer)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'privacy' || hash === 'privacypolicy') {
        setActiveTab('privacy');
      } else if (hash === 'terms' || hash === 'termsofservice') {
        setActiveTab('terms');
      } else if (hash === 'pins' || hash === 'gallery') {
        setActiveTab('pins');
      } else if (hash === 'architecture' || hash === 'pipeline' || hash === 'bot' || hash === 'technology') {
        setActiveTab('architecture');
      } else if (hash === 'reviewer' || hash === 'verification') {
        setActiveTab('reviewer');
      } else if (hash === 'overview' || hash === 'home' || hash === '') {
        setActiveTab('overview');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.location.hash = tab === 'overview' ? '' : tab;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#2D2926] flex flex-col font-sans selection:bg-[#E63946] selection:text-white">
      {/* Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={handleTabChange} />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'overview' && (
          <div className="space-y-0 animate-in fade-in duration-200">
            <Hero setActiveTab={handleTabChange} />
            <PinShowcase />
            <BotArchitecture />
            <InteractiveBotDemo />
            
            {/* Direct Compliance Statement Bar on Homepage */}
            <section className="py-14 bg-white border-b-2 border-[#2D2926]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="p-8 sm:p-10 bg-[#FAF9F6] border-2 border-[#2D2926] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#E63946] rounded-full" />
                      <span className="text-xs font-mono text-[#E63946] uppercase tracking-widest font-bold">
                        Compliance Disclosure
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#2D2926]">
                      Privacy Policy for My Pinterest Bot
                    </h3>
                    <p className="text-sm text-[#5E5A56] max-w-2xl italic font-serif leading-relaxed">
                      "This app is a personal automation tool. It does not collect or share any user data. It only uses an AI Vision API to generate descriptions for my local images and the Pinterest API to upload them to my own account."
                    </p>
                  </div>
                  <button
                    id="home-full-privacy-cta"
                    onClick={() => handleTabChange('privacy')}
                    className="px-6 py-3.5 bg-[#E63946] hover:bg-[#d62839] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-sm shrink-0"
                  >
                    Read Full Privacy Policy
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'pins' && (
          <div className="animate-in fade-in duration-200">
            <PinShowcase />
          </div>
        )}

        {activeTab === 'architecture' && (
          <div className="animate-in fade-in duration-200">
            <BotArchitecture />
            <InteractiveBotDemo />
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="animate-in fade-in duration-200">
            <PrivacyPolicy setActiveTab={handleTabChange} />
          </div>
        )}

        {activeTab === 'terms' && (
          <div className="animate-in fade-in duration-200">
            <TermsOfService setActiveTab={handleTabChange} />
          </div>
        )}

        {activeTab === 'reviewer' && (
          <div className="animate-in fade-in duration-200">
            <ReviewerChecklist setActiveTab={handleTabChange} />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer setActiveTab={handleTabChange} />
    </div>
  );
}
