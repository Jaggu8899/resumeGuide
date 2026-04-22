import React, { useState, useLayoutEffect, useRef } from 'react';
import { useResume } from '../../context/ResumeContext';
import { Rocket, Mail, Phone, MapPin, Linkedin, Globe, Award, GraduationCap, Briefcase, Code, Check, Hash, Star } from 'lucide-react';
import { templates as templateList } from '../../data/templatesData';

const Preview = () => {
  const { resumeData } = useResume();
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const { personal, summary, experience, internships, projects, hackathons, education, skills, softSkills, certifications, settings } = resumeData;

  // Scaling logic to make the A4 page fit the viewport width
  useLayoutEffect(() => {
    const updateScale = () => {
      if (containerRef.current && containerRef.current.parentElement) {
        const parent = containerRef.current.parentElement;
        const padding = 48; // p-12 is 48px
        const availableWidth = parent.offsetWidth - (padding * 2);
        const a4Width = 794; // 210mm in pixels at 96dpi
        
        // Only scale down, never scale up beyond 1
        const newScale = Math.min(1, availableWidth / a4Width);
        setScale(newScale);
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  // 1. DATA PREPARATION (FALLBACKS)
  const data = {
    personal: personal.firstName ? personal : { 
      firstName: 'VADREVU', lastName: 'RISHI', title: 'Computer Science Graduate', email: 'rishivadrevu01@gmail.com',
      phone: '9381745386', location: 'Hyderabad, India', linkedin: 'linkedin.com/in/rishi-vadrevu-b7974b341',
      languages: ['Telugu', 'English', 'Hindi']
    },
    summary: summary || 'Motivated and detail-oriented Computer Science graduate with a strong foundation in software development...',
    experience: experience.length > 0 ? experience : [],
    internships: internships.length > 0 ? internships : [
      { id: 1, company: 'Advi Group', role: 'Python Developer Intern', dates: 'Current', desc: 'Working on Python modules.' }
    ],
    projects: projects.length > 0 ? projects : [
      { id: 1, title: 'Smart Resume Engine', stack: 'React, Tailwind', desc: 'Built a high-fidelity rendering engine.' }
    ],
    hackathons: hackathons.length > 0 ? hackathons : [
      { id: 1, title: 'Smart India Hackathon 2023', desc: 'Built AI-driven prototypes.' }
    ],
    education: education.length > 0 ? education : [{ id: 1, degree: 'B-Tech in CSE', school: 'VBIT', dates: '2025' }],
    skills: skills.length > 0 ? skills : ['Python', 'Java', 'React', 'Tailwind'],
    softSkills: softSkills.length > 0 ? softSkills : ['Problem-Solving', 'Leadership'],
    certifications: certifications.length > 0 ? certifications : [{ id: 1, name: 'ServiceNow Developer', issuer: 'ServiceNow' }]
  };

  // 2. CONFIG ENGINE
  const config = templateList.find(t => t.id === settings.template) || {
    layout: 'classic', font: 'sans', category: 'Professional', style: 'Standard'
  };

  const isDark = ['tech', 'tokyo', 'seoul', 'corporate', 'm1', 'm5', 'm18', 'c18'].includes(settings.template);
  const color = settings.color;

  // 3. STYLE UTILITIES
  const getFontClass = (type = 'body') => {
    if (type === 'heading') {
      if (config.font === 'serif') return "font-serif";
      return "font-['Outfit'] font-extrabold";
    }
    if (config.font === 'mono') return 'font-mono text-[9px]';
    return "font-['Inter'] font-medium";
  };

  const renderSectionHeader = (title, variant = 'standard') => {
    switch(variant) {
      case 'bold-bg':
        return <h2 className="text-sm font-black text-white px-4 py-2 mb-6 inline-block tracking-tighter rounded-lg" style={{ backgroundColor: color }}>{title}</h2>;
      case 'mono-code':
        return <h2 className="text-xs font-bold text-emerald-500 mb-4 font-mono">{`// ${title.toUpperCase()}`}</h2>;
      case 'minimal-wide':
        return <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300 mb-8">{title}</h2>;
      case 'classic-border':
        return <h2 className="text-sm font-black text-dark-main border-b-2 border-slate-900 pb-2 mb-6 uppercase tracking-widest">{title}</h2>;
      default:
        return <h2 className={`text-[10px] text-slate-400 uppercase tracking-[0.25em] mb-2 flex items-center gap-4 ${getFontClass('heading')}`}>
          {title} <div className="h-[1px] flex-1 bg-slate-100/50"></div>
        </h2>;
    }
  };

  // 4. FRAGMENT RENDERERS
  const ExperienceList = ({ items, title = "Experience" }) => (
    <div className="space-y-2">
      {items.map(exp => (
        <SectionWrapper key={exp.id}>
          <div className="flex justify-between items-baseline mb-1">
            <h3 className={`text-sm text-slate-900 ${getFontClass('heading')}`}>{exp.role}</h3>
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-300">{exp.dates}</span>
          </div>
          <p className="text-[10px] font-extrabold mb-2 uppercase tracking-wider" style={{ color: color }}>{exp.company}</p>
          <p className="text-[10px] leading-relaxed text-slate-500 text-justify">{exp.desc}</p>
        </SectionWrapper>
      ))}
    </div>
  );

  const SkillsGrid = ({ items, variant = 'standard' }) => (
    <div className="flex flex-wrap gap-2">
      {items.map((s, i) => (
        <span key={i} className={`text-[10px] font-bold px-3 py-1.5 rounded-lg border ${variant === 'dark' ? 'border-white/10 bg-white/5 text-white/80' : 'border-slate-100 bg-slate-50 text-slate-700'}`}>
          {typeof s === 'string' ? s : s.name}
        </span>
      ))}
    </div>
  );

  const EducationList = ({ items }) => (
    <div className="space-y-2">
      {items.map(edu => (
        <SectionWrapper key={edu.id}>
          <h3 className={`text-sm text-slate-900 ${getFontClass('heading')}`}>{edu.degree}</h3>
          <p className="text-xs font-bold text-slate-500 mt-1">{edu.school}</p>
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-loose mt-1">{edu.dates}</p>
        </SectionWrapper>
      ))}
    </div>
  );

  const CertificationsList = ({ items, isDark = false }) => (
    <div className="space-y-4">
      {items.map(c => (
        <SectionWrapper key={c.id} className="flex items-start gap-4">
          <div className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }}></div>
          <div>
            <p className={`text-[11px] ${getFontClass('heading')} ${isDark ? 'text-white' : 'text-slate-900'}`}>{c.name}</p>
            <p className="text-[9px] opacity-50 italic uppercase tracking-wider mt-0.5">{c.issuer}</p>
          </div>
        </SectionWrapper>
      ))}
    </div>
  );

  const HackathonsList = ({ items }) => (
    <div className="space-y-4">
      {items.map(h => (
        <div key={h.id} className="p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
          <h4 className="text-xs font-black mb-1 flex items-center gap-2">
            <Rocket size={12} className="text-primary" style={{ color: color }} />
            {h.title}
          </h4>
          <p className="text-[10px] leading-relaxed text-slate-500">{h.desc}</p>
        </div>
      ))}
    </div>
  );

  // 5. MASTER LAYOUTS
  const SectionWrapper = ({ children, className = "" }) => (
    <div className={`break-inside-avoid mb-2 ${className}`}>
      {children}
    </div>
  );
  
  // A. CLASSIC EXECUTIVE (Professional)
  const ClassicLayout = () => (
    <div className="flex flex-col gap-2 p-[8mm]">
      <header className="border-b-[2px] pb-4 border-slate-900 text-center flex flex-col items-center">
        <h1 className={`text-4xl tracking-tighter mb-2 ${getFontClass('heading')}`}>
          {data.personal.firstName} <span style={{ color: color }}>{data.personal.lastName}</span>
        </h1>
        <p className="text-sm font-black uppercase tracking-[0.3em] text-primary mb-4" style={{ color: color }}>{data.personal.title}</p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-[9px] font-black text-slate-500 uppercase tracking-widest">
          <span className="flex items-center gap-2 border-r pr-6 border-slate-200 last:border-0"><Mail size={10} className="text-primary" /> {data.personal.email}</span>
          <span className="flex items-center gap-2 border-r pr-6 border-slate-200 last:border-0"><Phone size={10} className="text-primary" /> {data.personal.phone}</span>
          <span className="flex items-center gap-2 border-r pr-6 border-slate-200 last:border-0"><MapPin size={10} className="text-primary" /> {data.personal.location}</span>
          {data.personal.linkedin && <span className="flex items-center gap-2"><Linkedin size={10} className="text-primary" /> {data.personal.linkedin.replace('linkedin.com/in/', '')}</span>}
        </div>
      </header>
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8 space-y-4">
          {data.summary && (
            <SectionWrapper>
              {renderSectionHeader('Professional Profile')}
              <p className="text-[11px] leading-relaxed text-slate-600 font-medium">{data.summary}</p>
            </SectionWrapper>
          )}
          
          {(data.experience.length > 0 || data.internships.length > 0) && (
            <SectionWrapper>
              {renderSectionHeader('Work Experience & Internships')}
              <div className="space-y-4">
                {data.experience.length > 0 && <ExperienceList items={data.experience} />}
                {data.internships.length > 0 && <ExperienceList items={data.internships} title="Internships" />}
              </div>
            </SectionWrapper>
          )}

          {data.projects.length > 0 && (
            <SectionWrapper>
              {renderSectionHeader('Key Projects')}
              <div className="grid grid-cols-2 gap-4">
                {data.projects.map(p => (
                  <SectionWrapper key={p.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/30 hover:bg-slate-50 transition-colors">
                    <h4 className={`text-sm mb-1 ${getFontClass('heading')}`}>{p.title}</h4>
                    <p className="text-[9px] font-black opacity-40 mb-2 uppercase tracking-widest" style={{ color: color }}>{p.stack}</p>
                    <p className="text-[9px] leading-relaxed text-slate-500 text-justify">{p.desc}</p>
                  </SectionWrapper>
                ))}
              </div>
            </SectionWrapper>
          )}

          {data.hackathons.length > 0 && (
            <SectionWrapper>
              {renderSectionHeader('Hackathons & Awards')}
              <HackathonsList items={data.hackathons} />
            </SectionWrapper>
          )}
        </div>
        <aside className="col-span-4 space-y-6">
          <SectionWrapper>
            {renderSectionHeader('Expertise')}
            <SkillsGrid items={data.skills} />
          </SectionWrapper>
          
          {data.softSkills.length > 0 && (
            <SectionWrapper>
              {renderSectionHeader('Soft Skills')}
              <div className="flex flex-wrap gap-2 text-[10px] font-black text-slate-400">
                {data.softSkills.map((ss, i) => (
                  <span key={i} className="flex items-center gap-1">
                    <Check size={10} style={{ color: color }} /> {ss}
                  </span>
                ))}
              </div>
            </SectionWrapper>
          )}

          {data.certifications.length > 0 && (
            <SectionWrapper>
              {renderSectionHeader('Certifications')}
              <CertificationsList items={data.certifications} />
            </SectionWrapper>
          )}

          <SectionWrapper>
            {renderSectionHeader('Education')}
            <EducationList items={data.education} />
          </SectionWrapper>

          {data.personal.languages && data.personal.languages.length > 0 && (
            <SectionWrapper>
               {renderSectionHeader('Languages')}
               <div className="flex flex-wrap gap-3">
                 {data.personal.languages.map((lang, i) => (
                   <span key={i} className="text-[11px] font-bold text-slate-600">{lang}</span>
                 ))}
               </div>
            </SectionWrapper>
          )}
        </aside>
      </div>
    </div>
  );

  // B. SIDEBAR LAYOUT (Left or Right)
  const SidebarLayout = ({ isRight = false }) => (
    <div className={`flex min-h-full relative ${isRight ? 'flex-row-reverse' : ''}`}>
      {/* Visual background for sidebar */}
      <div className={`absolute top-0 bottom-0 w-[75mm] bg-black z-0 ${isRight ? 'right-0' : 'left-0'}`}></div>
      
      <aside className="w-[75mm] p-[10mm] text-white flex flex-col gap-8 relative z-10 shrink-0">
        <div className="flex flex-col gap-4">
            <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center text-3xl font-black group transition-all" style={{ backgroundColor: color + '20' }}>
              <span style={{ color: color }}>{data.personal.firstName[0]}</span>
            </div>
            <div>
              <h1 className={`text-3xl leading-[0.9] uppercase tracking-tighter ${getFontClass('heading')}`}>
                {data.personal.firstName} <br/> <span style={{ color: color }}>{data.personal.lastName}</span>
              </h1>
              <p className="text-[9px] font-black uppercase tracking-[3px] text-white/30 mt-2">{data.personal.title}</p>
            </div>
        </div>

        <section className="space-y-6">
          <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Contact</p>
          <div className="text-[11px] font-bold space-y-4">
             <div className="flex items-center gap-3"><Mail size={12} className="opacity-40" /> {data.personal.email}</div>
             <div className="flex items-center gap-3"><Phone size={12} className="opacity-40" /> {data.personal.phone}</div>
             <div className="flex items-center gap-3"><MapPin size={12} className="opacity-40" /> {data.personal.location}</div>
             {data.personal.linkedin && <div className="flex items-center gap-3"><Linkedin size={12} className="opacity-40" /> {data.personal.linkedin.replace('linkedin.com/in/', '')}</div>}
          </div>
        </section>

        <section className="space-y-6">
          <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Expertise</p>
          <SkillsGrid items={data.skills} variant="dark" />
        </section>

        <section className="space-y-6">
          <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Education</p>
          <div className="space-y-4">
            {data.education.map(edu => (
              <div key={edu.id}>
                <p className="text-[11px] font-black">{edu.degree}</p>
                <p className="text-[10px] opacity-40">{edu.school}</p>
              </div>
            ))}
          </div>
        </section>
        
        {data.personal.languages && (
           <section className="space-y-4 mt-auto">
              <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Languages</p>
              <div className="flex flex-wrap gap-3">
                {data.personal.languages.map((l, i) => <span key={i} className="text-[11px] font-bold opacity-60">{l}</span>)}
              </div>
           </section>
        )}
      </aside>
      <main className="flex-1 py-[10mm] px-[10mm] space-y-8 relative z-10">
        <SectionWrapper>
          {renderSectionHeader('About')}
          <p className="text-[12px] leading-loose text-slate-500 font-medium italic">"{data.summary}"</p>
        </SectionWrapper>

        <SectionWrapper>
          {renderSectionHeader('Timeline')}
          <ExperienceList items={data.experience} />
          {data.internships.length > 0 && <ExperienceList items={data.internships} title="Internships" />}
        </SectionWrapper>

        {data.projects.length > 0 && (
          <SectionWrapper>
            {renderSectionHeader('Innovation')}
            <div className="space-y-6">
               {data.projects.map(p => (
                 <div key={p.id}>
                   <h4 className="text-sm font-black mb-1">{p.title}</h4>
                   <p className="text-[11px] text-slate-500 leading-relaxed">{p.desc}</p>
                 </div>
               ))}
            </div>
          </SectionWrapper>
        )}
      </main>
    </div>
  );

  // C. TWO COLUMN PRO (Balanced)
  const TwoColumnLayout = () => (
    <div className="flex flex-col gap-8 p-[10mm]">
      <header className="flex justify-between items-end border-b-4 border-slate-900 pb-8">
        <div>
           <h1 className={`text-5xl tracking-tighter ${getFontClass('heading')}`}>{data.personal.firstName} {data.personal.lastName}</h1>
           <p className="text-lg font-black uppercase tracking-[0.4em] mt-2" style={{ color: color }}>{data.personal.title}</p>
        </div>
        <div className="text-right text-[10px] font-bold space-y-1 opacity-50">
           <p>{data.personal.email}</p>
           <p>{data.personal.phone}</p>
           <p>{data.personal.location}</p>
        </div>
      </header>
      <div className="grid grid-cols-2 gap-12">
         <div className="space-y-10">
            <SectionWrapper>
               {renderSectionHeader('Professional Summary')}
               <p className="text-[11px] text-slate-600 leading-relaxed">{data.summary}</p>
            </SectionWrapper>
            <SectionWrapper>
               {renderSectionHeader('Expertise')}
               <SkillsGrid items={data.skills} />
            </SectionWrapper>
            <SectionWrapper>
               {renderSectionHeader('Projects')}
               <div className="space-y-6">
                  {data.projects.map(p => (
                    <div key={p.id} className="border-l-2 pl-6" style={{ borderColor: color }}>
                       <h4 className="text-sm font-bold">{p.title}</h4>
                       <p className="text-[10px] opacity-60 mt-2">{p.desc}</p>
                    </div>
                  ))}
               </div>
            </SectionWrapper>
         </div>
         <div className="space-y-10">
            <SectionWrapper>
               {renderSectionHeader('Experience')}
               <ExperienceList items={data.experience} />
               {data.internships.length > 0 && <ExperienceList items={data.internships} title="Internships" />}
            </SectionWrapper>
            <SectionWrapper>
               {renderSectionHeader('Education')}
               <EducationList items={data.education} />
            </SectionWrapper>
         </div>
      </div>
    </div>
  );

  // C. GRID LAYOUT (Modern/Tech)
  const GridLayout = () => (
    <div className="flex flex-col gap-5 p-[8mm] relative overflow-hidden">
      <header className="bg-slate-900 p-6 rounded-[1rem] text-white flex justify-between items-center relative overflow-hidden" style={{ backgroundColor: color === '#1A91F0' ? '#0f172a' : color }}>
        <div className="absolute right-0 top-0 w-80 h-80 bg-white/5 blur-3xl opacity-50 rounded-full -mr-40 -mt-40 pointer-events-none"></div>
        <div className="relative z-10">
          <h1 className={`text-3xl tracking-tighter mb-1 ${getFontClass('heading')}`}>{data.personal.firstName} <span className="opacity-50">{data.personal.lastName}</span></h1>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">{data.personal.title}</p>
        </div>
        <div className="relative z-10 text-right text-[8px] font-bold opacity-80 space-y-1 uppercase tracking-widest font-mono">
          <p className="flex items-center justify-end gap-2">{data.personal.email} <Mail size={10} /></p>
          <p className="flex items-center justify-end gap-2">{data.personal.phone} <Phone size={10} /></p>
          <p className="flex items-center justify-end gap-2">{data.personal.location} <MapPin size={10} /></p>
          {data.personal.linkedin && <p className="flex items-center justify-end gap-2">{data.personal.linkedin.replace('linkedin.com/in/', '')} <Linkedin size={10} /></p>}
        </div>
      </header>
      <div className="grid grid-cols-2 gap-10">
        <SectionWrapper className="col-span-2">
           {renderSectionHeader('Executive Summary', 'bold-bg')}
           <p className="text-[12px] leading-relaxed text-slate-600 font-medium bg-slate-50/50 p-8 rounded-3xl border border-dashed border-slate-200">{data.summary}</p>
        </SectionWrapper>
        
        <div className="space-y-10">
          <SectionWrapper className="space-y-6">
            {renderSectionHeader('Experience', 'classic-border')}
            <ExperienceList items={data.experience} />
            <ExperienceList items={data.internships} />
          </SectionWrapper>
          <SectionWrapper className="space-y-6">
             {renderSectionHeader('Hackathons', 'classic-border')}
             <HackathonsList items={data.hackathons} />
          </SectionWrapper>
        </div>

        <div className="space-y-10">
          <SectionWrapper>
              {renderSectionHeader('Skill Matrix', 'classic-border')}
              <SkillsGrid items={data.skills} />
              {data.softSkills.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {data.softSkills.map((ss, i) => <span key={i} className="text-[9px] font-black uppercase text-slate-400 bg-slate-100 px-2 py-1 rounded">{ss}</span>)}
                </div>
              )}
          </SectionWrapper>
          <SectionWrapper>
              {renderSectionHeader('Key Projects', 'classic-border')}
              {data.projects.map(p => (
                <div key={p.id} className="mb-6 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="text-sm font-black mb-1">{p.title}</h4>
                  <p className="text-[9px] font-black text-primary mb-3 uppercase" style={{ color: color }}>{p.stack}</p>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{p.desc}</p>
                </div>
              ))}
          </SectionWrapper>
          <SectionWrapper>
              {renderSectionHeader('Recognitions', 'classic-border')}
              <CertificationsList items={data.certifications} />
          </SectionWrapper>
          <SectionWrapper>
              {renderSectionHeader('Foundation', 'classic-border')}
              <EducationList items={data.education} />
          </SectionWrapper>
        </div>
      </div>
    </div>
  );

  // D. TOP HEADER (High Impact/Bold)
  const TopHeaderLayout = () => (
    <div className="flex flex-col gap-6 p-[10mm] relative overflow-hidden">
      <header className="relative py-16 px-12 bg-slate-900 text-white overflow-hidden rounded-[1rem]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col gap-4">
          <h1 className={`text-5xl tracking-tighter mb-1 ${getFontClass('heading')}`}>{data.personal.firstName} {data.personal.lastName}</h1>
          <div className="flex items-center gap-6">
            <span className="text-xl font-black uppercase tracking-[0.2em]" style={{ color: color }}>{data.personal.title}</span>
            <div className="h-[1px] flex-1 bg-white/10"></div>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-[9px] font-black opacity-40 uppercase tracking-[0.1em] mt-2">
            <span className="flex items-center gap-3"><MapPin size={10} className="text-white" /> {data.personal.location}</span>
            <span className="flex items-center gap-3"><Mail size={10} className="text-white" /> {data.personal.email}</span>
            <span className="flex items-center gap-3"><Phone size={10} className="text-white" /> {data.personal.phone}</span>
          </div>
        </div>
      </header>
      <div className="grid grid-cols-12 gap-16 px-6">
        <SectionWrapper className="col-span-12">
           <p className="text-lg font-medium leading-relaxed text-slate-600 border-l-4 pl-12 border-slate-100" style={{ borderLeftColor: color }}>{data.summary}</p>
        </SectionWrapper>

        <div className="col-span-8 space-y-16">
           <SectionWrapper>
             {renderSectionHeader('Professional Journey')}
             <div className="space-y-12">
               <ExperienceList items={data.experience} />
               {data.internships.length > 0 && <ExperienceList items={data.internships} />}
             </div>
           </SectionWrapper>

           <SectionWrapper>
             {renderSectionHeader('Innovation Lab (Projects)')}
             <div className="grid grid-cols-1 gap-10">
               {data.projects.map(p => (
                 <div key={p.id} className="relative pl-10 border-l border-slate-100">
                   <div className="absolute -left-1 top-1.5 w-2 h-2 rounded-full shadow-lg" style={{ backgroundColor: color }}></div>
                   <h4 className="text-base font-black mb-1">{p.title}</h4>
                   <p className="text-[10px] font-black mb-4 opacity-50 uppercase tracking-widest">{p.stack}</p>
                   <p className="text-[12px] leading-relaxed text-slate-500">{p.desc}</p>
                 </div>
               ))}
             </div>
           </SectionWrapper>

           {data.hackathons.length > 0 && (
             <SectionWrapper>
                {renderSectionHeader('The Arena (Hackathons)')}
                <div className="grid grid-cols-2 gap-6">
                  {data.hackathons.map(h => (
                    <div key={h.id} className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                      <Star size={16} className="mb-4 text-primary" style={{ color: color }} />
                      <h4 className="text-xs font-black mb-2">{h.title}</h4>
                      <p className="text-[10px] text-slate-500">{h.desc}</p>
                    </div>
                  ))}
                </div>
             </SectionWrapper>
           )}
        </div>

        <aside className="col-span-4 space-y-12">
           <SectionWrapper>
             {renderSectionHeader('Technical Arsenal')}
             <SkillsGrid items={data.skills} />
             {data.softSkills.length > 0 && (
                <div className="mt-8 pt-8 border-t border-slate-100 space-y-3">
                  <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4">Soft Skills</p>
                  {data.softSkills.map((ss, i) => <div key={i} className="text-xs font-black text-slate-600 flex items-center gap-3"><Check size={12} style={{ color: color }} /> {ss}</div>)}
                </div>
             )}
           </SectionWrapper>

           <SectionWrapper>
             {renderSectionHeader('Foundation')}
             <EducationList items={data.education} />
           </SectionWrapper>

           <SectionWrapper>
              {renderSectionHeader('Recognitions')}
              <CertificationsList items={data.certifications} />
           </SectionWrapper>

           {data.personal.languages && (
             <SectionWrapper>
                {renderSectionHeader('Dialects')}
                <div className="flex gap-4">
                  {data.personal.languages.map((l, i) => <span key={i} className="text-xs font-black text-slate-400">{l}</span>)}
                </div>
             </SectionWrapper>
           )}
        </aside>
      </div>
    </div>
  );

  // 6. MAIN RENDERER
  const renderLayout = () => {
    switch(config.layout) {
      case 'sidebar-left': return <SidebarLayout isRight={false} />;
      case 'sidebar-right': return <SidebarLayout isRight={true} />;
      case 'grid': return <GridLayout />;
      case 'top-header': return <TopHeaderLayout />;
      case 'two-column': return <TwoColumnLayout />;
      default: return <ClassicLayout />;
    }
  };

  return (
    <div 
      ref={containerRef}
      className="transition-all duration-500 ease-out"
      style={{ 
        transform: `scale(${scale})`, 
        transformOrigin: 'top center',
        width: '210mm',
        height: `${297 * scale}mm`, // Adjust parent height to avoid extra empty space
        minHeight: '297mm'
      }}
    >
      <div 
        id="resume-preview" 
        className={`w-[210mm] min-h-[297mm] relative flex flex-col gap-8 transition-all duration-700 ${getFontClass('body')} ${isDark ? 'bg-slate-900 text-slate-300' : 'bg-white text-slate-800'}`}
        data-is-capturing="false"
      >
      
      <style>{`
        #resume-preview {
          box-sizing: border-box !important;
          width: 210mm !important;
          max-width: 210mm !important;
          margin: 0 !important;
          padding: 0 !important;
          overflow: visible !important;
        }
        
        /* Enforce single page only during PDF capture */
        #resume-preview[data-is-capturing="true"] {
          height: 297mm !important;
          max-height: 297mm !important;
          overflow: hidden !important;
        }

        /* Page Boundary Indicator - Hidden in PDF */
        #resume-preview::after {
          content: 'PAGE 1 LIMIT (PDF CUT-OFF)';
          position: absolute;
          top: 297mm;
          left: 0;
          right: 0;
          height: 0;
          border-top: 2px dashed ${color}40;
          color: ${color};
          font-size: 8px;
          font-weight: 900;
          letter-spacing: 0.5em;
          text-align: center;
          padding-top: 4px;
          pointer-events: none;
          z-index: 50;
        }
        
        #resume-preview[data-is-capturing="true"]::after {
          display: none !important;
        }

        #resume-preview * {
          box-sizing: border-box !important;
        }
        .break-inside-avoid {
          break-inside: avoid;
          page-break-inside: avoid;
        }
        h1, h2, h3, h4 {
          page-break-after: avoid;
          break-after: avoid;
        }
      `}</style>

      {renderLayout()}

      {/* Global Footer */}
      {/* Global Footer - Hidden to maximize page space */}
      <div id="capture-footer" className="hidden"></div>
      </div>
    </div>
  );
};

export default Preview;
