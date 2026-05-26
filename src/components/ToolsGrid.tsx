import React, { useState } from 'react';
import { Search, Sparkles, Sliders, FileSpreadsheet, Smartphone, Layers, ArrowUpRight, Flame, Image, Grid } from 'lucide-react';
import { TOOLS, TOOL_CATEGORIES } from '../data';
import { ImageTool, ToolCategory } from '../types';
import * as Icons from 'lucide-react';

interface ToolsGridProps {
  onSelectTool: (tool: ImageTool) => void;
  searchQuery: string;
  activeCategory: string;
  onFilterCategory: (category: string) => void;
}

export default function ToolsGrid({ onSelectTool, searchQuery, activeCategory, onFilterCategory }: ToolsGridProps) {
  
  // Render Lucide custom icon identifier dynamically
  const renderIcon = (iconName: string, className: string) => {
    const LucideIcon = (Icons as any)[iconName];
    if (!LucideIcon) return <Grid className={className} />;
    return <LucideIcon className={className} />;
  };

  // Filter tools based on search and active Category tab
  const filteredTools = TOOLS.filter((tool) => {
    // Search query constraint
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = 
      tool.name.toLowerCase().includes(query) || 
      tool.description.toLowerCase().includes(query) ||
      tool.category.toLowerCase().includes(query);

    // Category selection constraint
    if (activeCategory === 'all') return matchesSearch;
    if (activeCategory === 'all-ai') return tool.category === 'ai' && matchesSearch;
    return tool.category === activeCategory && matchesSearch;
  });

  return (
    <section id="explore" className="py-20 bg-[#050505] relative border-t border-white/5">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight">
            Integrated <span className="bg-gradient-to-r from-brand-cyan via-brand-purple to-brand-pink bg-clip-text text-transparent">Free Utilities</span> Directory
          </h2>
          <p className="text-slate-400 mt-3 text-xs sm:text-sm max-w-xl mx-auto font-sans">
            Search, select, and ignite your desired image tool. Beautiful, fast, responsive rendering running completely free.
          </p>
        </div>

        {/* Categories Tab selectors slider */}
        <div className="flex justify-start md:justify-center overflow-x-auto pb-4 gap-2 mb-10 scrollbar-thin no-scrollbar">
          {TOOL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onFilterCategory(cat.id)}
              className={`px-4.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide shrink-0 transition-all font-sans border cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-[#00f2ff] to-[#bc13fe] text-white border-transparent shadow-lg shadow-brand-cyan/15 scale-[1.02]'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              {cat.id === 'all-ai' && '★ '}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Matches statistics count */}
        <div className="flex items-center justify-between mb-8 pb-3 border-b border-white/5">
          <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">
            Showing {filteredTools.length} of {TOOLS.length} utilities
          </div>
          {searchQuery && (
            <div className="text-xs font-mono text-brand-purple">
              Filtered by: "{searchQuery}"
            </div>
          )}
        </div>

        {/* Tools grid layout */}
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTools.map((tool) => (
              <div
                key={tool.id}
                className="rounded-2xl glass-card overflow-hidden border border-white/10 group hover:border-[#00f2ff]/30 transition-all duration-300 relative flex flex-col justify-between"
              >
                {/* Glowing neon halo behind active card */}
                <div className={`absolute -inset-0.5 bg-gradient-to-tr ${tool.gradient} rounded-2xl blur opacity-0 group-hover:opacity-15 transition duration-500 pointer-events-none`} />

                {/* Card Thumbnail layer */}
                <div className="relative h-40 overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950 to-transparent z-10" />
                  
                  {/* Category badging */}
                  <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-900/90 backdrop-blur-md text-[9px] uppercase font-mono tracking-widest font-bold border border-slate-800/50 text-slate-300">
                    <span className={`w-1 h-1 rounded-full ${
                      tool.glowColor === 'cyan' ? 'bg-brand-cyan' : tool.glowColor === 'pink' ? 'bg-brand-pink' : 'bg-brand-purple'
                    }`} />
                    {tool.category}
                  </span>

                  {tool.isTrending && (
                    <span className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-brand-pink/90 text-[8px] uppercase font-mono tracking-widest font-bold text-white shadow-md animate-pulse">
                      Popular
                    </span>
                  )}

                  <img
                    src={tool.previewImage}
                    alt={tool.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Content description list */}
                <div className="p-4 flex-grow flex flex-col justify-between relative z-10">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`p-1.5 rounded-lg bg-gradient-to-tr ${tool.gradient} text-white shadow-md`}>
                        {renderIcon(tool.icon, "w-3.5 h-3.5")}
                      </span>
                      <h3 className="font-display font-bold text-sm text-white group-hover:text-brand-cyan transition-colors">
                        {tool.name}
                      </h3>
                    </div>
                    <p className="text-slate-400 text-[11px] leading-relaxed font-sans mt-2">
                      {tool.description}
                    </p>
                  </div>

                  {/* bottom footer action */}
                  <div className="mt-4 pt-3 border-t border-slate-900/50 flex items-center justify-between">
                    <span className="text-[9px] font-mono text-slate-500">
                      Standard RGB Core
                    </span>
                    <button
                      onClick={() => onSelectTool(tool)}
                      className={`px-3 py-1.5 rounded-lg bg-slate-900 text-[10px] font-bold font-display tracking-wider uppercase text-slate-300 group-hover:bg-gradient-to-r group-hover:from-brand-cyan group-hover:to-brand-purple group-hover:text-white transition-all cursor-pointer flex items-center gap-1 border border-slate-850 group-hover:border-transparent`}
                    >
                      Use Tool <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-950/20 rounded-2xl border border-slate-900 border-dashed">
            <div className="text-slate-550 text-slate-500 text-lg mb-2">No matching image utilities found</div>
            <p className="text-xs text-slate-400 font-sans">
              Try adjusting your query filter, or click "All Tools" tab to view every asset option.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
