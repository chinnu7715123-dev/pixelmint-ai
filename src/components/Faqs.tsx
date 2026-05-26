import React, { useState } from 'react';
import { FAQS } from '../data';
import { HelpCircle, ChevronRight, ChevronDown } from 'lucide-react';

export default function Faqs() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 bg-[#050505] relative overflow-hidden border-t border-white/5">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-brand-cyan/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4">
        
        {/* Title */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-brand-purple/15 border border-brand-purple/20 text-brand-purple rounded-full text-[10px] font-mono tracking-wider uppercase font-semibold mb-3">
            <HelpCircle className="w-3.5 h-3.5" /> Frequently Asked
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight leading-none">
            Have Any <span className="bg-gradient-to-r from-brand-cyan via-brand-purple to-brand-pink bg-clip-text text-transparent">Queries?</span>
          </h2>
          <p className="text-gray-400 mt-3 text-xs sm:text-sm max-w-xl mx-auto font-sans font-extrabold">
            Here are simplified, factual answers regarding PixelMint AI tools, format limitations, privacy matrices, and processing modes.
          </p>
        </div>

        {/* Faq Rows list */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl bg-white/5 border border-white/10 transition-all overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <span className="font-display font-semibold text-sm md:text-base text-white tracking-wide pr-4">
                    {faq.question}
                  </span>
                  <span className="text-gray-500 shrink-0">
                    {isOpen ? <ChevronDown className="w-5 h-5 text-brand-cyan" /> : <ChevronRight className="w-5 h-5 text-gray-550" />}
                  </span>
                </button>
                
                {/* Expanded Answer container with micro layouts */}
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs md:text-sm text-gray-400 border-t border-white/5 leading-relaxed font-sans select-text">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
