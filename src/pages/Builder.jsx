import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import SubscriptionModal from '../components/SubscriptionModal';
import Editor from '../components/builder/Editor';
import Preview from '../components/builder/Preview';
import { Settings, Save, Download, Eye, Layout, ChevronDown } from 'lucide-react';
import { useResume } from '../context/ResumeContext';

const Builder = () => {
  const [activeTab, setActiveTab] = useState('edit');
  const { resumeData, updateSettings } = useResume();
  const { user, incrementUsage } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    // Check usage limit
    if (!user?.isSubscribed && (user?.usage?.downloads || 0) >= 2) {
      setIsModalOpen(true);
      return;
    }

    const element = document.getElementById('resume-preview');
    if (!element) {
      alert('Could not find resume content to download.');
      return;
    }

    setIsDownloading(true);

    try {
      // Step 1: Prepare the layout for a clean capture
      const originalScrollY = window.scrollY;
      const parent = element.parentElement;
      const originalParentStyle = parent.style.cssText;
      
      const footer = document.getElementById('capture-footer');
      if (footer) footer.style.display = 'none';
      
      // Flatten the parent to ensure no flex centering or padding shifts the capture origin
      parent.style.display = 'block';
      parent.style.padding = '0';
      parent.style.margin = '0';
      parent.style.overflow = 'visible';
      
      window.scrollTo(0, 0);

      const opt = {
        margin: 0, 
        filename: `${resumeData.personal.firstName}_${resumeData.personal.lastName}_Resume.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
          scale: 2, 
          useCORS: true, 
          letterRendering: true,
          scrollY: 0,
          scrollX: 0,
          logging: false
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      // Step 2: Set capturing state to enforce strict A4 clipping for PDF
      // @ts-ignore
      element.setAttribute('data-is-capturing', 'true');
      await window.html2pdf().set(opt).from(element).save();
      element.setAttribute('data-is-capturing', 'false');
      
      // Step 2: Restore everything
      if (footer) footer.style.display = 'flex';
      parent.style.cssText = originalParentStyle;
      window.scrollTo(0, originalScrollY);
      
      incrementUsage('downloads');
    } catch (error) {
      console.error('Download error:', error);
      alert('There was an error generating your PDF. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden bg-[#1E2532] font-sans relative">
      <SubscriptionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        type="download" 
      />
      {/* Builder Toolbar */}
      <header className="bg-[#1E2532]/80 backdrop-blur-md border-b border-white/5 px-6 py-3 flex justify-between items-center z-20">
        <div className="flex items-center gap-4">
          <div className="flex bg-white/5 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('edit')}
              className={`px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${activeTab === 'edit' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
            >
              <Settings className="w-4 h-4" /> Content & Sections
            </button>
            <button 
              onClick={() => setActiveTab('customize')}
              className={`px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${activeTab === 'customize' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
            >
              <Layout className="w-4 h-4" /> Themes & Styles
            </button>
          </div>

          {!user?.isSubscribed && (
             <div className="hidden md:flex flex-col items-center">
                <span className="text-[9px] font-black text-amber-500 bg-amber-500/10 px-2 py-1 rounded uppercase tracking-wider border border-amber-500/20">
                   {Math.max(0, 2 - (user?.usage?.downloads || 0))} Downloads Left
                </span>
             </div>
          )}
        </div>

        {/* Template Quick Switcher */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/5 rounded-xl group hover:border-primary transition-all cursor-pointer relative">
          <Layout className="w-4 h-4 text-primary" />
          <select 
            className="bg-transparent border-none text-[10px] font-black text-white uppercase tracking-widest focus:ring-0 cursor-pointer pr-8 appearance-none"
            value={resumeData.settings.template}
            onChange={(e) => updateSettings('template', e.target.value)}
          >
            <optgroup label="Professional & Corporate" className="bg-[#1E2532] text-white">
              <option value="p1">Corporate Standard (London)</option>
              <option value="p2">Executive Presence (Dublin)</option>
              <option value="p3">Wall Street (New York)</option>
              <option value="p4">Scholarly (Toronto)</option>
              <option value="p5">Global Citizen (Singapore)</option>
              <option value="p8">Balanced Pro (Oxford)</option>
            </optgroup>
            <optgroup label="Modern & Tech" className="bg-[#1E2532] text-white">
              <option value="m3">Modern Sleek (Madrid)</option>
              <option value="m1">System Dev (Berlin)</option>
              <option value="m4">Minimalist Grid (Tokyo)</option>
              <option value="m5">Neon Future (Seoul)</option>
            </optgroup>
            <optgroup label="Minimalist & Clean" className="bg-[#1E2532] text-white">
              <option value="n1">High Spacing (Stockholm)</option>
              <option value="n2">Precision (Zurich)</option>
              <option value="n4">Pure White (Oslo)</option>
              <option value="n20">Glass (Copenhagen)</option>
            </optgroup>
            <optgroup label="Creative & Artistic" className="bg-[#1E2532] text-white">
              <option value="c1">Visual Edge (Sydney)</option>
              <option value="c2">Artistic Flair (Paris)</option>
              <option value="c4">Bold Creative (Barcelona)</option>
              <option value="c6">Funky Layout (Amsterdam)</option>
            </optgroup>
          </select>
          <ChevronDown className="w-3 h-3 text-slate-500 absolute right-2 pointer-events-none" />
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-xl text-sm font-bold text-white hover:bg-white/5 transition-all">
            <Save className="w-4 h-4" /> Save
          </button>
          <button 
            onClick={handleDownload}
            disabled={isDownloading}
            className={`flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary-hover transition-all shadow-lg shadow-primary/20 disabled:bg-slate-700 disabled:shadow-none`}
          >
            {isDownloading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Generating PDF...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" /> Download PDF
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Split Screen */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Pane: Editor */}
        <aside className="w-full lg:w-[550px] bg-[#1E2532] border-r border-white/5 overflow-y-auto custom-scrollbar">
          <Editor activeTab={activeTab} />
        </aside>

        {/* Middle Pane: Preview */}
        <main className="hidden lg:flex flex-1 bg-[#131821] overflow-y-auto p-12 justify-center items-start">
          <Preview />
        </main>



        {/* Mobile Preview Toggle (Fab) */}
        <button className="lg:hidden fixed bottom-6 right-6 bg-primary text-white p-4 rounded-full shadow-2xl z-50">
          <Eye className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default Builder;
