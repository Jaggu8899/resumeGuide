import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { Filter, Search, Check, Star, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { templates } from '../data/templatesData';

// Removed hardcoded templates, using imported data

const Templates = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { updateSettings } = useResume();
  const navigate = useNavigate();

  const filteredTemplates = templates.filter(t => {
    const matchesFilter = filter === 'All' || t.category === filter;
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.style.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleSurprise = () => {
    const random = templates[Math.floor(Math.random() * templates.length)];
    handleSelect(random.id);
  };

  const handleSelect = (id) => {
    updateSettings('template', id);
    navigate('/builder');
  };

  return (
    <div className="bg-[#1E2532] min-h-screen pt-12 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">Pick a <span className="text-primary">template</span> that fits your story.</h1>
          <p className="text-lg text-slate-400">Each template is designed to pass ATS filters and impress recruiters.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex bg-white/5 p-1 rounded-xl overflow-x-auto max-w-full border border-white/5 custom-scrollbar">
            {['All', 'Professional', 'Modern', 'Minimalist', 'Creative'].map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${filter === cat ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative group flex-1 md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates..."
                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              />
            </div>
            <button 
              onClick={handleSurprise}
              className="px-4 py-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-500 hover:bg-amber-500 hover:text-white transition-all flex items-center gap-2 group"
              title="Surprise me with a random template"
            >
              <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span className="hidden md:inline font-bold text-xs uppercase tracking-widest">Surprise Me</span>
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredTemplates.map((t, idx) => (
              <motion.div 
                key={t.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.5) }}
                className="group"
              >
              <div className="relative aspect-[3/4] bg-white/[0.02] rounded-2xl overflow-hidden border border-white/5 group-hover:border-primary/30 transition-all shadow-sm group-hover:shadow-2xl group-hover:shadow-primary/10 group-hover:-translate-y-1">
                {/* Template Placeholder */}
                <div className="absolute inset-x-8 top-10 bottom-0 bg-[#1E2532] shadow-2xl rounded-t-lg origin-bottom group-hover:scale-105 transition-transform duration-500 p-4 border border-white/5">
                  <div className="w-full h-4 bg-white/5 mb-2 rounded w-1/2"></div>
                  <div className="w-full h-2 bg-white/[0.02] mb-1 rounded"></div>
                  <div className="w-full h-2 bg-white/[0.02] mb-1 rounded"></div>
                  <div className="w-full h-2 bg-white/[0.02] mb-6 rounded w-3/4"></div>
                  <div className="space-y-4">
                    <div className="h-2 bg-white/5 rounded w-1/4"></div>
                    <div className="h-10 bg-white/[0.02] rounded"></div>
                    <div className="h-10 bg-white/[0.02] rounded"></div>
                  </div>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#1E2532]/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-8 text-center">
                  <span className="text-white/60 text-xs font-bold uppercase tracking-widest mb-1">{t.style}</span>
                  <h3 className="text-white text-2xl font-black mb-6">{t.name}</h3>
                  <button 
                    onClick={() => handleSelect(t.id)}
                    className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-hover transition-all shadow-xl shadow-primary/40 flex items-center justify-center gap-2"
                  >
                    Use This Template <Check className="w-5 h-5" />
                  </button>
                </div>

                <div className="absolute top-4 right-4 bg-[#1E2532]/90 backdrop-blur px-2 py-1 rounded-md flex items-center gap-1 text-[10px] font-black text-primary border border-white/5">
                  <Star className="w-3 h-3 fill-primary" /> POPULAR
                </div>
              </div>
              <div className="mt-6 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-white tracking-tight">{t.name}</h4>
                  <p className="text-xs text-slate-400 font-medium tracking-wide">{t.category}</p>
                </div>
                <div className="flex gap-1">
                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-800"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                </div>
              </div>
            </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default Templates;
