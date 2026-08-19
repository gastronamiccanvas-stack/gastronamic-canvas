import React from 'react';
import { Mail, ArrowLeft, Printer } from 'lucide-react';
import { BRAND_INFO } from '../data/pinsData';
import { ActiveTab } from '../types';

interface TermsOfServiceProps {
  setActiveTab?: (tab: ActiveTab) => void;
}

export const TermsOfService: React.FC<TermsOfServiceProps> = ({ setActiveTab }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <article className="py-16 sm:py-20 bg-[#FAF9F6] text-[#2D2926] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Navigation & Controls */}
        <div className="flex items-center justify-between border-b-2 border-[#2D2926] pb-4">
          {setActiveTab && (
            <button
              id="terms-back-btn"
              onClick={() => setActiveTab('overview')}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5E5A56] hover:text-[#2D2926] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Overview</span>
            </button>
          )}

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#5E5A56] font-mono font-bold">
              Static URL: /terms
            </span>
            <button
              id="terms-print-btn"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider bg-white text-[#2D2926] border border-[#2D2926] hover:bg-[#F2F1ED] transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Document
            </button>
          </div>
        </div>

        {/* Header Title */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#E63946] rounded-full" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#5E5A56]">
              Developer Legal Framework
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#2D2926]">
            Terms of <span className="font-bold italic">Service</span>
          </h1>
          <p className="text-xs font-mono font-bold uppercase text-[#5E5A56]">
            Entity: {BRAND_INFO.name} • Effective Date: {BRAND_INFO.updatedDate}
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-8 text-[#5E5A56] text-sm sm:text-base leading-relaxed font-sans bg-white p-8 sm:p-12 border-2 border-[#2D2926]">
          
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#2D2926] border-b border-[#2D2926]/20 pb-2">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing the website and technical resources of <strong className="text-[#2D2926]">{BRAND_INFO.name}</strong>, you agree to comply with and be bound by these Terms of Service. These terms govern the operation of our website, our automated Pinterest content pipeline, and associated developer tools.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#2D2926] border-b border-[#2D2926]/20 pb-2">
              2. Nature of the Personal Automation Application
            </h2>
            <p>
              {BRAND_INFO.name} operates a personal creator automation bot designed specifically to curate food recipes, analyze original culinary photography via an AI Vision Model, and publish pins to our verified Pinterest account (<code className="text-[#E63946] font-bold">@{BRAND_INFO.pinterestHandle}</code>).
            </p>
            <p>
              The tool is strictly internal to our culinary creation workflow and is not licensed for public commercial SaaS resale or multi-user accounts.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#2D2926] border-b border-[#2D2926]/20 pb-2">
              3. Compliance with Pinterest Developer Policies
            </h2>
            <p>
              Our application adheres strictly to the official Pinterest Developer Guidelines and API Terms of Service, including standard rate limits, high-quality content curation, and zero scraping of community data.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#2D2926] border-b border-[#2D2926]/20 pb-2">
              4. Intellectual Property
            </h2>
            <p>
              All original culinary imagery, food compositions, recipe text, brand graphics, and software code on this website are the proprietary property of {BRAND_INFO.name}.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t-2 border-[#2D2926]">
            <h2 className="text-xl sm:text-2xl font-bold text-[#2D2926] flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#E63946]" />
              5. Contact & Legal Verification
            </h2>
            <div className="p-4 bg-[#FAF9F6] border border-[#2D2926]/20 space-y-1 text-xs sm:text-sm">
              <p><strong className="text-[#2D2926]">Legal Entity:</strong> {BRAND_INFO.name}</p>
              <p><strong className="text-[#2D2926]">Email:</strong> <a href={`mailto:${BRAND_INFO.email}`} className="text-[#E63946] font-bold hover:underline">{BRAND_INFO.email}</a></p>
              <p><strong className="text-[#2D2926]">Pinterest Account:</strong> <a href={BRAND_INFO.pinterestUrl} target="_blank" rel="noreferrer" className="text-[#E63946] font-bold hover:underline">{BRAND_INFO.pinterestUrl}</a></p>
            </div>
          </section>

        </div>

      </div>
    </article>
  );
};
