import React from 'react';
import { TESTIMONIALS } from '../data';
import { Star, MessageSquare } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#050505] relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-[300px] h-[300px] bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[300px] h-[300px] bg-brand-pink/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-brand-pink/15 border border-brand-pink/30 text-brand-pink rounded-full text-[10px] font-mono tracking-wider uppercase font-semibold mb-3">
            <MessageSquare className="w-3.5 h-3.5" /> Community Response
          </div>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-none">
            Lauded by <span className="bg-gradient-to-r from-brand-cyan via-brand-purple to-brand-pink bg-clip-text text-transparent font-extrabold font-display">Creative Designers</span>
          </h2>
          <p className="text-gray-400 mt-4 text-xs sm:text-sm max-w-xl mx-auto font-sans">
            Hear from digital artists, content layout producers, and developers executing rendering pipelines with PixelMint AI tools.
          </p>
        </div>

        {/* Testimonials grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="p-6 rounded-2xl glass-card hover:border-[#00f2ff]/30 transition-all duration-300 flex flex-col justify-between border border-white/10 group"
            >
              <div>
                {/* Visual Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                
                {/* Paragraph copy */}
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic font-sans">
                  " {test.content} "
                </p>
              </div>

              {/* Profile card footer info */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-3">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/10"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs font-semibold text-white group-hover:text-brand-cyan transition-colors font-sans">
                    {test.name}
                  </h4>
                  <p className="text-[10px] font-mono text-gray-500 font-sans">
                    {test.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
