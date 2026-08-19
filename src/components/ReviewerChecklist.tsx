import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, Copy, Check, Sparkles, Key, FileCheck } from 'lucide-react';
import { REVIEWER_VERIFICATION_DATA, BRAND_INFO } from '../data/pinsData';
import { ActiveTab } from '../types';

interface ReviewerChecklistProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const ReviewerChecklist: React.FC<ReviewerChecklistProps> = ({ setActiveTab }) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(id);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const reviewApplicationSummary = `Application Name: Gastronomic Canvas Pinterest Bot
Developer / Entity Name: Gastronomic Canvas
Contact Email: gastronamiccanvas@gmail.com
Developer Landing Page URL: https://ais-dev-wrok2vzfy7qgrqu2cw3cpg-771522970197.asia-southeast1.run.app
Privacy Policy URL: https://ais-dev-wrok2vzfy7qgrqu2cw3cpg-771522970197.asia-southeast1.run.app/#privacy
Target Pinterest Profile: https://pinterest.com/gastronamiccanvas

App Description & Purpose:
This app is a personal creator automation tool. It does not collect or share any user data. It only uses an AI Vision API to generate descriptions for my local culinary images and the Pinterest API to upload them to my own account.

Requested Scopes:
- pins:read (Verify published status and retrieve own pin metrics)
- pins:write (Publish food photography pins with AI Vision generated recipe descriptions)
- boards:read (Select appropriate food recipe boards)
- boards:write (Create new culinary category boards)
- user_accounts:read (Authenticate own profile identity during scheduled automated runs)`;

  return (
    <section className="py-16 sm:py-20 bg-[#FAF9F6] text-[#2D2926] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#2D2926] pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#E63946] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#5E5A56]">
                Developer Verification Dossier
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-[#2D2926]">
              Pinterest App <span className="font-bold italic">Review Dossier</span>
            </h1>
            <p className="text-sm text-[#5E5A56] font-sans">
              Dedicated worksheet prepared for Pinterest App Reviewers evaluating credentials for <strong className="text-[#2D2926]">{BRAND_INFO.name}</strong>.
            </p>
          </div>

          <button
            id="copy-full-review-summary-btn"
            onClick={() => copyToClipboard(reviewApplicationSummary, 'full')}
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#2D2926] hover:bg-[#E63946] text-white text-xs font-bold uppercase tracking-widest transition-colors shrink-0 shadow-sm"
          >
            {copiedSection === 'full' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copiedSection === 'full' ? 'Copied Dossier' : 'Copy Submission Summary'}</span>
          </button>
        </div>

        {/* 3 Core Pinterest Signals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Signal 1 */}
          <div className="p-6 bg-white border-2 border-[#2D2926] space-y-3">
            <div className="w-10 h-10 bg-[#2D2926] text-white flex items-center justify-center">
              <FileCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#2D2926]">
              1. Professionalism & Entity
            </h3>
            <p className="text-xs text-[#5E5A56] leading-relaxed">
              Standalone, dedicated website hosted on live container infrastructure explaining the complete culinary automation service and showcasing live pins.
            </p>
            <div className="text-[11px] text-[#E63946] font-mono font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Passed Signal
            </div>
          </div>

          {/* Signal 2 */}
          <div className="p-6 bg-white border-2 border-[#2D2926] space-y-3">
            <div className="w-10 h-10 bg-[#E63946] text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#2D2926]">
              2. Ownership & Verification
            </h3>
            <p className="text-xs text-[#5E5A56] leading-relaxed">
              Direct linkage between developer entity (Gastronomic Canvas), owner email (<span className="text-[#2D2926] font-bold">{BRAND_INFO.email}</span>), and Pinterest account (<span className="text-[#2D2926] font-bold">@{BRAND_INFO.pinterestHandle}</span>).
            </p>
            <div className="text-[11px] text-[#E63946] font-mono font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Verified Identity
            </div>
          </div>

          {/* Signal 3 */}
          <div className="p-6 bg-white border-2 border-[#2D2926] space-y-3">
            <div className="w-10 h-10 bg-[#2D2926] text-white flex items-center justify-center">
              <Key className="w-5 h-5 text-[#E63946]" />
            </div>
            <h3 className="text-base font-bold text-[#2D2926]">
              3. Public Disclosure
            </h3>
            <p className="text-xs text-[#5E5A56] leading-relaxed">
              Static, public, crawlable Privacy Policy and Terms accessible without authentication, detailing zero-data collection and AI Vision description generation.
            </p>
            <div className="text-[11px] text-[#E63946] font-mono font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Static & Crawlable
            </div>
          </div>

        </div>

        {/* Scopes Table */}
        <div className="p-6 sm:p-8 bg-white border-2 border-[#2D2926] space-y-6">
          <div>
            <h3 className="text-xl font-bold text-[#2D2926] flex items-center gap-2">
              <Key className="w-5 h-5 text-[#E63946]" />
              Requested Pinterest API v5 Scopes & Business Justifications
            </h3>
            <p className="text-xs text-[#5E5A56] mt-1 font-mono">
              Every requested permission corresponds directly to our personal bot's functionality.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse font-sans">
              <thead>
                <tr className="border-b-2 border-[#2D2926] text-[#2D2926] font-mono uppercase tracking-wider font-bold">
                  <th className="py-3 px-4">OAuth Scope</th>
                  <th className="py-3 px-4">Functional Purpose</th>
                  <th className="py-3 px-4">Data Access Boundary</th>
                </tr>
              </thead>
              <tbody className="divide-y border-b border-[#2D2926]/20 text-[#5E5A56]">
                {REVIEWER_VERIFICATION_DATA.requiredScopes.map((scopeItem, idx) => (
                  <tr key={idx} className="hover:bg-[#FAF9F6] transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#E63946]">
                      {scopeItem.scope}
                    </td>
                    <td className="py-3.5 px-4 font-sans text-[#2D2926]">
                      {scopeItem.purpose}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-[#2D2926]">
                      Restricted to @{BRAND_INFO.pinterestHandle} (Owner Only)
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Fast Jump Card */}
        <div className="p-6 sm:p-8 bg-[#F2F1ED] border-2 border-[#2D2926] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-[#2D2926]">
              Inspect Legal Documentation or Test the Sandbox
            </h4>
            <p className="text-xs text-[#5E5A56]">
              Directly review the full Privacy Policy or execute the live AI Vision pipeline simulator.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="reviewer-jump-privacy-btn"
              onClick={() => setActiveTab('privacy')}
              className="px-5 py-3 text-xs font-bold uppercase tracking-widest bg-[#E63946] hover:bg-[#d62839] text-white transition-colors shadow-sm"
            >
              Privacy Policy
            </button>
            <button
              id="reviewer-jump-pipeline-btn"
              onClick={() => setActiveTab('architecture')}
              className="px-5 py-3 text-xs font-bold uppercase tracking-widest bg-white hover:bg-[#FAF9F6] text-[#2D2926] border border-[#2D2926] transition-colors"
            >
              Pipeline Demo
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
