import React from 'react';
import { ShieldAlert, Image, RefreshCw, Zap, Smartphone, Sparkles, LogIn } from 'lucide-react';

interface FeatureItem {
  name: string;
  desc: string;
  icon: React.ReactNode;
  iconBg: string;
}

export default function Features() {
  const items: FeatureItem[] = [
    {
      name: '100% Completely Free',
      desc: 'No hidden paywalls or blocked tools. Every crop, conversion, and super-scaling mask is unrestricted.',
      icon: <Sparkles className="w-5 h-5 text-brand-purple" />,
      iconBg: 'bg-brand-purple/10 border-brand-purple/30',
    },
    {
      name: 'Strictly No Watermarks',
      desc: 'Keep your imagery pristine under your own intellectual claims. No branding watermarks ever printed.',
      icon: <Image className="w-5 h-5 text-brand-cyan" />,
      iconBg: 'bg-brand-cyan/10 border-brand-cyan/30',
    },
    {
      name: 'Supercomputer Speeds',
      desc: 'Fast, multi-threaded client browsers run rendering steps on canvas instantly in milliseconds.',
      icon: <Zap className="w-5 h-5 text-yellow-400" />,
      iconBg: 'bg-yellow-400/10 border-yellow-450/30',
    },
    {
      name: 'Responsive Mobile UI',
      desc: 'Optimized touch triggers formatted for Apple iOS Safari and Android Chrome platforms seamlessly.',
      icon: <Smartphone className="w-5 h-5 text-brand-pink" />,
      iconBg: 'bg-brand-pink/10 border-brand-pink/30',
    },
    {
      name: 'Sandboxed Client Security',
      desc: 'All traditional crop, rotation and filter modifications process entirely offline on your device.',
      icon: <ShieldAlert className="w-5 h-5 text-brand-cyan" />,
      iconBg: 'bg-brand-cyan/10 border-brand-cyan/30',
    },
    {
      name: 'No Login Prerequisites',
      desc: 'Forget username signups, email verifications, or passwords. Start editing or generating instantly.',
      icon: <LogIn className="w-5 h-5 text-emerald-400" />,
      iconBg: 'bg-emerald-400/10 border-emerald-450/30',
    }
  ];

  return (
    <section className="py-20 bg-[#050505] relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan rounded-full text-[10px] font-mono tracking-wider uppercase font-semibold mb-3">
            ★ Core Commitments
          </div>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-none font-extrabold">
            Why Choose <span className="bg-gradient-to-r from-brand-cyan to-brand-purple bg-clip-text text-transparent">PixelMint AI</span>
          </h2>
          <p className="text-gray-400 mt-4 text-xs sm:text-sm max-w-xl mx-auto font-sans">
            A premium full-suite creative workbench engineered with robust security, simplicity, and blazing fast processing values.
          </p>
        </div>

        {/* Feature Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-2xl glass-card hover:border-[#00f2ff]/30 border border-white/10 group transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${item.iconBg} mb-5 group-hover:scale-105 transition-transform`}>
                  {item.icon}
                </div>
                <h3 className="font-display font-bold text-base md:text-lg text-white mb-2.5 group-hover:text-brand-cyan transition-colors">
                  {item.name}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed font-sans mt-2">
                  {item.desc}
                </p>
              </div>

              {/* Minimal status bar */}
              <div className="mt-5 pt-3.5 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500 tracking-wider">
                <span>Verified Clean</span>
                <span className="text-brand-cyan font-bold">● Active</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
