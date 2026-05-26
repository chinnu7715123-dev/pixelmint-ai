import React, { useState } from 'react';
import { PRICING_PLANS } from '../data';
import { Check, Star, CheckCircle, Sparkles } from 'lucide-react';

export default function Pricing() {
  const [purchasedPlan, setPurchasedPlan] = useState<string | null>(null);

  const handlePurchase = (planName: string) => {
    setPurchasedPlan(planName);
    // Auto clear after 4 seconds
    setTimeout(() => {
      setPurchasedPlan(null);
    }, 4000);
  };

  return (
    <section id="pricing" className="py-20 bg-[#050505] relative overflow-hidden border-t border-white/5 scroll-mt-20">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-purple/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Floating Success Toast */}
      {purchasedPlan && (
        <div className="fixed bottom-6 right-6 z-50 glass p-4 rounded-xl border border-brand-cyan/40 bg-zinc-950/90 shadow-2xl animate-fade-in flex items-center gap-3 max-w-sm">
          <div className="p-1.5 bg-brand-cyan/15 rounded-lg text-brand-cyan">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-sans">Plan Setup Live</h4>
            <p className="text-[11px] text-gray-400 font-sans">
              Successfully activated <span className="text-brand-cyan font-bold">{purchasedPlan}</span> sandbox priority metrics for your sessions!
            </p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header Title */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-pink/10 border border-brand-pink/20 text-brand-pink rounded-full text-xs font-semibold mb-4 tracking-wider uppercase font-mono shadow-sm">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400/10" /> Visual Power Tiers
          </div>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-none">
            Unlock <span className="bg-gradient-to-r from-[#00f2ff] via-[#bc13fe] to-[#ff00bd] bg-clip-text text-transparent font-extrabold">Unlimited Output</span> Capacity
          </h2>
          <p className="text-gray-400 mt-4 text-xs sm:text-sm max-w-xl mx-auto font-sans">
            While all tools are of course free to use, subscribe to priority servers for extreme render speeds and pristine 4K file enlargers.
          </p>
        </div>

        {/* Plan Cards Flex/Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan, idx) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-6 md:p-8 border bg-white/5 backdrop-blur-md shadow-2xl flex flex-col justify-between transition-all duration-300 relative ${
                plan.isPopular 
                  ? 'border-brand-purple border-2 scale-[1.01] lg:scale-[1.03] lg:-translate-y-2' 
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              <div>
                {/* Popular badge overlays */}
                {plan.isPopular && (
                  <span className="absolute top-4 right-4 bg-gradient-to-r from-brand-purple to-brand-pink text-[10px] font-mono uppercase tracking-widest font-bold px-3 py-1 rounded-full text-white shadow-lg shadow-brand-purple/20">
                    ★ Best Value
                  </span>
                )}

                <h3 className="font-display font-bold text-lg md:text-xl text-white">
                  {plan.name}
                </h3>
                <p className="text-xs text-gray-400 mt-2 min-h-12 font-sans">
                  {plan.description}
                </p>

                {/* Pricing Number text */}
                <div className="my-6">
                  <span className="text-4xl md:text-5xl font-display font-extrabold text-white">
                    {plan.price}
                  </span>
                  <span className="text-sm text-gray-500 font-mono ml-1.5">
                    / {plan.period}
                  </span>
                </div>

                {/* Divider */}
                <div className="h-px bg-white/5 my-4" />

                {/* Features Listing */}
                <ul className="space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs text-gray-300">
                      <Check className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="mt-8">
                <button
                  className={`w-full py-3 px-4 font-sans font-bold text-xs rounded-xl tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    plan.isPopular
                      ? 'bg-gradient-to-r from-brand-purple to-brand-pink hover:opacity-90 text-white shadow-xl shadow-brand-purple/20'
                      : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10'
                  }`}
                  onClick={() => handlePurchase(plan.name)}
                >
                  {plan.buttonText}
                </button>
                <div className="text-center text-[10px] font-mono text-gray-500 mt-2.5">
                  Secured by SSL and Google Cloud Pay systems.
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
