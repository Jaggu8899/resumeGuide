import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Target, CheckCircle2, AlertCircle, Info, Lightbulb } from 'lucide-react';
import ATSGauge from './ATSGauge';

const AnalysisSidebar = () => {
  const { resumeData } = useResume();
  
  return (
    <div className="flex flex-col gap-6 p-6 h-full bg-white border-l border-border overflow-y-auto">
      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-black text-dark-main tracking-tight">System <span className="text-primary">Analysis</span></h3>
        <p className="text-xs text-dark-light font-medium">Real-time optimization feedback for your resume.</p>
      </div>

      <ATSGauge />

      <div className="space-y-4">
        <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
          <h4 className="text-[10px] font-black uppercase text-primary tracking-widest mb-3 flex items-center gap-2">
            <Lightbulb className="w-3 h-3" /> Quick Tips
          </h4>
          <ul className="space-y-3">
            {!resumeData.personal.phone && (
              <li className="flex gap-2 text-[11px] text-dark-main font-bold">
                <AlertCircle className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
                Add your phone number for recruiter contact.
              </li>
            )}
            {resumeData.skills.length < 5 && (
              <li className="flex gap-2 text-[11px] text-dark-main font-bold">
                <AlertCircle className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
                List at least 5-8 technical skills.
              </li>
            )}
            {resumeData.summary.length < 100 && (
              <li className="flex gap-2 text-[11px] text-dark-main font-bold">
                <AlertCircle className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
                A stronger summary boosts ATS visibility.
              </li>
            )}
            <li className="flex gap-2 text-[11px] text-slate-500">
               <CheckCircle2 className="w-3 h-3 text-green-500 shrink-0 mt-0.5" />
               Current template is 100% ATS-readable.
            </li>
          </ul>
        </div>

        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <h4 className="text-[10px] font-black uppercase text-dark-light tracking-widest mb-2 flex items-center gap-2">
            <Info className="w-3 h-3" /> Industry Standards
          </h4>
          <p className="text-[10px] leading-relaxed text-slate-500 italic">
            "Software engineering resumes should focus on measurable achievements like 'Reduced latency by 20%' or 'Led a team of 5'."
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnalysisSidebar;
