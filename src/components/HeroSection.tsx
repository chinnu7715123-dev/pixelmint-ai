import React, { useState } from 'react';
import { Sparkles, ArrowRight, UploadCloud, Search, Eye, Bot, Wand2 } from 'lucide-react';
import { ImageTool } from '../types';

interface HeroSectionProps {
  onSearch: (query: string) => void;
  onSelectCategory: (cat: string) => void;
  onTriggerQuickUpload: () => void;
}

export default function HeroSection({ onSearch, onSelectCategory, onTriggerQuickUpload }: HeroSectionProps) {
  const [query, setQuery] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    onSearch(val);
  };

  return (
    <div className="relative pt-36 pb-20 md:pt-44 md:pb-28 px-4 overflow-hidden bg-[#050505] border-b border-white/5 cyber-grid hero-bg">
      
      {/* Background radial glowing blobs */}
      <div className="absolute top-0 left-1/4 w-[450px] h-[450px] bg-brand-purple/10 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute top-20 right-1/4 w-[350px] h-[350px] bg-brand-cyan/15 blur-[120px] rounded-full pointer-events-none delay-75" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-pink/5 blur-[130px] rounded-full pointer-events-none" />

      {/* Floating interactive particles */}
      <div className="absolute top-1/3 left-10 w-3 h-3 rounded-full bg-brand-cyan/35 animate-float shadow-cyan-35 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
      <div className="absolute top-1/2 right-12 w-4 h-4 rounded-full bg-brand-pink/25 animate-float-slow shadow-pink-25 shadow-[0_0_10px_rgba(236,72,153,0.5)]" />
      <div className="absolute bottom-1/4 left-1/5 w-2 h-2 rounded-full bg-brand-purple/30 animate-float" />

      <div className="max-w-7xl mx-auto text-center space-y-10 relative z-10">
        
        {/* Neon launch state details */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#111111] rounded-full border border-white/10 text-[10px] md:text-xs font-mono font-bold tracking-wider uppercase text-slate-300 shadow-md">
          <span className="flex h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse" />
          <span className="text-brand-pink">PixelMint AI v2.5</span> • All Image Tools Free
        </div>

        {/* Master Landing Page Main Hero Headline */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-none leading-tight md:leading-none">
            Every AI Image Tool <br className="hidden md:inline" />
            <span className="bg-gradient-to-r from-[#00f2ff] via-[#bc13fe] to-[#ff00bd] bg-clip-text text-transparent">
              in One Single Place
            </span>
          </h1>
          
          <p className="font-sans text-sm md:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Edit, enhance, generate, and transform graphic images instantly. No subscriptions, absolutely zero watermarks, and no login required.
          </p>
        </div>

        {/* Glowing search and upload workspace widget */}
        <div className="max-w-xl mx-auto bg-white/5 p-1 rounded-2xl border border-white/10 shadow-2xl relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-cyan to-brand-purple rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000" />
          
          <div className="relative bg-[#050505] rounded-[14px] flex items-center pr-3">
            <div className="pl-4 py-3">
              <Search className="w-5 h-5 text-gray-500" />
            </div>
            
            <input
              type="text"
              value={query}
              onChange={handleSearchChange}
              placeholder="Search 50+ smart photo tools (crop, remove bg, scan...)"
              className="w-full bg-transparent border-0 outline-none pl-3.5 pr-2 py-3.5 font-sans text-sm text-white placeholder-gray-500"
            />
            
            <button 
              onClick={() => onSelectCategory('all')}
              className="bg-white text-black hover:opacity-90 font-sans text-xs font-bold px-4 py-2 rounded-lg shrink-0 transition-opacity cursor-pointer shadow-lg neon-glow-c"
            >
              Search Tools
            </button>
          </div>
        </div>

        {/* Floating Quick Navigation Tags */}
        <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
          <span className="text-xs text-gray-500 py-1.5 px-2.5 font-mono">Suggested filters:</span>
          {[
            { id: 'all-ai', label: 'AI Generative Models' },
            { id: 'ai-bg-remover', label: 'Background Isolator' },
            { id: 'crop', label: 'Canvas Crop & Scale' },
            { id: 'qr-generator', label: 'Quick QR scanner' },
            { id: 'signature-maker', label: 'Draw Signature' }
          ].map((tag) => (
            <button
              key={tag.id}
              onClick={() => {
                if (tag.id.includes('ai-') || tag.id === 'crop') {
                  onSelectCategory(tag.id.includes('ai-') && tag.id !== 'ai-bg-remover' ? 'ai' : 'editing');
                } else {
                  onSelectCategory('all');
                }
                onSearch(tag.label.split(' ')[0]);
              }}
              className="bg-white/5 border border-white/10 hover:border-brand-cyan/40 text-gray-400 hover:text-white rounded-lg px-3 py-1 font-sans text-xs tracking-wide transition-all cursor-pointer"
            >
              #{tag.label}
            </button>
          ))}
        </div>

        {/* Action Call To Actions buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
          <a
            href="#explore"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-tr from-brand-purple to-brand-skin text-white hover:opacity-95 font-sans font-bold text-xs tracking-wider uppercase shadow-xl shadow-brand-purple/20 flex items-center justify-center gap-2 transition-all relative group"
            style={{ backgroundImage: 'linear-gradient(to right, var(--color-brand-purple), var(--color-brand-pink))' }}
          >
            Start Smart Editing 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </a>
          
          <button
            onClick={onTriggerQuickUpload}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#111111] hover:bg-[#1a1a1a] border border-white/10 text-gray-300 hover:text-white font-sans font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
          >
            <UploadCloud className="w-5 h-5 text-brand-cyan" /> Upload & Parse Photo
          </button>
        </div>

        {/* Real-time server count stats */}
        <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-white/5">
          {[
            { metric: '50+', label: 'Integrated Utilities' },
            { metric: '100% Free', label: 'No watermarks charge' },
            { metric: 'Lossless', label: '4K file export engines' },
            { metric: 'Sandboxed', label: 'Secured offline privacy' }
          ].map((stat, idx) => (
            <div key={idx} className="p-3 bg-white/5 border border-white/5 rounded-xl">
              <div className="font-display font-black text-lg md:text-2xl tracking-tight text-white bg-gradient-to-r from-white via-slate-100 to-brand-cyan bg-clip-text text-transparent">
                {stat.metric}
              </div>
              <div className="text-[10px] font-mono text-gray-550 text-gray-500 uppercase tracking-widest mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
