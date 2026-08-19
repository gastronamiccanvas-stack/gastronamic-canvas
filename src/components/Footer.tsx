import React from 'react';
import { ShieldCheck, ExternalLink, Sparkles } from 'lucide-react';
import { BRAND_INFO } from '../data/pinsData';
import { ActiveTab } from '../types';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#2D2926] text-white border-t-2 border-[#2D2926] pt-16 pb-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              {/* Geometric Red Brand Mark */}
              <div className="w-9 h-9 bg-[#E63946] flex items-center justify-center rounded-sm shrink-0">
                <div className="w-4 h-4 border-2 border-white rotate-45" />
              </div>
              <div>
                <h3 className="text-xl font-black uppercase tracking-tighter italic text-white">
                  {BRAND_INFO.name}
                </h3>
                <p className="text-xs text-[#E63946] font-mono font-bold">
                  @{BRAND_INFO.pinterestHandle}
                </p>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed max-w-sm font-sans">
              An independent culinary creation brand and automated Pinterest publisher. Generating sensory recipe descriptions with an automated AI Vision API and publishing directly to our verified Pinterest boards.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/40 border border-stone-700 text-xs font-mono text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Zero-Data Collection Verified</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-stone-300">
              Developer Portal
            </h4>
            <ul className="space-y-2 text-xs text-stone-400 font-bold uppercase tracking-wider">
              <li>
                <button
                  id="footer-nav-overview"
                  onClick={() => setActiveTab('overview')}
                  className="hover:text-white transition-colors"
                >
                  Overview
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-pins"
                  onClick={() => setActiveTab('pins')}
                  className="hover:text-white transition-colors"
                >
                  Published Food Pins
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-architecture"
                  onClick={() => setActiveTab('architecture')}
                  className="hover:text-white transition-colors"
                >
                  Technology & Vision AI
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-reviewer"
                  onClick={() => setActiveTab('reviewer')}
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3 text-[#E63946]" />
                  Pinterest App Review Dossier
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & Public Disclosures */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-stone-300">
              Public Legal Disclosures
            </h4>
            <ul className="space-y-2 text-xs text-stone-400 font-bold uppercase tracking-wider">
              <li>
                <button
                  id="footer-nav-privacy"
                  onClick={() => setActiveTab('privacy')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-[#E63946]"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Privacy Policy for My Pinterest Bot
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-terms"
                  onClick={() => setActiveTab('terms')}
                  className="hover:text-white transition-colors"
                >
                  Terms of Service & API Usage
                </button>
              </li>
              <li className="pt-2 text-[11px] font-mono text-stone-400 lowercase">
                contact: <a href={`mailto:${BRAND_INFO.email}`} className="text-[#E63946] hover:underline font-bold">{BRAND_INFO.email}</a>
              </li>
              <li>
                <a
                  id="footer-pinterest-link"
                  href={BRAND_INFO.pinterestUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#E63946] hover:underline transition-colors text-xs"
                >
                  <span>Official Pinterest Account</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar (Matching Design HTML exactly) */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[10px] uppercase tracking-[0.3em] font-medium text-stone-400">
            &copy; {new Date().getFullYear()} {BRAND_INFO.name} / Developer Portal / All Rights Reserved
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-stone-400 font-bold">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
              Status: Operational
            </span>
            <span>API: Pinterest v5 / Vision Model</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
