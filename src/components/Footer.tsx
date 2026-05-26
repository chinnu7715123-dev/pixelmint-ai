import React from 'react';
import { Sparkles, Github, Twitter, MessageCircle, Heart, Shield, HelpCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-16 pb-8 px-4 relative overflow-hidden">
      {/* Background neon blob */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-brand-purple/5 blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand block Column */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-purple to-brand-pink p-0.5">
                <div className="w-full h-full bg-[#050505] rounded-[7px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-brand-cyan" />
                </div>
              </div>
              <span className="font-display font-extrabold text-lg text-white tracking-tight">
                PixelMint<span className="text-brand-cyan">AI</span>
              </span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Ultra-modern, secure image processing and generative AI modules working directly in your browser. Fast, unlimited, and free forever.
            </p>

            {/* Social linkages icons */}
            <div className="flex gap-3">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white border border-white/10 hover:border-white/20 transition-all cursor-pointer">
                <Github className="w-3.5 h-3.5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white border border-white/10 hover:border-white/20 transition-all cursor-pointer">
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white border border-white/10 hover:border-white/20 transition-all cursor-pointer">
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Links Column 2 */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-mono tracking-widest text-slate-400 font-bold">
              AI Tools Suite
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-500 font-sans">
              <li><a href="#explore" className="hover:text-white transition-colors">AI Image Generator</a></li>
              <li><a href="#explore" className="hover:text-white transition-colors">AI Background Remover</a></li>
              <li><a href="#explore" className="hover:text-white transition-colors">AI Super-Res Upscaler</a></li>
              <li><a href="#explore" className="hover:text-white transition-colors">Chroma Photo Colorizer</a></li>
            </ul>
          </div>

          {/* Links Column 3 */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-mono tracking-widest text-slate-400 font-bold">
              Resource Guides
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-500 font-sans">
              <li><a href="#explore" className="hover:text-white transition-colors">Meme Generator Hub</a></li>
              <li><a href="#explore" className="hover:text-white transition-colors">QR Code Generating API</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">SaaS Premium Pricing</a></li>
              <li><a href="#explore" className="hover:text-white transition-colors">Sitemap Index XML</a></li>
            </ul>
          </div>

          {/* Links Column 4 */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-mono tracking-widest text-slate-400 font-bold">
              Legal & Privacy
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-500 font-sans">
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" /> Privacy Policy Matrix</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-1.5"><HelpCircle className="w-3.5 h-3.5" /> Interactive Terms of Use</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Developer REST API Docs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Engineering support</a></li>
            </ul>
          </div>

        </div>

        {/* Divider line */}
        <div className="h-px bg-white/5 my-8" />

        {/* Bottom copyright blocks info */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left text-[11px] text-slate-550 text-slate-500 font-mono">
            &copy; {currentYear} PixelMint AI. Structured open-source and free to share under standard MIT licensing agreements.
          </div>
          
          <div className="text-[11px] text-slate-550 text-slate-505 text-slate-500 font-mono flex items-center gap-1">
            Engineered with <Heart className="w-3.5 h-3.5 text-brand-pink fill-brand-pink/20" /> on Cloud Run containers. Product of Google AI Studio.
          </div>
        </div>

      </div>
    </footer>
  );
}
