import React from 'react';
import { ShieldCheck, Lock, Mail, CheckCircle2, Globe, FileText, Printer, ArrowLeft } from 'lucide-react';
import { BRAND_INFO } from '../data/pinsData';
import { ActiveTab } from '../types';

interface PrivacyPolicyProps {
  setActiveTab?: (tab: ActiveTab) => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ setActiveTab }) => {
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
              id="privacy-back-btn"
              onClick={() => setActiveTab('overview')}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5E5A56] hover:text-[#2D2926] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Overview</span>
            </button>
          )}

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#5E5A56] font-mono font-bold">
              Static URL: /privacy
            </span>
            <button
              id="privacy-print-btn"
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
              Public Compliance Disclosure
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#2D2926]">
            Privacy Policy for <span className="font-bold italic">My Pinterest Bot</span>
          </h1>
          <p className="text-xs font-mono font-bold uppercase text-[#5E5A56]">
            Entity: {BRAND_INFO.name} • Effective Date: {BRAND_INFO.updatedDate} • Version 1.2
          </p>
        </div>

        {/* Core Statement Box (Geometric Balance Key Element) */}
        <div className="p-6 sm:p-8 bg-white border-2 border-[#2D2926] shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase tracking-widest text-[#E63946] border-b border-[#2D2926] pb-0.5">
              Core Declaration of Personal Automation
            </span>
          </div>
          <blockquote className="bg-[#FAF9F6] p-6 border-l-4 border-[#2D2926] text-[#2D2926] font-serif text-lg sm:text-xl leading-relaxed italic">
            "This app is a personal automation tool. It does not collect or share any user data. It only uses an AI Vision API to generate descriptions for my local images and the Pinterest API to upload them to my own account."
          </blockquote>
        </div>

        {/* Comprehensive Policy Sections */}
        <div className="space-y-10 text-[#5E5A56] text-sm sm:text-base leading-relaxed font-sans bg-white p-8 sm:p-12 border-2 border-[#2D2926]">
          
          {/* Section 1: Overview & Scope */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#2D2926] flex items-center gap-2 border-b border-[#2D2926]/20 pb-2">
              <FileText className="w-5 h-5 text-[#E63946]" />
              1. Overview & Application Scope
            </h2>
            <p>
              This Privacy Policy applies to the Pinterest automation application (the "Bot" or "Tool") developed and operated by <strong className="text-[#2D2926]">{BRAND_INFO.name}</strong>. The application is built solely as a personal content management and publishing utility for our brand's official Pinterest presence (<code className="text-[#E63946] font-bold">@{BRAND_INFO.pinterestHandle}</code>).
            </p>
            <p>
              This application is <strong className="text-[#2D2926]">not a multi-tenant service, public consumer software, or SaaS product</strong>. It does not offer user registration, logins, or interactive user accounts to the general public.
            </p>
          </section>

          {/* Section 2: Zero Data Collection */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#2D2926] flex items-center gap-2 border-b border-[#2D2926]/20 pb-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              2. Information We Do Not Collect (Zero-Data Policy)
            </h2>
            <p>
              Because this application operates solely as an internal creator tool for our own culinary studio assets:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#2D2926]">No End-User Data:</strong> We do not collect, solicit, store, or process any Personally Identifiable Information (PII) from Pinterest users or visitors (such as names, email addresses, IP addresses, location data, or device identifiers).
              </li>
              <li>
                <strong className="text-[#2D2926]">No Analytics or Tracking Cookies:</strong> The application does not deploy advertising trackers, tracking pixels, behavioral cookies, or commercial telemetry engines.
              </li>
              <li>
                <strong className="text-[#2D2926]">No Third-Party User Data Access:</strong> The bot does not scrape, harvest, or aggregate user profiles, boards, comments, or private messages from other Pinterest community members.
              </li>
            </ul>
          </section>

          {/* Section 3: AI Vision Processing */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#2D2926] flex items-center gap-2 border-b border-[#2D2926]/20 pb-2">
              <Globe className="w-5 h-5 text-[#2D2926]" />
              3. AI Vision Processing
            </h2>
            <p>
              The bot integrates with an automated <strong className="text-[#2D2926]">AI Vision Model</strong> to perform sensory and aesthetic culinary analysis on our locally captured food photography.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-[#2D2926]">Input Data:</strong> Only raw visual pixels of our local food photography are processed.
              </li>
              <li>
                <strong className="text-[#2D2926]">Processing Purpose:</strong> The AI model generates descriptive recipe titles, flavor notes, cooking parameters, and Pinterest search keywords.
              </li>
              <li>
                <strong className="text-[#2D2926]">No PII Transmitted:</strong> No human faces, personal documents, or sensitive metadata are included in the images or requests sent to the vision engine.
              </li>
            </ul>
          </section>

          {/* Section 4: Pinterest API Integration */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#2D2926] flex items-center gap-2 border-b border-[#2D2926]/20 pb-2">
              <Lock className="w-5 h-5 text-[#E63946]" />
              4. Pinterest API v5 Integration & Permissions
            </h2>
            <p>
              The bot interacts with the <strong className="text-[#2D2926]">Pinterest API v5</strong> strictly under the authorization granted by our own developer account.
            </p>
            <div className="p-4 bg-[#FAF9F6] border-2 border-[#2D2926] space-y-2 font-mono text-xs text-[#2D2926]">
              <h4 className="font-bold uppercase tracking-wider text-[#E63946]">
                Requested API Scopes:
              </h4>
              <ul className="space-y-1">
                <li>• <strong>pins:read</strong> — Verify published status and inspect post metrics on own account.</li>
                <li>• <strong>pins:write</strong> — Create and publish culinary pins with recipe descriptions.</li>
                <li>• <strong>boards:read</strong> — Locate and select appropriate thematic recipe boards.</li>
                <li>• <strong>boards:write</strong> — Establish new food boards as new recipe categories are introduced.</li>
                <li>• <strong>user_accounts:read</strong> — Authenticate own profile identity during scheduled runs.</li>
              </ul>
            </div>
          </section>

          {/* Section 5: Data Retention & Security */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#2D2926] flex items-center gap-2 border-b border-[#2D2926]/20 pb-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              5. Data Retention, Ephemeral Processing & Security
            </h2>
            <p>
              Execution runs are entirely stateless. Once the generated description and image payload are posted to Pinterest via the API, in-memory caches are purged immediately. We maintain zero external databases storing third-party data.
            </p>
          </section>

          {/* Section 6: Developer Contact Information */}
          <section className="space-y-3 pt-4 border-t-2 border-[#2D2926]">
            <h2 className="text-xl sm:text-2xl font-bold text-[#2D2926] flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#E63946]" />
              6. Contact & Developer Verification
            </h2>
            <p>
              For legal inquiries or developer verification:
            </p>
            <div className="p-5 bg-[#FAF9F6] border border-[#2D2926]/20 space-y-1.5 text-xs sm:text-sm font-sans">
              <p><strong className="text-[#2D2926]">Registered Entity:</strong> {BRAND_INFO.name}</p>
              <p><strong className="text-[#2D2926]">Developer Contact:</strong> <a href={`mailto:${BRAND_INFO.email}`} className="text-[#E63946] font-bold hover:underline">{BRAND_INFO.email}</a></p>
              <p><strong className="text-[#2D2926]">Official Pinterest Account:</strong> <a href={BRAND_INFO.pinterestUrl} target="_blank" rel="noreferrer" className="text-[#E63946] font-bold hover:underline">{BRAND_INFO.pinterestUrl}</a></p>
            </div>
          </section>

        </div>

      </div>
    </article>
  );
};
