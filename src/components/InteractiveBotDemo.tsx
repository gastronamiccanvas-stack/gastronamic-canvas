import React, { useState } from 'react';
import { Play, CheckCircle2, RefreshCw, Cpu, Share2, Shield, FileCode, Check } from 'lucide-react';
import { INITIAL_PINS, BRAND_INFO } from '../data/pinsData';
import { PinItem } from '../types';

export const InteractiveBotDemo: React.FC = () => {
  const [selectedSample, setSelectedSample] = useState<PinItem>(INITIAL_PINS[0]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [hasCompleted, setHasCompleted] = useState<boolean>(false);
  const [copiedPayload, setCopiedPayload] = useState<boolean>(false);

  const handleRunSimulation = () => {
    setIsProcessing(true);
    setHasCompleted(false);
    setCurrentStep(1);

    setTimeout(() => {
      setCurrentStep(2);
      setTimeout(() => {
        setCurrentStep(3);
        setTimeout(() => {
          setCurrentStep(4);
          setIsProcessing(false);
          setHasCompleted(true);
        }, 800);
      }, 900);
    }, 700);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsProcessing(false);
    setHasCompleted(false);
  };

  const simulatedPayload = {
    board_id: "771829014529381",
    title: selectedSample.title,
    description: `${selectedSample.description} \n\nTags: ${selectedSample.tags.join(' ')}`,
    link: "https://gastronomiccanvas.com/recipes",
    media_source: {
      source_type: "image_url",
      url: selectedSample.imageUrl
    },
    alt_text: `Gastronomic Canvas culinary food photography of ${selectedSample.title}`
  };

  const copyPayload = () => {
    navigator.clipboard.writeText(JSON.stringify(simulatedPayload, null, 2));
    setCopiedPayload(true);
    setTimeout(() => setCopiedPayload(false), 2000);
  };

  return (
    <section className="py-16 sm:py-20 bg-[#F2F1ED] text-[#2D2926] border-b-2 border-[#2D2926]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b-2 border-[#2D2926]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 bg-[#E63946] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#5E5A56]">
                Interactive Reviewer Sandbox
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-[#2D2926] tracking-tight">
              Live Bot Pipeline <span className="font-bold italic">Simulator</span>
            </h2>
            <p className="text-[#5E5A56] text-sm sm:text-base mt-2 max-w-2xl font-sans">
              Test the end-to-end automation cycle: select an artisanal food photograph, execute the <strong>AI Vision</strong> description generator, and inspect the formatted Pinterest API v5 upload payload.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="sim-reset-btn"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider bg-white text-[#2D2926] border border-[#2D2926] hover:bg-[#FAF9F6] transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset Demo
            </button>
          </div>
        </div>

        {/* Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Input Selection */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#2D2926]">
              1. Choose Local Food Photo (Studio Ingestion)
            </h3>
            
            <div className="grid grid-cols-2 gap-3">
              {INITIAL_PINS.map((pin) => (
                <button
                  key={pin.id}
                  id={`sim-sample-btn-${pin.id}`}
                  onClick={() => {
                    setSelectedSample(pin);
                    handleReset();
                  }}
                  className={`p-3 text-left flex flex-col gap-2 transition-all border-2 ${
                    selectedSample.id === pin.id
                      ? 'bg-white border-[#E63946] shadow-sm'
                      : 'bg-[#FAF9F6] border-[#2D2926]/20 hover:border-[#2D2926]'
                  }`}
                >
                  <div className="relative aspect-video overflow-hidden bg-stone-200 border border-[#2D2926]/10">
                    <img
                      src={pin.imageUrl}
                      alt={pin.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-[#2D2926] line-clamp-1">
                      {pin.title}
                    </p>
                    <p className="text-[10px] text-[#5E5A56] font-mono uppercase">
                      Category: {pin.category}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Run Action Button */}
            <div className="pt-2">
              <button
                id="sim-run-pipeline-btn"
                onClick={handleRunSimulation}
                disabled={isProcessing}
                className={`w-full py-4 px-6 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all border-2 border-[#2D2926] shadow-md ${
                  isProcessing
                    ? 'bg-[#5E5A56] text-white cursor-not-allowed'
                    : 'bg-[#E63946] hover:bg-[#d62839] text-white'
                }`}
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    Executing Pipeline Stages...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-white" />
                    Run AI Vision & Pinterest Formatter
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Live Execution Output & Verification Terminal */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#2D2926] flex items-center justify-between">
              <span>2. Execution Log & Formatted Pin Payload</span>
              <span className="text-[11px] font-mono text-[#5E5A56]">Stateless Runtime</span>
            </h3>

            {/* Terminal Window with Geometric Contrast */}
            <div className="border-2 border-[#2D2926] bg-[#2D2926] text-stone-200 overflow-hidden font-mono text-xs shadow-xl">
              
              {/* Terminal Titlebar */}
              <div className="px-5 py-3 bg-[#1f1c1a] border-b border-stone-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-[#E63946]" />
                  <div className="w-2.5 h-2.5 bg-[#FAF9F6]" />
                  <div className="w-2.5 h-2.5 bg-emerald-400" />
                  <span className="ml-2 text-stone-300 text-[11px] uppercase tracking-wider font-bold">
                    gastronomic-daemon-v1.2
                  </span>
                </div>
                <span className="text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5" /> Zero-Data Verified
                </span>
              </div>

              {/* Terminal Body */}
              <div className="p-5 space-y-4 min-h-[290px] bg-[#2D2926]">
                
                {/* Step 1 Log */}
                <div className={`flex items-start gap-3 transition-opacity ${currentStep >= 1 ? 'opacity-100' : 'opacity-25'}`}>
                  <span className="text-stone-400 font-bold">[01]</span>
                  <div>
                    <p className="text-white font-bold">
                      Reading local food photography binary: <span className="text-amber-300">/dishes/{selectedSample.category}.jpg</span>
                    </p>
                    <p className="text-[11px] text-stone-400 mt-0.5">
                      ✓ Image verified (1080x1440 RGB JPEG, Zero EXIF user metadata)
                    </p>
                  </div>
                </div>

                {/* Step 2 Log */}
                <div className={`flex items-start gap-3 transition-opacity ${currentStep >= 2 ? 'opacity-100' : 'opacity-25'}`}>
                  <span className="text-[#E63946] font-bold">[02]</span>
                  <div>
                    <p className="text-white font-bold flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-[#E63946]" />
                      AI Vision Model Invocation
                    </p>
                    <p className="text-[11px] text-amber-200 mt-0.5">
                      ✓ Detected: {selectedSample.category} dish, plating geometry, culinary aromas, ingredients.
                    </p>
                    <p className="text-[11px] text-stone-300 mt-0.5">
                      ✓ Generated Title: <span className="text-white font-bold">"{selectedSample.title}"</span>
                    </p>
                  </div>
                </div>

                {/* Step 3 Log */}
                <div className={`flex items-start gap-3 transition-opacity ${currentStep >= 3 ? 'opacity-100' : 'opacity-25'}`}>
                  <span className="text-stone-300 font-bold">[03]</span>
                  <div>
                    <p className="text-white font-bold flex items-center gap-1.5">
                      <Share2 className="w-3.5 h-3.5" />
                      Pinterest API v5 Payload Formatter
                    </p>
                    <p className="text-[11px] text-stone-400 mt-0.5">
                      ✓ Target Board: <span className="text-[#E63946] font-bold">{selectedSample.boardName}</span> (Account: @{BRAND_INFO.pinterestHandle})
                    </p>
                  </div>
                </div>

                {/* Step 4 Log */}
                <div className={`flex items-start gap-3 transition-opacity ${currentStep >= 4 ? 'opacity-100' : 'opacity-25'}`}>
                  <span className="text-emerald-400 font-bold">[04]</span>
                  <div>
                    <p className="text-emerald-400 font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Payload Formatted & Ready for Pinterest Endpoint (HTTP 201 Created)
                    </p>
                    <p className="text-[11px] text-stone-400 mt-0.5">
                      ✓ Ephemeral cache cleared. Zero user data retained.
                    </p>
                  </div>
                </div>

                {/* JSON Payload Viewer */}
                {currentStep >= 3 && (
                  <div className="mt-4 pt-3 border-t border-stone-700 space-y-2">
                    <div className="flex items-center justify-between text-stone-400 text-[11px]">
                      <span className="flex items-center gap-1 font-bold text-white">
                        <FileCode className="w-3.5 h-3.5 text-[#E63946]" />
                        Simulated Pinterest API v5 JSON Payload:
                      </span>
                      <button
                        onClick={copyPayload}
                        className="flex items-center gap-1 px-2.5 py-1 bg-white text-[#2D2926] font-bold text-[10px] uppercase tracking-wider hover:bg-[#FAF9F6] transition-colors"
                      >
                        {copiedPayload ? <Check className="w-3 h-3 text-[#E63946]" /> : null}
                        <span>{copiedPayload ? 'Copied' : 'Copy JSON'}</span>
                      </button>
                    </div>
                    <pre className="p-3 bg-[#141216] text-stone-200 text-[11px] overflow-x-auto border border-stone-800 leading-relaxed">
                      {JSON.stringify(simulatedPayload, null, 2)}
                    </pre>
                  </div>
                )}

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
