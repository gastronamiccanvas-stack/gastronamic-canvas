import React from 'react';
import { Camera, Cpu, Share2, ShieldCheck, Database, KeyRound, CheckCircle, Lock, Terminal } from 'lucide-react';
import { BOT_PIPELINE_STEPS, BRAND_INFO } from '../data/pinsData';

export const BotArchitecture: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#FAF9F6] text-[#2D2926] border-b-2 border-[#2D2926]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2">
            <span className="w-2 h-2 bg-[#E63946] rounded-full" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#5E5A56]">
              Architecture & Data Flow
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-light text-[#2D2926] tracking-tight">
            Pinterest Automation <span className="font-bold italic">Engine</span>
          </h2>
          <p className="text-[#5E5A56] text-sm sm:text-base leading-relaxed font-sans">
            Transparent breakdown of our ingestion pipeline: local culinary photography processing, sensory food analysis via an <strong>AI Vision API</strong>, and verified publishing to Pinterest API v5.
          </p>
        </div>

        {/* 4-Step Pipeline Flow Cards (Geometric Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BOT_PIPELINE_STEPS.map((step, idx) => (
            <div
              key={step.step}
              id={`pipeline-step-${step.step}`}
              className="relative p-6 bg-white border-2 border-[#2D2926] flex flex-col justify-between hover:border-[#E63946] transition-all"
            >
              {/* Step indicator number */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#2D2926]/10">
                <div className="w-10 h-10 bg-[#2D2926] text-white flex items-center justify-center">
                  {idx === 0 && <Camera className="w-5 h-5" />}
                  {idx === 1 && <Cpu className="w-5 h-5 text-[#E63946]" />}
                  {idx === 2 && <Share2 className="w-5 h-5" />}
                  {idx === 3 && <ShieldCheck className="w-5 h-5 text-emerald-400" />}
                </div>
                <span className="text-xs font-mono font-bold text-[#2D2926] px-2 py-0.5 bg-[#F2F1ED] border border-[#2D2926]/20">
                  STEP 0{step.step}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <h3 className="text-base font-bold text-[#2D2926]">
                  {step.title}
                </h3>
                <span className="inline-block text-[11px] font-mono font-bold text-[#E63946]">
                  {step.tech}
                </span>
                <p className="text-xs text-[#5E5A56] leading-relaxed font-sans pt-1">
                  {step.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#2D2926]/10 text-[11px] text-[#2D2926] font-bold flex items-center gap-1 font-mono">
                <CheckCircle className="w-3.5 h-3.5 text-[#E63946]" />
                <span>Verified Clean Signal</span>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Data Flow Diagram Box */}
        <div className="p-6 sm:p-10 bg-white border-2 border-[#2D2926] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#2D2926] pb-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2D2926] flex items-center gap-2">
                <Terminal className="w-5 h-5 text-[#E63946]" />
                End-to-End API Integration & Boundaries
              </h3>
              <p className="text-xs text-[#5E5A56] mt-1 font-mono">
                Stateless execution with zero persistent third-party storage.
              </p>
            </div>
            <span className="px-3.5 py-1 text-xs font-bold uppercase tracking-widest bg-[#2D2926] text-white shrink-0 self-start sm:self-auto">
              Stateless Sandbox
            </span>
          </div>

          {/* Diagram Nodes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Node 1 */}
            <div className="p-6 bg-[#FAF9F6] border-2 border-[#2D2926] space-y-3">
              <div className="flex items-center gap-2 text-[#2D2926] text-xs font-black uppercase tracking-wider">
                <Camera className="w-4 h-4 text-[#2D2926]" />
                <span>1. Creator Studio (Local)</span>
              </div>
              <p className="text-xs text-[#5E5A56] leading-relaxed">
                Original food images stored on local developer workstation. No public upload endpoints or user registration systems exist.
              </p>
              <div className="p-2.5 bg-white text-[11px] font-mono font-bold text-[#2D2926] border border-[#2D2926]">
                Payload: image/jpeg (raw bytes)
              </div>
            </div>

            {/* Node 2 */}
            <div className="p-6 bg-[#FAF9F6] border-2 border-[#2D2926] space-y-3">
              <div className="flex items-center gap-2 text-[#2D2926] text-xs font-black uppercase tracking-wider">
                <Cpu className="w-4 h-4 text-[#E63946]" />
                <span>2. AI Vision API</span>
              </div>
              <p className="text-xs text-[#5E5A56] leading-relaxed">
                Analyzes food geometry, colors, plating aesthetics, and recipe components to generate rich sensory text metadata and SEO hashtags.
              </p>
              <div className="p-2.5 bg-white text-[11px] font-mono font-bold text-[#E63946] border border-[#2D2926]">
                Output: JSON (title, desc, tags)
              </div>
            </div>

            {/* Node 3 */}
            <div className="p-6 bg-[#FAF9F6] border-2 border-[#2D2926] space-y-3">
              <div className="flex items-center gap-2 text-[#2D2926] text-xs font-black uppercase tracking-wider">
                <Share2 className="w-4 h-4 text-[#2D2926]" />
                <span>3. Pinterest API v5</span>
              </div>
              <p className="text-xs text-[#5E5A56] leading-relaxed">
                Executes authenticated <code className="text-[#E63946] font-bold">POST /v5/pins</code> to publish the recipe pin onto the verified account boards.
              </p>
              <div className="p-2.5 bg-[#2D2926] text-[11px] font-mono text-white border border-[#2D2926]">
                Destination: @{BRAND_INFO.pinterestHandle}
              </div>
            </div>

          </div>

          {/* Privacy & Security Guarantees */}
          <div className="p-5 bg-[#F2F1ED] border border-[#2D2926]/20 grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs">
            <div className="flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-[#E63946] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#2D2926] block">No Third-Party Access:</span>
                <span className="text-[#5E5A56]">Application is restricted solely to the developer's verified Pinterest profile.</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Database className="w-4 h-4 text-[#2D2926] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#2D2926] block">Zero Database Storage:</span>
                <span className="text-[#5E5A56]">No persistent user storage, analytics cookies, or behavioral profiling trackers.</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <KeyRound className="w-4 h-4 text-[#E63946] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#2D2926] block">Secure Token Handling:</span>
                <span className="text-[#5E5A56]">OAuth tokens stored in secure local environment, never exposed in client bundles.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
