import React, { useState } from 'react';
import { Eye, Bookmark, Heart, Filter, Sparkles, ExternalLink, ArrowUpRight } from 'lucide-react';
import { INITIAL_PINS, BRAND_INFO } from '../data/pinsData';
import { PinItem } from '../types';
import { PinModal } from './PinModal';

export const PinShowcase: React.FC = () => {
  const [pins] = useState<PinItem[]>(INITIAL_PINS);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalPin, setActiveModalPin] = useState<PinItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Collections' },
    { id: 'pasta', label: 'Baked & Cheesy Pastas' },
    { id: 'noodles', label: 'Spicy Street Noodles' },
    { id: 'breakfast', label: 'Skillets & Breakfast' },
    { id: 'fine-dining', label: 'Michelin Plating Arts' },
  ];

  const filteredPins = selectedCategory === 'all' 
    ? pins 
    : pins.filter(p => p.category === selectedCategory);

  return (
    <section className="py-16 sm:py-20 bg-[#FAF9F6] text-[#2D2926] border-b-2 border-[#2D2926]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b-2 border-[#2D2926] gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 bg-[#E63946] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#5E5A56]">
                Culinary Portfolio & Visual Gallery
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-[#2D2926] tracking-tight">
              Published <span className="font-bold italic">Food Pins</span> & Boards
            </h2>
            <p className="text-[#5E5A56] text-sm sm:text-base mt-2 max-w-2xl font-sans">
              Authentic food photography created in our studio and published programmatically to <strong className="text-[#2D2926]">@{BRAND_INFO.pinterestHandle}</strong> via the Pinterest API v5.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              id="showcase-pinterest-profile-link"
              href={BRAND_INFO.pinterestUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-widest bg-[#2D2926] text-white hover:bg-[#E63946] transition-colors shadow-sm"
            >
              <span>Visit @{BRAND_INFO.pinterestHandle}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Category Filters (Geometric Balance Rectangles) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5E5A56] flex items-center gap-1 mr-2 shrink-0">
            <Filter className="w-3.5 h-3.5 text-[#E63946]" /> Filter:
          </span>
          {categories.map(cat => (
            <button
              key={cat.id}
              id={`filter-btn-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all border ${
                selectedCategory === cat.id
                  ? 'bg-[#2D2926] text-white border-[#2D2926] shadow-sm'
                  : 'bg-white text-[#5E5A56] border-[#2D2926]/20 hover:border-[#2D2926] hover:text-[#2D2926]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Pin Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPins.map((pin) => (
            <div
              key={pin.id}
              id={`pin-card-${pin.id}`}
              onClick={() => setActiveModalPin(pin)}
              className="group bg-white border-2 border-[#2D2926] hover:border-[#E63946] overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between"
            >
              {/* Image Container with Crisp Geometric Border */}
              <div className="relative aspect-[3/4] bg-[#F2F1ED] overflow-hidden border-b-2 border-[#2D2926]">
                <img
                  src={pin.imageUrl}
                  alt={pin.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />

                {/* Top Board Tag */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#2D2926] text-white shadow-sm">
                    {pin.boardName}
                  </span>
                  <div className="p-1.5 bg-white text-[#2D2926] border border-[#2D2926] opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E63946]" />
                  </div>
                </div>

                {/* Metrics Bar */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono font-bold">
                  <span className="flex items-center gap-1 bg-white/95 px-2 py-0.5 border border-[#2D2926] text-[#2D2926]">
                    <Eye className="w-3 h-3 text-[#5E5A56]" />
                    {pin.views.toLocaleString()}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="flex items-center gap-1 bg-white/95 px-2 py-0.5 border border-[#2D2926] text-[#2D2926]">
                      <Bookmark className="w-3 h-3 text-[#E63946]" />
                      {pin.repins}
                    </span>
                    <span className="flex items-center gap-1 bg-white/95 px-2 py-0.5 border border-[#2D2926] text-[#E63946]">
                      <Heart className="w-3 h-3 fill-[#E63946]" />
                      {pin.likes}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pin Content Card */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3 bg-white">
                <div>
                  <h3 className="text-base font-bold text-[#2D2926] group-hover:text-[#E63946] transition-colors line-clamp-2 leading-snug">
                    {pin.title}
                  </h3>
                  <p className="text-xs text-[#5E5A56] line-clamp-2 mt-2 leading-relaxed font-sans">
                    {pin.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#2D2926]/10 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#E63946] font-bold uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> AI Vision Output
                  </span>
                  <span className="text-[#5E5A56] underline font-sans">Inspect Recipe</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        <PinModal
          pin={activeModalPin}
          onClose={() => setActiveModalPin(null)}
        />

      </div>
    </section>
  );
};
