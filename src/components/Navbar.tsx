import React, { useState } from 'react';
import { Sparkles, Menu, X, Github, Heart, Globe, Moon, Sun, Laptop } from 'lucide-react';

interface NavbarProps {
  onNavigate: (category: string) => void;
  activeCategory: string;
  onOpenHistory: () => void;
  historyCount: number;
}

export default function Navbar({ onNavigate, activeCategory, onOpenHistory, historyCount }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-3 left-0 right-0 z-50 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass rounded-2xl px-6 py-3 shadow-2xl relative">
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('all')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="relative">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-brand-purple to-brand-cyan p-0.5 shadow-lg shadow-brand-purple/20 transition-transform group-hover:scale-105">
              <div className="w-full h-full bg-[#050505] rounded-[7px] flex items-center justify-center">
                <Sparkles className="w-4.5 h-4.5 text-brand-cyan group-hover:text-brand-pink transition-colors duration-300" />
              </div>
            </div>
            {/* Pulsing glow point */}
            <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-cyan"></span>
            </span>
          </div>
          <div>
            <span className="font-display font-black text-lg md:text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-brand-cyan bg-clip-text text-transparent">
              PixelMint<span className="text-brand-cyan">AI</span>
            </span>
          </div>
        </div>

        {/* Navigation Categories - Desktop */}
        <div className="hidden lg:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/5">
          {[
            { id: 'all', label: 'Explore Tools' },
            { id: 'ai', label: 'AI Workspace' },
            { id: 'editing', label: 'Canvas' },
            { id: 'converter', label: 'Convert' },
            { id: 'social', label: 'Social Templates' },
            { id: 'utilities', label: 'Quick Tools' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                onNavigate(cat.id);
                setIsOpen(false);
              }}
              className={`px-4 py-1.5 rounded-full font-sans text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-brand-purple to-brand-pink text-white shadow-md shadow-brand-purple/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Right Action buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={onOpenHistory}
            className="relative px-3.5 py-1.5 rounded-lg font-mono text-xs font-semibold text-gray-300 hover:text-white hover:bg-white/5 transition-all border border-white/10 flex items-center gap-2 cursor-pointer"
          >
            History
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#111111] text-brand-purple border border-brand-purple/20 text-[10px]">
              {historyCount}
            </span>
          </button>

          <a 
            href="#pricing"
            className="bg-white text-black px-5 py-2 rounded-full text-xs font-bold transition-transform hover:scale-105 neon-glow-c font-sans text-center"
          >
            Get Started ★
          </a>
        </div>

        {/* Hamburger Mobile Menu toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button 
            onClick={onOpenHistory}
            className="relative px-2.5 py-1.5 rounded-lg font-mono text-xs text-gray-300 border border-white/10 flex items-center gap-1.5"
          >
            Hist
            <span className="w-1.5 h-1.5 rounded-full bg-brand-pink animate-pulse"></span>
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden absolute top-[65px] left-4 right-4 glass rounded-2xl p-4 flex flex-col gap-2 shadow-2xl animate-fade-in z-50">
          <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">
            Browse Suite
          </div>
          {[
            { id: 'all', label: 'All Integrated Tools' },
            { id: 'ai', label: 'AI Super Powers' },
            { id: 'editing', label: 'Canvas Smart Editors' },
            { id: 'converter', label: 'Lossless Web Converters' },
            { id: 'social', label: 'Social Media Templates' },
            { id: 'utilities', label: 'Aesthetic Photo Utilities' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                onNavigate(cat.id);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-2 rounded-xl font-display text-xs font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-brand-purple to-brand-pink text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
          <div className="border-t border-white/5 my-2 pt-2.5 flex flex-col gap-2">
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-2 rounded-full bg-[#bc13fe] text-xs font-extrabold text-white neon-glow-p uppercase"
            >
              Go Pro Max Limitless
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
