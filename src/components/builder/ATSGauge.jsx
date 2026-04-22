import React, { useMemo } from 'react';
import { useResume } from '../../context/ResumeContext';
import { Target, CheckCircle2, AlertCircle } from 'lucide-react';

const ATSGauge = () => {
  const { resumeData } = useResume();
  
  const score = useMemo(() => {
    let s = 0;
    if (resumeData.personal.firstName) s += 10;
    if (resumeData.personal.lastName) s += 10;
    if (resumeData.personal.title) s += 10;
    if (resumeData.personal.email) s += 10;
    if (resumeData.summary) s += 20;
    if (resumeData.experience.length > 0) s += 20;
    if (resumeData.education.length > 0) s += 10;
    if (resumeData.skills.length > 0) s += 10;
    return s;
  }, [resumeData]);

  const getColor = () => {
    if (score < 40) return 'text-red-500';
    if (score < 70) return 'text-amber-500';
    return 'text-green-500';
  };

  const getProgressColor = () => {
    if (score < 40) return 'bg-red-500';
    if (score < 70) return 'bg-amber-500';
    return 'bg-green-500';
  };

  return (
    <div className="p-6 bg-slate-50 border border-border rounded-2xl mb-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-black text-dark-main uppercase tracking-widest flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" /> ATS Score
        </h3>
        <span className={`text-2xl font-black ${getColor()}`}>{score}</span>
      </div>
      
      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-6">
        <div 
          className={`h-full transition-all duration-1000 ${getProgressColor()}`} 
          style={{ width: `${score}%` }}
        ></div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3 text-[11px] font-bold">
          {score >= 40 ? <CheckCircle2 className="w-3 h-3 text-green-500" /> : <AlertCircle className="w-3 h-3 text-red-500" />}
          <span className={score >= 40 ? 'text-dark-main' : 'text-slate-400'}>Contact Info Complete</span>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-bold">
          {resumeData.summary ? <CheckCircle2 className="w-3 h-3 text-green-500" /> : <AlertCircle className="w-3 h-3 text-slate-300" />}
          <span className={resumeData.summary ? 'text-dark-main' : 'text-slate-400'}>Professional Summary Added</span>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-bold">
          {resumeData.experience.length > 0 ? <CheckCircle2 className="w-3 h-3 text-green-500" /> : <AlertCircle className="w-3 h-3 text-slate-300" />}
          <span className={resumeData.experience.length > 0 ? 'text-dark-main' : 'text-slate-400'}>Experience Section Filled</span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-200">
        <p className="text-[10px] text-dark-light leading-relaxed">
          <span className="font-bold text-primary">Pro Tip:</span> Add at least 3 keywords from the job description to boost your score above 85.
        </p>
      </div>
    </div>
  );
};

export default ATSGauge;
