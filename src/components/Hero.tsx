import React from 'react';
import { ShieldCheck, Cpu, Share2, ArrowRight, BookOpen, Layers } from 'lucide-react';
import { BRAND_INFO } from '../data/pinsData';
import { ActiveTab } from '../types';

interface HeroProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const Hero: React.FC<HeroProps> = ({ setActiveTab }) => {
  return (
    <section className="bg-[#FAF9F6] text-[#2D2926] border-b-2 border-[#2D2926]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Column: Editorial Statement & Technology Badges */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-between lg:border-r-2 lg:border-[#2D2926] space-y-10">
            
            <div className="space-y-6">
              {/* Category Eyebrow */}
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#E63946] rounded-full" />
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#5E5A56]">
                  Developer & Automation Portal
                </span>
              </div>

              {/* Main Headline (Geometric Balance Theme) */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light leading-[0.95] tracking-tight text-[#2D2926]">
                The Art of <br />
                <span className="font-bold italic">Automated</span><br />
                Curation.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#5E5A56] max-w-xl font-sans">
                <strong>{BRAND_INFO.name}</strong> is a dedicated developer entity bridging artisanal culinary photography with global inspiration platforms. Our custom Pinterest automation engine pairs original dish photography with an advanced <strong>AI Vision API</strong> to generate sensory recipe descriptions and publish directly to our verified Pinterest profile <strong className="text-[#E63946]">@{BRAND_INFO.pinterestHandle}</strong>.
              </p>
            </div>

            {/* Architectural Technology Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="bg-[#2D2926] text-white p-6 aspect-[16/9] sm:aspect-video flex flex-col justify-end">
                <span className="text-[10px] uppercase tracking-widest text-stone-400 mb-1">
                  Powered by
                </span>
                <span className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-[#E63946]" />
                  AI Vision API
                </span>
              </div>

              <div className="border-2 border-[#2D2926] bg-white p-6 aspect-[16/9] sm:aspect-video flex flex-col justify-end">
                <span className="text-[10px] uppercase tracking-widest text-[#E63946] font-bold mb-1">
                  Verified Platform
                </span>
                <span className="text-lg sm:text-xl font-bold tracking-tight text-[#2D2926] flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-[#2D2926]" />
                  Pinterest API v5
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-explore-pins-btn"
                onClick={() => setActiveTab('pins')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#2D2926] hover:bg-[#1f1c1a] text-white font-bold text-xs uppercase tracking-widest transition-all"
              >
                <Layers className="w-4 h-4 text-[#E63946]" />
                <span>Explore Food Pins</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                id="hero-privacy-btn"
                onClick={() => setActiveTab('privacy')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E63946] hover:bg-[#d62839] text-white font-bold text-xs uppercase tracking-widest transition-all"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Privacy Policy</span>
              </button>

              <button
                id="hero-pipeline-btn"
                onClick={() => setActiveTab('architecture')}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-white hover:bg-[#F2F1ED] text-[#2D2926] border border-[#2D2926] text-xs font-bold uppercase tracking-widest transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <span>Technology</span>
              </button>
            </div>

          </div>

          {/* Right Column: Live Visual Stream & Direct Compliance Box */}
          <div className="lg:col-span-5 flex flex-col bg-[#FAF9F6]">
            
            {/* Top Right: Live Visual Stream */}
            <div className="p-8 sm:p-10 bg-[#F2F1ED] border-b-2 border-[#2D2926]">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#2D2926] flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#E63946] rounded-full" />
                  Live Visual Stream
                </h2>
                <span className="text-[10px] font-mono font-bold uppercase text-[#5E5A56]">
                  @{BRAND_INFO.pinterestHandle}
                </span>
              </div>

              {/* 2x2 Clean Food Pin Thumbnail Preview */}
              <div className="grid grid-cols-2 gap-3.5">
                <div className="bg-white border border-[#2D2926]/20 p-2 shadow-sm group">
                  <div className="w-full aspect-square overflow-hidden bg-stone-200">
                    <img
                      src="/src/assets/images/logo_gourmet_dish_1787159775711.jpg"
                      alt="Gourmet Plating"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#2D2926] mt-2 truncate">
                    Plating Arts
                  </p>
                </div>

                <div className="bg-white border border-[#2D2926]/20 p-2 shadow-sm group">
                  <div className="w-full aspect-square overflow-hidden bg-stone-200">
                    <img
                      src="/src/assets/images/spicy_ramen_noodles_1787159790185.jpg"
                      alt="Spicy Chili Noodles"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#2D2926] mt-2 truncate">
                    Street Noodles
                  </p>
                </div>

                <div className="bg-white border border-[#2D2926]/20 p-2 shadow-sm group">
                  <div className="w-full aspect-square overflow-hidden bg-stone-200">
                    <img
                      src="/src/assets/images/cheesy_baked_pasta_1787159817507.jpg"
                      alt="Taco Spaghetti"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#2D2926] mt-2 truncate">
                    Baked Pasta
                  </p>
                </div>

                <div className="bg-white border border-[#2D2926]/20 p-2 shadow-sm group">
                  <div className="w-full aspect-square overflow-hidden bg-stone-200">
                    <img
                      src="/src/assets/images/artisan_egg_skillet_1787159839931.jpg"
                      alt="Egg Skillet"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#2D2926] mt-2 truncate">
                    Skillets
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Right: Direct Compliance & Pinterest Bot Disclosure */}
            <div className="p-8 sm:p-10 bg-white flex-1 flex flex-col justify-between space-y-6">
              <div>
                <div className="mb-4">
                  <h2 className="text-xs font-black uppercase tracking-widest mb-1 border-b-2 border-[#2D2926] pb-1 inline-block text-[#2D2926]">
                    Compliance Disclosure
                  </h2>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#E63946] mt-1.5 font-mono">
                    Registered Developer: {BRAND_INFO.developerName}
                  </p>
                </div>

                {/* Left-thick-bordered Quote (Geometric Balance Core Layout) */}
                <div className="bg-[#FAF9F6] p-5 border-l-4 border-[#2D2926] space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#2D2926]">
                    Privacy Policy for Pinterest Bot
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[#5E5A56] italic font-serif">
                    "This app is a personal automation tool. It does not collect or share any user data. It only uses an AI Vision API to generate descriptions for my local images and the Pinterest API to upload them to my own account."
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[11px] font-mono text-[#5E5A56] pt-2 border-t border-[#2D2926]/20">
                <div>
                  <span className="block text-[10px] uppercase font-bold text-[#2D2926]">Storage Policy:</span>
                  <span>Zero-Data Retention</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-[#2D2926]">OAuth Scopes:</span>
                  <span>pins:write, boards:read</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
