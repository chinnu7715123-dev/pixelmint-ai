import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, Flame, Sparkles, Wand2, Star, Zap } from 'lucide-react';
import { TOOLS } from '../data';
import { ImageTool } from '../types';
import * as Icons from 'lucide-react';

interface TrendingSectionProps {
  onSelectTool: (tool: ImageTool) => void;
}

export default function TrendingSection({ onSelectTool }: TrendingSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trendingTools = TOOLS.filter(tool => tool.isTrending);

  const scroll = (direction: 'left' | 'right') => {
    if (!containerRef.current) return;
    const scrollAmount = 340;
    containerRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  // Helper code to dynamically render Lucide icons in safe React manner
  const renderIcon = (iconName: string, className: string) => {
    const LucideIcon = (Icons as any)[iconName];
    if (!LucideIcon) return <Wand2 className={className} />;
    return <LucideIcon className={className} />;
  };

  return (
    <section className="py-16 md:py-20 bg-[#050505] relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] bg-brand-purple/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[250px] h-[250px] bg-brand-pink/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-brand-pink/15 border border-brand-pink/30 text-brand-pink rounded-full text-[10px] font-mono tracking-wider uppercase font-semibold mb-3">
              <Flame className="w-3.5 h-3.5 animate-pulse" /> Popular Demands
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight leading-none">
              Trending <span className="bg-gradient-to-r from-brand-pink via-brand-purple to-brand-cyan bg-clip-text text-transparent">AI Super-Tools</span>
            </h2>
            <p className="text-gray-400 mt-2.5 text-xs sm:text-sm max-w-lg font-sans">
              Experience the highest-throughput web modules executing live daily on PixelMint servers. Free forever.
            </p>
          </div>

          {/* Scrolling controls */}
          <div className="flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
              aria-label="Scroll Left"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
              aria-label="Scroll Right"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Slider Track */}
        <div 
          ref={containerRef}
          className="flex gap-6 overflow-x-auto pb-6 scrollbar-thin no-scrollbar scroll-smooth snap-x snap-mandatory"
        >
          {trendingTools.map((tool) => (
            <div
              key={tool.id}
              className="min-w-[280px] sm:min-w-[340px] max-w-[340px] flex-shrink-0 snap-start rounded-2xl glass-card overflow-hidden border border-white/10 group hover:border-[#00f2ff]/30 transition-all duration-300 relative flex flex-col justify-between"
            >
              {/* Thumbnail Display with Hover scaling crop */}
              <div className="relative h-44 overflow-hidden">
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950 to-transparent z-10" />
                
                {/* Neon category badge */}
                <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-900/90 backdrop-blur-md text-[10px] uppercase font-mono tracking-widest font-bold border border-slate-800/80">
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    tool.glowColor === 'cyan' ? 'bg-brand-cyan' : tool.glowColor === 'pink' ? 'bg-brand-pink' : 'bg-brand-purple'
                  }`} />
                  {tool.category} AI
                </span>

                <span className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-brand-pink/90 backdrop-blur-md text-[9px] uppercase font-mono tracking-widest font-bold text-white shadow-md">
                  <Flame className="w-3 h-3 fill-white" /> Trending
                </span>

                <img
                  src={tool.previewImage}
                  alt={tool.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Card Meta Content */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`p-1.5 rounded-lg bg-gradient-to-tr ${tool.gradient} text-white shadow-md`}>
                      {renderIcon(tool.icon, "w-4 h-4")}
                    </span>
                    <h3 className="font-display font-bold text-base md:text-lg text-white group-hover:text-brand-cyan transition-colors">
                      {tool.name}
                    </h3>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed font-sans mt-2.5">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-900/60 flex items-center justify-between">
                  {/* Performance indicator parameters */}
                  <span className="text-[10px] font-mono text-slate-500 tracking-wider flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-yellow-500 inline fill-yellow-500/10" /> Instant Processing
                  </span>

                  <button
                    onClick={() => onSelectTool(tool)}
                    className={`relative inline-flex items-center justify-center p-0.5 overflow-hidden text-[11px] font-semibold rounded-lg group bg-gradient-to-tr ${tool.gradient} text-white hover:text-white cursor-pointer shadow-lg`}
                  >
                    <span className="relative px-3 py-1 transition-all ease-in duration-75 bg-slate-950 rounded-md group-hover:bg-opacity-0 font-display">
                      Initialize Tool →
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
