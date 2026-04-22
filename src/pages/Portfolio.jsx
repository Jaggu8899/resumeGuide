import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { Plus, Trash2, ExternalLink, Github, Image as ImageIcon, Briefcase, Sparkles, Globe, Layout, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Portfolio = () => {
  const { resumeData, addProject, updateProject, removeProject } = useResume();
  const { portfolio, personal, projects } = resumeData;
  const [activeTab, setActiveTab] = useState('editor'); // editor or preview

  // Use either portfolio or projects for backward compatibility
  const displayProjects = portfolio && portfolio.length > 0 ? portfolio : (projects || []);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Sub-Header / Tabs */}
      <div className="bg-white border-b border-slate-100 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6 h-full">
            <button 
              onClick={() => setActiveTab('editor')}
              className={`flex items-center gap-2 h-full border-b-2 transition-all font-bold text-sm ${activeTab === 'editor' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
            >
              <Layout className="w-4 h-4" /> Builder
            </button>
            <button 
              onClick={() => setActiveTab('preview')}
              className={`flex items-center gap-2 h-full border-b-2 transition-all font-bold text-sm ${activeTab === 'preview' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
            >
              <Globe className="w-4 h-4" /> Live Preview
            </button>
          </div>
          <button className="bg-primary text-white px-6 py-2 rounded-xl text-sm font-black flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
            <Share2 className="w-4 h-4" /> Publish Portfolio
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 md:p-12">
        {activeTab === 'editor' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Project List / Editor */}
            <div className="lg:col-span-8 space-y-8">
              <header>
                <h1 className="text-4xl font-black text-dark-main tracking-tight">Showcase your <span className="text-primary">best work</span>.</h1>
                <p className="text-dark-light mt-2">Add projects that demonstrate your technical skills and impact.</p>
              </header>

              <div className="space-y-6">
                <AnimatePresence>
                  {portfolio.map((project, idx) => (
                    <motion.div 
                      key={project.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/40 relative group"
                    >
                      <button 
                        onClick={() => removeProject(project.id)}
                        className="absolute right-6 top-6 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                        <div className="md:col-span-4">
                          <div className="aspect-video bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 overflow-hidden relative">
                            {project.image ? (
                              <img src={project.image} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <>
                                <ImageIcon className="w-8 h-8 mb-2" />
                                <span className="text-[10px] font-bold uppercase tracking-widest">Cover Image</span>
                              </>
                            )}
                            <input 
                              type="text" 
                              placeholder="Paste Image URL"
                              className="absolute bottom-2 inset-x-2 bg-white/90 backdrop-blur p-2 rounded-lg text-[10px] border-none focus:ring-2 focus:ring-primary shadow-lg"
                              value={project.image}
                              onChange={(e) => updateProject(project.id, 'image', e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="md:col-span-8 space-y-4">
                          <input 
                            type="text" 
                            placeholder="Project Title"
                            className="text-2xl font-black text-dark-main w-full border-none p-0 focus:ring-0 placeholder:text-slate-200"
                            value={project.title}
                            onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                          />
                          <input 
                            type="text" 
                            placeholder="Tech Stack (e.g. React, Tailwind, Firebase)"
                            className="text-sm font-bold text-primary w-full border-none p-0 focus:ring-0 placeholder:text-primary/20"
                            value={project.stack}
                            onChange={(e) => updateProject(project.id, 'stack', e.target.value)}
                          />
                          <textarea 
                            placeholder="Describe the problem you solved and the impact you made..."
                            className="text-sm text-dark-light w-full border-none p-0 focus:ring-0 placeholder:text-slate-200 min-h-[80px] resize-none"
                            value={project.desc}
                            onChange={(e) => updateProject(project.id, 'desc', e.target.value)}
                          />
                          <div className="flex gap-4 pt-2">
                            <div className="flex-1 relative">
                              <Github className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                              <input 
                                type="text" 
                                placeholder="GitHub Link"
                                className="pl-10 pr-4 py-2 bg-slate-50 rounded-xl text-xs w-full border-none focus:ring-2 focus:ring-primary/20"
                                value={project.link}
                                onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                              />
                            </div>
                            <div className="flex-1 relative">
                              <ExternalLink className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                              <input 
                                type="text" 
                                placeholder="Live Demo Link"
                                className="pl-10 pr-4 py-2 bg-slate-50 rounded-xl text-xs w-full border-none focus:ring-2 focus:ring-primary/20"
                                value={project.live}
                                onChange={(e) => updateProject(project.id, 'live', e.target.value)}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                <button 
                  onClick={addProject}
                  className="w-full py-8 border-4 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-slate-400 hover:border-primary/30 hover:text-primary hover:bg-primary/5 transition-all group"
                >
                  <Plus className="w-10 h-10 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="font-bold">Add New Project</span>
                </button>
              </div>
            </div>

            {/* Right Sidebar - Suggestions/Stats */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-slate-900/40">
                <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" /> AI Insights
                </h3>
                <div className="space-y-6">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">Portfolio Strength</p>
                    <div className="flex items-center gap-4">
                      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="w-[65%] h-full bg-primary"></div>
                      </div>
                      <span className="text-sm font-black">65%</span>
                    </div>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex gap-3 text-xs leading-relaxed text-slate-300">
                      <div className="w-4 h-4 bg-primary/20 text-primary rounded-full flex items-center justify-center text-[10px] shrink-0 font-black">+</div>
                      Add at least 3 projects to be in the Top 10% of candidates.
                    </li>
                    <li className="flex gap-3 text-xs leading-relaxed text-slate-300">
                      <div className="w-4 h-4 bg-primary/20 text-primary rounded-full flex items-center justify-center text-[10px] shrink-0 font-black">+</div>
                      Paste "GitHub" links to show recruiters your actual code.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16"></div>
                <h3 className="text-sm font-black text-dark-main uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-primary" /> Template
                </h3>
                <p className="text-xs text-dark-light mb-6">Your portfolio is currently using the <span className="text-primary font-bold">Standard Glass</span> theme.</p>
                <div className="aspect-[4/3] bg-slate-50 rounded-2xl border border-slate-100 p-2 flex gap-1">
                   <div className="w-1/3 h-full bg-white rounded-lg shadow-sm"></div>
                   <div className="flex-1 flex flex-col gap-1">
                      <div className="w-full h-8 bg-white rounded-lg shadow-sm"></div>
                      <div className="flex-1 w-full bg-white rounded-lg shadow-sm"></div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Portfolio Preview Mode */
          <div className="max-w-5xl mx-auto space-y-20 py-20">
             {/* Hero section */}
             <div className="text-center space-y-6">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-24 h-24 bg-primary rounded-[2.5rem] mx-auto flex items-center justify-center text-white text-3xl font-black shadow-2xl shadow-primary/40">
                   {personal.firstName?.[0] || 'R'}{personal.lastName?.[0] || 'G'}
                </motion.div>
                <div className="space-y-2">
                  <h1 className="text-6xl font-black text-dark-main tracking-tighter">
                    {personal.firstName || 'John'} {personal.lastName || 'Doe'}
                  </h1>
                  <p className="text-2xl font-bold text-primary">{personal.title || 'Product Developer'}</p>
                </div>
                <p className="max-w-2xl mx-auto text-lg text-dark-light leading-relaxed">
                  I build high-performance digital products that solve real-world problems. Specialized in {resumeData.skills.slice(0, 3).join(', ') || 'modern web technologies'}.
                </p>
             </div>

             {/* Projects Grid */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {portfolio.map((project, i) => (
                  <motion.div 
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="group"
                  >
                    <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100 group-hover:-translate-y-2 transition-transform duration-500">
                      <div className="aspect-video bg-slate-100 overflow-hidden relative">
                         <img src={project.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80'} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                         <div className="absolute inset-0 bg-dark-main/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                            <button className="p-3 bg-white rounded-full text-dark-main hover:bg-primary hover:text-white transition-colors"><Github className="w-5 h-5" /></button>
                            <button className="p-3 bg-white rounded-full text-dark-main hover:bg-primary hover:text-white transition-colors"><ExternalLink className="w-5 h-5" /></button>
                         </div>
                      </div>
                      <div className="p-8 space-y-3">
                         <div className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{project.stack || 'Tech Stack'}</div>
                         <h3 className="text-2xl font-black text-dark-main">{project.title || 'Untitled Project'}</h3>
                         <p className="text-sm text-dark-light leading-relaxed">{project.desc || 'No description provided.'}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
             </div>

             <div className="text-center py-20 border-t border-slate-200">
                <p className="text-dark-light font-bold mb-4">Interested in working together?</p>
                <h2 className="text-4xl font-black text-dark-main mb-8">{personal.email || 'hello@resume.com'}</h2>
                <div className="flex justify-center gap-6">
                   <button className="flex items-center gap-2 text-dark-light hover:text-primary font-bold transition-colors"><Github className="w-5 h-5" /> GitHub</button>
                   <button className="flex items-center gap-2 text-dark-light hover:text-primary font-bold transition-colors"><Share2 className="w-5 h-5" /> LinkedIn</button>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
