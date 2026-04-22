import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Plus, Trash2, ChevronRight, ChevronLeft, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { templates } from '../../data/templatesData';

const Editor = ({ activeTab }) => {
  const { 
    resumeData, 
    updatePersonal, 
    updateSummary, 
    updateSettings,
    addProject,
    updateProject,
    removeProject,
    addInternship,
    updateInternship,
    removeInternship,
    addHackathon,
    updateHackathon,
    removeHackathon,
    addCertification,
    updateCertification,
    removeCertification,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    updateSkill,
    removeSkill,
    setResumeData
  } = useResume();
  const [step, setStep] = React.useState(1);

  const sections = [
    { id: 1, title: 'Personal info', icon: '👤' },
    { id: 2, title: 'Experience', icon: '💼' },
    { id: 3, title: 'Education', icon: '🎓' },
    { id: 4, title: 'Skills', icon: '🛠️' },
    { id: 6, title: 'Internships', icon: '🏢' },
    { id: 7, title: 'Projects', icon: '🚀' },
    { id: 8, title: 'Achievements', icon: '🏆' },
    { id: 9, title: 'Languages', icon: '🌐' },
  ];

  if (activeTab === 'customize') {
    const categories = ['Professional', 'Modern', 'Minimalist', 'Creative'];
    const settings = resumeData.settings;
    
    return (
      <div className="p-8 pb-32">
        <div className="flex flex-col gap-2 mb-10">
           <h2 className="text-3xl font-black text-white tracking-tighter">Design <span className="text-primary">Studio</span></h2>
           <p className="text-xs text-slate-400 font-bold tracking-tight">Access 100+ premium layouts instantly.</p>
        </div>
        
        <div className="space-y-14">
          {categories.map(cat => {
            const catTemplates = templates.filter(t => t.category === cat);
            return (
              <div key={cat} className="space-y-6">
                <div className="flex justify-between items-end">
                   <div>
                      <h3 className="text-xs font-black uppercase text-white tracking-[3px] mb-1">{cat}</h3>
                      <p className="text-[10px] text-slate-500 font-bold italic">High-fidelity {cat.toLowerCase()} designs</p>
                   </div>
                   <span className="text-[10px] font-black text-slate-600">{catTemplates.length} Styles</span>
                </div>

                <div className="flex gap-4 overflow-x-auto pb-6 custom-scrollbar snap-x">
                  {catTemplates.map(tpl => (
                    <button 
                      key={tpl.id}
                      onClick={() => updateSettings('template', tpl.id)}
                      className={`flex-none w-48 relative p-1 rounded-2xl transition-all duration-500 group snap-start ${resumeData.settings.template === tpl.id ? 'ring-2 ring-primary bg-primary/20 scale-[1.02]' : 'hover:scale-[1.02]'}`}
                    >
                      <div className={`w-full aspect-[4/3] rounded-xl overflow-hidden relative shadow-2xl transition-all border ${resumeData.settings.template === tpl.id ? 'border-primary/50' : 'border-white/10 group-hover:border-white/20'} bg-white`}>
                         <div className="absolute inset-0 p-3 flex flex-col gap-2 opacity-40">
                            <div className="flex justify-between items-start mb-1">
                               <div className="space-y-1 w-full">
                                  <div className="h-2 w-1/2 rounded-full" style={{ backgroundColor: resumeData.settings.template === tpl.id ? settings.color : '#e2e8f0' }}></div>
                                  <div className="h-1 w-1/3 bg-slate-100 rounded-full"></div>
                               </div>
                            </div>
                            <div className="flex gap-2 h-full">
                               {cat === 'Creative' && <div className="w-1/3 h-full bg-slate-50 rounded"></div>}
                               <div className="flex-1 space-y-2">
                                  <div className="h-1 w-full bg-slate-50 rounded-full"></div>
                                  <div className="h-1 w-full bg-slate-50 rounded-full"></div>
                                  <div className="h-1 w-3/4 bg-slate-50 rounded-full"></div>
                               </div>
                            </div>
                         </div>
                         {resumeData.settings.template === tpl.id && (
                           <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px] flex items-center justify-center">
                             <div className="bg-primary text-white p-2 rounded-full shadow-2xl scale-110">
                               <Check className="w-5 h-5 stroke-[4px]" />
                             </div>
                           </div>
                         )}
                      </div>
                      <div className="py-3 px-1 flex justify-between items-center bg-[#1E2532]">
                        <span className={`text-[10px] font-black uppercase tracking-widest truncate max-w-[100px] ${resumeData.settings.template === tpl.id ? 'text-primary' : 'text-slate-400'}`}>{tpl.name}</span>
                        {resumeData.settings.template === tpl.id && <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}

          <div className="border-t border-white/5 pt-10">
            <label className="block text-sm font-bold text-slate-400 uppercase tracking-[3px] mb-6">Master Accent Color</label>
            <div className="grid grid-cols-7 gap-4">
              {['#1A91F0', '#10B981', '#EF4444', '#F59E0B', '#6366F1', '#EC4899', '#000000'].map(color => (
                <button 
                  key={color}
                  onClick={() => updateSettings('color', color)}
                  className={`aspect-square rounded-2xl border-4 transition-all shadow-xl ${resumeData.settings.color === color ? 'scale-110 border-white shadow-primary/20' : 'border-transparent opacity-40 hover:opacity-100 hover:scale-105'}`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full">
      <div className="w-20 lg:w-48 bg-white/5 border-r border-white/5 flex flex-col pt-4">
        {sections.map(s => (
          <button
            key={s.id}
            onClick={() => setStep(s.id)}
            className={`flex flex-col lg:flex-row items-center gap-3 px-4 py-4 transition-all border-l-4 ${step === s.id ? 'bg-primary/10 border-primary text-primary' : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <span className="text-xl">{s.icon}</span>
            <span className="hidden lg:block text-[10px] font-black uppercase tracking-widest">{s.title}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col h-full bg-[#1E2532]">
        <div className="p-8 flex-1 overflow-y-auto custom-scrollbar">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div className="flex justify-between items-center bg-white/5 p-6 rounded-2xl border border-white/5">
                   <div>
                     <h2 className="text-2xl font-extrabold text-white">Personal Details</h2>
                     <p className="text-xs text-slate-400 mt-1 font-bold">Start with your basic contact information.</p>
                   </div>
                   <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-black text-xl">1</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2 col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Wanted Job Title</label>
                    <input type="text" value={resumeData.personal.title} onChange={(e) => updatePersonal('title', e.target.value)} placeholder="e.g. Software Engineer" className="p-3 bg-white/5 border border-white/10 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-600" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">First Name</label>
                    <input type="text" value={resumeData.personal.firstName} onChange={(e) => updatePersonal('firstName', e.target.value)} className="p-3 bg-white/5 border border-white/10 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Last Name</label>
                    <input type="text" value={resumeData.personal.lastName} onChange={(e) => updatePersonal('lastName', e.target.value)} className="p-3 bg-white/5 border border-white/10 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all" />
                  </div>
                  <div className="flex flex-col gap-2 col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Email</label>
                    <input type="email" value={resumeData.personal.email} onChange={(e) => updatePersonal('email', e.target.value)} className="p-3 bg-white/5 border border-white/10 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all" />
                  </div>
                  <div className="flex flex-col gap-2 col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">LinkedIn URL</label>
                    <input type="text" value={resumeData.personal.linkedin} onChange={(e) => updatePersonal('linkedin', e.target.value)} placeholder="linkedin.com/in/username" className="p-3 bg-white/5 border border-white/10 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all placeholder:text-slate-600" />
                  </div>
                  <div className="flex flex-col gap-2 col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Professional Summary</label>
                    <textarea value={resumeData.summary} onChange={(e) => updateSummary(e.target.value)} placeholder="Describe your professional background and key achievements..." className="p-3 bg-white/5 border border-white/10 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all min-h-[120px] placeholder:text-slate-600" />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h2 className="text-2xl font-extrabold text-white">Employment History</h2>
                <div className="space-y-4">
                  {resumeData.experience.map((exp) => (
                    <div key={exp.id} className="p-4 border border-white/5 rounded-2xl bg-white/5 relative group">
                      <button onClick={() => removeExperience(exp.id)} className="absolute top-3 right-3 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="grid grid-cols-2 gap-3">
                        <input placeholder="Company" value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} className="p-3 border border-white/10 rounded-xl bg-[#131821] text-white text-sm focus:ring-2 focus:ring-primary/20 outline-none" />
                        <input placeholder="Job Title" value={exp.role} onChange={(e) => updateExperience(exp.id, 'role', e.target.value)} className="p-3 border border-white/10 rounded-xl bg-[#131821] text-white text-sm focus:ring-2 focus:ring-primary/20 outline-none" />
                        <input placeholder="Dates (e.g. 2020 - Present)" value={exp.dates || ''} onChange={(e) => updateExperience(exp.id, 'dates', e.target.value)} className="p-3 border border-white/10 rounded-xl bg-[#131821] text-white text-sm col-span-2 focus:ring-2 focus:ring-primary/20 outline-none" />
                      </div>
                    </div>
                  ))}
                  <button onClick={addExperience} className="w-full py-4 border-2 border-dashed border-white/10 rounded-2xl text-primary font-bold flex items-center justify-center gap-2 hover:bg-primary/10 hover:border-primary transition-all">
                    <Plus className="w-5 h-5" /> Add Employment
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h2 className="text-2xl font-extrabold text-white">Education</h2>
                <div className="space-y-4">
                  {resumeData.education.map((edu) => (
                    <div key={edu.id} className="p-4 border border-white/5 rounded-2xl bg-white/5 relative group">
                      <button onClick={() => removeEducation(edu.id)} className="absolute top-3 right-3 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="grid grid-cols-2 gap-3">
                        <input placeholder="School / University" value={edu.school} onChange={(e) => updateEducation(edu.id, 'school', e.target.value)} className="p-3 border border-white/10 rounded-xl bg-[#131821] text-white text-sm focus:ring-2 focus:ring-primary/20 outline-none" />
                        <input placeholder="Degree" value={edu.degree} onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)} className="p-3 border border-white/10 rounded-xl bg-[#131821] text-white text-sm focus:ring-2 focus:ring-primary/20 outline-none" />
                        <input placeholder="Dates" value={edu.dates} onChange={(e) => updateEducation(edu.id, 'dates', e.target.value)} className="p-3 border border-white/10 rounded-xl bg-[#131821] text-white text-sm col-span-2 focus:ring-2 focus:ring-primary/20 outline-none" />
                      </div>
                    </div>
                  ))}
                  <button onClick={addEducation} className="w-full py-4 border-2 border-dashed border-white/10 rounded-2xl text-primary font-bold flex items-center justify-center gap-2 hover:bg-primary/10 transition-all"><Plus size={20} /> Add Education</button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h2 className="text-2xl font-extrabold text-white">Skills</h2>
                <div className="grid grid-cols-2 gap-3">
                  {resumeData.skills.map((skill) => (
                    <div key={skill.id} className="flex gap-2 items-center bg-white/5 p-2 border border-white/10 rounded-lg group">
                      <input placeholder="e.g. React" value={skill.name} onChange={(e) => updateSkill(skill.id, 'name', e.target.value)} className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-white" />
                      <button onClick={() => removeSkill(skill.id)} className="text-slate-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={14} /></button>
                    </div>
                  ))}
                  <button onClick={addSkill} className="py-2 border-2 border-dashed border-white/10 rounded-lg text-primary font-bold flex items-center justify-center gap-2 hover:bg-primary/10 transition-all text-sm"><Plus size={16} /> Add Skill</button>
                </div>
              </motion.div>
            )}

            {step === 6 && (
              <motion.div key="step6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h2 className="text-2xl font-extrabold text-white">Internships</h2>
                <div className="space-y-4">
                  {resumeData.internships.map((item) => (
                    <div key={item.id} className="p-4 border border-white/5 rounded-2xl bg-white/5 relative group">
                      <button onClick={() => removeInternship(item.id)} className="absolute top-3 right-3 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={16} /></button>
                      <div className="grid grid-cols-2 gap-3">
                        <input placeholder="Company" value={item.company} onChange={(e) => updateInternship(item.id, 'company', e.target.value)} className="p-3 bg-[#131821] border border-white/10 rounded-xl text-white text-sm" />
                        <input placeholder="Role" value={item.role} onChange={(e) => updateInternship(item.id, 'role', e.target.value)} className="p-3 bg-[#131821] border border-white/10 rounded-xl text-white text-sm" />
                        <textarea placeholder="Description" value={item.desc} onChange={(e) => updateInternship(item.id, 'desc', e.target.value)} className="p-3 bg-[#131821] border border-white/10 rounded-xl text-white text-sm col-span-2 min-h-[80px]" />
                      </div>
                    </div>
                  ))}
                  <button onClick={addInternship} className="w-full py-4 border-2 border-dashed border-white/10 rounded-2xl text-primary font-bold hover:bg-primary/10 transition-all">+ Add Internship</button>
                </div>
              </motion.div>
            )}

            {step === 7 && (
              <motion.div key="step7" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h2 className="text-2xl font-extrabold text-white">Projects</h2>
                <div className="space-y-4">
                  {resumeData.projects.map((p) => (
                    <div key={p.id} className="p-4 border border-white/5 rounded-2xl bg-white/5 relative group">
                      <button onClick={() => removeProject(p.id)} className="absolute top-3 right-3 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={16} /></button>
                      <div className="flex flex-col gap-3">
                        <input placeholder="Title" value={p.title} onChange={(e) => updateProject(p.id, 'title', e.target.value)} className="p-3 bg-[#131821] border border-white/10 rounded-xl text-white text-sm font-bold" />
                        <input placeholder="Stack" value={p.stack} onChange={(e) => updateProject(p.id, 'stack', e.target.value)} className="p-3 bg-[#131821] border border-white/10 rounded-xl text-white text-sm" />
                        <textarea placeholder="Desc" value={p.desc} onChange={(e) => updateProject(p.id, 'desc', e.target.value)} className="p-3 bg-[#131821] border border-white/10 rounded-xl text-white text-sm min-h-[80px]" />
                      </div>
                    </div>
                  ))}
                  <button onClick={addProject} className="w-full py-4 border-2 border-dashed border-white/10 rounded-2xl text-primary font-bold hover:bg-primary/10 transition-all">+ Add Project</button>
                </div>
              </motion.div>
            )}

            {step === 8 && (
              <motion.div key="step8" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                <section className="space-y-4">
                  <h2 className="text-2xl font-extrabold text-white">Achievements</h2>
                  {resumeData.hackathons.map((h) => (
                    <div key={h.id} className="flex flex-col gap-2 p-4 bg-white/5 border border-white/10 rounded-xl relative group">
                      <button onClick={() => removeHackathon(h.id)} className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-500"><Trash2 size={14} /></button>
                      <input placeholder="Title" value={h.title} onChange={(e) => updateHackathon(h.id, 'title', e.target.value)} className="p-2 bg-transparent text-white font-bold" />
                      <textarea placeholder="Desc" value={h.desc} onChange={(e) => updateHackathon(h.id, 'desc', e.target.value)} className="p-2 bg-transparent text-white text-xs" />
                    </div>
                  ))}
                  <button onClick={addHackathon} className="w-full py-2 border border-dashed border-primary/40 rounded-lg text-primary text-xs">+ Add Achievement</button>
                </section>
              </motion.div>
            )}

            {step === 9 && (
              <motion.div key="step9" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                <section className="space-y-4">
                  <h2 className="text-2xl font-extrabold text-white">Languages</h2>
                  <textarea value={resumeData.personal.languages?.join(', ')} onChange={(e) => updatePersonal('languages', e.target.value.split(',').map(s => s.trim()))} placeholder="English, French, etc." className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white text-sm min-h-[100px]" />
                </section>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="p-6 border-t border-white/5 bg-[#1E2532]/95 backdrop-blur-md flex justify-between items-center">
          <button onClick={() => setStep(s => { const currentIdx = sections.findIndex(sec => sec.id === s); return currentIdx > 0 ? sections[currentIdx - 1].id : s; })} disabled={step === 1} className="flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold text-slate-400 hover:text-white disabled:opacity-20"><ChevronLeft size={16} /> Back</button>
          <div className="hidden sm:flex gap-2"> {sections.map(s => <div key={s.id} className={`w-2 h-2 rounded-full ${s.id === step ? 'bg-primary w-6' : 'bg-white/10'} transition-all`} />)} </div>
          <button onClick={() => setStep(s => { const currentIdx = sections.findIndex(sec => sec.id === s); return currentIdx < sections.length - 1 ? sections[currentIdx + 1].id : s; })} disabled={step === sections.length} className="flex items-center gap-2 px-8 py-2.5 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary-hover shadow-xl shadow-primary/30">{step === sections.length ? 'Finish' : 'Next'} <ChevronRight size={16} /></button>
        </div>
      </div>
    </div>
  );
};

export default Editor;
