import React from 'react';
import { Shield, Sparkles, ExternalLink, Bot, BookOpen, Layers } from 'lucide-react';
import { ActiveTab } from '../types';
import { BRAND_INFO } from '../data/pinsData';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-[#2D2926] text-[#2D2926] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Entity Name */}
          <div 
            id="nav-brand-logo"
            onClick={() => setActiveTab('overview')}
            className="flex items-center gap-3.5 cursor-pointer group"
          >
            {/* Geometric Red Brand Mark */}
            <div className="relative w-10 h-10 bg-[#E63946] flex items-center justify-center rounded-sm shrink-0 shadow-sm group-hover:scale-105 transition-transform">
              <div className="w-5 h-5 border-2 border-white rotate-45 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tighter uppercase italic text-[#2D2926]">
                  {BRAND_INFO.name}
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-none text-[9px] font-bold uppercase tracking-widest bg-[#2D2926] text-white">
                  Developer Portal
                </span>
              </div>
              <p className="text-[11px] text-[#5E5A56] font-mono uppercase tracking-wider">
                Automated Curation & Pinterest Bot
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links (Geometric Uppercase Tracking-widest) */}
          <nav className="hidden md:flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest">
            <button
              id="nav-tab-overview"
              onClick={() => setActiveTab('overview')}
              className={`px-3.5 py-2 rounded-none transition-all ${
                activeTab === 'overview'
                  ? 'bg-[#2D2926] text-white'
                  : 'text-[#5E5A56] hover:text-[#2D2926] hover:bg-[#F2F1ED]'
              }`}
            >
              Overview
            </button>
            <button
              id="nav-tab-pins"
              onClick={() => setActiveTab('pins')}
              className={`px-3.5 py-2 rounded-none transition-all flex items-center gap-1.5 ${
                activeTab === 'pins'
                  ? 'bg-[#2D2926] text-white'
                  : 'text-[#5E5A56] hover:text-[#2D2926] hover:bg-[#F2F1ED]'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-[#E63946]" />
              Food Pins
            </button>
            <button
              id="nav-tab-architecture"
              onClick={() => setActiveTab('architecture')}
              className={`px-3.5 py-2 rounded-none transition-all flex items-center gap-1.5 ${
                activeTab === 'architecture'
                  ? 'bg-[#2D2926] text-white'
                  : 'text-[#5E5A56] hover:text-[#2D2926] hover:bg-[#F2F1ED]'
              }`}
            >
              <Bot className="w-3.5 h-3.5 text-[#2D2926]" />
              Technology
            </button>
            <button
              id="nav-tab-privacy"
              onClick={() => setActiveTab('privacy')}
              className={`px-3.5 py-2 rounded-none transition-all flex items-center gap-1.5 ${
                activeTab === 'privacy'
                  ? 'bg-[#E63946] text-white font-black'
                  : 'text-[#E63946] hover:bg-[#E63946]/10'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              Privacy Policy
            </button>
            <button
              id="nav-tab-terms"
              onClick={() => setActiveTab('terms')}
              className={`px-3.5 py-2 rounded-none transition-all flex items-center gap-1.5 ${
                activeTab === 'terms'
                  ? 'bg-[#2D2926] text-white'
                  : 'text-[#5E5A56] hover:text-[#2D2926] hover:bg-[#F2F1ED]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Terms
            </button>
            <button
              id="nav-tab-reviewer"
              onClick={() => setActiveTab('reviewer')}
              className={`ml-2 px-3.5 py-2 rounded-none text-xs font-bold uppercase tracking-widest border border-[#2D2926] transition-all flex items-center gap-1.5 ${
                activeTab === 'reviewer'
                  ? 'bg-[#2D2926] text-white'
                  : 'bg-white text-[#2D2926] hover:bg-[#FAF9F6]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E63946]" />
              App Review Sheet
            </button>
          </nav>

          {/* Pinterest External Button */}
          <div className="flex items-center gap-2">
            <a
              id="nav-pinterest-external-btn"
              href={BRAND_INFO.pinterestUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-none text-xs font-bold uppercase tracking-wider bg-white text-[#E63946] border border-[#E63946] hover:bg-[#E63946] hover:text-white transition-colors"
            >
              <span>Pinterest</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Mobile Sub-Navigation */}
        <div className="md:hidden flex items-center gap-2 overflow-x-auto py-2.5 border-t border-[#2D2926]/20 no-scrollbar text-xs font-bold uppercase tracking-wider">
          <button
            id="mobile-nav-overview"
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-none whitespace-nowrap ${
              activeTab === 'overview' ? 'bg-[#2D2926] text-white' : 'bg-[#F2F1ED] text-[#5E5A56]'
            }`}
          >
            Overview
          </button>
          <button
            id="mobile-nav-pins"
            onClick={() => setActiveTab('pins')}
            className={`px-3 py-1.5 rounded-none whitespace-nowrap ${
              activeTab === 'pins' ? 'bg-[#2D2926] text-white' : 'bg-[#F2F1ED] text-[#5E5A56]'
            }`}
          >
            Food Pins
          </button>
          <button
            id="mobile-nav-architecture"
            onClick={() => setActiveTab('architecture')}
            className={`px-3 py-1.5 rounded-none whitespace-nowrap ${
              activeTab === 'architecture' ? 'bg-[#2D2926] text-white' : 'bg-[#F2F1ED] text-[#5E5A56]'
            }`}
          >
            Technology
          </button>
          <button
            id="mobile-nav-privacy"
            onClick={() => setActiveTab('privacy')}
            className={`px-3 py-1.5 rounded-none whitespace-nowrap ${
              activeTab === 'privacy' ? 'bg-[#E63946] text-white' : 'bg-[#FAF9F6] text-[#E63946] border border-[#E63946]'
            }`}
          >
            Privacy
          </button>
          <button
            id="mobile-nav-terms"
            onClick={() => setActiveTab('terms')}
            className={`px-3 py-1.5 rounded-none whitespace-nowrap ${
              activeTab === 'terms' ? 'bg-[#2D2926] text-white' : 'bg-[#F2F1ED] text-[#5E5A56]'
            }`}
          >
            Terms
          </button>
          <button
            id="mobile-nav-reviewer"
            onClick={() => setActiveTab('reviewer')}
            className={`px-3 py-1.5 rounded-none whitespace-nowrap ${
              activeTab === 'reviewer' ? 'bg-[#2D2926] text-white' : 'bg-white text-[#2D2926] border border-[#2D2926]'
            }`}
          >
            Reviewer
          </button>
        </div>
      </div>
    </header>
  );
};
