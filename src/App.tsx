import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrendingSection from './components/TrendingSection';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import ToolsGrid from './components/ToolsGrid';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Faqs from './components/Faqs';
import Footer from './components/Footer';
import InteractiveWorkspace from './components/tools/InteractiveWorkspace';
import { ImageTool, HistoryItem } from './types';
import { TOOLS } from './data';
import { Clock, Trash2, Heart, Sparkles, X, FileImage, ExternalLink } from 'lucide-react';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTool, setSelectedTool] = useState<ImageTool | null>(null);
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);
  const [historyOpen, setHistoryOpen] = useState<boolean>(false);

  // Load history from localStorage on mounting
  useEffect(() => {
    try {
      const stored = localStorage.getItem('pixelmint_history');
      if (stored) {
        setHistoryItems(JSON.parse(stored));
      }
    } catch (_) {
      // Safeguard for private tabs or iframe sandboxes
    }
  }, []);

  // Sync back to local storage
  const handleAddHistoryItem = (item: HistoryItem) => {
    const updated = [item, ...historyItems.slice(0, 19)]; // Cap at latest 20 items
    setHistoryItems(updated);
    try {
      localStorage.setItem('pixelmint_history', JSON.stringify(updated));
    } catch (_) {
      // Sandbox fallback
    }
  };

  const handleClearHistory = () => {
    setHistoryItems([]);
    try {
      localStorage.removeItem('pixelmint_history');
    } catch (_) {}
  };

  const handleNavigate = (catId: string) => {
    setActiveCategory(catId);
    setSearchQuery('');
    
    // Smooth scroll down to tools block
    const element = document.getElementById('explore');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Trigger quick edit by auto-loading crop tool
  const handleTriggerQuickUpload = () => {
    const cropTool = TOOLS.find(t => t.id === 'crop');
    if (cropTool) {
      setSelectedTool(cropTool);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between selection:bg-[#bc13fe]/30 selection:text-[#00f2ff]">
      
      {/* 1. Glass Sticky Navbar */}
      <Navbar 
        onNavigate={handleNavigate} 
        activeCategory={activeCategory}
        onOpenHistory={() => setHistoryOpen(true)}
        historyCount={historyItems.length}
      />

      {/* 2. Hero banner displaying typography and quick search */}
      <HeroSection 
        onSearch={setSearchQuery} 
        onSelectCategory={handleNavigate}
        onTriggerQuickUpload={handleTriggerQuickUpload}
      />

      {/* 3. Trending carousel highlighting hot tool choices */}
      <TrendingSection onSelectTool={(tool) => setSelectedTool(tool)} />

      {/* 4. Sliding Original vs Enhanced Photo previewers */}
      <BeforeAfterSlider />

      {/* 5. Central search-filter responsive directory grid of 40+ items */}
      <ToolsGrid 
        onSelectTool={(tool) => setSelectedTool(tool)} 
        searchQuery={searchQuery}
        activeCategory={activeCategory}
        onFilterCategory={setActiveCategory}
      />

      {/* 6. Static Commitments Features */}
      <Features />

      {/* 7. Responsive SaaS subscription boards */}
      <Pricing />

      {/* 8. Glowing review layout cards */}
      <Testimonials />

      {/* 9. Compact interactive sitemap FAQs accordion */}
      <Faqs />

      {/* 10. Cyber Gilded Page Footer */}
      <Footer />

      {/* 11. Modal Workbench of selected image utility */}
      {selectedTool && (
        <InteractiveWorkspace 
          tool={selectedTool}
          onClose={() => setSelectedTool(null)}
          onAddHistory={handleAddHistoryItem}
        />
      )}

      {/* 12. History slide-in drawer layout */}
      {historyOpen && (
        <div className="fixed inset-0 z-50 bg-[#050505]/80 backdrop-blur-md flex justify-end">
          {/* Backdrop Close layer */}
          <div className="absolute inset-0 cursor-pointer" onClick={() => setHistoryOpen(false)} />
          
          <div className="w-full max-w-md bg-[#050505] border-l border-white/10 h-full p-6 shadow-2xl relative z-10 flex flex-col justify-between overflow-y-auto animate-fade-in">
            
            {/* Header drawer info */}
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-brand-cyan" />
                  <h3 className="font-display font-bold text-lg text-white">Your Interaction History</h3>
                </div>
                <button
                  onClick={() => setHistoryOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {historyItems.length > 0 ? (
                <div className="space-y-4">
                  {historyItems.map((item) => (
                    <div 
                      key={item.id}
                      className="p-3 bg-white/5 rounded-xl border border-white/10 flex gap-3.5 items-center justify-between group"
                    >
                      <div className="flex gap-3 items-center">
                        {/* Tiny photo preview */}
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#050505] border border-white/5 shrink-0">
                          <img
                            src={item.imageUrl}
                            alt="History preview"
                            className="w-full h-full object-cover pointer-events-none"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div>
                          <h4 className="text-xs font-bold text-white group-hover:text-brand-cyan transition-colors">
                            {item.toolName}
                          </h4>
                          <span className="text-[9px] font-mono text-gray-500 block mt-0.5">
                            {item.timestamp} • {item.actionType.toUpperCase()}
                          </span>
                        </div>
                      </div>

                      {/* Download link trigger */}
                      <a
                        href={item.imageUrl}
                        download={`pixelmint_${item.toolId}_saved`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-[#050505] border border-white/10 hover:bg-[#bc13fe] text-gray-400 hover:text-white transition-all cursor-pointer"
                        title="Download file"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <div className="w-12 h-12 rounded-full border border-dashed border-white/10 flex items-center justify-center text-gray-500 mx-auto mb-3">
                    <FileImage className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-semibold text-white">Prism Log Empty</h4>
                  <p className="text-xs text-gray-450 text-gray-500 max-w-xs mx-auto mt-1 leading-relaxed font-sans">
                    Any image file you synthesize or download will appear here for fast re-access.
                  </p>
                </div>
              )}
            </div>

            {/* Clear all history footer */}
            {historyItems.length > 0 && (
              <div className="pt-6 border-t border-white/10 mt-6 md:mt-0">
                <button
                  onClick={handleClearHistory}
                  className="w-full py-2.5 rounded-xl border border-dashed border-red-500/20 text-red-400 hover:bg-red-500/10 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" /> Clear Log Cache
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
