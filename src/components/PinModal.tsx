import React from 'react';
import { X, Heart, Eye, Bookmark, Sparkles, Clock, ChefHat, Tag, ExternalLink, ShieldCheck } from 'lucide-react';
import { PinItem } from '../types';
import { BRAND_INFO } from '../data/pinsData';

interface PinModalProps {
  pin: PinItem | null;
  onClose: () => void;
}

export const PinModal: React.FC<PinModalProps> = ({ pin, onClose }) => {
  if (!pin) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-4xl bg-white border-4 border-[#2D2926] shadow-2xl overflow-hidden text-[#2D2926] flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="pin-modal-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-[#2D2926] text-white hover:bg-[#E63946] transition-colors border border-black shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Food Photography Image */}
        <div className="md:w-1/2 bg-[#F2F1ED] flex items-center justify-center relative overflow-hidden md:border-r-2 md:border-[#2D2926]">
          <img
            src={pin.imageUrl}
            alt={pin.title}
            className="w-full h-full object-cover max-h-[420px] md:max-h-full"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-[#2D2926] text-white shadow-sm">
              Board: {pin.boardName}
            </span>
          </div>
        </div>

        {/* Right: Recipe Details & AI Generation Breakdown */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-6 bg-[#FAF9F6]">
          
          {/* Header & Stats */}
          <div>
            <div className="flex items-center gap-3 text-xs text-[#5E5A56] mb-2 font-mono font-bold">
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                {pin.views.toLocaleString()} views
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-[#E63946]">
                <Bookmark className="w-3.5 h-3.5" />
                {pin.repins} repins
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-[#E63946]">
                <Heart className="w-3.5 h-3.5 fill-[#E63946]" />
                {pin.likes} likes
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#2D2926] leading-tight">
              {pin.title}
            </h2>
          </div>

          {/* Description Quote Block */}
          <div className="p-4 bg-white border-l-4 border-[#2D2926] shadow-xs">
            <h4 className="text-xs uppercase tracking-widest font-black text-[#E63946] mb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              AI Vision Description Output
            </h4>
            <p className="text-sm text-[#5E5A56] leading-relaxed italic font-serif">
              "{pin.description}"
            </p>
          </div>

          {/* Recipe Prep and Ingredients */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-[#5E5A56] border-b border-[#2D2926]/20 pb-2">
              <span className="flex items-center gap-1 text-[#2D2926]">
                <Clock className="w-3.5 h-3.5 text-[#E63946]" />
                Prep: {pin.prepTime} | Cook: {pin.cookTime}
              </span>
              <span className="flex items-center gap-1">
                <ChefHat className="w-3.5 h-3.5 text-[#2D2926]" />
                Studio Recipe
              </span>
            </div>

            <div>
              <h4 className="text-xs font-black text-[#2D2926] uppercase tracking-widest mb-2">
                Ingredients & Culinary Accents:
              </h4>
              <ul className="space-y-1.5 text-xs text-[#5E5A56] font-sans">
                {pin.recipeIngredients.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#E63946] font-bold">•</span>
                    <span className="text-[#2D2926] font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tags */}
          <div>
            <h4 className="text-xs font-black text-[#2D2926] uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-[#E63946]" />
              Pinterest Discovery Tags:
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {pin.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 text-[11px] font-mono font-bold bg-white text-[#2D2926] border border-[#2D2926]/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Verification / Bot Source Footer */}
          <div className="pt-4 border-t-2 border-[#2D2926] flex items-center justify-between text-xs">
            <span className="flex items-center gap-1 text-[#2D2926] font-bold font-mono">
              <ShieldCheck className="w-4 h-4 text-[#E63946]" />
              Zero-Data Flow
            </span>
            <a
              href={BRAND_INFO.pinterestUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[#E63946] hover:underline"
            >
              <span>View On Pinterest</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};
